import React from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Bookmark, Users, Eye } from "lucide-react";

const LeftSidebar = ({ user }) => {
  return (
    <div className="space-y-4">
      {/* User Profile Card */}
      <Card className="overflow-hidden">
        <div 
          className="h-16 bg-gradient-to-r from-blue-500 to-blue-600"
          style={{
            backgroundImage: `url(${user?.backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />
        <div className="px-4 pb-4">
          <div className="relative -mt-8 mb-3">
            <img
              src={user?.avatar}
              alt={user?.name}
              className="h-16 w-16 rounded-full border-4 border-white mx-auto"
            />
          </div>
          <div className="text-center">
            <h3 className="font-semibold text-gray-900 hover:underline cursor-pointer">
              {user?.name}
            </h3>
            <p className="text-sm text-gray-600 mt-1">{user?.title}</p>
            <p className="text-sm text-gray-500">{user?.company}</p>
            <p className="text-sm text-gray-500">{user?.location}</p>
          </div>
          <div className="border-t pt-3 mt-3">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Profile viewers</span>
              <span className="text-blue-600 font-medium">{user?.followers}</span>
            </div>
            <div className="flex justify-between text-sm mt-1">
              <span className="text-gray-600">Post impressions</span>
              <span className="text-blue-600 font-medium">2,847</span>
            </div>
          </div>
          <div className="border-t pt-3 mt-3">
            <button className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
              Access exclusive tools & insights
            </button>
          </div>
        </div>
      </Card>

      {/* Quick Links */}
      <Card className="p-4">
        <div className="space-y-3">
          <div className="flex items-center space-x-3 text-sm hover:bg-gray-50 p-2 rounded cursor-pointer">
            <Users className="h-4 w-4 text-gray-600" />
            <span className="text-gray-700">My Network</span>
          </div>
          <div className="flex items-center space-x-3 text-sm hover:bg-gray-50 p-2 rounded cursor-pointer">
            <Bookmark className="h-4 w-4 text-gray-600" />
            <span className="text-gray-700">Saved items</span>
          </div>
          <div className="flex items-center space-x-3 text-sm hover:bg-gray-50 p-2 rounded cursor-pointer">
            <Eye className="h-4 w-4 text-gray-600" />
            <span className="text-gray-700">Recent</span>
          </div>
        </div>
      </Card>

      {/* Groups */}
      <Card className="p-4">
        <h4 className="font-medium text-gray-900 mb-3">Groups</h4>
        <div className="space-y-2">
          <button className="text-sm text-gray-700 hover:text-blue-600 block text-left">
            React Developers Community
          </button>
          <button className="text-sm text-gray-700 hover:text-blue-600 block text-left">
            Product Management Hub
          </button>
          <button className="text-sm text-gray-700 hover:text-blue-600 block text-left">
            AI & Machine Learning
          </button>
        </div>
        <Button variant="ghost" className="text-sm text-gray-600 mt-3 p-0 h-auto">
          See all (12)
        </Button>
      </Card>

      {/* Events */}
      <Card className="p-4">
        <h4 className="font-medium text-gray-900 mb-3">Events</h4>
        <div className="space-y-2">
          <div className="text-sm">
            <div className="text-gray-700">Tech Conference 2024</div>
            <div className="text-gray-500">Tomorrow • Online</div>
          </div>
          <div className="text-sm">
            <div className="text-gray-700">Product Demo Day</div>
            <div className="text-gray-500">Friday • San Francisco</div>
          </div>
        </div>
        <Button variant="ghost" className="text-sm text-gray-600 mt-3 p-0 h-auto">
          See all events
        </Button>
      </Card>

      {/* Followed Hashtags */}
      <Card className="p-4">
        <h4 className="font-medium text-gray-900 mb-3">Followed Hashtags</h4>
        <div className="space-y-2">
          <button className="text-sm text-blue-600 hover:underline block">#React</button>
          <button className="text-sm text-blue-600 hover:underline block">#JavaScript</button>
          <button className="text-sm text-blue-600 hover:underline block">#ProductManagement</button>
          <button className="text-sm text-blue-600 hover:underline block">#TechCareers</button>
        </div>
      </Card>
    </div>
  );
};

export default LeftSidebar;