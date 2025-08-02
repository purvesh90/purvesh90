import React, { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { useAuth } from "../context/AuthContext";
import { mockPosts } from "../mock";
import { useNavigate } from "react-router-dom";
import { 
  Image, 
  Video, 
  Calendar, 
  FileText, 
  Heart, 
  MessageCircle, 
  Share, 
  Send,
  MoreHorizontal,
  Globe,
  Briefcase,
  Plus
} from "lucide-react";

const MainFeed = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState(mockPosts);
  const [newPost, setNewPost] = useState("");

  const handleLike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, liked: !post.liked, likes: post.liked ? post.likes - 1 : post.likes + 1 }
        : post
    ));
  };

  const handleCreatePost = () => {
    if (newPost.trim()) {
      const post = {
        id: Date.now().toString(),
        author: {
          name: user.name,
          title: user.title,
          avatar: user.avatar,
          company: user.company
        },
        content: newPost,
        timestamp: "now",
        likes: 0,
        comments: 0,
        shares: 0,
        liked: false
      };
      setPosts([post, ...posts]);
      setNewPost("");
    }
  };

  return (
    <div className="space-y-4 lg:space-y-6">
      {/* Quick Actions - Mobile/Tablet */}
      <div className="lg:hidden">
        <Card className="p-4 shadow-lg border-0 bg-white/90 backdrop-blur-sm">
          <h3 className="font-medium text-gray-900 mb-3">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            <Button 
              variant="outline" 
              className="border-purple-200 text-purple-600 hover:bg-purple-50"
              onClick={() => navigate('/internships')}
            >
              <Briefcase className="h-4 w-4 mr-2" />
              Find Internships
            </Button>
            <Button 
              variant="outline" 
              className="border-purple-200 text-purple-600 hover:bg-purple-50"
              onClick={() => navigate('/skills')}
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Skills
            </Button>
          </div>
        </Card>
      </div>

      {/* Create Post */}
      <Card className="p-4 lg:p-6 shadow-lg border-0 bg-white/90 backdrop-blur-sm">
        <div className="flex space-x-3">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="h-10 w-10 lg:h-12 lg:w-12 rounded-full"
          />
          <div className="flex-1">
            <Textarea
              placeholder="Share your internship journey, achievements, or tips..."
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              className="min-h-[80px] lg:min-h-[100px] resize-none border-0 p-0 text-base placeholder:text-gray-500 focus:ring-0"
            />
          </div>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-4 pt-3 border-t gap-3">
          <div className="grid grid-cols-2 sm:flex sm:space-x-2 gap-2">
            <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-purple-50 hover:text-purple-600 justify-center sm:justify-start">
              <Image className="h-4 w-4 mr-2" />
              <span className="text-xs sm:text-sm">Photo</span>
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-purple-50 hover:text-purple-600 justify-center sm:justify-start">
              <Video className="h-4 w-4 mr-2" />
              <span className="text-xs sm:text-sm">Video</span>
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-purple-50 hover:text-purple-600 justify-center sm:justify-start">
              <Calendar className="h-4 w-4 mr-2" />
              <span className="text-xs sm:text-sm">Event</span>
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-purple-50 hover:text-purple-600 justify-center sm:justify-start">
              <FileText className="h-4 w-4 mr-2" />
              <span className="text-xs sm:text-sm">Article</span>
            </Button>
          </div>
          <Button 
            onClick={handleCreatePost}
            disabled={!newPost.trim()}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-lg"
          >
            Post
          </Button>
        </div>
      </Card>

      {/* Sort Options */}
      <div className="flex items-center justify-center">
        <div className="flex items-center bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-md">
          <select className="text-sm text-gray-600 bg-transparent border-none focus:outline-none">
            <option>Most relevant</option>
            <option>Most recent</option>
            <option>Most engaging</option>
          </select>
        </div>
      </div>

      {/* Posts Feed */}
      {posts.map((post) => (
        <Card key={post.id} className="overflow-hidden shadow-lg border-0 bg-white/90 backdrop-blur-sm hover:shadow-xl transition-shadow">
          <div className="p-4 lg:p-6">
            {/* Post Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex space-x-3">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="h-10 w-10 lg:h-12 lg:w-12 rounded-full"
                />
                <div>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2">
                    <h4 className="font-medium text-gray-900 hover:text-purple-600 hover:underline cursor-pointer transition-colors">
                      {post.author.name}
                    </h4>
                    <span className="hidden sm:block text-gray-400">•</span>
                    <span className="text-sm text-purple-600 font-medium hover:text-purple-700 cursor-pointer">
                      Follow
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{post.author.title}</p>
                  <div className="flex items-center text-sm text-gray-500 mt-1">
                    <span>{post.timestamp}</span>
                    <span className="mx-1">•</span>
                    <Globe className="h-3 w-3" />
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-600">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>

            {/* Post Content */}
            <div className="mb-4">
              <p className="text-gray-900 whitespace-pre-wrap text-sm lg:text-base leading-relaxed">
                {post.content}
              </p>
            </div>

            {/* Post Image */}
            {post.image && (
              <div className="mb-4 -mx-4 lg:-mx-6">
                <img
                  src={post.image}
                  alt="Post content"
                  className="w-full object-cover max-h-64 lg:max-h-96"
                />
              </div>
            )}

            {/* Engagement Stats */}
            <div className="flex items-center justify-between text-sm text-gray-500 mb-4 pt-2">
              <div className="flex items-center space-x-1">
                <div className="flex items-center">
                  <div className="h-4 w-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mr-1">
                    <Heart className="h-2.5 w-2.5 text-white fill-current" />
                  </div>
                  <span>{post.likes}</span>
                </div>
              </div>
              <div className="flex space-x-4">
                <span className="hover:text-purple-600 cursor-pointer">{post.comments} comments</span>
                <span className="hover:text-purple-600 cursor-pointer">{post.shares} shares</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-4 border-t pt-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleLike(post.id)}
                className={`flex-1 ${post.liked ? 'text-purple-600 bg-purple-50' : 'text-gray-600 hover:bg-purple-50 hover:text-purple-600'} transition-all`}
              >
                <Heart className={`h-4 w-4 mr-1 lg:mr-2 ${post.liked ? 'fill-current' : ''}`} />
                <span className="text-xs lg:text-sm">Like</span>
              </Button>
              <Button variant="ghost" size="sm" className="flex-1 text-gray-600 hover:bg-purple-50 hover:text-purple-600 transition-all">
                <MessageCircle className="h-4 w-4 mr-1 lg:mr-2" />
                <span className="text-xs lg:text-sm">Comment</span>
              </Button>
              <Button variant="ghost" size="sm" className="flex-1 text-gray-600 hover:bg-purple-50 hover:text-purple-600 transition-all">
                <Share className="h-4 w-4 mr-1 lg:mr-2" />
                <span className="text-xs lg:text-sm">Share</span>
              </Button>
              <Button variant="ghost" size="sm" className="flex-1 text-gray-600 hover:bg-purple-50 hover:text-purple-600 transition-all">
                <Send className="h-4 w-4 mr-1 lg:mr-2" />
                <span className="text-xs lg:text-sm">Send</span>
              </Button>
            </div>
          </div>
        </Card>
      ))}

      {/* Mobile bottom padding for fixed navigation */}
      <div className="lg:hidden h-20"></div>
    </div>
  );
};

export default MainFeed;