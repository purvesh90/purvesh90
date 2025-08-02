import React, { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Code, 
  Database, 
  Palette, 
  TrendingUp, 
  CheckCircle, 
  Circle, 
  Clock,
  Star,
  Target,
  BookOpen,
  PlayCircle,
  Award,
  Users,
  Zap
} from "lucide-react";

const SkillsRoadmap = () => {
  const [selectedTrack, setSelectedTrack] = useState("frontend");
  const [completedSkills, setCompletedSkills] = useState(["HTML", "CSS", "JavaScript"]);

  const trendingSkills = [
    { name: "React", demand: 95, growth: "+25%", icon: Code, color: "bg-blue-500" },
    { name: "Node.js", demand: 88, growth: "+30%", icon: Database, color: "bg-green-500" },
    { name: "Python", demand: 92, growth: "+40%", icon: Code, color: "bg-yellow-500" },
    { name: "Machine Learning", demand: 85, growth: "+50%", icon: TrendingUp, color: "bg-purple-500" },
    { name: "UI/UX Design", demand: 78, growth: "+20%", icon: Palette, color: "bg-pink-500" },
    { name: "Data Science", demand: 82, growth: "+45%", icon: TrendingUp, color: "bg-indigo-500" },
    { name: "AWS", demand: 80, growth: "+35%", icon: Database, color: "bg-orange-500" },
    { name: "Flutter", demand: 70, growth: "+60%", icon: Code, color: "bg-cyan-500" }
  ];

  const learningTracks = {
    frontend: {
      title: "Frontend Development",
      icon: Code,
      description: "Master modern web development with React, TypeScript, and more",
      duration: "4-6 months",
      difficulty: "Beginner to Advanced",
      skills: [
        {
          category: "Fundamentals",
          skills: [
            { name: "HTML5", status: "completed", time: "2 weeks", resources: 15 },
            { name: "CSS3", status: "completed", time: "3 weeks", resources: 20 },
            { name: "JavaScript", status: "completed", time: "6 weeks", resources: 30 },
            { name: "Responsive Design", status: "in-progress", time: "2 weeks", resources: 18 }
          ]
        },
        {
          category: "Frameworks",
          skills: [
            { name: "React", status: "pending", time: "8 weeks", resources: 25 },
            { name: "TypeScript", status: "pending", time: "4 weeks", resources: 22 },
            { name: "Next.js", status: "pending", time: "6 weeks", resources: 20 },
            { name: "State Management", status: "pending", time: "3 weeks", resources: 15 }
          ]
        },
        {
          category: "Tools & Testing",
          skills: [
            { name: "Git & GitHub", status: "pending", time: "2 weeks", resources: 12 },
            { name: "Webpack", status: "pending", time: "3 weeks", resources: 18 },
            { name: "Jest & Testing", status: "pending", time: "4 weeks", resources: 16 },
            { name: "Performance Optimization", status: "pending", time: "3 weeks", resources: 14 }
          ]
        }
      ]
    },
    backend: {
      title: "Backend Development",
      icon: Database,
      description: "Build scalable server-side applications with Node.js and databases",
      duration: "5-7 months",
      difficulty: "Intermediate",
      skills: [
        {
          category: "Server Technologies",
          skills: [
            { name: "Node.js", status: "pending", time: "6 weeks", resources: 28 },
            { name: "Express.js", status: "pending", time: "4 weeks", resources: 22 },
            { name: "REST APIs", status: "pending", time: "5 weeks", resources: 25 },
            { name: "GraphQL", status: "pending", time: "4 weeks", resources: 20 }
          ]
        },
        {
          category: "Databases",
          skills: [
            { name: "MongoDB", status: "pending", time: "5 weeks", resources: 24 },
            { name: "PostgreSQL", status: "pending", time: "6 weeks", resources: 26 },
            { name: "Redis", status: "pending", time: "3 weeks", resources: 18 },
            { name: "Database Design", status: "pending", time: "4 weeks", resources: 20 }
          ]
        }
      ]
    },
    design: {
      title: "UI/UX Design",
      icon: Palette,
      description: "Create beautiful and user-friendly interfaces",
      duration: "3-5 months",
      difficulty: "Beginner to Intermediate",
      skills: [
        {
          category: "Design Principles",
          skills: [
            { name: "Design Thinking", status: "pending", time: "3 weeks", resources: 20 },
            { name: "Color Theory", status: "pending", time: "2 weeks", resources: 15 },
            { name: "Typography", status: "pending", time: "2 weeks", resources: 18 },
            { name: "Layout & Composition", status: "pending", time: "3 weeks", resources: 22 }
          ]
        },
        {
          category: "Tools",
          skills: [
            { name: "Figma", status: "pending", time: "4 weeks", resources: 25 },
            { name: "Adobe XD", status: "pending", time: "3 weeks", resources: 20 },
            { name: "Prototyping", status: "pending", time: "4 weeks", resources: 24 },
            { name: "User Research", status: "pending", time: "5 weeks", resources: 28 }
          ]
        }
      ]
    },
    data: {
      title: "Data Science",
      icon: TrendingUp,
      description: "Analyze data and build ML models to solve real-world problems",
      duration: "6-8 months",
      difficulty: "Intermediate to Advanced",
      skills: [
        {
          category: "Programming",
          skills: [
            { name: "Python", status: "pending", time: "6 weeks", resources: 30 },
            { name: "R", status: "pending", time: "4 weeks", resources: 22 },
            { name: "SQL", status: "pending", time: "4 weeks", resources: 25 },
            { name: "Statistics", status: "pending", time: "8 weeks", resources: 35 }
          ]
        },
        {
          category: "Machine Learning",
          skills: [
            { name: "Pandas & NumPy", status: "pending", time: "5 weeks", resources: 28 },
            { name: "Scikit-learn", status: "pending", time: "6 weeks", resources: 30 },
            { name: "Deep Learning", status: "pending", time: "8 weeks", resources: 40 },
            { name: "Model Deployment", status: "pending", time: "4 weeks", resources: 25 }
          ]
        }
      ]
    }
  };

  const toggleSkillCompletion = (skillName) => {
    setCompletedSkills(prev => 
      prev.includes(skillName) 
        ? prev.filter(s => s !== skillName)
        : [...prev, skillName]
    );
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "completed": return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "in-progress": return <Clock className="h-4 w-4 text-yellow-500" />;
      default: return <Circle className="h-4 w-4 text-gray-400" />;
    }
  };

  const getProgressPercentage = (track) => {
    const allSkills = track.skills.flatMap(category => category.skills);
    const completedCount = allSkills.filter(skill => skill.status === "completed").length;
    return Math.round((completedCount / allSkills.length) * 100);
  };

  return (
    <div className="space-y-6">
      {/* Trending Skills */}
      <Card className="p-6 shadow-lg border-0 bg-gradient-to-br from-purple-50 to-pink-50">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Zap className="h-6 w-6 text-purple-600" />
            <h2 className="text-xl font-bold text-gray-900">Trending Skills 2024</h2>
          </div>
          <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">Hot 🔥</Badge>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {trendingSkills.slice(0, 8).map((skill, index) => (
            <Card key={skill.name} className="p-4 hover:shadow-md transition-shadow bg-white/80 backdrop-blur-sm">
              <div className="flex items-start justify-between mb-2">
                <div className={`p-2 rounded-lg ${skill.color}/10`}>
                  <skill.icon className={`h-4 w-4 text-white`} style={{color: skill.color.replace('bg-', '#').replace('-500', '')}} />
                </div>
                <Badge variant="secondary" className="text-xs">{skill.growth}</Badge>
              </div>
              <h3 className="font-semibold text-sm mb-2">{skill.name}</h3>
              <div className="space-y-1">
                <div className="flex justify-between text-xs text-gray-600">
                  <span>Demand</span>
                  <span>{skill.demand}%</span>
                </div>
                <Progress value={skill.demand} className="h-1" />
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {/* Learning Roadmaps */}
      <Card className="p-6 shadow-lg border-0 bg-white/90 backdrop-blur-sm">
        <div className="flex items-center space-x-2 mb-6">
          <Target className="h-6 w-6 text-purple-600" />
          <h2 className="text-xl font-bold text-gray-900">Learning Roadmaps</h2>
        </div>

        <Tabs value={selectedTrack} onValueChange={setSelectedTrack}>
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 mb-6">
            {Object.entries(learningTracks).map(([key, track]) => (
              <TabsTrigger key={key} value={key} className="flex items-center space-x-2">
                <track.icon className="h-4 w-4" />
                <span className="hidden sm:inline">{track.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(learningTracks).map(([key, track]) => (
            <TabsContent key={key} value={key}>
              <div className="space-y-6">
                {/* Track Header */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 p-6 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{track.title}</h3>
                    <p className="text-gray-600 mb-3">{track.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4 text-purple-600" />
                        <span>{track.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-purple-600" />
                        <span>{track.difficulty}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-1">
                      {getProgressPercentage(track)}%
                    </div>
                    <div className="text-sm text-gray-600">Complete</div>
                    <Progress value={getProgressPercentage(track)} className="w-24 mt-2" />
                  </div>
                </div>

                {/* Skills Categories */}
                <div className="space-y-6">
                  {track.skills.map((category, categoryIndex) => (
                    <div key={categoryIndex}>
                      <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                        <BookOpen className="h-5 w-5 mr-2 text-purple-600" />
                        {category.category}
                      </h4>
                      
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {category.skills.map((skill, skillIndex) => (
                          <Card 
                            key={skillIndex} 
                            className={`p-4 transition-all cursor-pointer hover:shadow-md ${
                              skill.status === "completed" ? "border-green-200 bg-green-50/50" :
                              skill.status === "in-progress" ? "border-yellow-200 bg-yellow-50/50" :
                              "border-gray-200 hover:border-purple-200"
                            }`}
                            onClick={() => toggleSkillCompletion(skill.name)}
                          >
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center space-x-3">
                                {getStatusIcon(skill.status)}
                                <div>
                                  <h5 className="font-medium text-gray-900">{skill.name}</h5>
                                  <div className="flex items-center space-x-4 text-xs text-gray-500 mt-1">
                                    <div className="flex items-center space-x-1">
                                      <Clock className="h-3 w-3" />
                                      <span>{skill.time}</span>
                                    </div>
                                    <div className="flex items-center space-x-1">
                                      <PlayCircle className="h-3 w-3" />
                                      <span>{skill.resources} resources</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              <Button size="sm" variant="outline" className="text-xs">
                                Start
                              </Button>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Track Actions */}
                <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t">
                  <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                    <PlayCircle className="h-4 w-4 mr-2" />
                    Start Learning Path
                  </Button>
                  <Button variant="outline">
                    <Users className="h-4 w-4 mr-2" />
                    Join Community
                  </Button>
                  <Button variant="outline">
                    <Award className="h-4 w-4 mr-2" />
                    View Certificate
                  </Button>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Card>
    </div>
  );
};

export default SkillsRoadmap;