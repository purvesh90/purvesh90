import React, { useState } from "react";
import Header from "../components/Header";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { 
  Bell, 
  Users, 
  Briefcase, 
  Heart, 
  MessageCircle, 
  UserPlus, 
  Building2,
  Calendar,
  Award,
  TrendingUp,
  CheckCircle,
  X
} from "lucide-react";

const NotificationsPage = () => {
  const [notifications, setNotifications] = useState([
    {
      id: "1",
      type: "connection",
      title: "New Connection Request",
      message: "Priya Sharma wants to connect with you",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=150&h=150&fit=crop&crop=face",
      time: "5 minutes ago",
      read: false,
      actionable: true,
      icon: UserPlus,
      color: "text-blue-600"
    },
    {
      id: "2",
      type: "job",
      title: "New Internship Match",
      message: "Frontend Developer Intern at Google matches your profile",
      avatar: "https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=150&h=150&fit=crop",
      time: "2 hours ago",
      read: false,
      actionable: true,
      icon: Briefcase,
      color: "text-green-600"
    },
    {
      id: "3",
      type: "engagement",
      title: "Post Engagement",
      message: "Rahul Kumar and 12 others liked your post about React internship",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      time: "4 hours ago",
      read: true,
      actionable: false,
      icon: Heart,
      color: "text-red-600"
    },
    {
      id: "4",
      type: "message",
      title: "New Message",
      message: "Sneha Gupta sent you a message about UI/UX design tips",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      time: "6 hours ago",
      read: true,
      actionable: false,
      icon: MessageCircle,
      color: "text-purple-600"
    },
    {
      id: "5",
      type: "company",
      title: "Company Update",
      message: "Flipkart posted new internship opportunities",
      avatar: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=150&h=150&fit=crop",
      time: "1 day ago",
      read: true,
      actionable: false,
      icon: Building2,
      color: "text-orange-600"
    },
    {
      id: "6",
      type: "event",
      title: "Event Reminder",
      message: "Internship Fair 2024 starts tomorrow",
      avatar: null,
      time: "1 day ago",
      read: false,
      actionable: false,
      icon: Calendar,
      color: "text-indigo-600"
    },
    {
      id: "7",
      type: "achievement",
      title: "Skill Achievement",
      message: "You've completed the React fundamentals learning path!",
      avatar: null,
      time: "2 days ago",
      read: true,
      actionable: false,
      icon: Award,
      color: "text-yellow-600"
    },
    {
      id: "8",
      type: "trending",
      title: "Trending Skills",
      message: "Machine Learning is trending 50% higher this month",
      avatar: null,
      time: "3 days ago",
      read: true,
      actionable: false,
      icon: TrendingUp,
      color: "text-cyan-600"
    }
  ]);

  const [activeTab, setActiveTab] = useState("all");

  const markAsRead = (id) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const dismissNotification = (id) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const getFilteredNotifications = () => {
    switch (activeTab) {
      case "unread":
        return notifications.filter(notif => !notif.read);
      case "connections":
        return notifications.filter(notif => notif.type === "connection");
      case "jobs":
        return notifications.filter(notif => notif.type === "job");
      case "messages":
        return notifications.filter(notif => notif.type === "message");
      default:
        return notifications;
    }
  };

  const unreadCount = notifications.filter(notif => !notif.read).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50/30 to-pink-50/30">
      <Header />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              Notifications
            </h1>
            <p className="text-gray-600">
              Stay updated with your professional activities
            </p>
          </div>
          {unreadCount > 0 && (
            <Button 
              onClick={markAllAsRead}
              variant="outline" 
              className="border-purple-200 text-purple-600 hover:bg-purple-50"
            >
              Mark all as read ({unreadCount})
            </Button>
          )}
        </div>

        <Card className="shadow-lg border-0 bg-white/90 backdrop-blur-sm">
          <div className="p-6">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-5 mb-6">
                <TabsTrigger value="all" className="flex items-center space-x-2">
                  <Bell className="h-4 w-4" />
                  <span className="hidden sm:inline">All</span>
                </TabsTrigger>
                <TabsTrigger value="unread" className="flex items-center space-x-2">
                  <span className="flex items-center">
                    Unread
                    {unreadCount > 0 && (
                      <Badge className="ml-2 bg-purple-600 text-white text-xs">
                        {unreadCount}
                      </Badge>
                    )}
                  </span>
                </TabsTrigger>
                <TabsTrigger value="connections">
                  <Users className="h-4 w-4" />
                  <span className="hidden sm:inline ml-2">Connections</span>
                </TabsTrigger>
                <TabsTrigger value="jobs">
                  <Briefcase className="h-4 w-4" />
                  <span className="hidden sm:inline ml-2">Jobs</span>
                </TabsTrigger>
                <TabsTrigger value="messages">
                  <MessageCircle className="h-4 w-4" />
                  <span className="hidden sm:inline ml-2">Messages</span>
                </TabsTrigger>
              </TabsList>

              {["all", "unread", "connections", "jobs", "messages"].map(tab => (
                <TabsContent key={tab} value={tab}>
                  <div className="space-y-1">
                    {getFilteredNotifications().length === 0 ? (
                      <div className="text-center py-8">
                        <Bell className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                          No notifications
                        </h3>
                        <p className="text-gray-500">
                          You're all caught up! Check back later for updates.
                        </p>
                      </div>
                    ) : (
                      getFilteredNotifications().map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 rounded-lg transition-all hover:bg-purple-50 ${
                            !notification.read ? 'bg-purple-25 border-l-4 border-purple-600' : ''
                          }`}
                        >
                          <div className="flex items-start space-x-4">
                            <div className="flex-shrink-0">
                              {notification.avatar ? (
                                <img
                                  src={notification.avatar}
                                  alt=""
                                  className="h-12 w-12 rounded-full"
                                />
                              ) : (
                                <div className={`h-12 w-12 rounded-full flex items-center justify-center ${
                                  !notification.read ? 'bg-purple-100' : 'bg-gray-100'
                                }`}>
                                  <notification.icon className={`h-6 w-6 ${notification.color}`} />
                                </div>
                              )}
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2">
                                    <h3 className={`text-sm font-semibold ${
                                      !notification.read ? 'text-gray-900' : 'text-gray-700'
                                    }`}>
                                      {notification.title}
                                    </h3>
                                    {!notification.read && (
                                      <div className="h-2 w-2 bg-purple-600 rounded-full"></div>
                                    )}
                                  </div>
                                  <p className="text-sm text-gray-600 mt-1">
                                    {notification.message}
                                  </p>
                                  <p className="text-xs text-gray-500 mt-2">
                                    {notification.time}
                                  </p>
                                </div>
                                
                                <div className="flex items-center space-x-2 ml-4">
                                  {notification.actionable && (
                                    <>
                                      <Button size="sm" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                                        <CheckCircle className="h-3 w-3 mr-1" />
                                        Accept
                                      </Button>
                                      <Button size="sm" variant="outline">
                                        View
                                      </Button>
                                    </>
                                  )}
                                  {!notification.read && (
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() => markAsRead(notification.id)}
                                    >
                                      <CheckCircle className="h-4 w-4" />
                                    </Button>
                                  )}
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={() => dismissNotification(notification.id)}
                                  >
                                    <X className="h-4 w-4" />
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </Card>

        {/* Quick Actions */}
        <Card className="mt-6 p-4 shadow-lg border-0 bg-white/90 backdrop-blur-sm">
          <h3 className="font-semibold text-gray-900 mb-3">Notification Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="justify-start">
              <Bell className="h-4 w-4 mr-2" />
              Notification Preferences
            </Button>
            <Button variant="outline" className="justify-start">
              <MessageCircle className="h-4 w-4 mr-2" />
              Message Settings
            </Button>
            <Button variant="outline" className="justify-start">
              <Briefcase className="h-4 w-4 mr-2" />
              Job Alerts
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default NotificationsPage;