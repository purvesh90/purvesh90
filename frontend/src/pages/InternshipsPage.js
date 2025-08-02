import React, { useState } from "react";
import Header from "../components/Header";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { 
  Search, 
  MapPin, 
  Clock, 
  Briefcase, 
  DollarSign, 
  Building2, 
  Filter,
  Bookmark,
  ExternalLink,
  Users,
  Calendar
} from "lucide-react";

const InternshipsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [savedJobs, setSavedJobs] = useState([]);

  const internships = [
    {
      id: "1",
      title: "Full Stack Developer Intern",
      company: "Google India",
      logo: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=100&h=100&fit=crop",
      location: "Bangalore, India",
      type: "Remote",
      duration: "3 months",
      stipend: "₹50,000/month",
      postedDate: "2 days ago",
      applicants: 234,
      requirements: ["React", "Node.js", "MongoDB", "JavaScript"],
      description: "Work on exciting projects with our engineering team to build scalable web applications.",
      applyBy: "March 15, 2024"
    },
    {
      id: "2",
      title: "Product Management Intern",
      company: "Flipkart",
      logo: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=100&h=100&fit=crop",
      location: "Bangalore, India",
      type: "Hybrid",
      duration: "6 months",
      stipend: "₹45,000/month",
      postedDate: "1 week ago",
      applicants: 189,
      requirements: ["Analytics", "Product Strategy", "SQL", "Excel"],
      description: "Join our product team to analyze user behavior and drive product decisions.",
      applyBy: "March 20, 2024"
    },
    {
      id: "3",
      title: "UI/UX Design Intern",
      company: "Swiggy",
      logo: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=100&h=100&fit=crop",
      location: "Delhi, India",
      type: "On-site",
      duration: "4 months",
      stipend: "₹35,000/month",
      postedDate: "3 days ago",
      applicants: 156,
      requirements: ["Figma", "Adobe XD", "User Research", "Prototyping"],
      description: "Design intuitive user experiences for millions of food delivery customers.",
      applyBy: "March 18, 2024"
    },
    {
      id: "4",
      title: "Data Science Intern",
      company: "Zomato",
      logo: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=100&h=100&fit=crop",
      location: "Gurgaon, India",
      type: "Remote",
      duration: "5 months",
      stipend: "₹55,000/month",
      postedDate: "1 day ago",
      applicants: 298,
      requirements: ["Python", "Machine Learning", "SQL", "Pandas"],
      description: "Build ML models to optimize food delivery and customer recommendations.",
      applyBy: "March 25, 2024"
    },
    {
      id: "5",
      title: "Marketing Intern",
      company: "BYJU'S",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop",
      location: "Mumbai, India",
      type: "Hybrid",
      duration: "3 months",
      stipend: "₹30,000/month",
      postedDate: "5 days ago",
      applicants: 145,
      requirements: ["Digital Marketing", "Content Creation", "Social Media", "Analytics"],
      description: "Drive user acquisition and engagement for our educational platform.",
      applyBy: "March 22, 2024"
    },
    {
      id: "6",
      title: "Software Engineering Intern",
      company: "Microsoft India",
      logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=100&h=100&fit=crop",
      location: "Hyderabad, India",
      type: "On-site",
      duration: "4 months",
      stipend: "₹60,000/month",
      postedDate: "1 week ago",
      applicants: 412,
      requirements: ["C#", ".NET", "Azure", "JavaScript"],
      description: "Contribute to Microsoft products used by millions worldwide.",
      applyBy: "March 30, 2024"
    }
  ];

  const toggleSave = (jobId) => {
    setSavedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const getTypeColor = (type) => {
    switch (type) {
      case "Remote": return "bg-green-100 text-green-800";
      case "Hybrid": return "bg-blue-100 text-blue-800";
      case "On-site": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const filteredInternships = internships.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         job.requirements.some(req => req.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesLocation = !locationFilter || job.location.includes(locationFilter);
    const matchesType = !typeFilter || job.type === typeFilter;
    
    return matchesSearch && matchesLocation && matchesType;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50/30 to-pink-50/30">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Internship Opportunities
          </h1>
          <p className="text-gray-600">
            Discover amazing internship opportunities from top companies
          </p>
        </div>

        {/* Filters */}
        <Card className="p-4 mb-6 shadow-lg border-0 bg-white/90 backdrop-blur-sm">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
              <Input
                type="text"
                placeholder="Search internships, companies, skills..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select onValueChange={setLocationFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Locations</SelectItem>
                <SelectItem value="Bangalore">Bangalore</SelectItem>
                <SelectItem value="Delhi">Delhi</SelectItem>
                <SelectItem value="Mumbai">Mumbai</SelectItem>
                <SelectItem value="Hyderabad">Hyderabad</SelectItem>
                <SelectItem value="Pune">Pune</SelectItem>
              </SelectContent>
            </Select>

            <Select onValueChange={setTypeFilter}>
              <SelectTrigger>
                <SelectValue placeholder="Work Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Types</SelectItem>
                <SelectItem value="Remote">Remote</SelectItem>
                <SelectItem value="Hybrid">Hybrid</SelectItem>
                <SelectItem value="On-site">On-site</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" className="border-purple-200 text-purple-600 hover:bg-purple-50">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-4 shadow-lg border-0 bg-white/90 backdrop-blur-sm sticky top-24">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Internships</span>
                  <span className="font-semibold text-purple-600">{internships.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Applied</span>
                  <span className="font-semibold text-purple-600">12</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Saved</span>
                  <span className="font-semibold text-purple-600">{savedJobs.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Interview Calls</span>
                  <span className="font-semibold text-purple-600">3</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t">
                <h4 className="font-medium text-gray-900 mb-3">Popular Categories</h4>
                <div className="space-y-2">
                  <Button variant="ghost" size="sm" className="w-full justify-start text-sm">
                    <Briefcase className="h-4 w-4 mr-2" />
                    Software Development (45)
                  </Button>
                  <Button variant="ghost" size="sm" className="w-full justify-start text-sm">
                    <Users className="h-4 w-4 mr-2" />
                    Product Management (23)
                  </Button>
                  <Button variant="ghost" size="sm" className="w-full justify-start text-sm">
                    <Building2 className="h-4 w-4 mr-2" />
                    Marketing (18)
                  </Button>
                </div>
              </div>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-gray-600">
                Showing {filteredInternships.length} internships
              </p>
              <Select defaultValue="recent">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="stipend">Highest Stipend</SelectItem>
                  <SelectItem value="applicants">Least Applicants</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              {filteredInternships.map((job) => (
                <Card key={job.id} className="p-6 shadow-lg border-0 bg-white/90 backdrop-blur-sm hover:shadow-xl transition-shadow">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-4 lg:space-y-0">
                    <div className="flex-1">
                      <div className="flex items-start space-x-4">
                        <img
                          src={job.logo}
                          alt={job.company}
                          className="h-12 w-12 rounded-lg object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 hover:text-purple-600 cursor-pointer">
                                {job.title}
                              </h3>
                              <p className="text-gray-600 font-medium">{job.company}</p>
                              
                              <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-500">
                                <div className="flex items-center">
                                  <MapPin className="h-4 w-4 mr-1" />
                                  {job.location}
                                </div>
                                <div className="flex items-center">
                                  <Clock className="h-4 w-4 mr-1" />
                                  {job.duration}
                                </div>
                                <div className="flex items-center">
                                  <DollarSign className="h-4 w-4 mr-1" />
                                  {job.stipend}
                                </div>
                              </div>
                            </div>
                            
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleSave(job.id)}
                              className={savedJobs.includes(job.id) ? "text-purple-600" : "text-gray-400"}
                            >
                              <Bookmark className={`h-4 w-4 ${savedJobs.includes(job.id) ? 'fill-current' : ''}`} />
                            </Button>
                          </div>

                          <div className="flex items-center space-x-2 mt-3">
                            <Badge className={getTypeColor(job.type)}>
                              {job.type}
                            </Badge>
                            <Badge variant="outline">
                              <Users className="h-3 w-3 mr-1" />
                              {job.applicants} applied
                            </Badge>
                            <Badge variant="outline">
                              <Calendar className="h-3 w-3 mr-1" />
                              Apply by {job.applyBy}
                            </Badge>
                          </div>

                          <p className="text-gray-600 mt-3 text-sm">{job.description}</p>

                          <div className="flex flex-wrap gap-2 mt-3">
                            {job.requirements.map((skill, index) => (
                              <Badge key={index} variant="secondary" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>

                          <div className="flex items-center justify-between mt-4 pt-4 border-t">
                            <span className="text-xs text-gray-500">Posted {job.postedDate}</span>
                            <div className="flex space-x-2">
                              <Button size="sm" variant="outline">
                                <ExternalLink className="h-4 w-4 mr-1" />
                                View Details
                              </Button>
                              <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                                Apply Now
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InternshipsPage;