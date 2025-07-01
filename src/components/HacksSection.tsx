
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Lightbulb, TrendingUp, Clock, Star, ThumbsUp, Share2, Bookmark, Plus, CreditCard, Plane, Building, Gift } from "lucide-react";

const hacks = [
  {
    id: "1",
    title: "Get 5X rewards on HDFC Infinia for utility payments",
    content: "Use HDFC Bill Pay portal instead of direct payment to get 5X reward points on utility bills. Works for electricity, gas, and mobile recharges.",
    author: "CreditCardNinja",
    category: "credit-cards",
    difficulty: "Easy",
    likes: 234,
    shares: 45,
    timeAgo: "2h ago",
    verified: true,
    tags: ["HDFC", "Infinia", "Utility", "5X Points", "Bill Pay"]
  },
  {
    id: "2",
    title: "Vistara Club Miles Transfer Hack - 40% Bonus",
    content: "Transfer Axis EDGE Miles to Vistara during their quarterly bonus campaigns. You can get up to 40% bonus miles. Next campaign expected in March 2024.",
    author: "MilesGuru",
    category: "airlines",
    difficulty: "Medium",
    likes: 189,
    shares: 67,
    timeAgo: "5h ago",
    verified: true,
    tags: ["Vistara", "Axis", "Miles Transfer", "Bonus", "Airlines"]
  },
  {
    id: "3",
    title: "Marriott Bonvoy Free Night Awards Strategy",
    content: "Book Marriott hotels using points + cash option during peak season. Often 40% cheaper than cash rates. Combine with credit card free night certificates.",
    author: "HotelHacker",
    category: "hotels",
    difficulty: "Advanced",
    likes: 156,
    shares: 89,
    timeAgo: "1d ago",
    verified: true,
    tags: ["Marriott", "Free Night", "Points Cash", "Hotels"]
  },
  {
    id: "4",
    title: "Amazon Prime Day Credit Card Strategy",
    content: "Use specific credit cards during Prime Day for maximum benefits: SBI Prime for 10% CB + HDFC Millennia for 5% CB on Amazon Pay. Timing is everything!",
    author: "DealsExpert",
    category: "vouchers",
    difficulty: "Advanced",
    likes: 312,
    shares: 123,
    timeAgo: "2d ago",
    verified: true,
    tags: ["Amazon", "Prime Day", "Credit Card", "Cashback", "Vouchers"]
  }
];

const HacksSection = () => {
  const [likedHacks, setLikedHacks] = useState<string[]>([]);
  const [bookmarkedHacks, setBookmarkedHacks] = useState<string[]>([]);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");

  const filteredHacks = hacks
    .filter(hack => categoryFilter === "all" || hack.category === categoryFilter)
    .filter(hack => difficultyFilter === "all" || hack.difficulty === difficultyFilter);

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

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "credit-cards": return <CreditCard className="h-4 w-4" />;
      case "airlines": return <Plane className="h-4 w-4" />;
      case "hotels": return <Building className="h-4 w-4" />;
      case "vouchers": return <Gift className="h-4 w-4" />;
      default: return <Lightbulb className="h-4 w-4" />;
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

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Category:</span>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="credit-cards">Credit Cards</SelectItem>
              <SelectItem value="airlines">Airlines</SelectItem>
              <SelectItem value="hotels">Hotels</SelectItem>
              <SelectItem value="vouchers">Vouchers</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Difficulty:</span>
          <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Levels</SelectItem>
              <SelectItem value="Easy">Easy</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="Advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid gap-4">
        {filteredHacks.map((hack) => (
          <Card key={hack.id} className="bg-white/90 border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={getDifficultyColor(hack.difficulty)}>
                      {hack.difficulty}
                    </Badge>
                    <Badge variant="secondary" className="flex items-center gap-1">
                      {getCategoryIcon(hack.category)}
                      {hack.category.replace('-', ' ')}
                    </Badge>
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
            {["5X Points", "Cashback", "Miles Transfer", "Prime Day", "Netflix Hack", "Flight Deals", "Credit Card Tricks", "Hotel Upgrades"].map((tag) => (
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
