import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Plane, Building, Star, Clock, TrendingUp, Globe, MapPin, Loader2, AlertCircle } from "lucide-react";
import { useAirlines, useHotels } from "@/hooks/useSubscriptions";
import type { Airline } from "@/demo/airlines";
import type { Hotel } from "@/demo/hotels";

const AirlineHotelSection = () => {
  const [activeTab, setActiveTab] = useState("airlines");
  const [airlineFilter, setAirlineFilter] = useState<'all' | 'domestic' | 'international'>("all");
  const [hotelFilter, setHotelFilter] = useState<'all' | 'luxury' | 'dining' | 'spa'>("all");

  // Fetch airlines and hotels using the API
  const { airlines, loading: airlinesLoading, error: airlinesError, refetch: refetchAirlines } = useAirlines({
    category: airlineFilter,
    sortBy: 'featured'
  });

  const { hotels, loading: hotelsLoading, error: hotelsError, refetch: refetchHotels } = useHotels({
    category: hotelFilter,
    sortBy: 'featured'
  });

  // Loading state for airlines tab
  const renderAirlinesContent = () => {
    if (airlinesLoading) {
      return (
        <div className="flex items-center justify-center p-8">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <span className="ml-2 text-lg">Loading airlines...</span>
        </div>
      );
    }

    if (airlinesError) {
      return (
        <Alert className="border-red-200 bg-red-50">
          <AlertCircle className="h-4 w-4 text-red-500" />
          <AlertDescription className="text-red-700">
            {airlinesError}
            <Button variant="outline" size="sm" className="ml-2" onClick={refetchAirlines}>
              Try Again
            </Button>
          </AlertDescription>
        </Alert>
      );
    }

    return (
      <div className="grid lg:grid-cols-2 gap-6">
        {airlines.map((item) => renderListing(item, "airline"))}
      </div>
    );
  };

  // Loading state for hotels tab
  const renderHotelsContent = () => {
    if (hotelsLoading) {
      return (
        <div className="flex items-center justify-center p-8">
          <Loader2 className="h-8 w-8 animate-spin text-purple-600" />
          <span className="ml-2 text-lg">Loading hotels...</span>
        </div>
      );
    }

    if (hotelsError) {
      return (
        <Alert className="border-red-200 bg-red-50">
          <AlertCircle className="h-4 w-4 text-red-500" />
          <AlertDescription className="text-red-700">
            {hotelsError}
            <Button variant="outline" size="sm" className="ml-2" onClick={refetchHotels}>
              Try Again
            </Button>
          </AlertDescription>
        </Alert>
      );
    }

    return (
      <div className="grid lg:grid-cols-2 gap-6">
        {hotels.map((item) => renderListing(item, "hotel"))}
      </div>
    );
  };

  const renderListing = (item: Airline | Hotel, type: "airline" | "hotel") => {
    const isAirline = type === 'airline';
    const airlineItem = item as Airline;
    const hotelItem = item as Hotel;
    
    return (
      <Card key={item.id} className={`hover:shadow-lg transition-all ${item.featured ? 'ring-2 ring-orange-500 bg-gradient-to-br from-orange-50 to-white' : ''}`}>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`rounded-lg p-2 ${isAirline ? 'bg-gradient-to-r from-blue-600 to-sky-600' : 'bg-gradient-to-r from-purple-600 to-pink-600'}`}>
                {isAirline ? 
                  <Plane className="h-5 w-5 text-white" /> : 
                  <Building className="h-5 w-5 text-white" />
                }
              </div>
              <div>
                <h3 className="font-semibold text-lg">
                  {isAirline ? airlineItem.airline : hotelItem.hotel}
                </h3>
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
                  {item.type === "voucher" ? "Voucher" : `Available ${isAirline ? 'Miles' : 'Points'}`}
                </p>
                <p className="text-2xl font-bold text-blue-600">
                  {item.type === "voucher" ? "1x" : (isAirline ? airlineItem.miles : hotelItem.points).toLocaleString()}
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
                {item.type === "voucher" ? `₹${item.rate} per voucher` : `Rate: ₹${item.rate} per ${isAirline ? 'mile' : 'point'}`}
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
  };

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
            <Select value={airlineFilter} onValueChange={(value) => setAirlineFilter(value as 'all' | 'domestic' | 'international')}>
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
          
          {renderAirlinesContent()}
        </TabsContent>

        <TabsContent value="hotels" className="space-y-6">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Filter by:</span>
            <Select value={hotelFilter} onValueChange={(value) => setHotelFilter(value as 'all' | 'luxury' | 'dining' | 'spa')}>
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
          
          {renderHotelsContent()}
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AirlineHotelSection;
