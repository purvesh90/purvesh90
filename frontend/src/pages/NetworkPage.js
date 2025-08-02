import React, { useState } from "react";
import Header from "../components/Header";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { mockConnections } from "../mock";
import { Search, Users, UserPlus, MessageCircle, Building2, MapPin, GraduationCap } from "lucide-react";

const NetworkPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("suggestions");

  const suggestions = [
    ...mockConnections,
    {
      id: "4",
      name: "Amit Sharma",
      title: "Full Stack Developer at TCS",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      mutualConnections: 18,
      college: "NIT Delhi",
      skills: ["React", "Node.js", "MongoDB"]
    },
    {
      id: "5",
      name: "Deepika Reddy",
      title: "Data Analyst at Infosys",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=150&h=150&fit=crop&crop=face",
      mutualConnections: 22,
      college: "BITS Pilani",
      skills: ["Python", "SQL", "Tableau"]
    },
    {
      id: "6",
      name: "Rohit Kumar",
      title: "Product Manager at Flipkart",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      mutualConnections: 14,
      college: "IIM Bangalore",
      skills: ["Product Strategy", "Analytics", "Leadership"]
    }
  ];

  const myConnections = [
    {
      id: "c1",
      name: "Sarah Patel",
      title: "Senior Developer at Google",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      connectedDate: "Connected 2 months ago",
      lastActivity: "Posted about React 18"
    },
    {
      id: "c2",
      name: "Michael Singh",
      title: "UX Designer at Microsoft",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      connectedDate: "Connected 1 month ago",
      lastActivity: "Shared design principles"
    }
  ];

  const companies = [
    {
      id: "comp1",
      name: "Google India",
      logo: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=150&h=150&fit=crop",
      followers: "2.3M followers",
      industry: "Technology",
      location: "Multiple locations",
      openings: 45
    },
    {
      id: "comp2",
      name: "Flipkart",
      logo: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=150&h=150&fit=crop",
      followers: "1.8M followers",
      industry: "E-commerce",
      location: "Bangalore, India",
      openings: 38
    },
    {
      id: "comp3",
      name: "Zomato",
      logo: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=150&h=150&fit=crop",
      followers: "892K followers",
      industry: "Food Tech",
      location: "Delhi, India",
      openings: 22
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50/30 to-pink-50/30">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            My Network
          </h1>
          <p className="text-gray-600">
            Connect with students, professionals, and companies in your field
          </p>
        </div>

        {/* Search */}
        <Card className="p-4 mb-6 shadow-lg border-0 bg-white/90 backdrop-blur-sm">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
            <Input
              type="text"
              placeholder="Search for people, companies, or skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-4 shadow-lg border-0 bg-white/90 backdrop-blur-sm">
              <h3 className="font-semibold text-gray-900 mb-4">Network Stats</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Connections</span>
                  <span className="font-semibold text-purple-600">247</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Profile views</span>
                  <span className="font-semibold text-purple-600">1,432</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Companies</span>
                  <span className="font-semibold text-purple-600">15</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t">
                <h4 className="font-medium text-gray-900 mb-3">Quick Actions</h4>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <UserPlus className="h-4 w-4 mr-2" />
                    Import Contacts
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Find Alumni
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="space-y-6">
              {/* Navigation Tabs */}
              <div className="flex space-x-1 bg-white/80 backdrop-blur-sm p-1 rounded-lg shadow-sm">
                <button
                  onClick={() => setActiveTab("suggestions")}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    activeTab === "suggestions" 
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white" 
                      : "text-gray-600 hover:text-purple-600"
                  }`}
                >
                  Suggestions
                </button>
                <button
                  onClick={() => setActiveTab("connections")}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    activeTab === "connections" 
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white" 
                      : "text-gray-600 hover:text-purple-600"
                  }`}
                >
                  My Connections
                </button>
                <button
                  onClick={() => setActiveTab("companies")}
                  className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                    activeTab === "companies" 
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white" 
                      : "text-gray-600 hover:text-purple-600"
                  }`}
                >
                  Companies
                </button>
              </div>

              {/* Suggestions Tab */}
              {activeTab === "suggestions" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {suggestions.map((person) => (
                    <Card key={person.id} className="p-6 shadow-lg border-0 bg-white/90 backdrop-blur-sm hover:shadow-xl transition-shadow">
                      <div className="text-center">
                        <img
                          src={person.avatar}
                          alt={person.name}
                          className="h-16 w-16 rounded-full mx-auto mb-4"
                        />
                        <h3 className="font-semibold text-gray-900 mb-1">{person.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{person.title}</p>
                        {person.college && (
                          <div className="flex items-center justify-center text-xs text-purple-600 mb-2">
                            <GraduationCap className="h-3 w-3 mr-1" />
                            {person.college}
                          </div>
                        )}
                        <p className="text-xs text-gray-500 mb-4">
                          {person.mutualConnections} mutual connections
                        </p>
                        
                        {person.skills && (
                          <div className="flex flex-wrap justify-center gap-1 mb-4">
                            {person.skills.slice(0, 3).map((skill, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        )}
                        
                        <div className="flex space-x-2">
                          <Button size="sm" className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                            <UserPlus className="h-3 w-3 mr-1" />
                            Connect
                          </Button>
                          <Button size="sm" variant="outline" className="border-purple-200 text-purple-600 hover:bg-purple-50">
                            <MessageCircle className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              )}

              {/* Connections Tab */}
              {activeTab === "connections" && (
                <div className="space-y-4">
                  {myConnections.map((connection) => (
                    <Card key={connection.id} className="p-4 shadow-lg border-0 bg-white/90 backdrop-blur-sm">
                      <div className="flex items-center space-x-4">
                        <img
                          src={connection.avatar}
                          alt={connection.name}
                          className="h-12 w-12 rounded-full"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{connection.name}</h3>
                          <p className="text-sm text-gray-600">{connection.title}</p>
                          <p className="text-xs text-gray-500">{connection.connectedDate}</p>
                          <p className="text-xs text-purple-600">{connection.lastActivity}</p>
                        </div>
                        <Button size="sm" variant="outline">
                          <MessageCircle className="h-4 w-4 mr-1" />
                          Message
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}

              {/* Companies Tab */}
              {activeTab === "companies" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {companies.map((company) => (
                    <Card key={company.id} className="p-6 shadow-lg border-0 bg-white/90 backdrop-blur-sm hover:shadow-xl transition-shadow">
                      <div className="text-center">
                        <img
                          src={company.logo}
                          alt={company.name}
                          className="h-16 w-16 rounded-lg mx-auto mb-4 object-cover"
                        />
                        <h3 className="font-semibold text-gray-900 mb-1">{company.name}</h3>
                        <p className="text-sm text-gray-600 mb-2">{company.followers}</p>
                        
                        <div className="space-y-1 text-xs text-gray-500 mb-4">
                          <div className="flex items-center justify-center">
                            <Building2 className="h-3 w-3 mr-1" />
                            {company.industry}
                          </div>
                          <div className="flex items-center justify-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            {company.location}
                          </div>
                        </div>
                        
                        <Badge className="bg-green-100 text-green-800 mb-4">
                          {company.openings} open internships
                        </Badge>
                        
                        <Button size="sm" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                          Follow Company
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NetworkPage;