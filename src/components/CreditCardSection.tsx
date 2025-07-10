
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CreditCard, Star, Clock, TrendingUp, Plus } from "lucide-react";
import PostVoucherModal from "./PostVoucherModal";
import SwipeableVoucherCard from "./SwipeableVoucherCard";
import ChatModal from "./ChatModal";
import SellerCard from "./SellerCard";

const creditCardData = [
  {
    id: 1,
    bank: "HDFC Bank",
    card: "Regalia Gold",
    points: 50000,
    value: 17500,
    salePrice: 15000,
    ratePerPoint: 0.30,
    seller: {
      name: "Arjun K.",
      rating: 4.9,
      totalTransactions: 127,
      successRate: 98.5,
      joinDate: '2023-01-15',
      kycStatus: 'verified' as const,
      memberTier: 'gold' as const,
      responseTime: '< 2 hrs',
      lastActive: '2 hours ago',
      totalEarnings: 85000,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun',
      verificationBadges: ['Phone Verified', 'Email Verified', 'Bank Verified']
    },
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
    seller: {
      name: "Priya M.",
      rating: 4.8,
      totalTransactions: 89,
      successRate: 96.2,
      joinDate: '2023-03-20',
      kycStatus: 'verified' as const,
      memberTier: 'silver' as const,
      responseTime: '< 1 hr',
      lastActive: '1 hour ago',
      totalEarnings: 62000,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
      verificationBadges: ['Phone Verified', 'Email Verified']
    },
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
    seller: {
      name: "Rohit S.",
      rating: 4.7,
      totalTransactions: 65,
      successRate: 94.8,
      joinDate: '2023-02-10',
      kycStatus: 'verified' as const,
      memberTier: 'bronze' as const,
      responseTime: '< 3 hrs',
      lastActive: '4 hours ago',
      totalEarnings: 45000,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rohit',
      verificationBadges: ['Phone Verified', 'Email Verified']
    },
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
    seller: {
      name: "Anita R.",
      rating: 4.9,
      totalTransactions: 156,
      successRate: 97.2,
      joinDate: '2022-11-05',
      kycStatus: 'verified' as const,
      memberTier: 'platinum' as const,
      responseTime: '< 1 hr',
      lastActive: '1 hour ago',
      totalEarnings: 95000,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Anita',
      verificationBadges: ['Phone Verified', 'Email Verified', 'Bank Verified', 'Address Verified']
    },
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
    seller: {
      name: "Vivek T.",
      rating: 4.6,
      totalTransactions: 78,
      successRate: 93.5,
      joinDate: '2023-04-15',
      kycStatus: 'verified' as const,
      memberTier: 'silver' as const,
      responseTime: '< 2 hrs',
      lastActive: '3 hours ago',
      totalEarnings: 58000,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vivek',
      verificationBadges: ['Phone Verified', 'Email Verified']
    },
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
    seller: {
      name: "Smita L.",
      rating: 4.8,
      totalTransactions: 92,
      successRate: 96.7,
      joinDate: '2023-01-20',
      kycStatus: 'verified' as const,
      memberTier: 'gold' as const,
      responseTime: '< 2 hrs',
      lastActive: '2 hours ago',
      totalEarnings: 67000,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Smita',
      verificationBadges: ['Phone Verified', 'Email Verified', 'Bank Verified']
    },
    timeLeft: "4 hours",
    category: "premium",
    featured: false,
  },
];

