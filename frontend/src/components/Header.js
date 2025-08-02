import React, { useState } from "react";
import { Search, MessageCircle, Bell, Home, Users, Briefcase, User, Grid3X3, ChevronDown } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

const Header = () => {
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");

  const navigationItems = [
    { icon: Home, label: "Home", active: true },
    { icon: Users, label: "My Network" },
    { icon: Briefcase, label: "Jobs" },
    { icon: MessageCircle, label: "Messaging" },
    { icon: Bell, label: "Notifications" },
  ];

  return (
    <header className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Left section - Logo and Search */}
          <div className="flex items-center space-x-4">
            <div className="text-2xl font-bold text-blue-600">in</div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-64 bg-blue-50 border-0 focus:bg-white"
              />
            </div>
          </div>

          {/* Center section - Navigation */}
          <nav className="flex items-center space-x-1">
            {navigationItems.map((item, index) => (
              <button
                key={index}
                className={`flex flex-col items-center p-2 text-xs hover:text-blue-600 transition-colors ${
                  item.active ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-600"
                }`}
              >
                <item.icon className="h-5 w-5 mb-1" />
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Right section - Profile */}
          <div className="flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-2 p-2">
                  <img
                    src={user?.avatar}
                    alt={user?.name}
                    className="h-6 w-6 rounded-full"
                  />
                  <div className="flex flex-col items-start">
                    <span className="text-xs text-gray-600">Me</span>
                    <ChevronDown className="h-3 w-3 text-gray-500" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem>
                  <div className="flex items-center space-x-3">
                    <img
                      src={user?.avatar}
                      alt={user?.name}
                      className="h-12 w-12 rounded-full"
                    />
                    <div>
                      <div className="font-medium">{user?.name}</div>
                      <div className="text-sm text-gray-500">{user?.title}</div>
                    </div>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>View Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings & Privacy</DropdownMenuItem>
                <DropdownMenuItem>Help</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={logout} className="text-red-600">
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <div className="border-l pl-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex flex-col items-center p-2">
                    <Grid3X3 className="h-5 w-5 mb-1" />
                    <div className="flex items-center">
                      <span className="text-xs text-gray-600">Work</span>
                      <ChevronDown className="h-3 w-3 text-gray-500 ml-1" />
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>LinkedIn Learning</DropdownMenuItem>
                  <DropdownMenuItem>Advertise</DropdownMenuItem>
                  <DropdownMenuItem>Post a Job</DropdownMenuItem>
                  <DropdownMenuItem>Sales Navigator</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;