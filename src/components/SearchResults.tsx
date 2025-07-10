import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Gavel, Heart, Bell, Clock, Filter } from "lucide-react";

interface SearchResultsProps {
  query: string;
  filters?: {
    category: string;
    priceRange: string;
    type: string;
  };
}

const SearchResults = ({ query, filters }: SearchResultsProps) => {
  const [bidAmount, setBidAmount] = useState("");
  const [watchlisted, setWatchlisted] = useState<string[]>([]);
  const [categoryFilter, setCategoryFilter] = useState(filters?.category || "all");
  const [typeFilter, setTypeFilter] = useState(filters?.type || "all");
  const [priceRange, setPriceRange] = useState(filters?.priceRange || "all");

  const mockResults = [
    {
      id: "1",
      title: "HDFC Infinia Points - 50,000 Points",
      category: "Credit Cards",
      subcategory: "HDFC",
      currentPrice: "₹25,000",
      highestBid: "₹24,500",
      timeLeft: "2h 30m",
      seller: "RajeshK***",
      rating: 4.8,
      type: "auction",
      itemType: "points",
      priceValue: 25000
    },
    {
      id: "2", 
      title: "CultFit Membership Voucher - 3 Months",
      category: "Vouchers",
      subcategory: "Fitness",
      currentPrice: "₹4,999",
      originalPrice: "₹5,999",
      seller: "FitnessPro***",
      rating: 4.9,
      type: "buy-now",
      itemType: "voucher",
      priceValue: 4999
    },
    {
      id: "3",
      title: "Air India Business Class Upgrade Voucher",
      category: "Airlines",
      subcategory: "Domestic",
      currentPrice: "₹12,500",
      highestBid: "₹12,000",
      timeLeft: "1d 5h",
      seller: "TravelExpert***",
      rating: 4.7,
      type: "auction",
      itemType: "voucher",
      priceValue: 12500
    },
    {
      id: "4",
      title: "Perplexity Pro Plan - 1 Year",
      category: "Subscriptions",
      subcategory: "AI Tools",
      currentPrice: "₹1,500",
      originalPrice: "₹2,000",
      seller: "TechGuru***",
      rating: 4.8,
      type: "buy-now",
      itemType: "subscription",
      priceValue: 1500
    }
  ];

  const filteredResults = mockResults
    .filter(item =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase()) ||
      item.subcategory.toLowerCase().includes(query.toLowerCase())
    )
    .filter(item => categoryFilter === "all" || item.category === categoryFilter)
    .filter(item => typeFilter === "all" || item.itemType === typeFilter)
    .filter(item => {
      if (priceRange === "all") return true;
      if (priceRange === "low") return item.priceValue < 5000;
      if (priceRange === "medium") return item.priceValue >= 5000 && item.priceValue < 20000;
      if (priceRange === "high") return item.priceValue >= 20000;
      return true;
    });

  const handleBid = (itemId: string) => {
    console.log(`Placing bid of ${bidAmount} on item ${itemId}`);
    setBidAmount("");
  };

  const toggleWatchlist = (itemId: string) => {
    setWatchlisted(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Search Results</h2>
        <p className="text-gray-600">
          {filteredResults.length} results for "{query}"
        </p>
      </div>

      {/* Filters */}
      <Card className="bg-gray-50/80 backdrop-blur-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Category</label>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="bg-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Credit Cards">Credit Cards</SelectItem>
                  <SelectItem value="Airlines">Airlines</SelectItem>
                  <SelectItem value="Hotels">Hotels</SelectItem>
                  <SelectItem value="Subscriptions">Subscriptions</SelectItem>
                  <SelectItem value="Vouchers">Vouchers</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">Type</label>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="bg-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="points">Points/Miles</SelectItem>
                  <SelectItem value="voucher">Vouchers</SelectItem>
                  <SelectItem value="subscription">Subscriptions</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div>
              <label className="text-sm font-medium mb-2 block">Price Range</label>
              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="bg-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="low">Under ₹5,000</SelectItem>
                  <SelectItem value="medium">₹5,000 - ₹20,000</SelectItem>
                  <SelectItem value="high">Above ₹20,000</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            <div className="flex items-end">
              <Button 
                variant="outline" 
                onClick={() => {
                  setCategoryFilter("all");
                  setTypeFilter("all");
                  setPriceRange("all");
                }}
                className="w-full hover:bg-gray-100 transition-colors duration-200"
              >
                Clear Filters
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4">
        {filteredResults.map((item) => (
          <Card key={item.id} className="bg-white/95 border-0 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="secondary" className="text-xs">{item.category}</Badge>
                    <Badge variant="outline" className="text-xs">{item.subcategory}</Badge>
                    <span className="text-sm text-gray-600">by {item.seller}</span>
                    <div className="flex items-center text-sm text-yellow-600">
                      ⭐ {item.rating}
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleWatchlist(item.id)}
                  className={`${watchlisted.includes(item.id) ? "text-red-500" : "text-gray-400"} hover:scale-110 transition-all duration-200`}
                >
                  <Heart className={`h-4 w-4 ${watchlisted.includes(item.id) ? "fill-current" : ""}`} />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-2xl font-bold text-green-600">{item.currentPrice}</div>
                  {item.originalPrice && (
                    <div className="text-sm text-gray-500 line-through">{item.originalPrice}</div>
                  )}
                  {item.highestBid && (
                    <div className="text-sm text-blue-600">Highest bid: {item.highestBid}</div>
                  )}
                  {item.timeLeft && (
                    <div className="flex items-center text-sm text-orange-600 mt-1">
                      <Clock className="h-3 w-3 mr-1" />
                      {item.timeLeft} left
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  {item.type === "auction" ? (
                    <div className="flex gap-2">
                      <Input
                        type="number"
                        placeholder="Your bid"
                        value={bidAmount}
                        onChange={(e) => setBidAmount(e.target.value)}
                        className="w-24 h-8 text-sm"
                      />
                      <Button 
                        size="sm" 
                        onClick={() => handleBid(item.id)}
                        className="bg-orange-600 hover:bg-orange-700 transform hover:scale-105 transition-all duration-200"
                      >
                        <Gavel className="h-3 w-3 mr-1" />
                        Bid
                      </Button>
                    </div>
                  ) : (
                    <Button size="sm" className="bg-green-600 hover:bg-green-700 transform hover:scale-105 transition-all duration-200">
                      Buy Now
                    </Button>
                  )}
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => toggleWatchlist(item.id)}
                    className="hover:bg-gray-50 transition-colors duration-200"
                  >
                    <Bell className="h-3 w-3 mr-1" />
                    {watchlisted.includes(item.id) ? "Watching" : "Watch"}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredResults.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No results found for "{query}"</p>
          <p className="text-sm text-gray-400 mt-2">Try adjusting your filters or search terms</p>
        </div>
      )}
    </div>
  );
};

export default SearchResults;
