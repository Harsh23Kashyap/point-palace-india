import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plane, Building, Star, Clock, TrendingUp, Globe, MapPin } from "lucide-react";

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
    type: "miles",
    category: "international"
  },
  {
    id: 2,
    airline: "Air India",
    program: "Business Class Voucher",
    miles: 1,
    rate: 25000,
    value: 25000,
    seller: "Travel Expert",
    rating: 4.8,
    timeLeft: "1 day",
    featured: true,
    type: "voucher",
    category: "domestic",
    description: "One-way Business Class upgrade voucher - Domestic"
  },
  {
    id: 3,
    airline: "Vistara",
    program: "Premium Economy Voucher",
    miles: 1,
    rate: 8000,
    value: 8000,
    seller: "Flying Pro",
    rating: 4.7,
    timeLeft: "3 hours",
    featured: false,
    type: "voucher",
    category: "international",
    description: "Upgrade voucher for International flights"
  },
  {
    id: 4,
    airline: "Qatar Airways",
    program: "Privilege Club",
    miles: 12000,
    rate: 0.55,
    value: 6600,
    seller: "Kavya S.",
    rating: 4.8,
    timeLeft: "1 day",
    featured: false,
    type: "miles",
    category: "international"
  },
  {
    id: 5,
    airline: "Vistara",
    program: "Club Vistara",
    miles: 6000,
    rate: 0.50,
    value: 3000,
    seller: "Arjun M.",
    rating: 4.7,
    timeLeft: "3 hours",
    featured: false,
    type: "miles",
    category: "domestic"
  },
  {
    id: 6,
    airline: "Air India",
    program: "Flying Returns",
    miles: 15000,
    rate: 0.35,
    value: 5250,
    seller: "Sneha R.",
    rating: 4.6,
    timeLeft: "2 days",
    featured: false,
    type: "miles",
    category: "domestic"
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
    type: "points",
    category: "luxury"
  },
  {
    id: 2,
    hotel: "Accor",
    program: "Dining Voucher",
    points: 1,
    rate: 2500,
    value: 2500,
    seller: "Food Lover",
    rating: 4.7,
    timeLeft: "1 day",
    featured: false,
    type: "voucher",
    category: "dining",
    description: "₹5000 value dining voucher at Accor hotels"
  },
  {
    id: 3,
    hotel: "IHG",
    program: "Rewards",
    points: 8000,
    rate: 0.40,
    value: 3200,
    seller: "Anita K.",
    rating: 4.7,
    timeLeft: "1 day",
    featured: false,
    type: "points",
    category: "luxury"
  },
  {
    id: 4,
    hotel: "Hilton",
    program: "Honors",
    points: 12000,
    rate: 0.35,
    value: 4200,
    seller: "Rajesh T.",
    rating: 4.9,
    timeLeft: "8 hours",
    featured: false,
    type: "points",
    category: "luxury"
  },
  {
    id: 5,
    hotel: "Accor",
    program: "ALL",
    points: 20000,
    rate: 0.50,
    value: 5000,
    seller: "Meera J.",
    rating: 4.6,
    timeLeft: "5 hours",
    featured: false,
    type: "points",
    category: "luxury"
  },
];

const AirlineHotelSection = () => {
  const [activeTab, setActiveTab] = useState("airlines");
  const [airlineFilter, setAirlineFilter] = useState("all");
  const [hotelFilter, setHotelFilter] = useState("all");

  const filteredAirlineData = airlineData.filter(item => 
    airlineFilter === "all" || item.category === airlineFilter
  );

  const filteredHotelData = hotelData.filter(item => 
    hotelFilter === "all" || item.category === hotelFilter
  );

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
          <div className="flex flex-col gap-1">
            {item.featured && <Badge className="bg-orange-500">Featured</Badge>}
            <Badge variant="outline">
              <Clock className="h-3 w-3 mr-1" />
              {item.timeLeft}
            </Badge>
            {item.category && (
              <Badge className="bg-blue-100 text-blue-800 text-xs">
                {item.category === "international" ? <Globe className="h-3 w-3 mr-1" /> : <MapPin className="h-3 w-3 mr-1" />}
                {item.category}
              </Badge>
            )}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">
                {item.type === "voucher" ? "Voucher" : `Available ${type === 'airline' ? 'Miles' : 'Points'}`}
              </p>
              <p className="text-2xl font-bold text-blue-600">
                {item.type === "voucher" ? "1x" : (type === 'airline' ? item.miles : item.points).toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Total Value</p>
              <p className="text-2xl font-bold text-green-600">
                ₹{item.value.toLocaleString()}
              </p>
            </div>
          </div>
          
          {item.description && (
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-xs text-gray-600">{item.description}</p>
            </div>
          )}
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">
              {item.type === "voucher" ? `₹${item.rate} per voucher` : `Rate: ₹${item.rate} per ${type === 'airline' ? 'mile' : 'point'}`}
            </span>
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
            Travel Points & Vouchers
          </h2>
          <p className="text-gray-600 mt-2">
            Trade airline miles, hotel points, and travel vouchers
          </p>
        </div>
        <Button className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700">
          Sell Your Miles/Points/Vouchers
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-2 bg-white shadow-sm">
          <TabsTrigger value="airlines" className="flex items-center gap-2">
            <Plane className="h-4 w-4" />
            Airlines
          </TabsTrigger>
          <TabsTrigger value="hotels" className="flex items-center gap-2">
            <Building className="h-4 w-4" />
            Hotels
          </TabsTrigger>
        </TabsList>

        <TabsContent value="airlines" className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Filter by:</span>
            <Select value={airlineFilter} onValueChange={setAirlineFilter}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="domestic">Domestic</SelectItem>
                <SelectItem value="international">International</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-6">
            {filteredAirlineData.map((item) => renderListing(item, "airline"))}
          </div>
        </TabsContent>

        <TabsContent value="hotels" className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Filter by:</span>
            <Select value={hotelFilter} onValueChange={setHotelFilter}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="luxury">Luxury Hotels</SelectItem>
                <SelectItem value="dining">Dining Vouchers</SelectItem>
                <SelectItem value="spa">Spa & Wellness</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-6">
            {filteredHotelData.map((item) => renderListing(item, "hotel"))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AirlineHotelSection;
