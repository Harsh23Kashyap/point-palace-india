export interface MarketplaceItem {
  id: string;
  type: 'credit-card' | 'voucher' | 'airline' | 'subscription' | 'hotel' | 'general';
  title: string;
  description?: string;
  points: number;
  price: number;
  originalValue: number;
  seller: string;
  sellerRating: number;
  timeLeft: string;
  icon: string;
  category?: string;
  verified: boolean;
  tags: string[];
  images?: string[];
  condition?: 'new' | 'like-new' | 'good' | 'fair';
  expiryDate?: string;
  location?: string;
  views?: number;
  favorites?: number;
}

export interface NewMarketplaceItem {
  type: MarketplaceItem['type'];
  title: string;
  description?: string;
  points: number;
  price: number;
  originalValue: number;
  seller: string;
  timeLeft: string;
  category?: string;
  tags: string[];
  images?: string[];
  condition?: MarketplaceItem['condition'];
  expiryDate?: string;
  location?: string;
}

export const marketplaceData: MarketplaceItem[] = [
  {
    id: "1",
    type: "credit-card",
    title: "HDFC Regalia Points",
    description: "Premium reward points from HDFC Regalia Credit Card. Transferable to multiple partners including airlines and hotels.",
    points: 50000,
    price: 15000,
    originalValue: 17500,
    seller: "Arjun K.",
    sellerRating: 4.9,
    timeLeft: "2 hours",
    icon: "💳",
    category: "banking",
    verified: true,
    tags: ["HDFC", "Regalia", "Premium", "Transferable"],
    images: ["hdfc-regalia.jpg"],
    condition: "new",
    expiryDate: "2024-12-31",
    location: "Mumbai",
    views: 245,
    favorites: 18
  },
  {
    id: "2",
    type: "voucher",
    title: "Amazon Gift Card",
    description: "Digital Amazon gift card with instant delivery. Valid across all Amazon India purchases.",
    points: 0,
    price: 950,
    originalValue: 1000,
    seller: "Priya M.",
    sellerRating: 4.8,
    timeLeft: "5 hours",
    icon: "🛒",
    category: "shopping",
    verified: true,
    tags: ["Amazon", "Gift Card", "Digital", "Instant"],
    images: ["amazon-gc.jpg"],
    condition: "new",
    expiryDate: "2025-06-30",
    location: "Delhi",
    views: 189,
    favorites: 24
  },
  {
    id: "3",
    type: "airline",
    title: "Vistara Club Points",
    description: "Vistara Club Vantage points with premium tier benefits. Perfect for domestic and international flights.",
    points: 25000,
    price: 8750,
    originalValue: 10000,
    seller: "Rohit S.",
    sellerRating: 4.7,
    timeLeft: "1 day",
    icon: "✈️",
    category: "travel",
    verified: true,
    tags: ["Vistara", "Club Vantage", "Airlines", "Premium"],
    images: ["vistara-points.jpg"],
    condition: "new",
    expiryDate: "2024-11-15",
    location: "Bangalore",
    views: 156,
    favorites: 31
  },
  {
    id: "4",
    type: "subscription",
    title: "Netflix Premium",
    description: "12-month Netflix Premium subscription with 4K streaming and 4 simultaneous screens.",
    points: 0,
    price: 599,
    originalValue: 649,
    seller: "Anita R.",
    sellerRating: 4.9,
    timeLeft: "3 hours",
    icon: "📺",
    category: "entertainment",
    verified: true,
    tags: ["Netflix", "Premium", "12 months", "4K"],
    images: ["netflix-premium.jpg"],
    condition: "new",
    expiryDate: "2025-01-31",
    location: "Chennai",
    views: 298,
    favorites: 45
  },
  {
    id: "5",
    type: "credit-card",
    title: "Axis Magnus Points",
    description: "High-value reward points from Axis Bank Magnus Credit Card with excellent transfer ratios.",
    points: 75000,
    price: 22500,
    originalValue: 25000,
    seller: "Deepak T.",
    sellerRating: 4.6,
    timeLeft: "6 hours",
    icon: "💳",
    category: "banking",
    verified: true,
    tags: ["Axis", "Magnus", "High Value", "Transfer"],
    images: ["axis-magnus.jpg"],
    condition: "new",
    expiryDate: "2024-10-20",
    location: "Pune",
    views: 167,
    favorites: 22
  },
  {
    id: "6",
    type: "hotel",
    title: "Marriott Bonvoy Points",
    description: "Marriott Bonvoy points with Gold Elite status benefits. Great for luxury hotel stays worldwide.",
    points: 100000,
    price: 35000,
    originalValue: 40000,
    seller: "Kavya S.",
    sellerRating: 4.8,
    timeLeft: "12 hours",
    icon: "🏨",
    category: "hospitality",
    verified: true,
    tags: ["Marriott", "Bonvoy", "Gold Elite", "Luxury"],
    images: ["marriott-points.jpg"],
    condition: "new",
    expiryDate: "2024-12-25",
    location: "Hyderabad",
    views: 203,
    favorites: 38
  },
  {
    id: "7",
    type: "voucher",
    title: "Flipkart Gift Voucher",
    description: "Flipkart e-gift voucher for electronics, fashion, and more. Valid on all product categories.",
    points: 0,
    price: 1900,
    originalValue: 2000,
    seller: "Rajesh K.",
    sellerRating: 4.5,
    timeLeft: "8 hours",
    icon: "🛍️",
    category: "shopping",
    verified: false,
    tags: ["Flipkart", "E-commerce", "Electronics", "Fashion"],
    images: ["flipkart-voucher.jpg"],
    condition: "new",
    expiryDate: "2024-09-30",
    location: "Kolkata",
    views: 134,
    favorites: 16
  },
  {
    id: "8",
    type: "airline",
    title: "IndiGo 6E Rewards",
    description: "IndiGo 6E Rewards points for domestic flights with flexible date changes and no blackout dates.",
    points: 15000,
    price: 4500,
    originalValue: 5200,
    seller: "Meera P.",
    sellerRating: 4.7,
    timeLeft: "15 hours",
    icon: "✈️",
    category: "travel",
    verified: true,
    tags: ["IndiGo", "6E Rewards", "Domestic", "Flexible"],
    images: ["indigo-rewards.jpg"],
    condition: "new",
    expiryDate: "2024-08-15",
    location: "Ahmedabad",
    views: 98,
    favorites: 12
  },
  {
    id: "9",
    type: "subscription",
    title: "Spotify Premium Family",
    description: "12-month Spotify Premium Family plan for 6 accounts with ad-free music and offline downloads.",
    points: 0,
    price: 1199,
    originalValue: 1279,
    seller: "Vikram A.",
    sellerRating: 4.4,
    timeLeft: "4 hours",
    icon: "🎵",
    category: "entertainment",
    verified: true,
    tags: ["Spotify", "Premium", "Family", "Ad-free"],
    images: ["spotify-family.jpg"],
    condition: "new",
    expiryDate: "2025-03-15",
    location: "Jaipur",
    views: 176,
    favorites: 29
  },
  {
    id: "10",
    type: "voucher",
    title: "Zomato Gift Card",
    description: "Zomato gift card for food delivery and dining. Valid at all partner restaurants across India.",
    points: 0,
    price: 475,
    originalValue: 500,
    seller: "Sneha L.",
    sellerRating: 4.6,
    timeLeft: "2 days",
    icon: "🍕",
    category: "food",
    verified: true,
    tags: ["Zomato", "Food Delivery", "Dining", "Restaurants"],
    images: ["zomato-gc.jpg"],
    condition: "new",
    expiryDate: "2024-12-31",
    location: "Gurgaon",
    views: 87,
    favorites: 8
  },
  {
    id: "11",
    type: "credit-card",
    title: "American Express Points",
    description: "Membership Rewards points from American Express Platinum Card with excellent airline transfer partners.",
    points: 40000,
    price: 14000,
    originalValue: 16000,
    seller: "Arun M.",
    sellerRating: 4.8,
    timeLeft: "18 hours",
    icon: "💳",
    category: "banking",
    verified: true,
    tags: ["American Express", "Platinum", "Membership Rewards", "Airlines"],
    images: ["amex-points.jpg"],
    condition: "new",
    expiryDate: "2024-11-30",
    location: "Mumbai",
    views: 212,
    favorites: 35
  },
  {
    id: "12",
    type: "hotel",
    title: "ITC Hotel Points",
    description: "ITC Royal Club points with complimentary upgrades and late checkout benefits at luxury ITC properties.",
    points: 50000,
    price: 18000,
    originalValue: 20000,
    seller: "Ritu S.",
    sellerRating: 4.7,
    timeLeft: "1 day",
    icon: "🏨",
    category: "hospitality",
    verified: true,
    tags: ["ITC", "Royal Club", "Luxury", "Upgrades"],
    images: ["itc-points.jpg"],
    condition: "new",
    expiryDate: "2024-10-31",
    location: "Delhi",
    views: 145,
    favorites: 27
  }
];

export const marketplaceTypes = [
  'all',
  'credit-card',
  'voucher', 
  'airline',
  'subscription',
  'hotel',
  'general'
] as const;

export const marketplaceCategories = [
  'all',
  'banking',
  'shopping',
  'travel',
  'entertainment',
  'hospitality',
  'food',
  'general'
] as const;

export const popularSearchTerms = [
  "HDFC Points",
  "Amazon Gift Card", 
  "Vistara",
  "Netflix",
  "Marriott",
  "Flipkart",
  "Credit Card Points",
  "Airline Miles",
  "Hotel Points",
  "Vouchers"
]; 