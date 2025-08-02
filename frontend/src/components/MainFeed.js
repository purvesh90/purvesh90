import React, { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Avatar } from "./ui/avatar";
import { useAuth } from "../context/AuthContext";
import { mockPosts } from "../mock";
import { 
  Image, 
  Video, 
  Calendar, 
  FileText, 
  ThumbsUp, 
  MessageCircle, 
  Share, 
  Send,
  MoreHorizontal,
  Globe
} from "lucide-react";

const MainFeed = () => {
  const { user } = useAuth();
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
    <div className="space-y-4">
      {/* Create Post */}
      <Card className="p-4">
        <div className="flex space-x-3">
          <img
            src={user?.avatar}
            alt={user?.name}
            className="h-12 w-12 rounded-full"
          />
          <div className="flex-1">
            <Textarea
              placeholder="Start a post..."
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              className="min-h-[80px] resize-none border-0 p-0 text-base placeholder:text-gray-500 focus:ring-0"
            />
          </div>
        </div>
        <div className="flex items-center justify-between mt-4 pt-3 border-t">
          <div className="flex space-x-4">
            <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-blue-50 hover:text-blue-600">
              <Image className="h-4 w-4 mr-2" />
              Photo
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-blue-50 hover:text-blue-600">
              <Video className="h-4 w-4 mr-2" />
              Video
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-blue-50 hover:text-blue-600">
              <Calendar className="h-4 w-4 mr-2" />
              Event
            </Button>
            <Button variant="ghost" size="sm" className="text-gray-600 hover:bg-blue-50 hover:text-blue-600">
              <FileText className="h-4 w-4 mr-2" />
              Write article
            </Button>
          </div>
          <Button 
            onClick={handleCreatePost}
            disabled={!newPost.trim()}
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            Post
          </Button>
        </div>
      </Card>

      {/* Sort Options */}
      <div className="flex items-center justify-between">
        <div className="h-px bg-gray-200 flex-1"></div>
        <div className="px-4">
          <select className="text-sm text-gray-600 bg-transparent border-none focus:outline-none">
            <option>Sort by: Most relevant</option>
            <option>Sort by: Most recent</option>
          </select>
        </div>
        <div className="h-px bg-gray-200 flex-1"></div>
      </div>

      {/* Posts Feed */}
      {posts.map((post) => (
        <Card key={post.id} className="overflow-hidden">
          <div className="p-4">
            {/* Post Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex space-x-3">
                <img
                  src={post.author.avatar}
                  alt={post.author.name}
                  className="h-12 w-12 rounded-full"
                />
                <div>
                  <div className="flex items-center space-x-1">
                    <h4 className="font-medium text-gray-900 hover:underline cursor-pointer">
                      {post.author.name}
                    </h4>
                    <span className="text-gray-500">•</span>
                    <span className="text-sm text-blue-600">Follow</span>
                  </div>
                  <p className="text-sm text-gray-600">{post.author.title}</p>
                  <div className="flex items-center text-sm text-gray-500 mt-1">
                    <span>{post.timestamp}</span>
                    <span className="mx-1">•</span>
                    <Globe className="h-3 w-3" />
                  </div>
                </div>
              </div>
              <Button variant="ghost" size="sm" className="text-gray-400">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>

            {/* Post Content */}
            <div className="mb-3">
              <p className="text-gray-900 whitespace-pre-wrap">{post.content}</p>
            </div>

            {/* Post Image */}
            {post.image && (
              <div className="mb-3 -mx-4">
                <img
                  src={post.image}
                  alt="Post content"
                  className="w-full object-cover max-h-96"
                />
              </div>
            )}

            {/* Engagement Stats */}
            <div className="flex items-center justify-between text-sm text-gray-500 mb-3 pt-2">
              <div className="flex items-center space-x-1">
                <div className="flex items-center">
                  <div className="h-4 w-4 bg-blue-600 rounded-full flex items-center justify-center mr-1">
                    <ThumbsUp className="h-2.5 w-2.5 text-white" />
                  </div>
                  <span>{post.likes}</span>
                </div>
              </div>
              <div className="flex space-x-4">
                <span>{post.comments} comments</span>
                <span>{post.shares} reposts</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between border-t pt-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleLike(post.id)}
                className={`flex-1 ${post.liked ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                <ThumbsUp className={`h-4 w-4 mr-2 ${post.liked ? 'fill-current' : ''}`} />
                Like
              </Button>
              <Button variant="ghost" size="sm" className="flex-1 text-gray-600 hover:bg-gray-50">
                <MessageCircle className="h-4 w-4 mr-2" />
                Comment
              </Button>
              <Button variant="ghost" size="sm" className="flex-1 text-gray-600 hover:bg-gray-50">
                <Share className="h-4 w-4 mr-2" />
                Repost
              </Button>
              <Button variant="ghost" size="sm" className="flex-1 text-gray-600 hover:bg-gray-50">
                <Send className="h-4 w-4 mr-2" />
                Send
              </Button>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
};

export default MainFeed;