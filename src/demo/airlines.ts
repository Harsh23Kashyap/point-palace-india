export interface Airline {
  id: number;
  airline: string;
  program: string;
  miles: number;
  rate: number;
  value: number;
  seller: string;
  rating: number;
  timeLeft: string;
  featured: boolean;
  type: 'miles' | 'voucher';
  category: 'domestic' | 'international';
  description?: string;
}

export const airlineData: Airline[] = [
  {
    id: 1,
    airline: "Emirates",
    program: "Skywards",
    miles: 18000,
    rate: 0.60,
    value: 4800,
    seller: "Rohan P.",
    rating: 4.9,
    timeLeft: "6 hours",
    featured: true,
    type: "miles",
    category: "international"
  },
  {
    id: 2,
    airline: "Air India",
    program: "Business Class Voucher",
    miles: 1,
    rate: 25000,
    value: 25000,
    seller: "Travel Expert",
    rating: 4.8,
    timeLeft: "1 day",
    featured: true,
    type: "voucher",
    category: "domestic",
    description: "One-way Business Class upgrade voucher - Domestic"
  },
  {
    id: 3,
    airline: "Vistara",
    program: "Premium Economy Voucher",
    miles: 1,
    rate: 8000,
    value: 8000,
    seller: "Flying Pro",
    rating: 4.7,
    timeLeft: "3 hours",
    featured: false,
    type: "voucher",
    category: "international",
    description: "Upgrade voucher for International flights"
  },
  {
    id: 4,
    airline: "Qatar Airways",
    program: "Privilege Club",
    miles: 12000,
    rate: 0.55,
    value: 6600,
    seller: "Kavya S.",
    rating: 4.8,
    timeLeft: "1 day",
    featured: false,
    type: "miles",
    category: "international"
  },
  {
    id: 5,
    airline: "Vistara",
    program: "Club Vistara",
    miles: 6000,
    rate: 0.50,
    value: 3000,
    seller: "Arjun M.",
    rating: 4.7,
    timeLeft: "3 hours",
    featured: false,
    type: "miles",
    category: "domestic"
  },
  {
    id: 6,
    airline: "Air India",
    program: "Flying Returns",
    miles: 15000,
    rate: 0.35,
    value: 5250,
    seller: "Sneha R.",
    rating: 4.6,
    timeLeft: "2 days",
    featured: false,
    type: "miles",
    category: "domestic"
  },
]; 