
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Gavel, Heart, Bell, Clock } from "lucide-react";

interface SearchResultsProps {
  query: string;
}

const SearchResults = ({ query }: SearchResultsProps) => {
  const [bidAmount, setBidAmount] = useState("");
  const [watchlisted, setWatchlisted] = useState<string[]>([]);

  const mockResults = [
    {
      id: "1",
      title: "HDFC Infinia Points - 50,000 Points",
      category: "Credit Card",
      currentPrice: "₹25,000",
      highestBid: "₹24,500",
      timeLeft: "2h 30m",
      seller: "RajeshK***",
      rating: 4.8,
      type: "auction"
    },
    {
      id: "2", 
      title: "Netflix Premium 1 Year Subscription",
      category: "Subscription",
      currentPrice: "₹4,999",
      originalPrice: "₹5,999",
      seller: "PriyaS***",
      rating: 4.9,
      type: "buy-now"
    },
    {
      id: "3",
      title: "Vistara Club Points - 25,000 Miles",
      category: "Travel",
      currentPrice: "₹12,500",
      highestBid: "₹12,000",
      timeLeft: "1d 5h",
      seller: "AmitT***",
      rating: 4.7,
      type: "auction"
    }
  ];

  const filteredResults = mockResults.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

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

      <div className="grid gap-4">
        {filteredResults.map((item) => (
          <Card key={item.id} className="bg-white/80 border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg">{item.title}</CardTitle>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="secondary" className="text-xs">{item.category}</Badge>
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
                  className={watchlisted.includes(item.id) ? "text-red-500" : "text-gray-400"}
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
                        className="bg-orange-600 hover:bg-orange-700"
                      >
                        <Gavel className="h-3 w-3 mr-1" />
                        Bid
                      </Button>
                    </div>
                  ) : (
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      Buy Now
                    </Button>
                  )}
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => toggleWatchlist(item.id)}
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
          <p className="text-sm text-gray-400 mt-2">Try searching for credit cards, subscriptions, or vouchers</p>
        </div>
      )}
    </div>
  );
};

export default SearchResults;
