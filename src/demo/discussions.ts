export interface Discussion {
  id: string;
  title: string;
  author: string;
  category: 'Credit Cards' | 'Travel' | 'Subscriptions' | 'Vouchers' | 'General';
  replies: number;
  likes: number;
  timeAgo: string;
  isPinned: boolean;
  lastReply: string;
  content?: string;
  tags?: string[];
}

export interface NewDiscussion {
  title: string;
  content: string;
  category: Discussion['category'];
  author: string;
  tags?: string[];
}

export const discussionData: Discussion[] = [
  {
    id: "1",
    title: "Best credit card for reward points in 2024?",
    author: "CreditExpert",
    category: "Credit Cards",
    replies: 23,
    likes: 45,
    timeAgo: "2h ago",
    isPinned: true,
    lastReply: "Just now by RewardMaster",
    content: "Looking for recommendations on the best credit cards for maximizing reward points this year. What are your experiences?",
    tags: ["credit-cards", "rewards", "2024"]
  },
  {
    id: "2",
    title: "How to maximize Vistara Club points redemption",
    author: "TravelGuru",
    category: "Travel",
    replies: 18,
    likes: 32,
    timeAgo: "4h ago",
    isPinned: false,
    lastReply: "30min ago by FlightHacker",
    content: "Share your strategies for getting the best value from Vistara Club points. Any hidden gems for redemption?",
    tags: ["vistara", "travel", "points-redemption"]
  },
  {
    id: "3",
    title: "Netflix family plan sharing - is it worth it?",
    author: "StreamingSaver",
    category: "Subscriptions",
    replies: 41,
    likes: 67,
    timeAgo: "1d ago",
    isPinned: false,
    lastReply: "2h ago by BingeWatcher",
    content: "Considering sharing a Netflix family plan with friends. What are the pros and cons? Any legal issues to consider?",
    tags: ["netflix", "family-plan", "streaming"]
  },
  {
    id: "4",
    title: "Amazon voucher vs direct purchase - price comparison",
    author: "VoucherHunter",
    category: "Vouchers",
    replies: 15,
    likes: 28,
    timeAgo: "2d ago",
    isPinned: false,
    lastReply: "4h ago by DealsDetective",
    content: "Has anyone done a detailed comparison of buying Amazon vouchers vs direct purchases? Looking for real savings data.",
    tags: ["amazon", "vouchers", "savings"]
  },
  {
    id: "5",
    title: "HDFC Regalia vs Axis Magnus - detailed comparison",
    author: "CardComparison",
    category: "Credit Cards",
    replies: 34,
    likes: 56,
    timeAgo: "3d ago",
    isPinned: false,
    lastReply: "1h ago by PointsExpert",
    content: "Side-by-side comparison of two popular premium credit cards. Which one offers better value for different spending patterns?",
    tags: ["hdfc", "axis", "comparison", "premium-cards"]
  },
  {
    id: "6",
    title: "Marriott Bonvoy points transfer strategies",
    author: "HotelHopper",
    category: "Travel",
    replies: 12,
    likes: 22,
    timeAgo: "4d ago",
    isPinned: false,
    lastReply: "6h ago by LoyaltyPro",
    content: "Best practices for transferring points to Marriott Bonvoy program. Any insider tips for maximum value?",
    tags: ["marriott", "bonvoy", "points-transfer"]
  },
  {
    id: "7",
    title: "Spotify Premium family vs individual plans",
    author: "MusicLover",
    category: "Subscriptions",
    replies: 8,
    likes: 15,
    timeAgo: "5d ago",
    isPinned: false,
    lastReply: "3h ago by StreamingDeals",
    content: "Analyzing the cost-benefit of Spotify family plans. When does it make sense to go family vs individual?",
    tags: ["spotify", "music", "family-plan"]
  },
  {
    id: "8",
    title: "Flipkart voucher resale market analysis",
    author: "EcommerceSaver",
    category: "Vouchers",
    replies: 19,
    likes: 31,
    timeAgo: "1w ago",
    isPinned: false,
    lastReply: "5h ago by VoucherTrader",
    content: "Deep dive into the Flipkart voucher resale market. What are the current rates and best practices?",
    tags: ["flipkart", "voucher-resale", "market-analysis"]
  }
];

export const discussionCategories = [
  'All', 
  'Credit Cards', 
  'Travel', 
  'Subscriptions', 
  'Vouchers', 
  'General'
] as const; 