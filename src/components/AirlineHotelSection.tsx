
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plane, Building, Star, Clock, TrendingUp } from "lucide-react";

const airlineData = [
  {
    id: 1,
    airline: "Emirates",
    program: "Skywards",
    miles: 8000,
    rate: 0.60,
    value: 4800,
    seller: "Rohan P.",
    rating: 4.9,
    timeLeft: "6 hours",
    featured: true,
  },
  {
    id: 2,
    airline: "Qatar Airways",
    program: "Privilege Club",
    miles: 12000,
    rate: 0.55,
    value: 6600,
    seller: "Kavya S.",
    rating: 4.8,
    timeLeft: "1 day",
    featured: false,
  },
  {
    id: 3,
    airline: "Vistara",
    program: "Club Vistara",
    miles: 6000,
    rate: 0.50,
    value: 3000,
    seller: "Arjun M.",
    rating: 4.7,
    timeLeft: "3 hours",
    featured: false,
  },
  {
    id: 4,
    airline: "Air India",
    program: "Flying Returns",
    miles: 15000,
    rate: 0.35,
    value: 5250,
    seller: "Sneha R.",
    rating: 4.6,
    timeLeft: "2 days",
    featured: false,
  },
];

const hotelData = [
  {
    id: 1,
    hotel: "Marriott",
    program: "Bonvoy",
    points: 10000,
    rate: 0.55,
    value: 5500,
    seller: "Karthik V.",
    rating: 4.8,
    timeLeft: "4 hours",
    featured: true,
  },
  {
    id: 2,
    hotel: "IHG",
    program: "Rewards",
    points: 8000,
    rate: 0.40,
    value: 3200,
    seller: "Anita K.",
    rating: 4.7,
    timeLeft: "1 day",
    featured: false,
  },
  {
    id: 3,
    hotel: "Hilton",
    program: "Honors",
    points: 12000,
    rate: 0.35,
    value: 4200,
    seller: "Rajesh T.",
    rating: 4.9,
    timeLeft: "8 hours",
    featured: false,
  },
  {
    id: 4,
    hotel: "Accor",
    program: "ALL",
    points: 20000,
    rate: 0.50,
    value: 5000,
    seller: "Meera J.",
    rating: 4.6,
    timeLeft: "5 hours",
    featured: false,
  },
];

const AirlineHotelSection = () => {
  const [activeTab, setActiveTab] = useState("airlines");

  const renderListing = (item: any, type: "airline" | "hotel") => (
    <Card key={item.id} className={`hover:shadow-lg transition-all ${item.featured ? 'ring-2 ring-orange-500 bg-gradient-to-br from-orange-50 to-white' : ''}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`rounded-lg p-2 ${type === 'airline' ? 'bg-gradient-to-r from-blue-600 to-sky-600' : 'bg-gradient-to-r from-purple-600 to-pink-600'}`}>
              {type === 'airline' ? 
                <Plane className="h-5 w-5 text-white" /> : 
                <Building className="h-5 w-5 text-white" />
              }
            </div>
            <div>
              <h3 className="font-semibold text-lg">{type === 'airline' ? item.airline : item.hotel}</h3>
              <p className="text-sm text-gray-600">{item.program}</p>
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
              <p className="text-sm text-gray-600">Available {type === 'airline' ? 'Miles' : 'Points'}</p>
              <p className="text-2xl font-bold text-blue-600">
                {(type === 'airline' ? item.miles : item.points).toLocaleString()}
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
            <span className="text-gray-600">Rate: ₹{item.rate} per {type === 'airline' ? 'mile' : 'point'}</span>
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
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <div className="flex -space-x-2">
              <Plane className="h-8 w-8 text-blue-600" />
              <Building className="h-8 w-8 text-purple-600" />
            </div>
            Travel Points Marketplace
          </h2>
          <p className="text-gray-600 mt-2">
            Trade airline miles and hotel loyalty points at the best rates
          </p>
        </div>
        <Button className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
          Sell Your Miles/Points
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2 bg-white shadow-sm">
          <TabsTrigger value="airlines" className="flex items-center gap-2">
            <Plane className="h-4 w-4" />
            Airline Miles
          </TabsTrigger>
          <TabsTrigger value="hotels" className="flex items-center gap-2">
            <Building className="h-4 w-4" />
            Hotel Points
          </TabsTrigger>
        </TabsList>

        <TabsContent value="airlines" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {airlineData.map((item) => renderListing(item, "airline"))}
          </div>

          {/* Airline Market Insights */}
          <Card className="bg-gradient-to-r from-blue-50 to-sky-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-blue-600" />
                Airline Miles Market
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="text-center">
                  <p className="text-xl font-bold text-orange-600">₹0.60</p>
                  <p className="text-xs text-gray-600">Best Rate (Emirates)</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-blue-600">18</p>
                  <p className="text-xs text-gray-600">Active Listings</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-green-600">₹1.2L</p>
                  <p className="text-xs text-gray-600">Miles Traded Today</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-purple-600">4.8★</p>
                  <p className="text-xs text-gray-600">Avg Seller Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="hotels" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            {hotelData.map((item) => renderListing(item, "hotel"))}
          </div>

          {/* Hotel Market Insights */}
          <Card className="bg-gradient-to-r from-purple-50 to-pink-50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-purple-600" />
                Hotel Points Market
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="text-center">
                  <p className="text-xl font-bold text-orange-600">₹0.55</p>
                  <p className="text-xs text-gray-600">Best Rate (Marriott)</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-purple-600">12</p>
                  <p className="text-xs text-gray-600">Active Listings</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-green-600">₹85K</p>
                  <p className="text-xs text-gray-600">Points Traded Today</p>
                </div>
                <div className="text-center">
                  <p className="text-xl font-bold text-blue-600">4.7★</p>
                  <p className="text-xs text-gray-600">Avg Seller Rating</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AirlineHotelSection;
