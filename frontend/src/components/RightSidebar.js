import React from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { mockConnections, mockCompanies, mockNews } from "../mock";
import { Plus, X, Info, ChevronRight, TrendingUp, Users, Building2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

const RightSidebar = () => {
  const navigate = useNavigate();
  return (
    <div className="space-y-4">
      {/* Suggested Connections */}
      <Card className="p-4 shadow-lg border-0 bg-white/90 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Users className="h-5 w-5 text-purple-600" />
            <h3 className="font-semibold text-gray-900">Connect with peers</h3>
          </div>
          <Button variant="ghost" size="sm" className="text-gray-400">
            <Info className="h-4 w-4" />
          </Button>
        </div>
        <div className="space-y-4">
          {mockConnections.map((person) => (
            <div key={person.id} className="flex items-center space-x-3 p-2 hover:bg-purple-50 rounded-lg transition-colors">
              <img
                src={person.avatar}
                alt={person.name}
                className="h-10 w-10 rounded-full"
              />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-900 hover:text-purple-600 hover:underline cursor-pointer transition-colors">
                  {person.name}
                </h4>
                <p className="text-xs text-gray-600">{person.title}</p>
                <p className="text-xs text-purple-600">{person.mutualConnections} mutual connections</p>
              </div>
              <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-md">
                <Plus className="h-3 w-3 mr-1" />
                Connect
              </Button>
            </div>
          ))}
        </div>
        <Button variant="ghost" className="text-sm text-purple-600 hover:text-purple-700 mt-3 w-full justify-center">
          View all suggestions
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </Card>

      {/* Internwala News */}
      <Card className="p-4 shadow-lg border-0 bg-white/90 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <TrendingUp className="h-5 w-5 text-purple-600" />
            <h3 className="font-semibold text-gray-900">Career Insights</h3>
          </div>
          <Button variant="ghost" size="sm" className="text-gray-400">
            <Info className="h-4 w-4" />
          </Button>
        </div>
        <div className="space-y-3">
          {mockNews.map((news) => (
            <div key={news.id} className="cursor-pointer hover:bg-purple-50 p-2 -m-2 rounded-lg transition-colors">
              <h4 className="text-sm font-medium text-gray-900 hover:text-purple-600 hover:underline transition-colors">
                {news.title.replace("AI companies", "Internship programs").replace("Remote work", "Hybrid internships")}
              </h4>
              <p className="text-xs text-gray-500 mt-1">
                {news.time} • {news.readers} students reading
              </p>
            </div>
          ))}
        </div>
        <Button variant="ghost" className="text-sm text-purple-600 hover:text-purple-700 mt-3 w-full justify-center">
          Show more insights
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </Card>

      {/* Featured Internships */}
      <Card className="p-4 shadow-lg border-0 bg-white/90 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Featured Internships</h3>
          <Button variant="ghost" size="sm" className="text-gray-400">
            <Info className="h-4 w-4" />
          </Button>
        </div>
        <div className="space-y-3">
          <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
            <h4 className="text-sm font-medium text-gray-900">Software Engineering Intern</h4>
            <p className="text-xs text-gray-600">Google • Remote • 3 months</p>
            <div className="mt-2">
              <span className="inline-block px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                $8K/month
              </span>
            </div>
          </div>
          <div className="p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
            <h4 className="text-sm font-medium text-gray-900">Product Marketing Intern</h4>
            <p className="text-xs text-gray-600">Microsoft • Hybrid • 6 months</p>
            <div className="mt-2">
              <span className="inline-block px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                $6K/month
              </span>
            </div>
          </div>
        </div>
        <Button variant="ghost" className="text-sm text-purple-600 hover:text-purple-700 mt-3 w-full justify-center">
          View all internships
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </Card>

      {/* Top Companies */}
      <Card className="p-4 shadow-lg border-0 bg-white/90 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Building2 className="h-5 w-5 text-purple-600" />
            <h3 className="font-semibold text-gray-900">Top Companies</h3>
          </div>
          <Button variant="ghost" size="sm" className="text-gray-400">
            <Info className="h-4 w-4" />
          </Button>
        </div>
        <div className="space-y-3">
          {mockCompanies.map((company) => (
            <div key={company.id} className="flex items-center space-x-3 p-2 hover:bg-purple-50 rounded-lg transition-colors">
              <img
                src={company.logo}
                alt={company.name}
                className="h-10 w-10 rounded-lg"
              />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-gray-900 hover:text-purple-600 hover:underline cursor-pointer transition-colors">
                  {company.name}
                </h4>
                <p className="text-xs text-purple-600">{company.followers}</p>
                <p className="text-xs text-gray-500">Hiring interns</p>
              </div>
              <Button size="sm" variant="outline" className="border-purple-200 text-purple-600 hover:bg-purple-50">
                <Plus className="h-3 w-3 mr-1" />
                Follow
              </Button>
            </div>
          ))}
        </div>
        <Button variant="ghost" className="text-sm text-purple-600 hover:text-purple-700 mt-3 w-full justify-center">
          View all companies
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </Card>

      {/* Footer */}
      <div className="text-xs text-gray-500 space-y-3 px-2">
        <div className="flex flex-wrap gap-x-3 gap-y-2">
          <button className="hover:text-purple-600 hover:underline transition-colors">About</button>
          <button className="hover:text-purple-600 hover:underline transition-colors">Privacy</button>
          <button className="hover:text-purple-600 hover:underline transition-colors">Terms</button>
          <button className="hover:text-purple-600 hover:underline transition-colors">Help Center</button>
          <button className="hover:text-purple-600 hover:underline transition-colors">Careers</button>
          <button className="hover:text-purple-600 hover:underline transition-colors">Advertise</button>
          <button className="hover:text-purple-600 hover:underline transition-colors">Mobile App</button>
        </div>
        <div className="flex items-center justify-center space-x-2 pt-2 border-t">
          <span className="font-bold text-2xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">iw</span>
          <span className="text-gray-400">Internwala Corporation © 2024</span>
        </div>
      </div>
    </div>
  );
};

export default RightSidebar;