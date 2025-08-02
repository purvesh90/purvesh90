export const mockUser = {
  id: "1",
  name: "John Anderson",
  title: "Senior Software Engineer",
  company: "Tech Solutions Inc.",
  location: "San Francisco, CA",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  connections: 500,
  followers: 1200,
  backgroundImage: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=200&fit=crop"
};

export const mockPosts = [
  {
    id: "1",
    author: {
      name: "Sarah Chen",
      title: "Product Manager at Google",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=150&h=150&fit=crop&crop=face",
      company: "Google"
    },
    content: "Just launched our new AI-powered feature! Excited to see how it impacts user engagement. The journey from concept to production was incredible - learned so much about machine learning integration.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=300&fit=crop",
    timestamp: "2h",
    likes: 142,
    comments: 23,
    shares: 8,
    liked: false
  },
  {
    id: "2",
    author: {
      name: "Mike Rodriguez",
      title: "Engineering Manager at Microsoft",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      company: "Microsoft"
    },
    content: "Reflecting on 10 years in tech leadership. Key lessons learned:\n\n1. Empathy is your superpower\n2. Clear communication prevents 80% of problems\n3. Invest in your team's growth\n4. Embrace failure as learning\n\nWhat lessons have shaped your career? #leadership #tech",
    timestamp: "4h",
    likes: 89,
    comments: 31,
    shares: 12,
    liked: true
  },
  {
    id: "3",
    author: {
      name: "Emma Thompson",
      title: "UX Designer at Adobe",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      company: "Adobe"
    },
    content: "Design thinking workshop with our team today! Amazing to see how diverse perspectives lead to innovative solutions. User research never lies - sometimes the simplest solution is the best one.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
    timestamp: "6h",
    likes: 76,
    comments: 18,
    shares: 5,
    liked: false
  },
  {
    id: "4",
    author: {
      name: "David Park",
      title: "Data Scientist at Netflix",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      company: "Netflix"
    },
    content: "Fascinating insights from our latest recommendation algorithm improvements. A/B testing showed 15% increase in user engagement! Data science in streaming is incredibly rewarding. #datascience #netflix",
    timestamp: "8h",
    likes: 203,
    comments: 42,
    shares: 28,
    liked: true
  }
];

export const mockConnections = [
  {
    id: "1",
    name: "Lisa Wang",
    title: "Software Engineer at Meta",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face",
    mutualConnections: 12
  },
  {
    id: "2",
    name: "Alex Johnson",
    title: "Product Designer at Airbnb",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    mutualConnections: 8
  },
  {
    id: "3",
    name: "Rachel Green",
    title: "Marketing Manager at Spotify",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    mutualConnections: 15
  }
];

export const mockCompanies = [
  {
    id: "1",
    name: "OpenAI",
    logo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=150&h=150&fit=crop",
    followers: "2.3M followers"
  },
  {
    id: "2",
    name: "Stripe",
    logo: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=150&h=150&fit=crop",
    followers: "1.8M followers"
  },
  {
    id: "3",
    name: "Figma",
    logo: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=150&h=150&fit=crop",
    followers: "1.2M followers"
  }
];

export const mockNews = [
  {
    id: "1",
    title: "AI companies see record funding in Q4",
    source: "TechCrunch",
    time: "2h ago",
    readers: "12,453"
  },
  {
    id: "2",
    title: "Remote work trends shaping 2024",
    source: "Harvard Business Review",
    time: "4h ago",
    readers: "8,921"
  },
  {
    id: "3",
    title: "Cybersecurity skills gap widens",
    source: "WSJ",
    time: "6h ago",
    readers: "15,632"
  },
  {
    id: "4",
    title: "Green tech investments surge",
    source: "Bloomberg",
    time: "8h ago",
    readers: "9,847"
  }
];