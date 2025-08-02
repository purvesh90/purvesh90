import React, { useState } from "react";
import { Search, MessageCircle, Bell, Home, Users, Briefcase, User, Grid3X3, ChevronDown, Menu, X } from "lucide-react";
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

import React, { useState } from "react";
import { Search, MessageCircle, Bell, Home, Users, Briefcase, User, Grid3X3, ChevronDown, Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useNavigate, useLocation } from "react-router-dom";
import AuthModal from "./AuthModal";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

const Header = () => {
  const { user, logout, login } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navigationItems = [
    { icon: Home, label: "Home", path: "/", active: location.pathname === "/" },
    { icon: Users, label: "Network", path: "/network", active: location.pathname === "/network" },
    { icon: Briefcase, label: "Internships", path: "/internships", active: location.pathname === "/internships" },
    { icon: MessageCircle, label: "Messages", path: "/messages", active: location.pathname === "/messages" },
    { icon: Bell, label: "Notifications", path: "/notifications", active: location.pathname === "/notifications" },
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  const handleLogin = (userData) => {
    login(userData);
    setAuthModalOpen(false);
  };

  if (!user) {
    return (
      <>
        <header className="bg-white shadow-lg border-b sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-14 lg:h-16">
              <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                iw
              </div>
              <div className="flex items-center space-x-4">
                <Button 
                  variant="outline" 
                  onClick={() => setAuthModalOpen(true)}
                  className="border-purple-200 text-purple-600 hover:bg-purple-50"
                >
                  Sign In
                </Button>
                <Button 
                  onClick={() => setAuthModalOpen(true)}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  Join Now
                </Button>
              </div>
            </div>
          </div>
        </header>
        
        <AuthModal 
          isOpen={authModalOpen} 
          onClose={() => setAuthModalOpen(false)}
          onLogin={handleLogin}
        />
      </>
    );
  }

  return (
    <header className="bg-white shadow-lg border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 lg:h-16">
          {/* Left section - Logo and Search */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              iw
            </div>
            <div className="hidden sm:block relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input
                type="text"
                placeholder="Search internships, companies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-48 lg:w-64 bg-purple-50 border-0 focus:bg-white focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item, index) => (
              <button
                key={index}
                onClick={() => handleNavigation(item.path)}
                className={`flex flex-col items-center p-2 px-3 text-xs hover:text-purple-600 transition-colors rounded-lg ${
                  item.active 
                    ? "text-purple-600 bg-purple-50 border-b-2 border-purple-600" 
                    : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <item.icon className="h-5 w-5 mb-1" />
                <span className="hidden xl:block">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Right section - Profile and Mobile Menu */}
          <div className="flex items-center space-x-2 lg:space-x-4">
            {/* Mobile Search Icon */}
            <Button variant="ghost" size="sm" className="sm:hidden text-gray-600">
              <Search className="h-5 w-5" />
            </Button>

            {/* Desktop Profile Dropdown */}
            <div className="hidden lg:block">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2 p-2">
                    <img
                      src={user?.avatar}
                      alt={user?.name}
                      className="h-6 w-6 rounded-full"
                    />
                    <div className="hidden xl:flex flex-col items-start">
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
            </div>

            <div className="hidden lg:block border-l pl-4">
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
                  <DropdownMenuItem>Internwala Learning</DropdownMenuItem>
                  <DropdownMenuItem>Post Internship</DropdownMenuItem>
                  <DropdownMenuItem>Company Pages</DropdownMenuItem>
                  <DropdownMenuItem>Advertise</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t bg-white">
            <div className="py-2">
              {/* Mobile Search */}
              <div className="px-4 py-2 sm:hidden">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                  <Input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 w-full bg-purple-50 border-0 focus:bg-white focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>

              {/* Mobile Navigation */}
              <div className="grid grid-cols-5 gap-1 px-4 py-2">
                {navigationItems.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => handleNavigation(item.path)}
                    className={`flex flex-col items-center py-2 text-xs hover:text-purple-600 transition-colors rounded-lg ${
                      item.active 
                        ? "text-purple-600 bg-purple-50" 
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <item.icon className="h-5 w-5 mb-1" />
                    <span className="text-xs">{item.label}</span>
                  </button>
                ))}
              </div>

              {/* Mobile Profile */}
              <div className="border-t px-4 py-3">
                <div className="flex items-center space-x-3">
                  <img
                    src={user?.avatar}
                    alt={user?.name}
                    className="h-10 w-10 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-gray-900">{user?.name}</div>
                    <div className="text-sm text-gray-500">{user?.title}</div>
                  </div>
                </div>
                <div className="mt-3 space-y-2">
                  <button className="block w-full text-left px-2 py-1 text-sm text-gray-700 hover:bg-gray-50 rounded">
                    View Profile
                  </button>
                  <button className="block w-full text-left px-2 py-1 text-sm text-gray-700 hover:bg-gray-50 rounded">
                    Settings & Privacy
                  </button>
                  <button 
                    onClick={logout}
                    className="block w-full text-left px-2 py-1 text-sm text-red-600 hover:bg-red-50 rounded"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;