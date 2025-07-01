
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Gavel, Clock, TrendingUp, Eye, Heart, AlertCircle, CheckCircle, X } from "lucide-react";

const BiddingSection = () => {
  const [selectedCategory, setSelectedCategory] = useState("credit-cards");
  const [bidAmount, setBidAmount] = useState("");
  const [activeBids, setActiveBids] = useState<string[]>([]);
  const [showBidForm, setShowBidForm] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const biddingItems = [
    {
      id: "1",
      title: "HDFC Infinia Points - 100,000 Points",
      category: "Credit Cards",
      currentBid: "₹45,000",
      reservePrice: "₹50,000",
      timeLeft: "2h 30m",
      totalBids: 12,
      seller: "PremiumSeller***",
      rating: 4.9,
      description: "Freshly earned HDFC Infinia points, can be transferred within 24 hours"
    },
    {
      id: "2",
      title: "Vistara Club Vistara Points - 50,000 Points",
      category: "Airlines",
      currentBid: "₹22,500",
      reservePrice: "₹25,000",
      timeLeft: "5h 15m",
      totalBids: 8,
      seller: "TravelExpert***",
      rating: 4.8,
      description: "Premium airline points, perfect for international flights"
    },
    {
      id: "3",
      title: "Netflix Premium 1 Year Subscription",
      category: "Subscriptions",
      currentBid: "₹6,500",
      reservePrice: "₹7,200",
      timeLeft: "1d 2h",
      totalBids: 15,
      seller: "StreamMaster***",
      rating: 4.7,
      description: "Brand new Netflix subscription, 4 screen premium plan"
    },
    {
      id: "4",
      title: "Amazon Pay Gift Card - ₹10,000",
      category: "Vouchers",
      currentBid: "₹9,200",
      reservePrice: "₹9,500",
      timeLeft: "3h 45m",
      totalBids: 22,
      seller: "VoucherKing***",
      rating: 4.9,
      description: "Unused Amazon Pay balance, instant transfer available"
    }
  ];

  const handlePlaceBid = (itemId: string) => {
    setSelectedItem(biddingItems.find(item => item.id === itemId));
    setShowBidForm(true);
  };

  const submitBid = () => {
    if (selectedItem && bidAmount) {
      setActiveBids([...activeBids, selectedItem.id]);
      setShowBidForm(false);
      setBidAmount("");
      setSelectedItem(null);
    }
  };

  const filteredItems = biddingItems.filter(item => 
    selectedCategory === "all" || item.category.toLowerCase().replace(" ", "-") === selectedCategory
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-2">
            <Gavel className="h-8 w-8 text-orange-500" />
            Live Bidding Arena
          </h2>
          <p className="text-gray-600 mt-1">Place your bids on premium rewards and vouchers</p>
        </div>
        <Badge className="bg-red-500 text-white animate-pulse">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            LIVE
          </div>
        </Badge>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        <Button
          variant={selectedCategory === "all" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedCategory("all")}
          className="transition-all duration-200"
        >
          All Categories
        </Button>
        <Button
          variant={selectedCategory === "credit-cards" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedCategory("credit-cards")}
          className="transition-all duration-200"
        >
          Credit Cards
        </Button>
        <Button
          variant={selectedCategory === "airlines" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedCategory("airlines")}
          className="transition-all duration-200"
        >
          Airlines
        </Button>
        <Button
          variant={selectedCategory === "subscriptions" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedCategory("subscriptions")}
          className="transition-all duration-200"
        >
          Subscriptions
        </Button>
        <Button
          variant={selectedCategory === "vouchers" ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedCategory("vouchers")}
          className="transition-all duration-200"
        >
          Vouchers
        </Button>
      </div>

      {/* Bidding Items Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {filteredItems.map((item) => (
          <Card key={item.id} className="bg-white/95 border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="text-xs">{item.category}</Badge>
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      <Eye className="h-3 w-3" />
                      {item.totalBids} bids
                    </div>
                    {activeBids.includes(item.id) && (
                      <Badge className="bg-green-100 text-green-800 text-xs">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Your Bid Active
                      </Badge>
                    )}
                  </div>
                  
                  <CardTitle className="text-lg leading-tight">{item.title}</CardTitle>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
                    <span>by {item.seller}</span>
                    <div className="flex items-center gap-1">
                      ⭐ {item.rating}
                    </div>
                  </div>
                </div>
                
                <Button variant="ghost" size="sm" className="text-gray-400 hover:text-red-500">
                  <Heart className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            
            <CardContent>
              <p className="text-sm text-gray-700 mb-4">{item.description}</p>
              
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Current Bid</p>
                  <p className="text-xl font-bold text-green-600">{item.currentBid}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Reserve Price</p>
                  <p className="text-lg font-semibold text-gray-800">{item.reservePrice}</p>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-orange-500" />
                  <span className="text-sm font-medium text-orange-600">{item.timeLeft} left</span>
                </div>
                
                <Button
                  onClick={() => handlePlaceBid(item.id)}
                  className="bg-orange-600 hover:bg-orange-700 transform hover:scale-105 transition-all duration-200"
                  disabled={activeBids.includes(item.id)}
                >
                  <Gavel className="h-4 w-4 mr-2" />
                  {activeBids.includes(item.id) ? "Bid Placed" : "Place Bid"}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bid Form Modal */}
      {showBidForm && selectedItem && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md bg-white animate-scale-in">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Place Your Bid</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowBidForm(false)}
                  className="h-6 w-6 p-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-gray-700 mb-2">{selectedItem.title}</p>
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Current Bid: {selectedItem.currentBid}</span>
                    <span>Reserve: {selectedItem.reservePrice}</span>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Your Bid Amount (₹)
                  </label>
                  <Input
                    type="number"
                    placeholder="Enter your bid amount"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    className="w-full"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Minimum bid: ₹{parseInt(selectedItem.currentBid.replace(/[₹,]/g, "")) + 100}
                  </p>
                </div>
                
                <div className="flex items-center gap-2 p-3 bg-yellow-50 rounded-lg">
                  <AlertCircle className="h-4 w-4 text-yellow-600" />
                  <p className="text-xs text-yellow-700">
                    Bids are binding. Ensure you have sufficient funds before placing a bid.
                  </p>
                </div>
                
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setShowBidForm(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={submitBid}
                    disabled={!bidAmount || parseInt(bidAmount) <= parseInt(selectedItem.currentBid.replace(/[₹,]/g, ""))}
                    className="flex-1 bg-orange-600 hover:bg-orange-700"
                  >
                    Confirm Bid
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
          <CardContent className="pt-4 pb-3 text-center">
            <div className="text-2xl font-bold text-orange-600">₹2.5L</div>
            <p className="text-xs text-gray-600">Total Bids Today</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
          <CardContent className="pt-4 pb-3 text-center">
            <div className="text-2xl font-bold text-green-600">156</div>
            <p className="text-xs text-gray-600">Active Auctions</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardContent className="pt-4 pb-3 text-center">
            <div className="text-2xl font-bold text-blue-600">89%</div>
            <p className="text-xs text-gray-600">Success Rate</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <CardContent className="pt-4 pb-3 text-center">
            <div className="text-2xl font-bold text-purple-600">4.8★</div>
            <p className="text-xs text-gray-600">Buyer Rating</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BiddingSection;
