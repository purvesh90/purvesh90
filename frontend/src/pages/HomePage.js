import React from "react";
import Header from "../components/Header";
import LeftSidebar from "../components/LeftSidebar";
import MainFeed from "../components/MainFeed";
import RightSidebar from "../components/RightSidebar";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mx-auto mb-4"></div>
          <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            iw
          </div>
          <p className="text-gray-600">Loading Internwala...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50/30 to-pink-50/30">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6">
          {/* Left Sidebar - Hidden on mobile, shown on desktop */}
          <div className="hidden lg:block lg:col-span-3">
            <LeftSidebar user={user} />
          </div>
          
          {/* Main Feed - Full width on mobile, center column on desktop */}
          <div className="lg:col-span-6">
            <MainFeed />
          </div>
          
          {/* Right Sidebar - Hidden on mobile and tablet, shown on desktop */}
          <div className="hidden lg:block lg:col-span-3">
            <RightSidebar />
          </div>
        </div>

        {/* Mobile-only bottom navigation for quick access to sidebars */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-40">
          <div className="grid grid-cols-4 px-4 py-2">
            <button 
              onClick={() => window.location.href = '/'}
              className="flex flex-col items-center py-2 text-xs text-gray-600 hover:text-purple-600"
            >
              <div className="h-6 w-6 bg-purple-100 rounded-full flex items-center justify-center mb-1">
                <span className="text-purple-600 text-xs font-bold">H</span>
              </div>
              <span>Home</span>
            </button>
            <button 
              onClick={() => window.location.href = '/network'}
              className="flex flex-col items-center py-2 text-xs text-gray-600 hover:text-purple-600"
            >
              <div className="h-6 w-6 bg-purple-100 rounded-full flex items-center justify-center mb-1">
                <span className="text-purple-600 text-xs font-bold">N</span>
              </div>
              <span>Network</span>
            </button>
            <button 
              onClick={() => window.location.href = '/internships'}
              className="flex flex-col items-center py-2 text-xs text-gray-600 hover:text-purple-600"
            >
              <div className="h-6 w-6 bg-purple-100 rounded-full flex items-center justify-center mb-1">
                <span className="text-purple-600 text-xs font-bold">I</span>
              </div>
              <span>Internships</span>
            </button>
            <button 
              onClick={() => window.location.href = '/skills'}
              className="flex flex-col items-center py-2 text-xs text-gray-600 hover:text-purple-600"
            >
              <div className="h-6 w-6 bg-purple-100 rounded-full flex items-center justify-center mb-1">
                <span className="text-purple-600 text-xs font-bold">S</span>
              </div>
              <span>Skills</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;