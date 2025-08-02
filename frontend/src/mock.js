export const mockUser = {
  id: "1",
  name: "Arjun Patel",
  title: "Computer Science Student",
  company: "IIT Delhi",
  location: "Delhi, India",
  avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
  connections: 250,
  followers: 680,
  backgroundImage: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=200&fit=crop"
};

export const mockPosts = [
  {
    id: "1",
    author: {
      name: "Priya Sharma",
      title: "Product Intern at Flipkart",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b77c?w=150&h=150&fit=crop&crop=face",
      company: "Flipkart"
    },
    content: "Just completed my first month as a Product Intern at Flipkart! 🚀 The learning curve has been incredible - from market research to feature planning. Grateful for the mentorship and hands-on experience. #InternshipLife #ProductManagement #FlipkartIntern",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=500&h=300&fit=crop",
    timestamp: "2h",
    likes: 89,
    comments: 15,
    shares: 4,
    liked: false
  },
  {
    id: "2",
    author: {
      name: "Rahul Kumar",
      title: "Software Development Intern at Zomato",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      company: "Zomato"
    },
    content: "Key lessons from my internship journey so far:\n\n1. Don't be afraid to ask questions 🤔\n2. Take initiative on small projects 💪\n3. Network with other interns and full-time employees 🤝\n4. Document your learnings daily 📝\n\nWhat internship tips would you add? #InternTips #TechCareer",
    timestamp: "5h",
    likes: 156,
    comments: 28,
    shares: 12,
    liked: true
  },
  {
    id: "3",
    author: {
      name: "Sneha Gupta",
      title: "Design Intern at Paytm",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      company: "Paytm"
    },
    content: "Excited to share my latest UI/UX project from my internship! 🎨 Working on improving the user onboarding flow has taught me so much about user psychology and design thinking. Special thanks to my mentor for the constant guidance! #UIUXDesign #Internship",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
    timestamp: "8h",
    likes: 67,
    comments: 12,
    shares: 3,
    liked: false
  },
  {
    id: "4",
    author: {
      name: "Karthik Reddy",
      title: "Data Science Intern at Ola",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      company: "Ola"
    },
    content: "Mind-blown by the power of machine learning in real-world applications! 🤯 My current project involves optimizing ride allocation algorithms. The impact on efficiency is incredible. Data science internships are the best way to bridge theory and practice! #DataScience #MachineLearning #OlaIntern",
    timestamp: "1d",
    likes: 134,
    comments: 22,
    shares: 18,
    liked: true
  }
];

export const mockConnections = [
  {
    id: "1",
    name: "Ananya Singh",
    title: "Marketing Intern at Swiggy",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face",
    mutualConnections: 8
  },
  {
    id: "2",
    name: "Vikram Joshi",
    title: "Frontend Intern at Razorpay",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    mutualConnections: 12
  },
  {
    id: "3",
    name: "Riya Agarwal",
    title: "Content Intern at BYJU'S",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    mutualConnections: 6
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
    title: "Internship programs see record applications in 2024",
    source: "InternwalaNews",
    time: "2h ago",
    readers: "8,453"
  },
  {
    id: "2",
    title: "Remote internships become the new normal",
    source: "CareerInsights",
    time: "4h ago",
    readers: "12,921"
  },
  {
    id: "3",
    title: "Top skills companies look for in interns",
    source: "TechRecruiters",
    time: "6h ago",
    readers: "15,632"
  },
  {
    id: "4",
    title: "How to make your internship application stand out",
    source: "StudentSuccess",
    time: "8h ago",
    readers: "9,847"
  }
];