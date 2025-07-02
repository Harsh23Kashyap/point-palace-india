
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Filter, Star, Clock, TrendingUp, Gift, CreditCard, Plane, Play } from "lucide-react";
import ChatModal from "./ChatModal";

const allMarketplaceItems = [
  {
    id: 1,
    type: "credit-card",
    title: "HDFC Regalia Points",
    points: 50000,
    price: 15000,
    originalValue: 17500,
    seller: "Arjun K.",
    rating: 4.9,
    timeLeft: "2 hours",
    icon: "💳"
  },
  {
    id: 2,
    type: "voucher",
    title: "Amazon Gift Card",
    points: 0,
    price: 950,
    originalValue: 1000,
    seller: "Priya M.",
    rating: 4.8,
    timeLeft: "5 hours",
    icon: "🛒"
  },
  {
    id: 3,
    type: "airline",
    title: "Vistara Club Points",
    points: 25000,
    price: 8750,
    originalValue: 10000,
    seller: "Rohit S.",
    rating: 4.7,
    timeLeft: "1 day",
    icon: "✈️"
  },
  {
    id: 4,
    type: "subscription",
    title: "Netflix Premium",
    points: 0,
    price: 599,
    originalValue: 649,
    seller: "Anita R.",
    rating: 4.9,
    timeLeft: "3 hours",
    icon: "📺"
  }
];

const MarketplaceBrowser = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [sortBy, setSortBy] = useState("trending");

  const filteredItems = allMarketplaceItems
    .filter(item => 
      searchQuery === "" || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.seller.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .filter(item => filterType === "all" || item.type === filterType);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "credit-card": return <CreditCard className="h-4 w-4" />;
      case "airline": return <Plane className="h-4 w-4" />;
      case "subscription": return <Play className="h-4 w-4" />;
      case "voucher": return <Gift className="h-4 w-4" />;
      default: return <TrendingUp className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "credit-card": return "bg-blue-100 text-blue-800";
      case "airline": return "bg-orange-100 text-orange-800";
      case "subscription": return "bg-purple-100 text-purple-800";
      case "voucher": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center py-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
          Browse Marketplace
        </h2>
        <p className="text-gray-600">Discover the best deals from verified sellers</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search by title, seller, or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Filter by type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="credit-card">Credit Cards</SelectItem>
            <SelectItem value="airline">Airlines</SelectItem>
            <SelectItem value="subscription">Subscriptions</SelectItem>
            <SelectItem value="voucher">Vouchers</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full md:w-48">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="trending">Trending</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
            <SelectItem value="rating">Highest Rated</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Results */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <Card key={item.id} className="hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50/50">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{item.icon}</div>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    {item.points > 0 && (
                      <p className="text-sm text-gray-600">{item.points.toLocaleString()} points</p>
                    )}
                  </div>
                </div>
                <Badge className={getTypeColor(item.type)}>
                  {getTypeIcon(item.type)}
                  <span className="ml-1 capitalize">{item.type.replace('-', ' ')}</span>
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500 line-through">₹{item.originalValue}</p>
                  <p className="text-2xl font-bold text-green-600">₹{item.price}</p>
                </div>
                <div className="text-right">
                  <Badge className="bg-red-100 text-red-800">
                    {Math.round(((item.originalValue - item.price) / item.originalValue) * 100)}% OFF
                  </Badge>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock className="h-3 w-3 text-gray-400" />
                    <span className="text-xs text-gray-500">{item.timeLeft}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{item.rating}</span>
                  <span className="text-gray-600">• {item.seller}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <ChatModal 
                  sellerName={item.seller}
                  sellerRating={item.rating}
                  productTitle={item.title}
                  productPrice={item.price}
                />
                <Button className="flex-1 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600">
                  Buy Now
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold mb-2">No results found</h3>
          <p className="text-gray-600">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
};

export default MarketplaceBrowser;
