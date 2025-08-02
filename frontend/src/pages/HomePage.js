import React from "react";
import Header from "../components/Header";
import LeftSidebar from "../components/LeftSidebar";
import MainFeed from "../components/MainFeed";
import RightSidebar from "../components/RightSidebar";
import { useAuth } from "../context/AuthContext";

const HomePage = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-3">
            <LeftSidebar user={user} />
          </div>
          <div className="col-span-6">
            <MainFeed />
          </div>
          <div className="col-span-3">
            <RightSidebar />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;