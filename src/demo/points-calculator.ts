export interface PointType {
  id: string;
  name: string;
  rate: number;
  category: 'credit-cards' | 'airlines' | 'hotels';
  description?: string;
  specialCalculation?: 'per_2000_points' | 'per_1000_points' | 'standard';
  minPoints?: number;
  maxPoints?: number;
  transferPartners?: string[];
  expiryPeriod?: string;
  tier?: 'basic' | 'premium' | 'elite';
  isActive: boolean;
  lastUpdated: string;
}

export interface PointCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  pointTypes: string[];
}

export interface CalculatePointsParams {
  pointTypeId: string;
  points: number;
}

export interface CalculationResult {
  pointTypeId: string;
  pointTypeName: string;
  inputPoints: number;
  calculatedValue: number;
  rate: number;
  formula: string;
  specialNotes?: string;
}

export interface PointsComparison {
  pointType1: string;
  pointType2: string;
  points: number;
  value1: number;
  value2: number;
  difference: number;
  betterOption: string;
}

export const pointTypesData: PointType[] = [
  // Credit Cards
  {
    id: "axis-edge-rewards",
    name: "Axis EDGE Rewards",
    rate: 0.20,
    category: "credit-cards",
    description: "Axis Bank EDGE Rewards credit card points with flexible redemption options",
    specialCalculation: "standard",
    minPoints: 1000,
    maxPoints: 1000000,
    transferPartners: ["Amazon", "Flipkart", "BookMyShow"],
    expiryPeriod: "3 years",
    tier: "basic",
    isActive: true,
    lastUpdated: "2024-01-15"
  },
  {
    id: "axis-edge-miles",
    name: "Axis EDGE Miles",
    rate: 0.20,
    category: "credit-cards",
    description: "Axis Bank EDGE Miles for airline transfers and travel bookings",
    specialCalculation: "standard",
    minPoints: 1000,
    maxPoints: 1000000,
    transferPartners: ["Air India", "Vistara", "Emirates"],
    expiryPeriod: "3 years",
    tier: "basic",
    isActive: true,
    lastUpdated: "2024-01-15"
  },
  {
    id: "hdfc-infinia",
    name: "HDFC Infinia/Regalia",
    rate: 0.50,
    category: "credit-cards",
    description: "Premium HDFC credit card rewards with high-value redemption options",
    specialCalculation: "standard",
    minPoints: 500,
    maxPoints: 2000000,
    transferPartners: ["Singapore Airlines", "British Airways", "Air France"],
    expiryPeriod: "5 years",
    tier: "premium",
    isActive: true,
    lastUpdated: "2024-01-20"
  },
  {
    id: "icici-payback",
    name: "ICICI Payback",
    rate: 0.25,
    category: "credit-cards",
    description: "ICICI Bank Payback rewards program with multiple redemption partners",
    specialCalculation: "standard",
    minPoints: 750,
    maxPoints: 1500000,
    transferPartners: ["Payback Partners", "Amazon", "BigBasket"],
    expiryPeriod: "2 years",
    tier: "basic",
    isActive: true,
    lastUpdated: "2024-01-10"
  },
  {
    id: "yes-rewards",
    name: "Yes Bank Rewards",
    rate: 0.10,
    category: "credit-cards",
    description: "Yes Bank credit card rewards with cashback and voucher options",
    specialCalculation: "standard",
    minPoints: 1000,
    maxPoints: 500000,
    transferPartners: ["Zomato", "Swiggy", "Uber"],
    expiryPeriod: "2 years",
    tier: "basic",
    isActive: true,
    lastUpdated: "2024-01-05"
  },
  {
    id: "sbi-simplysave",
    name: "SBI SimplySave/Elite",
    rate: 0.25,
    category: "credit-cards",
    description: "SBI credit card rewards with straightforward redemption process",
    specialCalculation: "standard",
    minPoints: 1000,
    maxPoints: 1000000,
    transferPartners: ["SBI Rewardz", "Amazon", "Flipkart"],
    expiryPeriod: "3 years",
    tier: "basic",
    isActive: true,
    lastUpdated: "2024-01-12"
  },
  {
    id: "sc-rewards",
    name: "Standard Chartered Rewards",
    rate: 0.20,
    category: "credit-cards",
    description: "Standard Chartered 360° Rewards with global redemption options",
    specialCalculation: "standard",
    minPoints: 1000,
    maxPoints: 1500000,
    transferPartners: ["Manhattan", "Priority Pass", "Golf"],
    expiryPeriod: "4 years",
    tier: "premium",
    isActive: true,
    lastUpdated: "2024-01-18"
  },
  {
    id: "amex-membership",
    name: "American Express Membership Rewards",
    rate: 0.35,
    category: "credit-cards",
    description: "AmEx Membership Rewards with excellent airline transfer ratios",
    specialCalculation: "standard",
    minPoints: 1000,
    maxPoints: 3000000,
    transferPartners: ["Singapore Airlines", "British Airways", "Emirates"],
    expiryPeriod: "No expiry",
    tier: "elite",
    isActive: true,
    lastUpdated: "2024-01-25"
  },

  // Airlines
  {
    id: "air-india",
    name: "Air India Flying Returns",
    rate: 0.35,
    category: "airlines",
    description: "Air India's frequent flyer program for domestic and international flights",
    specialCalculation: "standard",
    minPoints: 5000,
    maxPoints: 500000,
    transferPartners: ["Star Alliance", "Tata Group Partners"],
    expiryPeriod: "3 years",
    tier: "basic",
    isActive: true,
    lastUpdated: "2024-01-20"
  },
  {
    id: "vistara",
    name: "Vistara Club Vantage",
    rate: 0.50,
    category: "airlines",
    description: "Vistara's premium frequent flyer program with tier benefits",
    specialCalculation: "standard",
    minPoints: 2500,
    maxPoints: 1000000,
    transferPartners: ["Singapore Airlines", "Club Vantage Partners"],
    expiryPeriod: "3 years",
    tier: "premium",
    isActive: true,
    lastUpdated: "2024-01-22"
  },
  {
    id: "emirates",
    name: "Emirates Skywards",
    rate: 0.60,
    category: "airlines",
    description: "Emirates' global frequent flyer program with premium redemptions",
    specialCalculation: "standard",
    minPoints: 1000,
    maxPoints: 2000000,
    transferPartners: ["Emirates Partners", "Dubai Duty Free"],
    expiryPeriod: "No expiry",
    tier: "elite",
    isActive: true,
    lastUpdated: "2024-01-25"
  },
  {
    id: "qatar",
    name: "Qatar Privilege Club",
    rate: 0.55,
    category: "airlines",
    description: "Qatar Airways' award-winning frequent flyer program",
    specialCalculation: "standard",
    minPoints: 1000,
    maxPoints: 1500000,
    transferPartners: ["Oneworld Alliance", "Qatar Partners"],
    expiryPeriod: "3 years",
    tier: "elite",
    isActive: true,
    lastUpdated: "2024-01-24"
  },
  {
    id: "indigo",
    name: "IndiGo 6E Rewards",
    rate: 0.30,
    category: "airlines",
    description: "IndiGo's frequent flyer program for domestic travel",
    specialCalculation: "standard",
    minPoints: 1000,
    maxPoints: 300000,
    transferPartners: ["6E Partners"],
    expiryPeriod: "1 year",
    tier: "basic",
    isActive: true,
    lastUpdated: "2024-01-15"
  },
  {
    id: "spicejet",
    name: "SpiceClub",
    rate: 0.25,
    category: "airlines",
    description: "SpiceJet's rewards program with flexible redemption options",
    specialCalculation: "standard",
    minPoints: 1500,
    maxPoints: 250000,
    transferPartners: ["SpiceJet Partners"],
    expiryPeriod: "1 year",
    tier: "basic",
    isActive: true,
    lastUpdated: "2024-01-10"
  },

  // Hotels
  {
    id: "marriott",
    name: "Marriott Bonvoy",
    rate: 0.55,
    category: "hotels",
    description: "Marriott's global hotel loyalty program with elite benefits",
    specialCalculation: "standard",
    minPoints: 1000,
    maxPoints: 2000000,
    transferPartners: ["Airlines", "Car Rentals", "Experiences"],
    expiryPeriod: "2 years",
    tier: "elite",
    isActive: true,
    lastUpdated: "2024-01-25"
  },
  {
    id: "accor",
    name: "Accor ALL (per 2,000 points)",
    rate: 0.50,
    category: "hotels",
    description: "Accor's ALL loyalty program with unique point calculation",
    specialCalculation: "per_2000_points",
    minPoints: 2000,
    maxPoints: 1000000,
    transferPartners: ["Airlines", "Accor Partners"],
    expiryPeriod: "2 years",
    tier: "premium",
    isActive: true,
    lastUpdated: "2024-01-20"
  },
  {
    id: "ihg",
    name: "IHG One Rewards",
    rate: 0.40,
    category: "hotels",
    description: "IHG's hotel rewards program with flexible point redemption",
    specialCalculation: "standard",
    minPoints: 1000,
    maxPoints: 1500000,
    transferPartners: ["Airlines", "IHG Partners"],
    expiryPeriod: "No expiry",
    tier: "premium",
    isActive: true,
    lastUpdated: "2024-01-22"
  },
  {
    id: "hilton",
    name: "Hilton Honors",
    rate: 0.35,
    category: "hotels",
    description: "Hilton's hotel loyalty program with award nights and experiences",
    specialCalculation: "standard",
    minPoints: 1000,
    maxPoints: 2000000,
    transferPartners: ["Airlines", "Amazon", "Lyft"],
    expiryPeriod: "No expiry",
    tier: "premium",
    isActive: true,
    lastUpdated: "2024-01-24"
  },
  {
    id: "itc",
    name: "ITC Royal Club",
    rate: 0.40,
    category: "hotels",
    description: "ITC Hotels' luxury loyalty program with Indian hospitality focus",
    specialCalculation: "standard",
    minPoints: 1000,
    maxPoints: 500000,
    transferPartners: ["ITC Partners"],
    expiryPeriod: "2 years",
    tier: "premium",
    isActive: true,
    lastUpdated: "2024-01-18"
  },
  {
    id: "taj",
    name: "Taj InnerCircle",
    rate: 0.45,
    category: "hotels",
    description: "Taj Hotels' premium loyalty program with exclusive benefits",
    specialCalculation: "standard",
    minPoints: 1000,
    maxPoints: 750000,
    transferPartners: ["Tata Group Partners"],
    expiryPeriod: "2 years",
    tier: "elite",
    isActive: true,
    lastUpdated: "2024-01-20"
  }
];

