export interface Hack {
  id: string;
  title: string;
  content: string;
  author: string;
  category: 'credit-cards' | 'airlines' | 'hotels' | 'vouchers' | 'general';
  likes: number;
  shares: number;
  timeAgo: string;
  verified: boolean;
  tags: string[];
  bookmarks?: number;
}

export interface NewHack {
  title: string;
  content: string;
  category: Hack['category'];
  author: string;
  tags: string[];
}

export const hackData: Hack[] = [
  {
    id: "1",
    title: "Get 5X rewards on HDFC Infinia for utility payments",
    content: "Use HDFC Bill Pay portal instead of direct payment to get 5X reward points on utility bills. Works for electricity, gas, and mobile recharges.",
    author: "CreditCardNinja",
    category: "credit-cards",
    likes: 234,
    shares: 45,
    timeAgo: "2h ago",
    verified: true,
    tags: ["HDFC", "Infinia", "Utility", "5X Points", "Bill Pay"],
    bookmarks: 89
  },
  {
    id: "2", 
    title: "Vistara Club Miles Transfer Hack - 40% Bonus",
    content: "Transfer Axis EDGE Miles to Vistara during their quarterly bonus campaigns. You can get up to 40% bonus miles. Next campaign expected in March 2024.",
    author: "MilesGuru",
    category: "airlines",
    likes: 189,
    shares: 67,
    timeAgo: "5h ago",
    verified: true,
    tags: ["Vistara", "Axis", "Miles Transfer", "Bonus", "Airlines"],
    bookmarks: 156
  },
  {
    id: "3",
    title: "Marriott Bonvoy Free Night Awards Strategy",
    content: "Book Marriott hotels using points + cash option during peak season. Often 40% cheaper than cash rates. Combine with credit card free night certificates.",
    author: "HotelHacker",
    category: "hotels",
    likes: 156,
    shares: 89,
    timeAgo: "1d ago",
    verified: true,
    tags: ["Marriott", "Free Night", "Points Cash", "Hotels"],
    bookmarks: 92
  },
  {
    id: "4",
    title: "Amazon Prime Day Credit Card Strategy",
    content: "Use specific credit cards during Prime Day for maximum benefits: SBI Prime for 10% CB + HDFC Millennia for 5% CB on Amazon Pay. Timing is everything!",
    author: "DealsExpert",
    category: "vouchers",
    likes: 312,
    shares: 123,
    timeAgo: "2d ago",
    verified: true,
    tags: ["Amazon", "Prime Day", "Credit Card", "Cashback", "Vouchers"],
    bookmarks: 203
  },
  {
    id: "5",
    title: "Axis Magnus 1 Million Milestone Benefits Hack",
    content: "Time your spends to hit 1M milestone in January. Get Burgundy status + 25K bonus points. Use for rent payments via PayZapp to maximize efficiency.",
    author: "PointsMaximizer",
    category: "credit-cards",
    likes: 278,
    shares: 78,
    timeAgo: "3d ago",
    verified: true,
    tags: ["Axis", "Magnus", "Milestone", "Burgundy", "PayZapp"],
    bookmarks: 167
  },
  {
    id: "6",
    title: "Singapore Airlines KrisFlyer Sweet Spots",
    content: "Book SIA Business Class to Europe for just 62.5K miles during off-peak. Much better value than Emirates or Qatar. Book 11 months in advance.",
    author: "BusinessClassExpert",
    category: "airlines",
    likes: 145,
    shares: 34,
    timeAgo: "4d ago",
    verified: true,
    tags: ["Singapore Airlines", "KrisFlyer", "Business Class", "Europe", "Sweet Spots"],
    bookmarks: 78
  },
  {
    id: "7",
    title: "ITC Hotel Points to Cash Conversion",
    content: "Book ITC hotels using points during festivals. Points value increases to ₹1.2 per point vs normal ₹0.8. Best during Diwali and New Year periods.",
    author: "LuxuryStayer",
    category: "hotels",
    likes: 98,
    shares: 23,
    timeAgo: "5d ago",
    verified: false,
    tags: ["ITC Hotels", "Points Value", "Festivals", "Luxury"],
    bookmarks: 45
  },
  {
    id: "8",
    title: "Flipkart Gift Card 5% Discount Hack",
    content: "Buy Flipkart gift cards using HDFC credit cards on Smartbuy during Big Days. Get 5% cashback + 10% instant discount. Stack both offers legally.",
    author: "VoucherHunter",
    category: "vouchers",
    likes: 189,
    shares: 67,
    timeAgo: "1w ago",
    verified: true,
    tags: ["Flipkart", "Gift Cards", "HDFC", "Smartbuy", "Discount"],
    bookmarks: 123
  },
  {
    id: "9",
    title: "American Express Plat Travel Insurance Hack",
    content: "Book any part of your trip (even ₹100 airport parking) with Amex Plat to activate comprehensive travel insurance. Covers up to ₹50L per incident.",
    author: "InsuranceGuru",
    category: "credit-cards",
    likes: 167,
    shares: 45,
    timeAgo: "1w ago",
    verified: true,
    tags: ["American Express", "Travel Insurance", "Platinum", "Coverage"],
    bookmarks: 89
  },
  {
    id: "10",
    title: "Air India Flying Returns 2-for-1 Deals",
    content: "Book AI Flying Returns membership during promotional periods. Get 2-for-1 domestic tickets + lounge access. Perfect for couples traveling frequently.",
    author: "DomesticFlyer",
    category: "airlines",
    likes: 134,
    shares: 56,
    timeAgo: "1w ago",
    verified: false,
    tags: ["Air India", "Flying Returns", "2-for-1", "Domestic", "Membership"],
    bookmarks: 67
  }
];

export const hackCategories = [
  'all',
  'credit-cards', 
  'airlines', 
  'hotels', 
  'vouchers', 
  'general'
] as const;

export const trendingTags = [
  "5X Points", 
  "Cashback", 
  "Miles Transfer", 
  "Prime Day", 
  "Netflix Hack", 
  "Flight Deals", 
  "Credit Card Tricks", 
  "Hotel Upgrades",
  "HDFC",
  "Axis Magnus",
  "Marriott",
  "Vistara"
]; 