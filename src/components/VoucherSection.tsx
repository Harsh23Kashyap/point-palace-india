
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Gift, ShoppingBag, Car, Utensils, Star, Clock, Percent, Zap, FileText, Info } from "lucide-react";
import PostVoucherModal from "./PostVoucherModal";
import SwipeableVoucherCard from "./SwipeableVoucherCard";

const voucherData = [
  {
    id: 1,
    brand: "Amazon",
    type: "Gift Card",
    value: 1000,
    salePrice: 940,
    discount: 6.0,
    seller: "Rahul M.",
    rating: 4.9,
    timeLeft: "3 hours",
    category: "shopping",
    featured: true,
    icon: "🛒",
    description: "Valid for 1 year, works on all products",
    source: "Credit Card Rewards",
    voucherType: "gift-card",
    tnc: "Valid for 1 year from purchase. Non-transferable. Can be used for any product on Amazon.in"
  },
  {
    id: 2,
    brand: "BookMyShow",
    type: "BOGO Offer",
    value: 500,
    salePrice: 250,
    discount: 50.0,
    seller: "Priya K.",
    rating: 4.8,
    timeLeft: "1 day",
    category: "entertainment",
    featured: true,
    icon: "🎬",
    description: "Buy 1 Get 1 Free - Valid for 2 weeks",
    source: "Bank Offer",
    voucherType: "percentage-off",
    tnc: "Valid for 2 weeks. BOGO offer on movie tickets. Maximum discount ₹200 per ticket."
  },
  {
    id: 3,
    brand: "CultFit",
    type: "Membership Voucher",
    value: 2000,
    salePrice: 1600,
    discount: 20.0,
    seller: "Fitness Pro",
    rating: 4.7,
    timeLeft: "5 hours",
    category: "fitness",
    featured: false,
    icon: "💪",
    description: "3-month Elite membership",
    source: "Corporate Benefits",
    voucherType: "service-voucher",
    tnc: "Valid for 3 months Elite membership. Can be used across all CultFit centers."
  },
  {
    id: 4,
    brand: "Perplexity",
    type: "Pro Plan",
    value: 2000,
    salePrice: 1500,
    discount: 25.0,
    seller: "Tech Guru",
    rating: 4.9,
    timeLeft: "2 hours",
    category: "subscription",
    featured: true,
    icon: "🤖",
    description: "1 year Pro subscription",
    source: "Startup Credits",
    voucherType: "subscription",
    tnc: "Valid for 1 year Perplexity Pro. Includes unlimited Pro searches and Claude-3 access."
  },
  {
    id: 5,
    brand: "Lakme Salon",
    type: "Service Voucher",
    value: 1500,
    salePrice: 1200,
    discount: 20.0,
    seller: "Beauty Expert",
    rating: 4.6,
    timeLeft: "1 day",
    category: "beauty",
    featured: false,
    icon: "💄",
    description: "Hair & beauty services",
    source: "Gift Received",
    voucherType: "service-voucher",
    tnc: "Valid for 6 months. Can be used for hair cut, color, and beauty treatments."
  },
  {
    id: 6,
    brand: "Taj Hotels",
    type: "Dining Voucher",
    value: 5000,
    salePrice: 4250,
    discount: 15.0,
    seller: "Hospitality Pro",
    rating: 4.8,
    timeLeft: "6 hours",
    category: "dining",
    featured: true,
    icon: "🏨",
    description: "Fine dining experience",
    source: "Corporate Gift",
    voucherType: "service-voucher",
    tnc: "Valid at all Taj hotel restaurants. Advance booking required. Valid for 1 year."
  },
  {
    id: 7,
    brand: "Miscellaneous",
    type: "Custom Item",
    value: 800,
    salePrice: 600,
    discount: 25.0,
    seller: "Various Seller",
    rating: 4.3,
    timeLeft: "3 days",
    category: "miscellaneous",
    featured: false,
    icon: "📦",
    description: "Limited edition collectible",
    source: "Personal Collection",
    voucherType: "physical-item",
    tnc: "Physical item. Shipping charges apply. No returns."
  }
];

