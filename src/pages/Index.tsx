import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Bell, 
  CreditCard, 
  Gift, 
  Plane, 
  Users, 
  Calculator, 
  MessageSquare, 
  TrendingUp,
  Settings,
  HelpCircle
} from "lucide-react";
import CreditCardSection from "@/components/CreditCardSection";
import VoucherSection from "@/components/VoucherSection";
import SubscriptionSection from "@/components/SubscriptionSection";
import AirlineHotelSection from "@/components/AirlineHotelSection";
import BiddingSection from "@/components/BiddingSection";
import PointCalculator from "@/components/PointCalculator";
import DiscussionForum from "@/components/DiscussionForum";
import HacksSection from "@/components/HacksSection";
import AlertsSection from "@/components/AlertsSection";
import SearchResults from "@/components/SearchResults";
import MarketplaceBrowser from "@/components/MarketplaceBrowser";
import SignInModal from "@/components/SignInModal";
import ProfileSection from "@/components/ProfileSection";

const Index = () => {
  const [activeTab, setActiveTab] = useState("credit-cards");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [showSignIn, setShowSignIn] = useState(false);

  const handleSignIn = (userData: any) => {
    setUser(userData);
    setShowSignIn(false);
  };

  const handleUserUpdate = (updatedUser: any) => {
    setUser(updatedUser);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setIsSearching(true);
    }
  };

  const tabIcons = {
    "credit-cards": <CreditCard className="h-5 w-5" />,
    vouchers: <Gift className="h-5 w-5" />,
    subscriptions: <Plane className="h-5 w-5" />,
    "airline-hotel": <Users className="h-5 w-5" />,
    bidding: <Calculator className="h-5 w-5" />,
    forum: <MessageSquare className="h-5 w-5" />,
    hacks: <TrendingUp className="h-5 w-5" />,
    alerts: <Bell className="h-5 w-5" />,
    settings: <Settings className="h-5 w-5" />,
  };

  if (isSearching) {
    return <SearchResults query={searchQuery} onBack={() => setIsSearching(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Enhanced Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-white" />
                </div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  RewardBazaar
                </h1>
              </div>
              <Badge className="bg-blue-100 text-blue-700 text-xs">
                India's #1 Rewards Marketplace
              </Badge>
            </div>

            {/* Search Bar */}
            <div className="flex-1 max-w-2xl mx-8">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search points, vouchers, subscriptions..."
                  className="pl-10 pr-4 w-full bg-gray-50 border-0 focus:bg-white focus:shadow-md transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
              </div>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" className="text-gray-600 hover:text-blue-600">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-gray-600 hover:text-blue-600">
                <HelpCircle className="h-4 w-4" />
              </Button>
              
              {user ? (
                <ProfileSection user={user} onUserUpdate={handleUserUpdate} />
              ) : (
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setShowSignIn(true)}
                    className="hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200"
                  >
                    Sign In
                  </Button>
                  <Button 
                    size="sm"
                    onClick={() => setShowSignIn(true)}
                    className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                  >
                    Get Started
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <TabsList className="grid grid-cols-4 md:grid-cols-8 gap-2">
            {Object.entries(tabIcons).map(([tab, icon]) => (
              <TabsTrigger value={tab} key={tab} className="data-[state=active]:bg-blue-50 data-[state=active]:text-blue-700">
                {icon}
                <span className="hidden sm:block">{
                  tab
                    .split('-')
                    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
                    .join(' ')
                }</span>
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="credit-cards">
            <CreditCardSection />
          </TabsContent>
          <TabsContent value="vouchers">
            <VoucherSection />
          </TabsContent>
          <TabsContent value="subscriptions">
            <SubscriptionSection />
          </TabsContent>
          <TabsContent value="airline-hotel">
            <AirlineHotelSection />
          </TabsContent>
          <TabsContent value="bidding">
            <BiddingSection />
          </TabsContent>
          <TabsContent value="forum">
            <DiscussionForum />
          </TabsContent>
          <TabsContent value="hacks">
            <HacksSection />
          </TabsContent>
          <TabsContent value="alerts">
            <AlertsSection />
          </TabsContent>
        </Tabs>

        <MarketplaceBrowser />
        <PointCalculator />
      </main>

      {/* Sign In Modal */}
      <SignInModal 
        isOpen={showSignIn}
        onClose={() => setShowSignIn(false)}
        onSignIn={handleSignIn}
      />
    </div>
  );
};

export default Index;
