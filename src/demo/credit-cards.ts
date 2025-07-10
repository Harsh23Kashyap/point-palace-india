export interface CreditCard {
  id: number;
  bank: string;
  card: string;
  points: number;
  value: number;
  salePrice: number;
  ratePerPoint: number;
  seller: string;
  rating: number;
  timeLeft: string;
  category: 'premium' | 'super-premium' | 'basic';
  featured: boolean;
}

export const creditCardData: CreditCard[] = [
  {
    id: 1,
    bank: "HDFC Bank",
    card: "Regalia Gold",
    points: 50000,
    value: 17500,
    salePrice: 15000,
    ratePerPoint: 0.30,
    seller: "Arjun K.",
    rating: 4.9,
    timeLeft: "2 hours",
    category: "premium",
    featured: true,
  },
  {
    id: 2,
    bank: "Axis Bank",
    card: "Magnus",
    points: 75000,
    value: 30000,
    salePrice: 26000,
    ratePerPoint: 0.35,
    seller: "Priya M.",
    rating: 4.8,
    timeLeft: "5 hours",
    category: "super-premium",
    featured: false,
  },
  {
    id: 3,
    bank: "ICICI Bank",
    card: "Sapphire",
    points: 40000,
    value: 14000,
    salePrice: 12000,
    ratePerPoint: 0.30,
    seller: "Rohit S.",
    rating: 4.7,
    timeLeft: "1 day",
    category: "premium",
    featured: false,
  },
  {
    id: 4,
    bank: "SBI Bank",
    card: "Elite",
    points: 60000,
    value: 21000,
    salePrice: 18000,
    ratePerPoint: 0.30,
    seller: "Anita R.",
    rating: 4.9,
    timeLeft: "3 hours",
    category: "premium",
    featured: false,
  },
  {
    id: 5,
    bank: "Standard Chartered",
    card: "Ultimate",
    points: 80000,
    value: 32000,
    salePrice: 28000,
    ratePerPoint: 0.35,
    seller: "Vivek T.",
    rating: 4.6,
    timeLeft: "6 hours",
    category: "super-premium",
    featured: false,
  },
  {
    id: 6,
    bank: "Kotak Mahindra",
    card: "Zenith",
    points: 55000,
    value: 19250,
    salePrice: 16500,
    ratePerPoint: 0.30,
    seller: "Smita L.",
    rating: 4.8,
    timeLeft: "4 hours",
    category: "premium",
    featured: false,
  },
]; 