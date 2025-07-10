import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CreditCard, Plane, Play, Gift, Calculator, TrendingUp, Shield, Users, Search, Bell, MessageSquare, Lightbulb, Gavel, Filter, X } from "lucide-react";
import PointCalculator from "@/components/PointCalculator";
import CreditCardSection from "@/components/CreditCardSection";
import AirlineHotelSection from "@/components/AirlineHotelSection";
import SubscriptionSection from "@/components/SubscriptionSection";
import VoucherSection from "@/components/VoucherSection";
import SearchResults from "@/components/SearchResults";
import DiscussionForum from "@/components/DiscussionForum";
import HacksSection from "@/components/HacksSection";
import BiddingSection from "@/components/BiddingSection";
import AlertsSection from "@/components/AlertsSection";
import MarketplaceBrowser from "@/components/MarketplaceBrowser";

const Index = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [showBidding, setShowBidding] = useState(false);
  const [showAlerts, setShowAlerts] = useState(false);
  const [showMarketplace, setShowMarketplace] = useState(false);
  const [searchFilters, setSearchFilters] = useState({
    category: "all",
    priceRange: "all",
    type: "all"
  });
  const [showSearchFilters, setShowSearchFilters] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearching(true);
      setActiveTab("search");
    }
  };

  const handleStartBidding = () => {
    setShowBidding(true);
    setTimeout(() => {
      document.getElementById('bidding-section')?.scrollIntoView({ 
        behavior: 'smooth' 
      });
    }, 100);
  };

  const handleShowAlerts = () => {
    setShowAlerts(true);
    setTimeout(() => {
      document.getElementById('alerts-section')?.scrollIntoView({ 
        behavior: 'smooth' 
      });
    }, 100);
  };

  const handleBrowseMarketplace = () => {
    setShowMarketplace(true);
    setActiveTab("marketplace");
  };

  useEffect(() => {
    const tabContent = document.querySelector('[data-state="active"]') as HTMLElement;
    if (tabContent) {
      tabContent.style.opacity = '0';
      tabContent.style.transform = 'translateY(10px)';
      setTimeout(() => {
        tabContent.style.transition = 'all 0.3s ease-out';
        tabContent.style.opacity = '1';
        tabContent.style.transform = 'translateY(0)';
      }, 50);
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm sticky top-0 z-50 transition-all duration-300">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-xl p-2.5 transform hover:scale-105 transition-transform duration-200">
                <TrendingUp className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  RewardBazaar
                </h1>
                <p className="text-xs text-gray-600">India's #1 Rewards Marketplace</p>
              </div>
            </div>
            
            {/* Search Bar with Filters */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8 relative">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                <Input
                  placeholder="Search points, vouchers, subscriptions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-12 bg-gray-50 border-gray-200 text-gray-800 placeholder:text-gray-500 focus:bg-white transition-all duration-200 focus:shadow-md"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowSearchFilters(!showSearchFilters)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0 hover:bg-gray-100 text-gray-600"
                >
                  <Filter className="h-3 w-3" />
                </Button>
              </div>
              
              {/* Search Filters Dropdown */}
              {showSearchFilters && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border p-4 z-50 animate-fade-in">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-gray-800">Filters</h3>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowSearchFilters(false)}
                      className="h-6 w-6 p-0 text-gray-600 hover:text-gray-800"
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    <div>
                      <label className="text-xs text-gray-700 mb-1 block">Category</label>
                      <Select value={searchFilters.category} onValueChange={(value) => setSearchFilters({...searchFilters, category: value})}>
                        <SelectTrigger className="h-8 text-xs text-gray-800">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white">
                          <SelectItem value="all">All</SelectItem>
                          <SelectItem value="credit-cards">Credit Cards</SelectItem>
                          <SelectItem value="airlines">Airlines</SelectItem>
                          <SelectItem value="hotels">Hotels</SelectItem>
                          <SelectItem value="subscriptions">Subscriptions</SelectItem>
                          <SelectItem value="vouchers">Vouchers</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-xs text-gray-700 mb-1 block">Type</label>
                      <Select value={searchFilters.type} onValueChange={(value) => setSearchFilters({...searchFilters, type: value})}>
                        <SelectTrigger className="h-8 text-xs text-gray-800">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white">
                          <SelectItem value="all">All Types</SelectItem>
                          <SelectItem value="points">Points</SelectItem>
                          <SelectItem value="vouchers">Vouchers</SelectItem>
                          <SelectItem value="subscriptions">Subscriptions</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-xs text-gray-700 mb-1 block">Price</label>
                      <Select value={searchFilters.priceRange} onValueChange={(value) => setSearchFilters({...searchFilters, priceRange: value})}>
                        <SelectTrigger className="h-8 text-xs text-gray-800">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white">
                          <SelectItem value="all">All Prices</SelectItem>
                          <SelectItem value="low">Under ₹5K</SelectItem>
                          <SelectItem value="medium">₹5K - ₹20K</SelectItem>
                          <SelectItem value="high">Above ₹20K</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}
            </form>

            <div className="flex items-center space-x-2">
              <Button 
                variant="ghost" 
                size="sm" 
                className="relative hover:bg-gray-100 transition-colors duration-200 text-gray-700 hover:text-gray-900"
                onClick={handleShowAlerts}
              >
                <Bell className="h-4 w-4" />
                <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full animate-pulse"></span>
              </Button>
              <Badge variant="secondary" className="bg-green-100 text-green-800 text-xs border border-green-200">
                <Shield className="h-3 w-3 mr-1" />
                KYC Verified
              </Badge>
              <Button size="sm" className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 transition-all duration-200 transform hover:scale-105 text-white">
                Sign In
              </Button>
            </div>
          </div>
          
          {/* Mobile Search */}
          <form onSubmit={handleSearch} className="md:hidden mt-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
              <Input
                placeholder="Search anything..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-50 border-gray-200 text-gray-800 placeholder:text-gray-500 focus:bg-white transition-all duration-200"
              />
            </div>
          </form>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="flex w-full overflow-x-auto scrollbar-hide mb-8 md:grid md:grid-cols-9 gap-1 p-2 bg-white shadow-md border border-gray-200">
            <TabsTrigger value="home" className="flex flex-col items-center gap-1 py-3 min-w-[70px] whitespace-nowrap text-black hover:text-black data-[state=active]:text-white">
              <TrendingUp className="h-4 w-4 text-current" />
              <span className="text-xs font-medium text-current">Home</span>
            </TabsTrigger>
            <TabsTrigger value="credit-cards" className="flex flex-col items-center gap-1 py-3 min-w-[70px] whitespace-nowrap text-black hover:text-black data-[state=active]:text-white">
              <CreditCard className="h-4 w-4 text-current" />
              <span className="text-xs font-medium text-current">Cards</span>
            </TabsTrigger>
            <TabsTrigger value="travel" className="flex flex-col items-center gap-1 py-3 min-w-[70px] whitespace-nowrap text-black hover:text-black data-[state=active]:text-white">
              <Plane className="h-4 w-4 text-current" />
              <span className="text-xs font-medium text-current">Travel</span>
            </TabsTrigger>
            <TabsTrigger value="subscriptions" className="flex flex-col items-center gap-1 py-3 min-w-[70px] whitespace-nowrap text-black hover:text-black data-[state=active]:text-white">
              <Play className="h-4 w-4 text-current" />
              <span className="text-xs font-medium text-current">Subs</span>
            </TabsTrigger>
            <TabsTrigger value="vouchers" className="flex flex-col items-center gap-1 py-3 min-w-[70px] whitespace-nowrap text-black hover:text-black data-[state=active]:text-white">
              <Gift className="h-4 w-4 text-current" />
              <span className="text-xs font-medium text-current">Vouchers</span>
            </TabsTrigger>
            <TabsTrigger value="marketplace" className="flex flex-col items-center gap-1 py-3 min-w-[70px] whitespace-nowrap text-black hover:text-black data-[state=active]:text-white">
              <Users className="h-4 w-4 text-current" />
              <span className="text-xs font-medium text-current">Market</span>
            </TabsTrigger>
            <TabsTrigger value="forum" className="flex flex-col items-center gap-1 py-3 min-w-[70px] whitespace-nowrap text-black hover:text-black data-[state=active]:text-white">
              <MessageSquare className="h-4 w-4 text-current" />
              <span className="text-xs font-medium text-current">Forum</span>
            </TabsTrigger>
            <TabsTrigger value="hacks" className="flex flex-col items-center gap-1 py-3 min-w-[70px] whitespace-nowrap text-black hover:text-black data-[state=active]:text-white">
              <Lightbulb className="h-4 w-4 text-current" />
              <span className="text-xs font-medium text-current">Hacks</span>
            </TabsTrigger>
            <TabsTrigger value="search" className="flex flex-col items-center gap-1 py-3 min-w-[70px] whitespace-nowrap text-black hover:text-black data-[state=active]:text-white">
              <Search className="h-4 w-4 text-current" />
              <span className="text-xs font-medium text-current">Search</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="home" className="space-y-6 transition-all duration-300">
            {/* Hero Section */}
            <div className="text-center py-8 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl text-white relative overflow-hidden transform hover:scale-[1.02] transition-transform duration-300">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10">
                <h2 className="text-3xl font-bold mb-3">Turn Your Rewards into Cash</h2>
                <p className="text-lg mb-6 opacity-95">
                  Sell credit card points, airline miles, subscriptions & vouchers safely
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                  <Button 
                    size="lg" 
                    variant="secondary" 
                    className="bg-white text-blue-600 hover:bg-gray-100 transform hover:scale-105 transition-all duration-200"
                    onClick={handleStartBidding}
                  >
                    <Gavel className="h-4 w-4 mr-2" />
                    Start Bidding
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-white text-white hover:bg-white hover:text-blue-600 transform hover:scale-105 transition-all duration-200"
                    onClick={handleBrowseMarketplace}
                  >
                    Browse Marketplace
                  </Button>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <Card className="text-center border-0 shadow-sm bg-white/80 hover:bg-white hover:shadow-md transition-all duration-300 transform hover:scale-105">
                <CardContent className="pt-4 pb-3">
                  <div className="text-xl font-bold text-blue-600 animate-pulse">₹50L+</div>
                  <p className="text-xs text-gray-600">Total Traded</p>
                </CardContent>
              </Card>
              <Card className="text-center border-0 shadow-sm bg-white/80 hover:bg-white hover:shadow-md transition-all duration-300 transform hover:scale-105">
                <CardContent className="pt-4 pb-3">
                  <div className="text-xl font-bold text-green-600 animate-pulse">10K+</div>
                  <p className="text-xs text-gray-600">Active Users</p>
                </CardContent>
              </Card>
              <Card className="text-center border-0 shadow-sm bg-white/80 hover:bg-white hover:shadow-md transition-all duration-300 transform hover:scale-105">
                <CardContent className="pt-4 pb-3">
                  <div className="text-xl font-bold text-orange-600 animate-pulse">15+</div>
                  <p className="text-xs text-gray-600">Partner Banks</p>
                </CardContent>
              </Card>
              <Card className="text-center border-0 shadow-sm bg-white/80 hover:bg-white hover:shadow-md transition-all duration-300 transform hover:scale-105">
                <CardContent className="pt-4 pb-3">
                  <div className="text-xl font-bold text-purple-600 animate-pulse">24/7</div>
                  <p className="text-xs text-gray-600">Support</p>
                </CardContent>
              </Card>
            </div>

            {/* Categories Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="cursor-pointer hover:shadow-lg transition-all duration-300 border-0 bg-white/90 transform hover:scale-105 hover:-translate-y-1" onClick={() => setActiveTab("credit-cards")}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <CreditCard className="h-6 w-6 text-blue-600" />
                    </div>
                    <Badge className="bg-red-500 text-white text-xs animate-bounce">Hot</Badge>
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

              <Card className="cursor-pointer hover:shadow-lg transition-all duration-300 border-0 bg-white/90 transform hover:scale-105 hover:-translate-y-1" onClick={() => setActiveTab("travel")}>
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

              <Card className="cursor-pointer hover:shadow-lg transition-all duration-300 border-0 bg-white/90 transform hover:scale-105 hover:-translate-y-1" onClick={() => setActiveTab("subscriptions")}>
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

              <Card className="cursor-pointer hover:shadow-lg transition-all duration-300 border-0 bg-white/90 transform hover:scale-105 hover:-translate-y-1" onClick={() => setActiveTab("vouchers")}>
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

            {/* Bidding Section */}
            {showBidding && (
              <div id="bidding-section" className="animate-fade-in">
                <BiddingSection />
              </div>
            )}

            {/* Alerts Section */}
            {showAlerts && (
              <div id="alerts-section" className="animate-fade-in">
                <AlertsSection />
              </div>
            )}
          </TabsContent>

          <TabsContent value="marketplace" className="transition-all duration-300">
            <MarketplaceBrowser />
          </TabsContent>

          <TabsContent value="search" className="transition-all duration-300">
            <SearchResults query={searchQuery} filters={searchFilters} />
          </TabsContent>

          <TabsContent value="credit-cards" className="transition-all duration-300">
            <CreditCardSection />
          </TabsContent>

          <TabsContent value="travel" className="transition-all duration-300">
            <AirlineHotelSection />
          </TabsContent>

          <TabsContent value="subscriptions" className="transition-all duration-300">
            <SubscriptionSection />
          </TabsContent>

          <TabsContent value="vouchers" className="transition-all duration-300">
            <VoucherSection />
          </TabsContent>

          <TabsContent value="forum" className="transition-all duration-300">
            <DiscussionForum />
          </TabsContent>

          <TabsContent value="hacks" className="transition-all duration-300">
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
