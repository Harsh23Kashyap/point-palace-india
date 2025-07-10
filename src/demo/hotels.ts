export interface Hotel {
  id: number;
  hotel: string;
  program: string;
  points: number;
  rate: number;
  value: number;
  seller: string;
  rating: number;
  timeLeft: string;
  featured: boolean;
  type: 'points' | 'voucher';
  category: 'luxury' | 'dining' | 'spa';
  description?: string;
}

export const hotelData: Hotel[] = [
  {
    id: 1,
    hotel: "Marriott",
    program: "Bonvoy",
    points: 10000,
    rate: 0.55,
    value: 5500,
    seller: "Karthik V.",
    rating: 4.8,
    timeLeft: "4 hours",
    featured: true,
    type: "points",
    category: "luxury"
  },
  {
    id: 2,
    hotel: "Accor",
    program: "Dining Voucher",
    points: 1,
    rate: 2500,
    value: 2500,
    seller: "Food Lover",
    rating: 4.7,
    timeLeft: "1 day",
    featured: false,
    type: "voucher",
    category: "dining",
    description: "₹5000 value dining voucher at Accor hotels"
  },
  {
    id: 3,
    hotel: "IHG",
    program: "Rewards",
    points: 8000,
    rate: 0.40,
    value: 3200,
    seller: "Anita K.",
    rating: 4.7,
    timeLeft: "1 day",
    featured: false,
    type: "points",
    category: "luxury"
  },
  {
    id: 4,
    hotel: "Hilton",
    program: "Honors",
    points: 12000,
    rate: 0.35,
    value: 4200,
    seller: "Rajesh T.",
    rating: 4.9,
    timeLeft: "8 hours",
    featured: false,
    type: "points",
    category: "luxury"
  },
  {
    id: 5,
    hotel: "Accor",
    program: "ALL",
    points: 20000,
    rate: 0.50,
    value: 5000,
    seller: "Meera J.",
    rating: 4.6,
    timeLeft: "5 hours",
    featured: false,
    type: "points",
    category: "luxury"
  },
]; 