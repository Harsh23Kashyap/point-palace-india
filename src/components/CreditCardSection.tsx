
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CreditCard, TrendingUp, Star, Clock } from "lucide-react";

const creditCardData = [
  {
    id: 1,
    bank: "HDFC Bank",
    card: "Infinia",
    points: 5000,
    rate: 0.50,
    value: 2500,
    seller: "Rahul K.",
    rating: 4.8,
    timeLeft: "2 hours",
    featured: true,
  },
  {
    id: 2,
    bank: "Axis Bank",
    card: "EDGE Rewards",
    points: 10000,
    rate: 0.20,
    value: 2000,
    seller: "Priya S.",
    rating: 4.9,
    timeLeft: "1 day",
    featured: false,
  },
  {
    id: 3,
    bank: "ICICI Bank",
    card: "Payback",
    points: 8000,
    rate: 0.25,
    value: 2000,
    seller: "Amit M.",
    rating: 4.7,
    timeLeft: "5 hours",
    featured: false,
  },
  {
    id: 4,
    bank: "SBI Card",
    card: "Elite",
    points: 6000,
    rate: 0.25,
    value: 1500,
    seller: "Neha D.",
    rating: 4.6,
    timeLeft: "3 days",
    featured: false,
  },
];

const CreditCardSection = () => {
  const [filterBank, setFilterBank] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [showSellForm, setShowSellForm] = useState(false);

  const filteredData = creditCardData
    .filter(item => filterBank === "all" || item.bank.toLowerCase().includes(filterBank))
    .sort((a, b) => {
      if (sortBy === "featured") return b.featured ? 1 : -1;
      if (sortBy === "value") return b.value - a.value;
      if (sortBy === "rate") return b.rate - a.rate;
      return 0;
    });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <CreditCard className="h-8 w-8 text-blue-600" />
            Credit Card Points Marketplace
          </h2>
          <p className="text-gray-600 mt-2">
            Buy and sell reward points from major Indian banks
          </p>
        </div>
        <Button 
          onClick={() => setShowSellForm(!showSellForm)}
          className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
        >
          Sell Your Points
        </Button>
      </div>

      {/* Sell Form */}
      {showSellForm && (
        <Card className="border-2 border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle>List Your Credit Card Points</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Bank</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select bank" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hdfc">HDFC Bank</SelectItem>
                    <SelectItem value="axis">Axis Bank</SelectItem>
                    <SelectItem value="icici">ICICI Bank</SelectItem>
                    <SelectItem value="sbi">SBI Card</SelectItem>
                    <SelectItem value="yes">Yes Bank</SelectItem>
                    <SelectItem value="sc">Standard Chartered</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Card Type</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select card" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="infinia">Infinia</SelectItem>
                    <SelectItem value="regalia">Regalia</SelectItem>
                    <SelectItem value="edge">EDGE Rewards</SelectItem>
                    <SelectItem value="payback">Payback</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Points Available</label>
                <Input type="number" placeholder="Enter points" />
              </div>
            </div>
            <div className="flex gap-4 mt-4">
              <Button className="bg-green-600 hover:bg-green-700">
                List Points for Sale
              </Button>
              <Button variant="outline" onClick={() => setShowSellForm(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Filter by Bank:</span>
          <Select value={filterBank} onValueChange={setFilterBank}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Banks</SelectItem>
              <SelectItem value="hdfc">HDFC</SelectItem>
              <SelectItem value="axis">Axis</SelectItem>
              <SelectItem value="icici">ICICI</SelectItem>
              <SelectItem value="sbi">SBI</SelectItem>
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
              <SelectItem value="rate">Best Rate</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Points Listings */}
      <div className="grid lg:grid-cols-2 gap-6">
        {filteredData.map((item) => (
          <Card key={item.id} className={`hover:shadow-lg transition-all ${item.featured ? 'ring-2 ring-blue-500 bg-gradient-to-br from-blue-50 to-white' : ''}`}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-2">
                    <CreditCard className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{item.bank}</h3>
                    <p className="text-sm text-gray-600">{item.card}</p>
                  </div>
                </div>
                <div className="flex gap-1">
                  {item.featured && <Badge className="bg-orange-500">Featured</Badge>}
                  <Badge variant="outline">
                    <Clock className="h-3 w-3 mr-1" />
                    {item.timeLeft}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Available Points</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {item.points.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Total Value</p>
                    <p className="text-2xl font-bold text-green-600">
                      ₹{item.value.toLocaleString()}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Rate: ₹{item.rate} per point</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{item.rating}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">
                    Seller: <span className="font-medium">{item.seller}</span>
                  </p>
                  <Button className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700">
                    Buy Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Market Insights */}
      <Card className="bg-gradient-to-r from-gray-50 to-blue-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            Market Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <p className="text-2xl font-bold text-blue-600">₹0.50</p>
              <p className="text-sm text-gray-600">Highest Rate (HDFC Infinia)</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">24</p>
              <p className="text-sm text-gray-600">Active Listings</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-purple-600">₹2.5L</p>
              <p className="text-sm text-gray-600">Points Traded Today</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CreditCardSection;
