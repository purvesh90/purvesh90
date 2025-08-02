import React from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Bookmark, Users, Eye, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";

const LeftSidebar = ({ user }) => {
  const navigate = useNavigate();
  return (
    <div className="space-y-4">
      {/* User Profile Card */}
      <Card className="overflow-hidden shadow-lg border-0 bg-white/80 backdrop-blur-sm">
        <div 
          className="h-16 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400"
          style={{
            backgroundImage: `linear-gradient(135deg, rgba(147, 51, 234, 0.9) 0%, rgba(236, 72, 153, 0.9) 50%, rgba(251, 146, 60, 0.9) 100%), url(${user?.backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="px-4 pb-4">
          <div className="relative -mt-8 mb-3">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="h-16 w-16 rounded-full border-4 border-white mx-auto shadow-lg"
            />
          </div>
          <div className="text-center">
            <h3 className="font-semibold text-gray-900 hover:text-purple-600 hover:underline cursor-pointer transition-colors">
              {user?.name}
            </h3>
            <p className="text-sm text-gray-600 mt-1">{user?.title}</p>
            <p className="text-sm text-gray-500">{user?.company}</p>
            <p className="text-sm text-gray-500">{user?.location}</p>
          </div>
          
          <div className="border-t pt-3 mt-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Profile viewers</span>
              <span className="text-purple-600 font-medium hover:text-purple-700 cursor-pointer">
                {user?.followers}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Post impressions</span>
              <span className="text-purple-600 font-medium hover:text-purple-700 cursor-pointer">
                2,847
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Internship matches</span>
              <span className="text-purple-600 font-medium hover:text-purple-700 cursor-pointer">
                12
              </span>
            </div>
          </div>
          
          <div className="border-t pt-3 mt-3">
            <button className="text-sm text-gray-600 hover:text-purple-600 transition-colors w-full text-left">
              <TrendingUp className="inline h-4 w-4 mr-2" />
              Access exclusive internship tools
            </button>
          </div>
        </div>
      </Card>

      {/* Quick Links */}
      <Card className="p-4 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
        <div className="space-y-3">
          <div 
            onClick={() => navigate('/network')}
            className="flex items-center space-x-3 text-sm hover:bg-purple-50 p-2 rounded-lg cursor-pointer transition-all group"
          >
            <Users className="h-4 w-4 text-gray-600 group-hover:text-purple-600" />
            <span className="text-gray-700 group-hover:text-purple-600 font-medium">My Network</span>
          </div>
          <div className="flex items-center space-x-3 text-sm hover:bg-purple-50 p-2 rounded-lg cursor-pointer transition-all group">
            <Bookmark className="h-4 w-4 text-gray-600 group-hover:text-purple-600" />
            <span className="text-gray-700 group-hover:text-purple-600 font-medium">Saved Internships</span>
          </div>
          <div className="flex items-center space-x-3 text-sm hover:bg-purple-50 p-2 rounded-lg cursor-pointer transition-all group">
            <Eye className="h-4 w-4 text-gray-600 group-hover:text-purple-600" />
            <span className="text-gray-700 group-hover:text-purple-600 font-medium">Recently Viewed</span>
          </div>
        </div>
      </Card>

      {/* Communities */}
      <Card className="p-4 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
        <h4 className="font-medium text-gray-900 mb-3">Communities</h4>
        <div className="space-y-2">
          <button className="text-sm text-gray-700 hover:text-purple-600 block text-left transition-colors">
            Tech Interns Community
          </button>
          <button className="text-sm text-gray-700 hover:text-purple-600 block text-left transition-colors">
            Marketing Internships Hub
          </button>
          <button className="text-sm text-gray-700 hover:text-purple-600 block text-left transition-colors">
            Design Student Network
          </button>
          <button className="text-sm text-gray-700 hover:text-purple-600 block text-left transition-colors">
            Startup Intern Circle
          </button>
        </div>
        <Button variant="ghost" className="text-sm text-purple-600 hover:text-purple-700 mt-3 p-0 h-auto">
          See all communities (25)
        </Button>
      </Card>

      {/* Upcoming Events */}
      <Card className="p-4 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
        <h4 className="font-medium text-gray-900 mb-3">Upcoming Events</h4>
        <div className="space-y-3">
          <div className="text-sm p-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
            <div className="text-gray-700 font-medium">Internship Fair 2024</div>
            <div className="text-gray-500">Tomorrow • Online</div>
          </div>
          <div className="text-sm p-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
            <div className="text-gray-700 font-medium">Resume Building Workshop</div>
            <div className="text-gray-500">Friday • Hybrid</div>
          </div>
          <div className="text-sm p-2 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
            <div className="text-gray-700 font-medium">Career Mentorship Session</div>
            <div className="text-gray-500">Next Week • In-person</div>
          </div>
        </div>
        <Button variant="ghost" className="text-sm text-purple-600 hover:text-purple-700 mt-3 p-0 h-auto">
          See all events
        </Button>
      </Card>

      {/* Trending Topics */}
      <Card className="p-4 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
        <h4 className="font-medium text-gray-900 mb-3">Trending Topics</h4>
        <div className="space-y-2">
          <button className="text-sm text-purple-600 hover:text-purple-700 hover:underline block font-medium">#TechInternships</button>
          <button className="text-sm text-purple-600 hover:text-purple-700 hover:underline block font-medium">#RemoteIntern</button>
          <button className="text-sm text-purple-600 hover:text-purple-700 hover:underline block font-medium">#InternshipTips</button>
          <button className="text-sm text-purple-600 hover:text-purple-700 hover:underline block font-medium">#CareerGrowth</button>
          <button className="text-sm text-purple-600 hover:text-purple-700 hover:underline block font-medium">#StudentLife</button>
        </div>
      </Card>
    </div>
  );
};

export default LeftSidebar;