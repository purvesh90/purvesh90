import React from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { mockConnections, mockCompanies, mockNews } from "../mock";
import { Plus, X, Info, ChevronRight } from "lucide-react";

const RightSidebar = () => {
  return (
    <div className="space-y-4">
      {/* Add to your feed */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Add to your feed</h3>
          <Button variant="ghost" size="sm" className="text-gray-400">
            <Info className="h-4 w-4" />
          </Button>
        </div>
        <div className="space-y-3">
          {mockConnections.map((person) => (
            <div key={person.id} className="flex items-center space-x-3">
              <img
                src={person.avatar}
                alt={person.name}
                className="h-10 w-10 rounded-full"
              />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-900 hover:underline cursor-pointer">
                  {person.name}
                </h4>
                <p className="text-xs text-gray-600">{person.title}</p>
                <p className="text-xs text-gray-500">{person.mutualConnections} mutual connections</p>
              </div>
              <Button size="sm" variant="outline" className="text-blue-600 border-blue-600 hover:bg-blue-50">
                <Plus className="h-3 w-3 mr-1" />
                Follow
              </Button>
            </div>
          ))}
        </div>
        <Button variant="ghost" className="text-sm text-gray-600 mt-3 w-full justify-start p-0 h-auto">
          View all recommendations
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </Card>

      {/* LinkedIn News */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">LinkedIn News</h3>
          <Button variant="ghost" size="sm" className="text-gray-400">
            <Info className="h-4 w-4" />
          </Button>
        </div>
        <div className="space-y-3">
          {mockNews.map((news) => (
            <div key={news.id} className="cursor-pointer hover:bg-gray-50 p-2 -m-2 rounded">
              <h4 className="text-sm font-medium text-gray-900 hover:underline">
                {news.title}
              </h4>
              <p className="text-xs text-gray-500 mt-1">
                {news.time} • {news.readers} readers
              </p>
            </div>
          ))}
        </div>
        <Button variant="ghost" className="text-sm text-gray-600 mt-3 w-full justify-start p-0 h-auto">
          Show more
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </Card>

      {/* Today's most viewed profiles */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Today's most viewed profiles</h3>
          <Button variant="ghost" size="sm" className="text-gray-400">
            <Info className="h-4 w-4" />
          </Button>
        </div>
        <div className="space-y-3">
          {mockConnections.slice(0, 2).map((person, index) => (
            <div key={person.id} className="flex items-start space-x-3">
              <div className="text-lg font-bold text-gray-400">{index + 1}</div>
              <img
                src={person.avatar}
                alt={person.name}
                className="h-8 w-8 rounded-full"
              />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-900 hover:underline cursor-pointer">
                  {person.name}
                </h4>
                <p className="text-xs text-gray-600">{person.title}</p>
              </div>
            </div>
          ))}
        </div>
        <Button variant="ghost" className="text-sm text-gray-600 mt-3 w-full justify-start p-0 h-auto">
          Show all
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </Card>

      {/* Trending Companies */}
      <Card className="p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Companies to follow</h3>
          <Button variant="ghost" size="sm" className="text-gray-400">
            <Info className="h-4 w-4" />
          </Button>
        </div>
        <div className="space-y-3">
          {mockCompanies.map((company) => (
            <div key={company.id} className="flex items-center space-x-3">
              <img
                src={company.logo}
                alt={company.name}
                className="h-10 w-10 rounded"
              />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-900 hover:underline cursor-pointer">
                  {company.name}
                </h4>
                <p className="text-xs text-gray-600">{company.followers}</p>
              </div>
              <Button size="sm" variant="outline" className="text-blue-600 border-blue-600 hover:bg-blue-50">
                <Plus className="h-3 w-3 mr-1" />
                Follow
              </Button>
            </div>
          ))}
        </div>
        <Button variant="ghost" className="text-sm text-gray-600 mt-3 w-full justify-start p-0 h-auto">
          View all suggestions
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </Card>

      {/* Footer */}
      <div className="text-xs text-gray-500 space-y-2 px-2">
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          <button className="hover:underline">About</button>
          <button className="hover:underline">Accessibility</button>
          <button className="hover:underline">Help Center</button>
          <button className="hover:underline">Privacy & Terms</button>
          <button className="hover:underline">Ad Choices</button>
          <button className="hover:underline">Advertising</button>
          <button className="hover:underline">Business Services</button>
          <button className="hover:underline">Get the LinkedIn app</button>
          <button className="hover:underline">More</button>
        </div>
        <div className="flex items-center space-x-1">
          <span className="font-bold text-blue-600">Linked</span>
          <span className="font-bold text-blue-600">in</span>
          <span>LinkedIn Corporation © 2024</span>
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;