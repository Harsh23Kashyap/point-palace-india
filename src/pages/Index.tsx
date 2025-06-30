
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CreditCard, Plane, Play, Gift, Calculator, TrendingUp, Shield, Users } from "lucide-react";
import PointCalculator from "@/components/PointCalculator";
import CreditCardSection from "@/components/CreditCardSection";
import AirlineHotelSection from "@/components/AirlineHotelSection";
import SubscriptionSection from "@/components/SubscriptionSection";
import VoucherSection from "@/components/VoucherSection";

const Index = () => {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-lg p-2">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">RewardBazaar</h1>
                <p className="text-sm text-gray-600">India's #1 Rewards Marketplace</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                <Shield className="h-3 w-3 mr-1" />
                KYC Verified
              </Badge>
              <Button className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700">
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 mb-8 bg-white shadow-sm">
            <TabsTrigger value="home" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              <span className="hidden sm:inline">Home</span>
            </TabsTrigger>
            <TabsTrigger value="credit-cards" className="flex items-center gap-2">
              <CreditCard className="h-4 w-4" />
              <span className="hidden sm:inline">Credit Cards</span>
            </TabsTrigger>
            <TabsTrigger value="travel" className="flex items-center gap-2">
              <Plane className="h-4 w-4" />
              <span className="hidden sm:inline">Travel</span>
            </TabsTrigger>
            <TabsTrigger value="subscriptions" className="flex items-center gap-2">
              <Play className="h-4 w-4" />
              <span className="hidden sm:inline">Subscriptions</span>
            </TabsTrigger>
            <TabsTrigger value="vouchers" className="flex items-center gap-2">
              <Gift className="h-4 w-4" />
              <span className="hidden sm:inline">Vouchers</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="home" className="space-y-8">
            {/* Hero Section */}
            <div className="text-center py-12 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl text-white">
              <h2 className="text-4xl font-bold mb-4">Turn Your Rewards into Cash</h2>
              <p className="text-xl mb-8 opacity-90">
                Sell credit card points, airline miles, subscriptions & vouchers safely
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button size="lg" variant="secondary" className="bg-white text-blue-600 hover:bg-gray-100">
                  Start Selling Now
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                  Browse Marketplace
                </Button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-blue-600">₹50L+</div>
                  <p className="text-sm text-gray-600">Total Value Traded</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-green-600">10,000+</div>
                  <p className="text-sm text-gray-600">Active Users</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-orange-600">15+</div>
                  <p className="text-sm text-gray-600">Partner Banks</p>
                </CardContent>
              </Card>
              <Card className="text-center">
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-purple-600">24/7</div>
                  <p className="text-sm text-gray-600">Support</p>
                </CardContent>
              </Card>
            </div>

            {/* Categories Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setActiveTab("credit-cards")}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CreditCard className="h-8 w-8 text-blue-600" />
                    <Badge>Hot</Badge>
                  </div>
                  <CardTitle className="text-lg">Credit Card Points</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Sell reward points from Axis, HDFC, ICICI & more
                  </p>
                  <div className="text-xs text-green-600 font-medium">
                    ₹0.10 - ₹0.50 per point
                  </div>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setActiveTab("travel")}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Plane className="h-8 w-8 text-orange-600" />
                    <Badge variant="secondary">Premium</Badge>
                  </div>
                  <CardTitle className="text-lg">Airline & Hotel Points</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Trade Air India, Vistara, Emirates miles & hotel points
                  </p>
                  <div className="text-xs text-green-600 font-medium">
                    ₹0.35 - ₹0.60 per point
                  </div>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setActiveTab("subscriptions")}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Play className="h-8 w-8 text-purple-600" />
                    <Badge variant="outline">Popular</Badge>
                  </div>
                  <CardTitle className="text-lg">Subscriptions</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Netflix, Prime, Spotify, Hotstar at discounted rates
                  </p>
                  <div className="text-xs text-green-600 font-medium">
                    Up to 25% off MRP
                  </div>
                </CardContent>
              </Card>

              <Card className="cursor-pointer hover:shadow-lg transition-shadow" onClick={() => setActiveTab("vouchers")}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <Gift className="h-8 w-8 text-green-600" />
                    <Badge variant="destructive">Deal</Badge>
                  </div>
                  <CardTitle className="text-lg">Vouchers & BOGO</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Amazon, Flipkart vouchers & BOGO movie tickets
                  </p>
                  <div className="text-xs text-green-600 font-medium">
                    5-15% discount
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Point Calculator */}
            <PointCalculator />

            {/* Trust Section */}
            <Card className="bg-gradient-to-r from-gray-50 to-gray-100">
              <CardContent className="py-8">
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold mb-2">Why Choose RewardBazaar?</h3>
                  <p className="text-gray-600">India's most trusted rewards marketplace</p>
                </div>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <Shield className="h-12 w-12 text-blue-600 mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">100% Secure</h4>
                    <p className="text-sm text-gray-600">KYC verified users, escrow protection</p>
                  </div>
                  <div className="text-center">
                    <Calculator className="h-12 w-12 text-green-600 mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">Fair Pricing</h4>
                    <p className="text-sm text-gray-600">Transparent rates, no hidden charges</p>
                  </div>
                  <div className="text-center">
                    <Users className="h-12 w-12 text-purple-600 mx-auto mb-3" />
                    <h4 className="font-semibold mb-2">Large Community</h4>
                    <p className="text-sm text-gray-600">Thousands of active buyers & sellers</p>
                  </div>
                </div>
              </CardContent>
            </Card>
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
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <TrendingUp className="h-6 w-6" />
                <span className="text-xl font-bold">RewardBazaar</span>
              </div>
              <p className="text-gray-400 text-sm">
                India's largest marketplace for trading reward points, subscriptions, and vouchers.
              </p>
            </div>
            <div>
              <h5 className="font-semibold mb-3">Categories</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Credit Card Points</li>
                <li>Airline Miles</li>
                <li>Hotel Points</li>
                <li>Subscriptions</li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-3">Support</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Help Center</li>
                <li>Safety Guidelines</li>
                <li>Contact Us</li>
                <li>KYC Process</li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-3">Legal</h5>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Terms of Service</li>
                <li>Privacy Policy</li>
                <li>Refund Policy</li>
                <li>About Us</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-400">
            <p>&copy; 2024 RewardBazaar. All rights reserved. Made in India 🇮🇳</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