const CreditCardSection = () => {
  const [filterBank, setFilterBank] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [userPoints, setUserPoints] = useState<any[]>([]);

  const handlePostPoints = (newPoints: any) => {
    setUserPoints(prev => [newPoints, ...prev]);
  };

  const handleEditPoints = (points: any) => {
    console.log("Edit points:", points);
  };

  const handleDeletePoints = (id: number) => {
    setUserPoints(prev => prev.filter(p => p.id !== id));
  };

  const filteredData = creditCardData
    .filter(item => filterBank === "all" || item.bank === filterBank)
    .filter(item => filterCategory === "all" || item.category === filterCategory)
    .sort((a, b) => {
      if (sortBy === "featured") return b.featured ? 1 : -1;
      if (sortBy === "value") return b.value - a.value;
      return 0;
    });

  return (
    <div className="space-y-6">
      {/* Header with Sell Button */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <CreditCard className="h-8 w-8 text-blue-600" />
            Credit Card Points Marketplace
          </h2>
          <p className="text-gray-600 mt-2">
            Convert your credit card reward points to cash with trusted buyers
          </p>
        </div>
        <div className="flex gap-2">
          <PostVoucherModal category="credit-cards" onPost={handlePostPoints} />
          <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            <Plus className="h-4 w-4 mr-2" />
            Sell Your Points
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Bank:</span>
          <Select value={filterBank} onValueChange={setFilterBank}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Banks</SelectItem>
              <SelectItem value="HDFC Bank">HDFC Bank</SelectItem>
              <SelectItem value="Axis Bank">Axis Bank</SelectItem>
              <SelectItem value="ICICI Bank">ICICI Bank</SelectItem>
              <SelectItem value="SBI Bank">SBI Bank</SelectItem>
              <SelectItem value="Standard Chartered">Standard Chartered</SelectItem>
              <SelectItem value="Kotak Mahindra">Kotak Mahindra</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Category:</span>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="premium">Premium</SelectItem>
              <SelectItem value="super-premium">Super Premium</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Sort by:</span>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="value">Highest Value</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* User's Posted Points */}
      {userPoints.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-blue-600">Your Posted Points</h3>
          <div className="space-y-4">
            {userPoints.map((points) => (
              <SwipeableVoucherCard
                key={points.id}
                voucher={points}
                onEdit={handleEditPoints}
                onDelete={handleDeletePoints}
              />
            ))}
          </div>
        </div>
      )}

      {/* Enhanced Credit Card Listings */}
      <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredData.map((item) => (
          <Card key={item.id} className={`hover:shadow-xl transition-all duration-300 border-0 bg-gradient-to-br ${
            item.featured ? 'from-blue-50 to-white ring-2 ring-blue-200' : 'from-white to-gray-50/50'
          }`}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg">
                    <CreditCard className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">{item.bank}</h3>
                    <p className="text-sm text-gray-600">{item.card}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  {item.featured && <Badge className="bg-blue-500 text-white">Featured</Badge>}
                  <Badge variant="outline" className="text-xs">
                    <Clock className="h-3 w-3 mr-1" />
                    {item.timeLeft}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">Available Points</span>
                  <span className="text-2xl font-bold text-blue-600">{item.points.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Rate per Point</span>
                  <span className="text-lg font-semibold text-green-600">₹{item.ratePerPoint}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Value: ₹{item.value.toLocaleString()}</p>
                  <p className="text-2xl font-bold text-green-600">₹{item.salePrice.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <Badge className="bg-green-100 text-green-800 text-lg px-3 py-1">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    Save ₹{(item.value - item.salePrice).toLocaleString()}
                  </Badge>
                </div>
              </div>

              {/* Seller Card */}
              <SellerCard seller={item.seller} />
              
              <div className="flex gap-2">
                <ChatModal 
                  sellerName={item.seller.name}
                  sellerRating={item.seller.rating}
                  productTitle={`${item.bank} ${item.card} Points`}
                  productPrice={item.salePrice}
                />
                <Button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  Buy Points
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Popular Banks */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5 text-blue-600" />
            Popular Banks
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {["HDFC Bank", "Axis Bank", "ICICI Bank", "SBI Bank", "Kotak", "IndusInd"].map((bank) => (
              <div key={bank} className="text-center p-4 bg-white rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                <div className="text-2xl mb-2">🏦</div>
                <p className="font-semibold text-sm">{bank}</p>
                <p className="text-xs text-green-600">0.30-0.35/point</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Safety Notice */}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="py-4">
          <div className="flex items-center gap-3">
            <div className="text-2xl">🛡️</div>
            <div>
              <h4 className="font-semibold text-blue-900">Safe Transaction Guarantee</h4>
              <p className="text-sm text-blue-700">
                All points are verified before listing. Full refund if points are invalid. KYC verified sellers only.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CreditCardSection;
