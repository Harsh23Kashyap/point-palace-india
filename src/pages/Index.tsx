
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { CreditCard, Plane, Play, Gift, Calculator, TrendingUp, Shield, Users, Search, Bell, MessageSquare, Lightbulb, Gavel } from "lucide-react";
import PointCalculator from "@/components/PointCalculator";
import CreditCardSection from "@/components/CreditCardSection";
import AirlineHotelSection from "@/components/AirlineHotelSection";
import SubscriptionSection from "@/components/SubscriptionSection";
import VoucherSection from "@/components/VoucherSection";
import SearchResults from "@/components/SearchResults";
import DiscussionForum from "@/components/DiscussionForum";
import HacksSection from "@/components/HacksSection";

const Index = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearching(true);
      setActiveTab("search");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-gray-100 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-xl p-2.5">
                <TrendingUp className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  RewardBazaar
                </h1>
                <p className="text-xs text-gray-500">India's #1 Rewards Marketplace</p>
              </div>
            </div>
            
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <Input
                  placeholder="Search points, vouchers, subscriptions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-gray-50 border-0 focus:bg-white"
                />
              </div>
            </form>

            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm" className="relative">
                <Bell className="h-4 w-4" />
                <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></span>
              </Button>
              <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs">
                <Shield className="h-3 w-3 mr-1" />
                KYC Verified
              </Badge>
              <Button size="sm" className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700">
                Sign In
              </Button>
            </div>
          </div>
          
          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="md:hidden mt-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <Input
                placeholder="Search anything..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-50 border-0"
              />
            </div>
          </form>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-7 mb-6 bg-white shadow-sm h-auto p-1">
            <TabsTrigger value="home" className="flex flex-col items-center gap-1 py-2">
              <TrendingUp className="h-4 w-4" />
              <span className="text-xs">Home</span>
            </TabsTrigger>
            <TabsTrigger value="credit-cards" className="flex flex-col items-center gap-1 py-2">
              <CreditCard className="h-4 w-4" />
              <span className="text-xs">Cards</span>
            </TabsTrigger>
            <TabsTrigger value="travel" className="flex flex-col items-center gap-1 py-2">
              <Plane className="h-4 w-4" />
              <span className="text-xs">Travel</span>
            </TabsTrigger>
            <TabsTrigger value="subscriptions" className="flex flex-col items-center gap-1 py-2">
              <Play className="h-4 w-4" />
              <span className="text-xs">Subs</span>
            </TabsTrigger>
            <TabsTrigger value="vouchers" className="flex flex-col items-center gap-1 py-2">
              <Gift className="h-4 w-4" />
              <span className="text-xs">Vouchers</span>
            </TabsTrigger>
            <TabsTrigger value="forum" className="flex flex-col items-center gap-1 py-2">
              <MessageSquare className="h-4 w-4" />
              <span className="text-xs">Forum</span>
            </TabsTrigger>
            <TabsTrigger value="hacks" className="flex flex-col items-center gap-1 py-2">
              <Lightbulb className="h-4 w-4" />
              <span className="text-xs">Hacks</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="home" className="space-y-6">
            {/* Hero Section */}
            <div className="text-center py-8 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10">
                <h2 className="text-3xl font-bold mb-3">Turn Your Rewards into Cash</h2>
                <p className="text-lg mb-6 opacity-95">
                  Sell credit card points, airline miles, subscriptions & vouchers safely
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                  <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                    <Gavel className="h-4 w-4 mr-2" />
                    Start Bidding
                  </Button>
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                    Browse Marketplace
                  </Button>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Card className="text-center border-0 shadow-sm bg-white/50">
                <CardContent className="pt-4 pb-3">
                  <div className="text-xl font-bold text-blue-600">₹50L+</div>
                  <p className="text-xs text-gray-600">Total Traded</p>
                </CardContent>
              </Card>
              <Card className="text-center border-0 shadow-sm bg-white/50">
                <CardContent className="pt-4 pb-3">
                  <div className="text-xl font-bold text-green-600">10K+</div>
                  <p className="text-xs text-gray-600">Active Users</p>
                </CardContent>
              </Card>
              <Card className="text-center border-0 shadow-sm bg-white/50">
                <CardContent className="pt-4 pb-3">
                  <div className="text-xl font-bold text-orange-600">15+</div>
                  <p className="text-xs text-gray-600">Partner Banks</p>
                </CardContent>
              </Card>
              <Card className="text-center border-0 shadow-sm bg-white/50">
                <CardContent className="pt-4 pb-3">
                  <div className="text-xl font-bold text-purple-600">24/7</div>
                  <p className="text-xs text-gray-600">Support</p>
                </CardContent>
              </Card>
            </div>

            {/* Categories Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="cursor-pointer hover:shadow-md transition-all duration-200 border-0 bg-white/80" onClick={() => setActiveTab("credit-cards")}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <CreditCard className="h-6 w-6 text-blue-600" />
                    </div>
                    <Badge className="bg-red-500 text-white text-xs">Hot</Badge>
                  </div>
                  <CardTitle className="text-lg">Credit Cards</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-gray-600 mb-3">
                    Axis, HDFC, ICICI & more
                  </p>
                  <div className="text-xs text-green-600 font-medium">
                    ₹0.10 - ₹0.50 per point
                  </div>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-md transition-all duration-200 border-0 bg-white/80" onClick={() => setActiveTab("travel")}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="p-2 bg-orange-100 rounded-lg">
                      <Plane className="h-6 w-6 text-orange-600" />
                    </div>
                    <Badge variant="secondary">Premium</Badge>
                  </div>
                  <CardTitle className="text-lg">Travel Points</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-gray-600 mb-3">
                    Airlines & Hotels
                  </p>
                  <div className="text-xs text-green-600 font-medium">
                    ₹0.35 - ₹0.60 per point
                  </div>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-md transition-all duration-200 border-0 bg-white/80" onClick={() => setActiveTab("subscriptions")}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="p-2 bg-purple-100 rounded-lg">
                      <Play className="h-6 w-6 text-purple-600" />
                    </div>
                    <Badge variant="outline">Popular</Badge>
                  </div>
                  <CardTitle className="text-lg">Subscriptions</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-gray-600 mb-3">
                    Netflix, Prime, Spotify
                  </p>
                  <div className="text-xs text-green-600 font-medium">
                    Up to 25% off
                  </div>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-md transition-all duration-200 border-0 bg-white/80" onClick={() => setActiveTab("vouchers")}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="p-2 bg-green-100 rounded-lg">
                      <Gift className="h-6 w-6 text-green-600" />
                    </div>
                    <Badge className="bg-green-500 text-white text-xs">Deal</Badge>
                  </div>
                  <CardTitle className="text-lg">Vouchers</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-sm text-gray-600 mb-3">
                    Amazon, Flipkart, BOGO
                  </p>
                  <div className="text-xs text-green-600 font-medium">
                    5-15% discount
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Point Calculator */}
            <PointCalculator />
          </TabsContent>

          <TabsContent value="search">
            <SearchResults query={searchQuery} />
          </TabsContent>

          <TabsContent value="credit-cards">
            <CreditCardSection />
          </TabsContent>

          <TabsContent value="travel">
            <AirlineHotelSection />
          </TabsContent>

          <TabsContent value="subscriptions">
            <SubscriptionSection />
          </TabsContent>

          <TabsContent value="vouchers">
            <VoucherSection />
          </TabsContent>

          <TabsContent value="forum">
            <DiscussionForum />
          </TabsContent>

          <TabsContent value="hacks">
            <HacksSection />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-6">
            <div>
              <div className="flex items-center space-x-2 mb-3">
                <TrendingUp className="h-5 w-5" />
                <span className="text-lg font-bold">RewardBazaar</span>
              </div>
              <p className="text-gray-400 text-sm">
                India's largest marketplace for trading rewards safely.
              </p>
            </div>
            <div>
              <h5 className="font-medium mb-2 text-sm">Categories</h5>
              <ul className="space-y-1 text-sm text-gray-400">
                <li>Credit Card Points</li>
                <li>Airline Miles</li>
                <li>Subscriptions</li>
              </ul>
            </div>
            <div>
              <h5 className="font-medium mb-2 text-sm">Support</h5>
              <ul className="space-y-1 text-sm text-gray-400">
                <li>Help Center</li>
                <li>Safety Guidelines</li>
                <li>Contact Us</li>
              </ul>
            </div>
            <div>
              <h5 className="font-medium mb-2 text-sm">Legal</h5>
              <ul className="space-y-1 text-sm text-gray-400">
                <li>Terms of Service</li>
                <li>Privacy Policy</li>
                <li>About Us</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-6 pt-4 text-center text-sm text-gray-400">
            <p>&copy; 2024 RewardBazaar. Made in India 🇮🇳</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