const VoucherSection = () => {
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [userVouchers, setUserVouchers] = useState<any[]>([]);

  const handlePostVoucher = (newVoucher: any) => {
    setUserVouchers(prev => [newVoucher, ...prev]);
  };

  const handleEditVoucher = (voucher: any) => {
    console.log("Edit voucher:", voucher);
  };

  const handleDeleteVoucher = (id: number) => {
    setUserVouchers(prev => prev.filter(v => v.id !== id));
  };

  const filteredData = voucherData
    .filter(item => filterCategory === "all" || item.category === filterCategory)
    .filter(item => filterType === "all" || item.voucherType === filterType)
    .sort((a, b) => {
      if (sortBy === "featured") return b.featured ? 1 : -1;
      if (sortBy === "discount") return b.discount - a.discount;
      if (sortBy === "value") return b.value - a.value;
      return 0;
    });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "shopping": return <ShoppingBag className="h-4 w-4" />;
      case "dining": return <Utensils className="h-4 w-4" />;
      case "fitness": return <Zap className="h-4 w-4" />;
      case "beauty": return <Star className="h-4 w-4" />;
      case "entertainment": return <Zap className="h-4 w-4" />;
      case "subscription": return <FileText className="h-4 w-4" />;
      case "miscellaneous": return <Gift className="h-4 w-4" />;
      default: return <Gift className="h-4 w-4" />;
    }
  };

  const getVoucherTypeBadge = (type: string) => {
    switch (type) {
      case "gift-card": return <Badge className="bg-green-100 text-green-800">Gift Card</Badge>;
      case "percentage-off": return <Badge className="bg-orange-100 text-orange-800">% Off</Badge>;
      case "service-voucher": return <Badge className="bg-blue-100 text-blue-800">Service</Badge>;
      case "subscription": return <Badge className="bg-purple-100 text-purple-800">Subscription</Badge>;
      case "physical-item": return <Badge className="bg-gray-100 text-gray-800">Physical</Badge>;
      default: return <Badge variant="outline">Other</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Gift className="h-8 w-8 text-green-600" />
            Vouchers & BOGO Marketplace
          </h2>
          <p className="text-gray-600 mt-2">
            Get the best deals on gift cards, vouchers and BOGO offers
          </p>
        </div>
        <div className="flex gap-2">
          <PostVoucherModal category="vouchers" onPost={handlePostVoucher} />
          <Button className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700">
            Browse All
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Category:</span>
          <Select value={filterCategory} onValueChange={setFilterCategory}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="shopping">Shopping</SelectItem>
              <SelectItem value="dining">Dining</SelectItem>
              <SelectItem value="fitness">Fitness</SelectItem>
              <SelectItem value="beauty">Beauty</SelectItem>
              <SelectItem value="entertainment">Entertainment</SelectItem>
              <SelectItem value="subscription">Subscriptions</SelectItem>
              <SelectItem value="miscellaneous">Miscellaneous</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Type:</span>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="gift-card">Gift Cards</SelectItem>
              <SelectItem value="percentage-off">% Off Deals</SelectItem>
              <SelectItem value="service-voucher">Service Vouchers</SelectItem>
              <SelectItem value="subscription">Subscriptions</SelectItem>
              <SelectItem value="physical-item">Physical Items</SelectItem>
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
              <SelectItem value="discount">Best Discount</SelectItem>
              <SelectItem value="value">Highest Value</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* User's Posted Vouchers */}
      {userVouchers.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-green-600">Your Posted Vouchers</h3>
          <div className="space-y-4">
            {userVouchers.map((voucher) => (
              <SwipeableVoucherCard
                key={voucher.id}
                voucher={voucher}
                onEdit={handleEditVoucher}
                onDelete={handleDeleteVoucher}
              />
            ))}
          </div>
        </div>
      )}

      {/* Voucher Listings */}
      <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredData.map((item) => (
          <Card key={item.id} className={`hover:shadow-lg transition-all ${item.featured ? 'ring-2 ring-green-500 bg-gradient-to-br from-green-50 to-white' : ''}`}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{item.icon}</div>
                  <div>
                    <h3 className="font-semibold text-lg">{item.brand}</h3>
                    <p className="text-sm text-gray-600">{item.type}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  {item.featured && <Badge className="bg-green-500">Featured</Badge>}
                  <Badge variant="outline" className="text-xs">
                    <Clock className="h-3 w-3 mr-1" />
                    {item.timeLeft}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Value: ₹{item.value}</p>
                    <p className="text-2xl font-bold text-green-600">₹{item.salePrice}</p>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-orange-100 text-orange-800 text-lg px-3 py-1">
                      <Percent className="h-4 w-4 mr-1" />
                      {item.discount}% OFF
                    </Badge>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  {getVoucherTypeBadge(item.voucherType)}
                  <Badge variant="secondary" className="text-xs">
                    <Info className="h-3 w-3 mr-1" />
                    {item.source}
                  </Badge>
                </div>
                
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-600">{item.description}</p>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{item.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {getCategoryIcon(item.category)}
                    <span className="capitalize text-gray-600">{item.category}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between gap-2">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm">
                        <FileText className="h-3 w-3 mr-1" />
                        View T&C
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>{item.brand} - Terms & Conditions</DialogTitle>
                      </DialogHeader>
                      <div className="space-y-3">
                        <p className="text-sm text-gray-700">{item.tnc}</p>
                        <div className="bg-yellow-50 p-3 rounded-lg">
                          <p className="text-xs text-yellow-800">
                            <strong>Source:</strong> {item.source}
                          </p>
                          <p className="text-xs text-yellow-800">
                            <strong>Type:</strong> {item.voucherType.replace('-', ' ')}
                          </p>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                  <Button className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700">
                    Buy Now
                  </Button>
                </div>
                
                <div className="text-center">
                  <p className="text-sm text-gray-600">
                    by <span className="font-medium">{item.seller}</span>
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Popular Brands */}
      <Card className="bg-gradient-to-r from-green-50 to-teal-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gift className="h-5 w-5 text-green-600" />
            Popular Voucher Brands
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {["Amazon", "Flipkart", "Myntra", "Swiggy", "Zomato", "Uber"].map((brand) => (
              <div key={brand} className="text-center p-4 bg-white rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                <div className="text-2xl mb-2">
                  {brand === "Amazon" && "🛒"}
                  {brand === "Flipkart" && "🛍️"}
                  {brand === "Myntra" && "👗"}
                  {brand === "Swiggy" && "🍽️"}
                  {brand === "Zomato" && "🍕"}
                  {brand === "Uber" && "🚗"}
                </div>
                <p className="font-semibold text-sm">{brand}</p>
                <p className="text-xs text-green-600">5-15% OFF</p>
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
                All vouchers are verified before listing. Full refund if voucher is invalid. KYC verified sellers only.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VoucherSection;
