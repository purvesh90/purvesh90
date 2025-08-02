import React, { useState } from "react";
import Header from "../components/Header";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Textarea } from "../components/ui/textarea";
import { 
  Search, 
  MessageCircle, 
  Send, 
  Phone, 
  Video, 
  MoreHorizontal,
  Paperclip,
  Smile,
  Circle,
  CheckCircle2
} from "lucide-react";

const MessagesPage = () => {
  const [selectedChat, setSelectedChat] = useState("1");
  const [newMessage, setNewMessage] = useState("");

  const conversations = [
    {
      id: "1",
      name: "Priya Sharma",
      title: "Product Intern at Flipkart",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=150&h=150&fit=crop&crop=face",
      lastMessage: "Thanks for connecting! I'd love to learn more about your internship experience.",
      time: "2m ago",
      unread: 2,
      online: true
    },
    {
      id: "2",
      name: "Rahul Kumar",
      title: "Software Development Intern at Zomato",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      lastMessage: "The coding challenge was great! How did you find it?",
      time: "1h ago",
      unread: 0,
      online: false
    },
    {
      id: "3",
      name: "Sneha Gupta",
      title: "Design Intern at Paytm",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      lastMessage: "Your portfolio looks amazing! Can you share some design tips?",
      time: "3h ago",
      unread: 1,
      online: true
    },
    {
      id: "4",
      name: "TCS Recruitment",
      title: "Company Page",
      avatar: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=150&h=150&fit=crop",
      lastMessage: "We have new internship openings that match your profile!",
      time: "1d ago",
      unread: 0,
      online: false
    }
  ];

  const messages = [
    {
      id: "1",
      sender: "other",
      content: "Hi Arjun! Thanks for connecting with me.",
      time: "10:30 AM",
      read: true
    },
    {
      id: "2",
      sender: "me",
      content: "Hi Priya! Great to connect with you too. I saw your post about the Flipkart internship - congratulations!",
      time: "10:32 AM",
      read: true
    },
    {
      id: "3",
      sender: "other",
      content: "Thanks! It's been an amazing experience so far. I'd love to learn more about your computer science journey at IIT Delhi.",
      time: "10:35 AM",
      read: true
    },
    {
      id: "4",
      sender: "me",
      content: "I'd be happy to share! The program is quite intensive but very rewarding. Are you looking at tech roles specifically?",
      time: "10:37 AM",
      read: true
    },
    {
      id: "5",
      sender: "other",
      content: "Yes, I'm particularly interested in product management and data analytics. Any advice for someone transitioning from marketing to tech?",
      time: "10:40 AM",
      read: false
    }
  ];

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Handle message sending logic
      setNewMessage("");
    }
  };

  const selectedConversation = conversations.find(conv => conv.id === selectedChat);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50/30 to-pink-50/30">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
            Messages
          </h1>
          <p className="text-gray-600">
            Connect and communicate with your professional network
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-200px)]">
          {/* Conversations List */}
          <div className="lg:col-span-4">
            <Card className="h-full shadow-lg border-0 bg-white/90 backdrop-blur-sm">
              <div className="p-4 border-b">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
                  <Input
                    type="text"
                    placeholder="Search conversations..."
                    className="pl-10"
                  />
                </div>
              </div>
              
              <div className="overflow-y-auto">
                {conversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedChat(conversation.id)}
                    className={`p-4 border-b cursor-pointer hover:bg-purple-50 transition-colors ${
                      selectedChat === conversation.id ? 'bg-purple-50 border-r-4 border-purple-600' : ''
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <img
                          src={conversation.avatar}
                          alt={conversation.name}
                          className="h-12 w-12 rounded-full"
                        />
                        {conversation.online && (
                          <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold text-gray-900 truncate">
                            {conversation.name}
                          </h3>
                          <div className="flex items-center space-x-2">
                            {conversation.unread > 0 && (
                              <Badge className="bg-purple-600 text-white text-xs">
                                {conversation.unread}
                              </Badge>
                            )}
                            <span className="text-xs text-gray-500">
                              {conversation.time}
                            </span>
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 truncate">
                          {conversation.title}
                        </p>
                        <p className="text-sm text-gray-500 truncate mt-1">
                          {conversation.lastMessage}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-8">
            <Card className="h-full shadow-lg border-0 bg-white/90 backdrop-blur-sm flex flex-col">
              {/* Chat Header */}
              <div className="p-4 border-b flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src={selectedConversation?.avatar}
                      alt={selectedConversation?.name}
                      className="h-10 w-10 rounded-full"
                    />
                    {selectedConversation?.online && (
                      <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {selectedConversation?.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {selectedConversation?.title}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Video className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-xs lg:max-w-md ${
                      message.sender === 'me' 
                        ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' 
                        : 'bg-gray-100 text-gray-900'
                    } rounded-lg px-4 py-2`}>
                      <p className="text-sm">{message.content}</p>
                      <div className={`flex items-center justify-between mt-1 ${
                        message.sender === 'me' ? 'text-purple-100' : 'text-gray-500'
                      }`}>
                        <span className="text-xs">{message.time}</span>
                        {message.sender === 'me' && (
                          <div className="ml-2">
                            {message.read ? (
                              <CheckCircle2 className="h-3 w-3" />
                            ) : (
                              <Circle className="h-3 w-3" />
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t">
                <div className="flex items-end space-x-2">
                  <div className="flex-1">
                    <Textarea
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      rows={1}
                      className="resize-none"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Smile className="h-4 w-4" />
                    </Button>
                    <Button 
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MessagesPage;