import React from "react";
import Header from "../components/Header";
import SkillsRoadmap from "../components/SkillsRoadmap";

const SkillsPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50/30 to-pink-50/30">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Skills & Roadmaps
          </h1>
          <p className="text-gray-600">
            Discover trending skills and follow structured learning paths to boost your career
          </p>
        </div>
        <SkillsRoadmap />
      </div>
    </div>
  );
};

export default SkillsPage;