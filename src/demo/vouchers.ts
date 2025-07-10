export interface VoucherImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
  size: number; // in bytes
  mimeType: string;
  uploadedAt: string;
}

export interface VoucherLocation {
  country: string;
  state?: string;
  city?: string;
  pincode?: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export interface VoucherSeller {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  rating: number;
  totalSales: number;
  joinedDate: string;
  isVerified: boolean;
  location: VoucherLocation;
}

export interface Voucher {
  id: string;
  title: string;
  description: string;
  originalPrice: number;
  salePrice: number;
  discount: number; // calculated percentage
  type: VoucherType;
  brand: string;
  category: VoucherCategory;
  validity: string;
  terms: string;
  images: VoucherImage[];
  seller: VoucherSeller;
  status: 'active' | 'sold' | 'expired' | 'draft' | 'pending' | 'rejected';
  views: number;
  favorites: number;
  isNegotiable: boolean;
  quantity: number;
  tags: string[];
  condition: 'new' | 'like-new' | 'good' | 'fair';
  expiryDate?: string;
  createdAt: string;
  updatedAt: string;
  soldAt?: string;
  featuredUntil?: string;
  reportCount: number;
  isVerified: boolean;
  deliveryMethod: 'digital' | 'physical' | 'pickup' | 'both';
  location?: VoucherLocation;
  boost: {
    isActive: boolean;
    expiresAt?: string;
    type?: 'premium' | 'featured' | 'highlighted';
  };
}

export interface NewVoucher {
  title: string;
  description: string;
  originalPrice: number;
  salePrice: number;
  type: VoucherType;
  brand: string;
  category: VoucherCategory;
  validity: string;
  terms: string;
  images: File[] | string[]; // File objects for new uploads, URLs for existing
  isNegotiable?: boolean;
  quantity?: number;
  tags?: string[];
  condition?: 'new' | 'like-new' | 'good' | 'fair';
  expiryDate?: string;
  deliveryMethod?: 'digital' | 'physical' | 'pickup' | 'both';
  location?: Partial<VoucherLocation>;
}

export type VoucherType = 
  | 'gift-card' 
  | 'service-voucher' 
  | 'dining-voucher' 
  | 'bogo-offer' 
  | 'subscription'
  | 'points'
  | 'cashback'
  | 'miles-transfer'
  | 'flight-voucher'
  | 'hotel-voucher'
  | 'upgrade-voucher'
  | 'lounge-access'
  | 'streaming'
  | 'music'
  | 'software'
  | 'fitness'
  | 'other';

export type VoucherCategory = 
  | 'vouchers'
  | 'credit-cards'
  | 'travel'
  | 'subscriptions'
  | 'entertainment'
  | 'shopping'
  | 'food'
  | 'services'
  | 'other';

export interface VoucherDraft {
  id: string;
  voucherData: Partial<NewVoucher>;
  lastSaved: string;
  autoSaved: boolean;
}

export interface VoucherTemplate {
  id: string;
  name: string;
  description: string;
  template: Partial<NewVoucher>;
  category: VoucherCategory;
  usageCount: number;
  isPopular: boolean;
  createdAt: string;
}

export const voucherTypeMappings: Record<VoucherCategory, VoucherType[]> = {
  'vouchers': ['gift-card', 'service-voucher', 'dining-voucher', 'bogo-offer', 'subscription'],
  'credit-cards': ['points', 'cashback', 'miles-transfer'],
  'travel': ['flight-voucher', 'hotel-voucher', 'upgrade-voucher', 'lounge-access'],
  'subscriptions': ['streaming', 'music', 'software', 'fitness'],
  'entertainment': ['streaming', 'music', 'gift-card'],
  'shopping': ['gift-card', 'cashback', 'bogo-offer'],
  'food': ['dining-voucher', 'gift-card', 'bogo-offer'],
  'services': ['service-voucher', 'gift-card'],
  'other': ['other']
};

export const voucherConditions = [
  { value: 'new', label: 'New', description: 'Brand new, unused voucher' },
  { value: 'like-new', label: 'Like New', description: 'Barely used, excellent condition' },
  { value: 'good', label: 'Good', description: 'Some usage but still valuable' },
  { value: 'fair', label: 'Fair', description: 'Well used but functional' }
];

export const deliveryMethods = [
  { value: 'digital', label: 'Digital Delivery', description: 'Sent via email/app' },
  { value: 'physical', label: 'Physical Delivery', description: 'Shipped to address' },
  { value: 'pickup', label: 'Local Pickup', description: 'Meet in person' },
  { value: 'both', label: 'Both Options', description: 'Digital or physical' }
];

// Sample voucher data
export const vouchersData: Voucher[] = [
  {
    id: "voucher-001",
    title: "Amazon Gift Card - ₹5000",
    description: "Unused Amazon gift card valid for all products. Perfect for online shopping across all categories including electronics, books, fashion, and more.",
    originalPrice: 5000,
    salePrice: 4750,
    discount: 5.0,
    type: "gift-card",
    brand: "Amazon",
    category: "vouchers",
    validity: "Valid till December 2025",
    terms: "Non-transferable after purchase. Valid for Indian Amazon site only. No expiration date.",
    images: [
      {
        id: "img-001",
        url: "/voucher-images/amazon-gift-card.jpg",
        alt: "Amazon Gift Card",
        isPrimary: true,
        size: 245760,
        mimeType: "image/jpeg",
        uploadedAt: "2024-01-15T10:30:00Z"
      }
    ],
    seller: {
      id: "seller-001",
      name: "Priya Sharma",
      email: "priya.sharma@email.com",
      phone: "+91-9876543210",
      avatar: "/avatars/priya.jpg",
      rating: 4.8,
      totalSales: 127,
      joinedDate: "2023-06-15",
      isVerified: true,
      location: {
        country: "India",
        state: "Maharashtra",
        city: "Mumbai",
        pincode: "400001"
      }
    },
    status: "active",
    views: 234,
    favorites: 18,
    isNegotiable: false,
    quantity: 1,
    tags: ["amazon", "gift-card", "shopping", "online"],
    condition: "new",
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-20T14:20:00Z",
    reportCount: 0,
    isVerified: true,
    deliveryMethod: "digital",
    boost: {
      isActive: false
    }
  },
  {
    id: "voucher-002",
    title: "Netflix Premium Subscription - 6 Months",
    description: "6-month Netflix premium subscription with 4K streaming and 4 simultaneous screens. Already activated, 5 months remaining.",
    originalPrice: 2400,
    salePrice: 1800,
    discount: 25.0,
    type: "streaming",
    brand: "Netflix",
    category: "subscriptions",
    validity: "5 months remaining (till June 2024)",
    terms: "Account credentials will be shared. No password changes allowed. Family-friendly content only.",
    images: [
      {
        id: "img-002",
        url: "/voucher-images/netflix-premium.jpg",
        alt: "Netflix Premium",
        isPrimary: true,
        size: 189440,
        mimeType: "image/jpeg",
        uploadedAt: "2024-01-18T09:15:00Z"
      }
    ],
    seller: {
      id: "seller-002",
      name: "Rahul Kumar",
      email: "rahul.kumar@email.com",
      rating: 4.6,
      totalSales: 89,
      joinedDate: "2023-04-20",
      isVerified: true,
      location: {
        country: "India",
        state: "Delhi",
        city: "New Delhi",
        pincode: "110001"
      }
    },
    status: "active",
    views: 156,
    favorites: 23,
    isNegotiable: true,
    quantity: 1,
    tags: ["netflix", "streaming", "premium", "subscription"],
    condition: "like-new",
    expiryDate: "2024-06-30",
    createdAt: "2024-01-18T09:15:00Z",
    updatedAt: "2024-01-22T11:45:00Z",
    reportCount: 0,
    isVerified: false,
    deliveryMethod: "digital",
    boost: {
      isActive: true,
      expiresAt: "2024-02-15T23:59:59Z",
      type: "featured"
    }
  },
  {
    id: "voucher-003",
    title: "HDFC Credit Card Points - 50,000",
    description: "Transfer 50,000 HDFC Infinia reward points to your account. Equivalent to ₹25,000 value when redeemed correctly.",
    originalPrice: 25000,
    salePrice: 22000,
    discount: 12.0,
    type: "points",
    brand: "HDFC Bank",
    category: "credit-cards",
    validity: "Points valid for 5 years from transfer",
    terms: "Requires HDFC credit card for transfer. Transfer takes 2-3 business days. Buyer must have existing HDFC relationship.",
    images: [
      {
        id: "img-003",
        url: "/voucher-images/hdfc-points.jpg",
        alt: "HDFC Reward Points",
        isPrimary: true,
        size: 167890,
        mimeType: "image/jpeg",
        uploadedAt: "2024-01-20T16:20:00Z"
      }
    ],
    seller: {
      id: "seller-003",
      name: "Amit Patel",
      email: "amit.patel@email.com",
      rating: 4.9,
      totalSales: 156,
      joinedDate: "2023-02-10",
      isVerified: true,
      location: {
        country: "India",
        state: "Gujarat",
        city: "Ahmedabad",
        pincode: "380001"
      }
    },
    status: "active",
    views: 89,
    favorites: 12,
    isNegotiable: false,
    quantity: 1,
    tags: ["hdfc", "points", "credit-card", "rewards"],
    condition: "new",
    createdAt: "2024-01-20T16:20:00Z",
    updatedAt: "2024-01-21T08:30:00Z",
    reportCount: 0,
    isVerified: true,
    deliveryMethod: "digital",
    boost: {
      isActive: false
    }
  },
  {
    id: "voucher-004",
    title: "Zomato Gold Membership - 1 Year",
    description: "1-year Zomato Gold membership with unlimited free deliveries and exclusive restaurant discounts. Valid across India.",
    originalPrice: 1200,
    salePrice: 950,
    discount: 20.8,
    type: "dining-voucher",
    brand: "Zomato",
    category: "food",
    validity: "11 months remaining",
    terms: "Account will be shared. Location can be changed once per month. No misuse policy applies.",
    images: [
      {
        id: "img-004",
        url: "/voucher-images/zomato-gold.jpg",
        alt: "Zomato Gold",
        isPrimary: true,
        size: 201350,
        mimeType: "image/jpeg",
        uploadedAt: "2024-01-22T12:10:00Z"
      }
    ],
    seller: {
      id: "seller-004",
      name: "Sneha Reddy",
      email: "sneha.reddy@email.com",
      rating: 4.7,
      totalSales: 203,
      joinedDate: "2023-01-15",
      isVerified: true,
      location: {
        country: "India",
        state: "Karnataka",
        city: "Bangalore",
        pincode: "560001"
      }
    },
    status: "active",
    views: 178,
    favorites: 31,
    isNegotiable: true,
    quantity: 1,
    tags: ["zomato", "food", "delivery", "dining"],
    condition: "good",
    expiryDate: "2024-12-31",
    createdAt: "2024-01-22T12:10:00Z",
    updatedAt: "2024-01-24T10:15:00Z",
    reportCount: 0,
    isVerified: false,
    deliveryMethod: "digital",
    boost: {
      isActive: false
    }
  },
  {
    id: "voucher-005",
    title: "Spotify Premium Family - 3 Months",
    description: "3-month Spotify Premium Family plan supporting up to 6 users. High-quality music streaming with offline downloads.",
    originalPrice: 537,
    salePrice: 400,
    discount: 25.5,
    type: "music",
    brand: "Spotify",
    category: "subscriptions",
    validity: "2.5 months remaining",
    terms: "Family invite will be sent. Do not change plan or remove members. Ad-free listening guaranteed.",
    images: [
      {
        id: "img-005",
        url: "/voucher-images/spotify-family.jpg",
        alt: "Spotify Premium Family",
        isPrimary: true,
        size: 178920,
        mimeType: "image/jpeg",
        uploadedAt: "2024-01-25T14:30:00Z"
      }
    ],
    seller: {
      id: "seller-005",
      name: "Vikram Singh",
      email: "vikram.singh@email.com",
      rating: 4.5,
      totalSales: 67,
      joinedDate: "2023-08-20",
      isVerified: false,
      location: {
        country: "India",
        state: "Punjab",
        city: "Chandigarh",
        pincode: "160001"
      }
    },
    status: "active",
    views: 134,
    favorites: 19,
    isNegotiable: false,
    quantity: 2,
    tags: ["spotify", "music", "premium", "family"],
    condition: "like-new",
    expiryDate: "2024-04-15",
    createdAt: "2024-01-25T14:30:00Z",
    updatedAt: "2024-01-26T09:45:00Z",
    reportCount: 0,
    isVerified: false,
    deliveryMethod: "digital",
    boost: {
      isActive: true,
      expiresAt: "2024-02-10T23:59:59Z",
      type: "highlighted"
    }
  },
  {
    id: "voucher-006",
    title: "Emirates Skywards Miles - 25,000",
    description: "Transfer 25,000 Emirates Skywards miles to your account. Perfect for flight bookings or upgrades to business class.",
    originalPrice: 15000,
    salePrice: 13500,
    discount: 10.0,
    type: "miles-transfer",
    brand: "Emirates",
    category: "travel",
    validity: "Miles never expire",
    terms: "Skywards number required for transfer. Transfer fee of AED 20 applies. Takes 5-7 working days.",
    images: [
      {
        id: "img-006",
        url: "/voucher-images/emirates-miles.jpg",
        alt: "Emirates Skywards Miles",
        isPrimary: true,
        size: 234560,
        mimeType: "image/jpeg",
        uploadedAt: "2024-01-26T11:20:00Z"
      }
    ],
    seller: {
      id: "seller-006",
      name: "Sarah Ahmed",
      email: "sarah.ahmed@email.com",
      rating: 4.8,
      totalSales: 92,
      joinedDate: "2023-05-30",
      isVerified: true,
      location: {
        country: "India",
        state: "Tamil Nadu",
        city: "Chennai",
        pincode: "600001"
      }
    },
    status: "active",
    views: 67,
    favorites: 8,
    isNegotiable: true,
    quantity: 1,
    tags: ["emirates", "miles", "travel", "airline"],
    condition: "new",
    createdAt: "2024-01-26T11:20:00Z",
    updatedAt: "2024-01-27T16:10:00Z",
    reportCount: 0,
    isVerified: true,
    deliveryMethod: "digital",
    boost: {
      isActive: false
    }
  }
];

// Voucher templates for quick posting
export const voucherTemplates: VoucherTemplate[] = [
  {
    id: "template-001",
    name: "Amazon Gift Card",
    description: "Standard Amazon gift card template",
    template: {
      brand: "Amazon",
      category: "vouchers",
      type: "gift-card",
      terms: "Valid for Indian Amazon site only. No expiration date.",
      condition: "new",
      deliveryMethod: "digital",
      tags: ["amazon", "gift-card", "shopping"]
    },
    category: "vouchers",
    usageCount: 234,
    isPopular: true,
    createdAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "template-002",
    name: "Netflix Subscription",
    description: "Netflix premium/standard subscription template",
    template: {
      brand: "Netflix",
      category: "subscriptions",
      type: "streaming",
      terms: "Account credentials will be shared. No password changes allowed.",
      condition: "like-new",
      deliveryMethod: "digital",
      tags: ["netflix", "streaming", "subscription"]
    },
    category: "subscriptions",
    usageCount: 189,
    isPopular: true,
    createdAt: "2024-01-01T00:00:00Z"
  },
  {
    id: "template-003",
    name: "Credit Card Points",
    description: "Credit card reward points template",
    template: {
      category: "credit-cards",
      type: "points",
      terms: "Transfer takes 2-3 business days. Valid credit card relationship required.",
      condition: "new",
      deliveryMethod: "digital",
      tags: ["points", "credit-card", "rewards"]
    },
    category: "credit-cards",
    usageCount: 156,
    isPopular: true,
    createdAt: "2024-01-01T00:00:00Z"
  }
];

// Sample draft data
export const voucherDrafts: VoucherDraft[] = [
  {
    id: "draft-001",
    voucherData: {
      title: "Flipkart Gift Card - ₹2000",
      originalPrice: 2000,
      salePrice: 1900,
      brand: "Flipkart",
      category: "vouchers",
      type: "gift-card"
    },
    lastSaved: "2024-01-28T10:30:00Z",
    autoSaved: true
  }
];

export const popularBrands = [
  "Amazon", "Flipkart", "Netflix", "Spotify", "Zomato", "Swiggy", 
  "HDFC Bank", "ICICI Bank", "Axis Bank", "Emirates", "Vistara", 
  "Air India", "Marriott", "Taj Hotels", "ITC Hotels", "BookMyShow",
  "Paytm", "PhonePe", "Google Pay", "Uber", "Ola", "BigBasket"
];

export const popularTags = [
  "gift-card", "subscription", "points", "miles", "cashback", "voucher",
  "streaming", "music", "travel", "dining", "shopping", "entertainment",
  "premium", "family", "unlimited", "express", "gold", "platinum"
]; 