export const pointCategoriesData: PointCategory[] = [
  {
    id: "credit-cards",
    name: "Credit Cards",
    description: "Reward points from various credit card programs",
    icon: "💳",
    pointTypes: [
      "axis-edge-rewards", "axis-edge-miles", "hdfc-infinia", 
      "icici-payback", "yes-rewards", "sbi-simplysave", 
      "sc-rewards", "amex-membership"
    ]
  },
  {
    id: "airlines",
    name: "Airlines",
    description: "Frequent flyer miles and points from airline loyalty programs",
    icon: "✈️",
    pointTypes: [
      "air-india", "vistara", "emirates", "qatar", "indigo", "spicejet"
    ]
  },
  {
    id: "hotels",
    name: "Hotels",
    description: "Hotel loyalty points from various hospitality chains",
    icon: "🏨",
    pointTypes: [
      "marriott", "accor", "ihg", "hilton", "itc", "taj"
    ]
  }
];

export const calculationFormulas = {
  standard: (points: number, rate: number) => points * rate,
  per_2000_points: (points: number, rate: number) => (points / 2000) * 1000,
  per_1000_points: (points: number, rate: number) => (points / 1000) * rate * 1000
};

export const popularCalculations = [
  { pointTypeId: "hdfc-infinia", points: 50000, description: "50K HDFC Infinia points" },
  { pointTypeId: "vistara", points: 25000, description: "25K Vistara Club Vantage points" },
  { pointTypeId: "marriott", points: 100000, description: "100K Marriott Bonvoy points" },
  { pointTypeId: "emirates", points: 30000, description: "30K Emirates Skywards miles" },
  { pointTypeId: "amex-membership", points: 75000, description: "75K AmEx Membership Rewards" }
];

export const conversionRates = {
  "hdfc-infinia": {
    "vistara": { ratio: "5:4", description: "5 HDFC points = 4 Vistara points" },
    "air-india": { ratio: "5:4", description: "5 HDFC points = 4 Air India points" }
  },
  "amex-membership": {
    "emirates": { ratio: "1:1", description: "1:1 transfer to Emirates" },
    "qatar": { ratio: "1:1", description: "1:1 transfer to Qatar Airways" }
  }
}; 