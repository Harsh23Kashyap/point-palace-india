import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Play, Tv, Music, Star, Clock, Zap, TrendingDown } from "lucide-react";
import PostVoucherModal from "./PostVoucherModal";
import SwipeableVoucherCard from "./SwipeableVoucherCard";

const subscriptionData = [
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
    discount: 16.7,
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

const SubscriptionSection = () => {
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [userSubscriptions, setUserSubscriptions] = useState<any[]>([]);

  const handlePostSubscription = (newSubscription: any) => {
    setUserSubscriptions(prev => [newSubscription, ...prev]);
  };

  const handleEditSubscription = (subscription: any) => {
    console.log("Edit subscription:", subscription);
  };

  const handleDeleteSubscription = (id: number) => {
    setUserSubscriptions(prev => prev.filter(s => s.id !== id));
  };

  const filteredData = subscriptionData
    .filter(item => filterCategory === "all" || item.category === filterCategory)
    .sort((a, b) => {
      if (sortBy === "featured") return b.featured ? 1 : -1;
      if (sortBy === "discount") return b.discount - a.discount;
      if (sortBy === "price") return a.salePrice - b.salePrice;
      return 0;
    });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Play className="h-8 w-8 text-purple-600" />
            Subscription Marketplace
          </h2>
          <p className="text-gray-600 mt-2">
            Get premium subscriptions at discounted rates from verified sellers
          </p>
        </div>
        <div className="flex gap-2">
          <PostVoucherModal category="subscriptions" onPost={handlePostSubscription} />
          <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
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
              <SelectItem value="all">All Services</SelectItem>
              <SelectItem value="streaming">Streaming</SelectItem>
              <SelectItem value="music">Music</SelectItem>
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
              <SelectItem value="price">Lowest Price</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Hot Deals Banner */}
      <Card className="bg-gradient-to-r from-red-500 to-orange-500 text-white">
        <CardContent className="py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Zap className="h-8 w-8" />
              <div>
                <h3 className="text-xl font-bold">🔥 Hot Deals Alert!</h3>
                <p className="opacity-90">Limited time offers - grab them before they expire!</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold">Up to 25% OFF</p>
              <p className="text-sm opacity-90">on premium subscriptions</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* User's Posted Subscriptions */}
      {userSubscriptions.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-purple-600">Your Posted Subscriptions</h3>
          <div className="space-y-4">
            {userSubscriptions.map((subscription) => (
              <SwipeableVoucherCard
                key={subscription.id}
                voucher={subscription}
                onEdit={handleEditSubscription}
                onDelete={handleDeleteSubscription}
              />
            ))}
          </div>
        </div>
      )}

      {/* Subscription Listings */}
      <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredData.map((item) => (
          <Card key={item.id} className={`hover:shadow-lg transition-all ${item.featured ? 'ring-2 ring-purple-500 bg-gradient-to-br from-purple-50 to-white' : ''}`}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{item.icon}</div>
                  <div>
                    <h3 className="font-semibold text-lg">{item.service}</h3>
                    <p className="text-sm text-gray-600">{item.plan}</p>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  {item.featured && <Badge className="bg-purple-500">Featured</Badge>}
                  <Badge variant="outline">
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
                    <p className="text-sm text-gray-500 line-through">₹{item.originalPrice}</p>
                    <p className="text-2xl font-bold text-green-600">₹{item.salePrice}</p>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-green-100 text-green-800 text-lg px-2 py-1">
                      <TrendingDown className="h-4 w-4 mr-1" />
                      {item.discount.toFixed(1)}% OFF
                    </Badge>
                  </div>
                </div>
                
                <div className="text-center py-2 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-green-600">
                    You Save: ₹{item.originalPrice - item.salePrice}
                  </p>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{item.rating}</span>
                  </div>
                  <p className="text-gray-600">
                    by <span className="font-medium">{item.seller}</span>
                  </p>
                </div>
                
                <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                  Buy Now - Save ₹{item.originalPrice - item.salePrice}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Popular Services */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Tv className="h-5 w-5 text-purple-600" />
            Popular Services & Average Savings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">📺</div>
              <p className="font-semibold">Netflix</p>
              <p className="text-green-600 text-sm">Save ₹50-80</p>
            </div>
            <div className="text-center p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">📦</div>
              <p className="font-semibold">Amazon Prime</p>
              <p className="text-green-600 text-sm">Save ₹150-200</p>
            </div>
            <div className="text-center p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🎵</div>
              <p className="font-semibold">Spotify</p>
              <p className="text-green-600 text-sm">Save ₹15-25</p>
            </div>
            <div className="text-center p-4 bg-white rounded-lg">
              <div className="text-2xl mb-2">🏏</div>
              <p className="font-semibold">Hotstar</p>
              <p className="text-green-600 text-sm">Save ₹100-150</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SubscriptionSection;
