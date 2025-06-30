import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, TrendingUp, Clock, Star, ThumbsUp, Share2, Bookmark, Plus } from "lucide-react";

const HacksSection = () => {
  const [likedHacks, setLikedHacks] = useState<string[]>([]);
  const [bookmarkedHacks, setBookmarkedHacks] = useState<string[]>([]);

  const hacks = [
    {
      id: "1",
      title: "Get 5X rewards on HDFC Infinia for utility payments",
      content: "Use HDFC Bill Pay portal instead of direct payment to get 5X reward points on utility bills. Works for electricity, gas, and mobile recharges.",
      author: "CreditCardNinja",
      category: "Credit Cards",
      difficulty: "Easy",
      likes: 234,
      shares: 45,
      timeAgo: "2h ago",
      verified: true,
      tags: ["HDFC", "Infinia", "Utility", "5X Points"]
    },
    {
      id: "2",
      title: "Vistara Club Miles Transfer Hack - 40% Bonus",
      content: "Transfer Axis EDGE Miles to Vistara during their quarterly bonus campaigns. You can get up to 40% bonus miles. Next campaign expected in March 2024.",
      author: "MilesGuru",
      category: "Travel",
      difficulty: "Medium",
      likes: 189,
      shares: 67,
      timeAgo: "5h ago",
      verified: true,
      tags: ["Vistara", "Axis", "Miles Transfer", "Bonus"]
    },
    {
      id: "3",
      title: "Netflix Premium for ₹199/month using gift cards",
      content: "Buy discounted Netflix gift cards during Amazon/Flipkart sales (usually 10-15% off). Stack with cashback credit cards for additional savings.",
      author: "StreamingHacker",
      category: "Subscriptions",
      difficulty: "Easy",
      likes: 156,
      shares: 89,
      timeAgo: "1d ago",
      verified: false,
      tags: ["Netflix", "Gift Cards", "Discount", "Streaming"]
    },
    {
      id: "4",
      title: "Amazon Prime Day Credit Card Strategy",
      content: "Use specific credit cards during Prime Day for maximum benefits: SBI Prime for 10% CB + HDFC Millennia for 5% CB on Amazon Pay. Timing is everything!",
      author: "DealsExpert",
      category: "Vouchers",
      difficulty: "Advanced",
      likes: 312,
      shares: 123,
      timeAgo: "2d ago",
      verified: true,
      tags: ["Amazon", "Prime Day", "Credit Card", "Cashback"]
    },
    {
      id: "5",
      title: "Book Cheap Flights Using Points + Cash Combo",
      content: "Instead of using all miles, combine points with cash payments. Often 20-30% cheaper than full cash bookings. Works best with Air India and Vistara.",
      author: "TravelOptimizer",
      category: "Travel",
      difficulty: "Medium",
      likes: 298,
      shares: 156,
      timeAgo: "3d ago",
      verified: true,
      tags: ["Flight Booking", "Points", "Cash", "Savings"]
    }
  ];

  const toggleLike = (hackId: string) => {
    setLikedHacks(prev => 
      prev.includes(hackId) 
        ? prev.filter(id => id !== hackId)
        : [...prev, hackId]
    );
  };

  const toggleBookmark = (hackId: string) => {
    setBookmarkedHacks(prev => 
      prev.includes(hackId) 
        ? prev.filter(id => id !== hackId)
        : [...prev, hackId]
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy": return "bg-green-100 text-green-800";
      case "Medium": return "bg-yellow-100 text-yellow-800";
      case "Advanced": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Lightbulb className="h-6 w-6 text-yellow-500" />
          Reward Hacks & Tips
        </h2>
        <Button className="bg-yellow-500 hover:bg-yellow-600">
          <Plus className="h-4 w-4 mr-2" />
          Share Hack
        </Button>
      </div>

      <div className="grid gap-4">
        {hacks.map((hack) => (
          <Card key={hack.id} className="bg-white/90 border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={getDifficultyColor(hack.difficulty)}>
                      {hack.difficulty}
                    </Badge>
                    <Badge variant="secondary">{hack.category}</Badge>
                    {hack.verified && (
                      <Badge className="bg-blue-100 text-blue-800 text-xs">
                        ✓ Verified
                      </Badge>
                    )}
                  </div>
                  
                  <CardTitle className="text-lg leading-tight">
                    {hack.title}
                  </CardTitle>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
                    <span>by {hack.author}</span>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {hack.timeAgo}
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      {hack.likes} likes
                    </div>
                  </div>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleBookmark(hack.id)}
                  className={bookmarkedHacks.includes(hack.id) ? "text-blue-600" : "text-gray-400"}
                >
                  <Bookmark className={`h-4 w-4 ${bookmarkedHacks.includes(hack.id) ? "fill-current" : ""}`} />
                </Button>
              </div>
            </CardHeader>
            
            <CardContent>
              <p className="text-gray-700 mb-4 leading-relaxed">
                {hack.content}
              </p>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {hack.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    #{tag}
                  </Badge>
                ))}
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleLike(hack.id)}
                    className={`${likedHacks.includes(hack.id) ? "text-red-500" : "text-gray-600"} hover:text-red-500`}
                  >
                    <ThumbsUp className={`h-4 w-4 mr-1 ${likedHacks.includes(hack.id) ? "fill-current" : ""}`} />
                    {hack.likes + (likedHacks.includes(hack.id) ? 1 : 0)}
                  </Button>
                  
                  <Button variant="ghost" size="sm" className="text-gray-600 hover:text-blue-500">
                    <Share2 className="h-4 w-4 mr-1" />
                    {hack.shares}
                  </Button>
                </div>
                
                <Button variant="outline" size="sm">
                  Try This Hack
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Trending Tags */}
      <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            Trending Hack Tags
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {["5X Points", "Cashback", "Miles Transfer", "Prime Day", "Netflix Hack", "Flight Deals", "Credit Card Tricks"].map((tag) => (
              <Badge key={tag} className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200 cursor-pointer">
                #{tag}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default HacksSection;
