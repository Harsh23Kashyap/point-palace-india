export interface Subscription {
  id: number;
  service: string;
  plan: string;
  originalPrice: number;
  salePrice: number;
  discount: number;
  seller: string;
  rating: number;
  timeLeft: string;
  category: string;
  featured: boolean;
  icon: string;
}

export const subscriptionData: Subscription[] = [
  {
    id: 1,
    service: "Netflix Premium",
    plan: "1 Month",
    originalPrice: 649,
    salePrice: 599,
    discount: 7.7,
    seller: "Arun K.",
    rating: 4.9,
    timeLeft: "2 hours",
    category: "streaming",
    featured: true,
    icon: "🍿",
  },
  {
    id: 2,
    service: "Amazon Prime",
    plan: "1 Year",
    originalPrice: 1499,
    salePrice: 1299,
    discount: 13.3,
    seller: "Pooja M.",
    rating: 4.8,
    timeLeft: "5 hours",
    category: "streaming",
    featured: false,
    icon: "📦",
  },
  {
    id: 3,
    service: "Spotify Premium",
    plan: "1 Month",
    originalPrice: 119,
    salePrice: 99,
    discount: 16.8,
    seller: "Vikram S.",
    rating: 4.7,
    timeLeft: "1 day",
    category: "music",
    featured: false,
    icon: "🎵",
  },
  {
    id: 4,
    service: "Disney+ Hotstar",
    plan: "1 Year VIP",
    originalPrice: 899,
    salePrice: 749,
    discount: 28,
    seller: "Riya P.",
    rating: 4.6,
    timeLeft: "3 hours",
    category: "streaming",
    featured: false,
    icon: "🏏",
  },
  {
    id: 5,
    service: "YouTube Premium",
    plan: "1 Month",
    originalPrice: 129,
    salePrice: 109,
    discount: 15.5,
    seller: "Sanjay T.",
    rating: 4.8,
    timeLeft: "6 hours",
    category: "streaming",
    featured: false,
    icon: "📺",
  },
  {
    id: 6,
    service: "JioCinema Premium",
    plan: "1 Month",
    originalPrice: 99,
    salePrice: 79,
    discount: 20.2,
    seller: "Nisha R.",
    rating: 4.5,
    timeLeft: "4 hours",
    category: "streaming",
    featured: false,
    icon: "🎬",
  },
]; 