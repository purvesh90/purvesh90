import React, { useState } from "react";
import Header from "../components/Header";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { useAuth } from "../context/AuthContext";
import { 
  MapPin, 
  GraduationCap, 
  Building2, 
  Calendar, 
  Edit3, 
  Plus,
  ExternalLink,
  Award,
  Users,
  Eye,
  MessageCircle,
  Share,
  Bookmark
} from "lucide-react";

const ProfilePage = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("about");

  const skills = ["React", "JavaScript", "Node.js", "Python", "MongoDB", "Git", "CSS", "HTML"];
  const experiences = [
    {
      id: "1",
      title: "Software Development Intern",
      company: "Tech StartUp Inc.",
      duration: "Jun 2023 - Aug 2023",
      description: "Developed responsive web applications using React and Node.js. Collaborated with a team of 5 developers on e-commerce platform features."
    }
  ];

  const projects = [
    {
      id: "1",
      title: "E-commerce Web App",
      description: "A full-stack e-commerce platform built with React, Node.js, and MongoDB",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      link: "https://github.com/example",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=300&h=200&fit=crop"
    },
    {
      id: "2",
      title: "Task Management App",
      description: "A collaborative task management application with real-time updates",
      technologies: ["React", "Socket.io", "PostgreSQL"],
      link: "https://github.com/example",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=300&h=200&fit=crop"
    }
  ];

  const activities = [
    {
      id: "1",
      type: "post",
      title: "Shared insights about React internship experience",
      time: "2 days ago",
      engagement: { likes: 45, comments: 12, shares: 3 }
    },
    {
      id: "2",
      type: "connection",
      title: "Connected with 3 new professionals in tech industry",
      time: "1 week ago",
      engagement: null
    },
    {
      id: "3",
      type: "skill",
      title: "Completed Advanced JavaScript course",
      time: "2 weeks ago",
      engagement: null
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50/30 to-pink-50/30">
      <Header />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Profile Header */}
        <Card className="mb-6 overflow-hidden shadow-lg border-0 bg-white/90 backdrop-blur-sm">
          <div 
            className="h-32 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400"
            style={{
              backgroundImage: `linear-gradient(135deg, rgba(147, 51, 234, 0.9) 0%, rgba(236, 72, 153, 0.9) 50%, rgba(251, 146, 60, 0.9) 100%), url(${user?.backgroundImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          />
          
          <div className="px-6 pb-6">
            <div className="relative -mt-16 mb-4">
              <img
                src={user?.avatar}
                alt={user?.name}
                className="h-32 w-32 rounded-full border-4 border-white shadow-lg"
              />
              <Button
                size="sm"
                variant="outline"
                className="absolute bottom-2 right-2 rounded-full bg-white"
              >
                <Edit3 className="h-4 w-4" />
              </Button>
            </div>
            
            <div className="flex flex-col md:flex-row md:items-start md:justify-between">
              <div className="mb-4 md:mb-0">
                <div className="flex items-center space-x-2 mb-2">
                  <h1 className="text-3xl font-bold text-gray-900">{user?.name}</h1>
                  <Button size="sm" variant="ghost">
                    <Edit3 className="h-4 w-4" />
                  </Button>
                </div>
                
                <p className="text-lg text-gray-700 mb-2">{user?.title}</p>
                
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <GraduationCap className="h-4 w-4 mr-1" />
                    {user?.company}
                  </div>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    {user?.location}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {user?.connections} connections
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skills.slice(0, 5).map((skill, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {skill}
                    </Badge>
                  ))}
                  <Badge variant="outline" className="text-xs text-purple-600">
                    +{skills.length - 5} more
                  </Badge>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-2">
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                  <MessageCircle className="h-4 w-4 mr-2" />
                  Message
                </Button>
                <Button variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Follow
                </Button>
                <Button variant="outline">
                  <Share className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Stats */}
            <Card className="p-4 shadow-lg border-0 bg-white/90 backdrop-blur-sm">
              <h3 className="font-semibold text-gray-900 mb-4">Profile Analytics</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Eye className="h-4 w-4 text-gray-500 mr-2" />
                    <span className="text-sm text-gray-600">Profile views</span>
                  </div>
                  <span className="font-semibold text-purple-600">{user?.followers}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <MessageCircle className="h-4 w-4 text-gray-500 mr-2" />
                    <span className="text-sm text-gray-600">Post impressions</span>
                  </div>
                  <span className="font-semibold text-purple-600">2,847</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Users className="h-4 w-4 text-gray-500 mr-2" />
                    <span className="text-sm text-gray-600">Search appearances</span>
                  </div>
                  <span className="font-semibold text-purple-600">156</span>
                </div>
              </div>
            </Card>

            {/* Skills */}
            <Card className="p-4 shadow-lg border-0 bg-white/90 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Skills</h3>
                <Button size="sm" variant="ghost">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => (
                  <Badge key={index} variant="secondary" className="hover:bg-purple-100">
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>

            {/* Recent Activity */}
            <Card className="p-4 shadow-lg border-0 bg-white/90 backdrop-blur-sm">
              <h3 className="font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {activities.map((activity) => (
                  <div key={activity.id} className="text-sm">
                    <p className="text-gray-900">{activity.title}</p>
                    <p className="text-gray-500 text-xs mt-1">{activity.time}</p>
                    {activity.engagement && (
                      <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                        <span>{activity.engagement.likes} likes</span>
                        <span>{activity.engagement.comments} comments</span>
                        <span>{activity.engagement.shares} shares</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                <TabsList className="grid w-full grid-cols-4 p-1 m-6 mb-0">
                  <TabsTrigger value="about">About</TabsTrigger>
                  <TabsTrigger value="experience">Experience</TabsTrigger>
                  <TabsTrigger value="projects">Projects</TabsTrigger>
                  <TabsTrigger value="posts">Posts</TabsTrigger>
                </TabsList>

                <div className="p-6">
                  <TabsContent value="about" className="space-y-6">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold">About</h3>
                        <Button size="sm" variant="ghost">
                          <Edit3 className="h-4 w-4" />
                        </Button>
                      </div>
                      <p className="text-gray-700 leading-relaxed">
                        Passionate Computer Science student at IIT Delhi with a strong interest in web development 
                        and software engineering. Experienced in building full-stack applications using modern 
                        technologies like React, Node.js, and MongoDB. Always eager to learn new technologies 
                        and contribute to innovative projects.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold mb-4">Education</h3>
                      <div className="space-y-4">
                        <div className="flex items-start space-x-4">
                          <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center">
                            <GraduationCap className="h-6 w-6 text-purple-600" />
                          </div>
                          <div>
                            <h4 className="font-medium">Bachelor of Technology - Computer Science</h4>
                            <p className="text-gray-600">Indian Institute of Technology Delhi</p>
                            <p className="text-sm text-gray-500">2021 - 2025 • Delhi, India</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="experience" className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">Experience</h3>
                      <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Experience
                      </Button>
                    </div>
                    
                    {experiences.length === 0 ? (
                      <div className="text-center py-8">
                        <Building2 className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                        <h4 className="text-lg font-medium text-gray-900 mb-2">No experience added yet</h4>
                        <p className="text-gray-500 mb-4">Add your internships and work experience to showcase your background</p>
                        <Button className="bg-gradient-to-r from-purple-600 to-pink-600">
                          Add Experience
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        {experiences.map((exp) => (
                          <div key={exp.id} className="flex items-start space-x-4 p-4 border rounded-lg">
                            <div className="h-12 w-12 bg-gray-100 rounded-lg flex items-center justify-center">
                              <Building2 className="h-6 w-6 text-gray-600" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h4 className="font-medium">{exp.title}</h4>
                                <Button size="sm" variant="ghost">
                                  <Edit3 className="h-4 w-4" />
                                </Button>
                              </div>
                              <p className="text-gray-600">{exp.company}</p>
                              <p className="text-sm text-gray-500 mb-2">{exp.duration}</p>
                              <p className="text-gray-700">{exp.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="projects" className="space-y-6">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">Projects</h3>
                      <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Project
                      </Button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {projects.map((project) => (
                        <Card key={project.id} className="p-4 border hover:shadow-md transition-shadow">
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-32 object-cover rounded-lg mb-4"
                          />
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium">{project.title}</h4>
                            <Button size="sm" variant="ghost">
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">{project.description}</p>
                          <div className="flex flex-wrap gap-1">
                            {project.technologies.map((tech, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="posts" className="space-y-6">
                    <div className="text-center py-8">
                      <MessageCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                      <h4 className="text-lg font-medium text-gray-900 mb-2">No posts yet</h4>
                      <p className="text-gray-500 mb-4">Share your thoughts and experiences with your network</p>
                      <Button className="bg-gradient-to-r from-purple-600 to-pink-600">
                        Create Post
                      </Button>
                    </div>
                  </TabsContent>
                </div>
              </Tabs>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;