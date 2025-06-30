
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Gift, ShoppingBag, Car, Utensils, Star, Clock, Percent, Zap } from "lucide-react";

const voucherData = [
  {
    id: 1,
    brand: "Amazon",
    type: "Shopping Voucher",
    value: 1000,
    salePrice: 940,
    discount: 6.0,
    seller: "Rahul M.",
    rating: 4.9,
    timeLeft: "3 hours",
    category: "shopping",
    featured: true,
    icon: "🛒",
    description: "Valid for 1 year, works on all products"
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
    description: "Buy 1 Get 1 Free - Valid for 2 weeks"
  },
  {
    id: 3,
    brand: "Flipkart",
    type: "Gift Card",
    value: 2000,
    salePrice: 1870,
    discount: 6.5,
    seller: "Amit S.",
    rating: 4.7,
    timeLeft: "5 hours",
    category: "shopping",
    featured: false,
    icon: "🛍️",
    description: "No expiry, transferable"
  },
  {
    id: 4,
    brand: "Swiggy",
    type: "Dineout Voucher",
    value: 1000,
    salePrice: 800,
    discount: 20.0,
    seller: "Neha R.",
    rating: 4.6,
    timeLeft: "2 hours",
    category: "food",
    featured: false,
    icon: "🍽️",
    description: "Valid at 500+ restaurants"
  },
  {
    id: 5,
    brand: "Uber",
    type: "Ride Voucher",
    value: 500,
    salePrice: 450,
    discount: 10.0,
    seller: "Karan T.",
    rating: 4.8,
    timeLeft: "6 hours",
    category: "transport",
    featured: false,
    icon: "🚗",
    description: "Valid for 30 days"
  },
  {
    id: 6,
    brand: "Myntra",
    type: "Fashion Voucher",
    value: 1500,
    salePrice: 1350,
    discount: 10.0,
    seller: "Ananya P.",
    rating: 4.5,
    timeLeft: "1 day",
    category: "shopping",
    featured: false,
    icon: "👗",
    description: "Valid on fashion & lifestyle"
  },
];

const VoucherSection = () => {
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");

  const filteredData = voucherData
    .filter(item => filterCategory === "all" || item.category === filterCategory)
    .sort((a, b) => {
      if (sortBy === "featured") return b.featured ? 1 : -1;
      if (sortBy === "discount") return b.discount - a.discount;
      if (sortBy === "value") return b.value - a.value;
      return 0;
    });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "shopping": return <ShoppingBag className="h-4 w-4" />;
      case "food": return <Utensils className="h-4 w-4" />;
      case "transport": return <Car className="h-4 w-4" />;
      case "entertainment": return <Zap className="h-4 w-4" />;
      default: return <Gift className="h-4 w-4" />;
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
        <Button className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700">
          Sell Your Vouchers
        </Button>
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
              <SelectItem value="food">Food & Dining</SelectItem>
              <SelectItem value="transport">Transport</SelectItem>
              <SelectItem value="entertainment">Entertainment</SelectItem>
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

      {/* Special BOGO Section */}
      <Card className="bg-gradient-to-r from-red-500 to-pink-500 text-white">
        <CardContent className="py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="text-6xl">🎬</div>
              <div>
                <h3 className="text-2xl font-bold">BOGO Movie Tickets!</h3>
                <p className="opacity-90">BookMyShow - Buy 1 Get 1 Free every week</p>
                <p className="text-sm opacity-80">Limited quantity available</p>
              </div>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold">50% OFF</p>
              <Button variant="secondary" className="mt-2 bg-white text-red-600 hover:bg-gray-100">
                Grab Now!
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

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
                
                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-600">{item.description}</p>
                </div>
                
                <div className="text-center py-2 bg-green-50 rounded-lg border">
                  <p className="text-sm font-medium text-green-700">
                    💰 You Save: ₹{item.value - item.salePrice}
                  </p>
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
                
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    by <span className="font-medium">{item.seller}</span>
                  </p>
                  <Button className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700">
                    Buy Now
                  </Button>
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
