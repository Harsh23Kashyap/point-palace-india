
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Gift, 
  ShoppingBag, 
  Car, 
  Utensils, 
  Star, 
  Clock, 
  Percent, 
  Zap, 
  FileText, 
  Info, 
  Search, 
  Filter,
  Eye,
  Heart,
  AlertCircle,
  Loader2,
  RefreshCw,
  TrendingUp,
  User,
  MapPin,
  Calendar,
  Shield,
  Verified
} from "lucide-react";
import PostVoucherModal from "./PostVoucherModal";
import SwipeableVoucherCard from "./SwipeableVoucherCard";
import { 
  useVouchers, 
  useFeaturedVouchers, 
  useSearchVouchers, 
  useToggleVoucherFavorite, 
  useIncrementVoucherViews,
  useVoucherStatistics,
  usePopularBrands,
  usePopularTags
} from "@/hooks/useSubscriptions";
import { useToast } from "@/hooks/use-toast";
import type { Voucher, VoucherCategory, VoucherType } from "@/demo/vouchers";

const VoucherSection = () => {
  // State Management
  const [activeTab, setActiveTab] = useState("browse");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [isSearchMode, setIsSearchMode] = useState(false);
  const [filters, setFilters] = useState({
    category: "all" as VoucherCategory | "all",
    type: "all" as VoucherType | "all",
    condition: "all" as "new" | "like-new" | "good" | "fair" | "all",
    deliveryMethod: "all" as "digital" | "physical" | "pickup" | "both" | "all",
    brand: "all" as string | "all",
    priceMin: undefined as number | undefined,
    priceMax: undefined as number | undefined,
    isNegotiable: undefined as boolean | undefined,
    isVerified: undefined as boolean | undefined,
    sortBy: "newest" as "newest" | "oldest" | "price-low" | "price-high" | "discount" | "popularity" | "rating"
  });
  const [userVoucherIds, setUserVoucherIds] = useState<string[]>([]);
  const [favoriteVoucherIds, setFavoriteVoucherIds] = useState<string[]>([]);

  const { toast } = useToast();

  // API Hooks
  const { vouchers, loading: vouchersLoading, error: vouchersError, refetch: refetchVouchers } = useVouchers(
    isSearchMode ? {} : filters
  );
  const { featuredVouchers, loading: featuredLoading } = useFeaturedVouchers();
  const { searchResults, searchVouchers, loading: searchLoading } = useSearchVouchers();
  const { statistics, loading: statsLoading } = useVoucherStatistics();
  const { brands, loading: brandsLoading } = usePopularBrands();
  const { tags, loading: tagsLoading } = usePopularTags();
  const { toggleFavorite, loading: favoriteLoading } = useToggleVoucherFavorite();
  const { incrementViews } = useIncrementVoucherViews();

  // Search debouncing
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Trigger search when debounced query changes
  useEffect(() => {
    if (debouncedSearchQuery.trim()) {
      setIsSearchMode(true);
      searchVouchers(debouncedSearchQuery);
    } else {
      setIsSearchMode(false);
    }
  }, [debouncedSearchQuery, searchVouchers]);

  // Get display data based on mode
  const getDisplayVouchers = (): Voucher[] => {
    if (isSearchMode && searchResults.length > 0) {
      return searchResults;
    }
    if (activeTab === "featured" && featuredVouchers.length > 0) {
      return featuredVouchers;
    }
    return vouchers;
  };

  const displayVouchers = getDisplayVouchers();
  const isLoading = isSearchMode ? searchLoading : (activeTab === "featured" ? featuredLoading : vouchersLoading);

  // Event Handlers
  const handleVoucherPosted = (newVoucher: Voucher) => {
    setUserVoucherIds(prev => [...prev, newVoucher.id]);
    refetchVouchers();
    toast({
      title: "Voucher posted successfully!",
      description: "Your voucher is now live in the marketplace",
    });
  };

  const handleVoucherClick = async (voucher: Voucher) => {
    // Increment view count
    await incrementViews(voucher.id);
    // Here you would typically navigate to voucher detail page
    console.log("Viewing voucher:", voucher.id);
  };

  const handleToggleFavorite = async (voucherId: string) => {
    const result = await toggleFavorite(voucherId);
    if (result !== null) {
      if (result) {
        setFavoriteVoucherIds(prev => [...prev, voucherId]);
        toast({
          title: "Added to favorites",
          description: "Voucher saved to your favorites",
        });
      } else {
        setFavoriteVoucherIds(prev => prev.filter(id => id !== voucherId));
        toast({
          title: "Removed from favorites",
          description: "Voucher removed from your favorites",
        });
      }
    }
  };

  const handleFilterChange = (key: string, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      category: "all",
      type: "all",
      condition: "all",
      deliveryMethod: "all",
      brand: "all",
      priceMin: undefined,
      priceMax: undefined,
      isNegotiable: undefined,
      isVerified: undefined,
      sortBy: "newest"
    });
    setSearchQuery("");
    setIsSearchMode(false);
  };

  const handleSearchClear = () => {
    setSearchQuery("");
    setIsSearchMode(false);
  };

  // Helper Functions
  const getCategoryIcon = (category: VoucherCategory) => {
    switch (category) {
      case "vouchers": return <Gift className="h-4 w-4" />;
      case "shopping": return <ShoppingBag className="h-4 w-4" />;
      case "food": return <Utensils className="h-4 w-4" />;
      case "services": return <Zap className="h-4 w-4" />;
      case "entertainment": return <Star className="h-4 w-4" />;
      case "subscriptions": return <FileText className="h-4 w-4" />;
      case "travel": return <Car className="h-4 w-4" />;
      case "credit-cards": return <Gift className="h-4 w-4" />;
      default: return <Gift className="h-4 w-4" />;
    }
  };

  const getVoucherTypeBadge = (type: VoucherType) => {
    switch (type) {
      case "gift-card": return <Badge className="bg-green-100 text-green-800">Gift Card</Badge>;
      case "bogo-offer": return <Badge className="bg-orange-100 text-orange-800">BOGO</Badge>;
      case "service-voucher": return <Badge className="bg-blue-100 text-blue-800">Service</Badge>;
      case "subscription": return <Badge className="bg-purple-100 text-purple-800">Subscription</Badge>;
      case "points": return <Badge className="bg-yellow-100 text-yellow-800">Points</Badge>;
      case "miles-transfer": return <Badge className="bg-indigo-100 text-indigo-800">Miles</Badge>;
      default: return <Badge variant="outline">Other</Badge>;
    }
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-IN', { 
      style: 'currency', 
      currency: 'INR' 
    }).format(price);
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case "new": return "text-green-600";
      case "like-new": return "text-blue-600";
      case "good": return "text-yellow-600";
      case "fair": return "text-orange-600";
      default: return "text-gray-600";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Gift className="h-8 w-8 text-green-600" />
            Vouchers & BOGO Marketplace
          </h2>
          <p className="text-gray-600 mt-2">
            Get the best deals on gift cards, vouchers and BOGO offers
          </p>
          {!statsLoading && statistics && (
            <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
              <span>{statistics.activeVouchers} active vouchers</span>
              <span>•</span>
              <span>Avg. discount: {statistics.averageDiscount}%</span>
              <span>•</span>
              <span>Total value: {formatPrice(statistics.totalValue)}</span>
            </div>
          )}
        </div>
        <div className="flex gap-2">
          <PostVoucherModal 
            category="vouchers" 
            onVoucherPosted={handleVoucherPosted}
            triggerText="Post Voucher"
          />
          <Button 
            variant="outline"
            onClick={refetchVouchers}
            disabled={isLoading}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search vouchers by title, brand, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-10"
              />
              {searchQuery && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleSearchClear}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                >
                  ×
                </Button>
              )}
            </div>

            {/* Filter Controls */}
            {!isSearchMode && (
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-gray-500" />
                  <span className="text-sm font-medium">Filters:</span>
                </div>
                
                <Select value={filters.category} onValueChange={(value) => handleFilterChange('category', value)}>
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="vouchers">Vouchers</SelectItem>
                    <SelectItem value="credit-cards">Credit Cards</SelectItem>
                    <SelectItem value="travel">Travel</SelectItem>
                    <SelectItem value="subscriptions">Subscriptions</SelectItem>
                    <SelectItem value="food">Food</SelectItem>
                    <SelectItem value="shopping">Shopping</SelectItem>
                    <SelectItem value="services">Services</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={filters.condition} onValueChange={(value) => handleFilterChange('condition', value)}>
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder="Condition" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Conditions</SelectItem>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="like-new">Like New</SelectItem>
                    <SelectItem value="good">Good</SelectItem>
                    <SelectItem value="fair">Fair</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={filters.sortBy} onValueChange={(value) => handleFilterChange('sortBy', value)}>
                  <SelectTrigger className="w-36">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest</SelectItem>
                    <SelectItem value="oldest">Oldest</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="discount">Best Discount</SelectItem>
                    <SelectItem value="popularity">Most Popular</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                  </SelectContent>
                </Select>

                <Button variant="outline" size="sm" onClick={clearFilters}>
                  Clear Filters
                </Button>
              </div>
            )}

            {/* Active Search/Filter Indicators */}
            {(isSearchMode || Object.values(filters).some(v => v !== "all" && v !== "newest" && v !== undefined)) && (
              <div className="flex flex-wrap gap-2">
                {isSearchMode && (
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                    Search: "{debouncedSearchQuery}"
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleSearchClear}
                      className="ml-1 h-4 w-4 p-0"
                    >
                      ×
                    </Button>
                  </Badge>
                )}
                {filters.category !== "all" && (
                  <Badge variant="secondary">
                    Category: {filters.category}
                  </Badge>
                )}
                {filters.condition !== "all" && (
                  <Badge variant="secondary">
                    Condition: {filters.condition}
                  </Badge>
                )}
                {filters.sortBy !== "newest" && (
                  <Badge variant="secondary">
                    Sort: {filters.sortBy}
                  </Badge>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Tab Navigation */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="browse" className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4" />
            Browse All
          </TabsTrigger>
          <TabsTrigger value="featured" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Featured
          </TabsTrigger>
          <TabsTrigger value="mine" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            My Vouchers
          </TabsTrigger>
        </TabsList>

        {/* Browse All Tab */}
        <TabsContent value="browse" className="space-y-6">
          {vouchersError && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                {vouchersError}
                <Button variant="outline" size="sm" onClick={refetchVouchers} className="ml-2">
                  Try Again
                </Button>
              </AlertDescription>
            </Alert>
          )}

          {isLoading ? (
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <Skeleton className="h-20 w-full" />
                      <div className="flex justify-between">
                        <Skeleton className="h-4 w-1/3" />
                        <Skeleton className="h-4 w-1/4" />
                      </div>
                      <Skeleton className="h-10 w-full" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : displayVouchers.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <Gift className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-semibold mb-2">No vouchers found</h3>
                <p className="text-gray-600 mb-4">
                  {isSearchMode 
                    ? `No results found for "${debouncedSearchQuery}"`
                    : "No vouchers match your current filters"
                  }
                </p>
                <Button variant="outline" onClick={clearFilters}>
                  {isSearchMode ? "Clear Search" : "Clear Filters"}
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {displayVouchers.map((voucher) => (
                <Card 
                  key={voucher.id} 
                  className={`hover:shadow-lg transition-all cursor-pointer group ${
                    voucher.boost.isActive ? 'ring-2 ring-green-500 bg-gradient-to-br from-green-50 to-white' : ''
                  } ${userVoucherIds.includes(voucher.id) ? 'border-blue-500' : ''}`}
                  onClick={() => handleVoucherClick(voucher)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="text-3xl">
                          {getCategoryIcon(voucher.category)}
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg flex items-center gap-2">
                            {voucher.brand}
                            {voucher.isVerified && (
                              <Verified className="h-4 w-4 text-blue-500" />
                            )}
                          </h3>
                          <p className="text-sm text-gray-600">{voucher.title}</p>
                        </div>
                      </div>
                      <div className="flex flex-col gap-1">
                        {voucher.boost.isActive && (
                          <Badge className="bg-green-500">{voucher.boost.type}</Badge>
                        )}
                        {userVoucherIds.includes(voucher.id) && (
                          <Badge variant="outline" className="text-blue-600 border-blue-600">
                            Your Post
                          </Badge>
                        )}
                        <Badge variant="outline" className="text-xs">
                          <Clock className="h-3 w-3 mr-1" />
                          {new Date(voucher.createdAt).toLocaleDateString()}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600 line-through">
                            {formatPrice(voucher.originalPrice)}
                          </p>
                          <p className="text-2xl font-bold text-green-600">
                            {formatPrice(voucher.salePrice)}
                          </p>
                        </div>
                        <div className="text-right">
                          <Badge className="bg-orange-100 text-orange-800 text-lg px-3 py-1">
                            <Percent className="h-4 w-4 mr-1" />
                            {voucher.discount}% OFF
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="flex gap-2 flex-wrap">
                        {getVoucherTypeBadge(voucher.type)}
                        <Badge variant="secondary" className={`text-xs ${getConditionColor(voucher.condition)}`}>
                          {voucher.condition.replace('-', ' ')}
                        </Badge>
                        {voucher.isNegotiable && (
                          <Badge variant="outline" className="text-xs">
                            Negotiable
                          </Badge>
                        )}
                      </div>
                      
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <p className="text-xs text-gray-600 line-clamp-2">
                          {voucher.description}
                        </p>
                      </div>

                      {/* Engagement Stats */}
                      <div className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-3">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">{voucher.seller.rating}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4 text-gray-400" />
                            <span className="text-gray-600">{voucher.views}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Heart className={`h-4 w-4 ${favoriteVoucherIds.includes(voucher.id) ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} />
                            <span className="text-gray-600">{voucher.favorites}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-gray-400" />
                          <span className="text-gray-600 text-xs">
                            {voucher.seller.location.city}, {voucher.seller.location.state}
                          </span>
                        </div>
                      </div>

                      {/* Tags */}
                      {voucher.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {voucher.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              #{tag}
                            </Badge>
                          ))}
                          {voucher.tags.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{voucher.tags.length - 3} more
                            </Badge>
                          )}
                        </div>
                      )}
                      
                      <div className="flex items-center justify-between gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <FileText className="h-3 w-3 mr-1" />
                              View Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                {voucher.brand} - {voucher.title}
                                {voucher.isVerified && (
                                  <Verified className="h-5 w-5 text-blue-500" />
                                )}
                              </DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <h4 className="font-semibold mb-2">Voucher Details</h4>
                                  <div className="space-y-2 text-sm">
                                    <p><strong>Type:</strong> {voucher.type.replace('-', ' ')}</p>
                                    <p><strong>Condition:</strong> {voucher.condition}</p>
                                    <p><strong>Quantity:</strong> {voucher.quantity}</p>
                                    <p><strong>Delivery:</strong> {voucher.deliveryMethod}</p>
                                    <p><strong>Validity:</strong> {voucher.validity}</p>
                                  </div>
                                </div>
                                <div>
                                  <h4 className="font-semibold mb-2">Seller Info</h4>
                                  <div className="space-y-2 text-sm">
                                    <p className="flex items-center gap-1">
                                      <strong>{voucher.seller.name}</strong>
                                      {voucher.seller.isVerified && (
                                        <Verified className="h-3 w-3 text-blue-500" />
                                      )}
                                    </p>
                                    <p><strong>Rating:</strong> {voucher.seller.rating}/5</p>
                                    <p><strong>Sales:</strong> {voucher.seller.totalSales}</p>
                                    <p><strong>Member since:</strong> {new Date(voucher.seller.joinedDate).getFullYear()}</p>
                                  </div>
                                </div>
                              </div>
                              
                              <div>
                                <h4 className="font-semibold mb-2">Description</h4>
                                <p className="text-sm text-gray-700">{voucher.description}</p>
                              </div>
                              
                              {voucher.terms && (
                                <div>
                                  <h4 className="font-semibold mb-2">Terms & Conditions</h4>
                                  <p className="text-sm text-gray-700">{voucher.terms}</p>
                                </div>
                              )}

                              <div className="bg-yellow-50 p-3 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                  <Shield className="h-4 w-4 text-yellow-600" />
                                  <span className="font-semibold text-yellow-800">Safety Information</span>
                                </div>
                                <p className="text-xs text-yellow-700">
                                  All vouchers are verified before listing. Full refund if voucher is invalid. 
                                  Transaction protected by PointsPalace guarantee.
                                </p>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                        
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleFavorite(voucher.id);
                            }}
                            disabled={favoriteLoading}
                          >
                            <Heart className={`h-4 w-4 ${favoriteVoucherIds.includes(voucher.id) ? 'fill-red-500 text-red-500' : ''}`} />
                          </Button>
                          <Button 
                            className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700"
                            size="sm"
                          >
                            Buy Now
                          </Button>
                        </div>
                      </div>
                      
                      <div className="text-center">
                        <p className="text-sm text-gray-600">
                          by <span className="font-medium">{voucher.seller.name}</span>
                          {voucher.seller.isVerified && (
                            <Verified className="h-3 w-3 text-blue-500 inline ml-1" />
                          )}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Featured Tab */}
        <TabsContent value="featured" className="space-y-6">
          {featuredLoading ? (
            <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {[...Array(3)].map((_, i) => (
                <Skeleton key={i} className="h-64" />
              ))}
            </div>
          ) : featuredVouchers.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <TrendingUp className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-semibold mb-2">No featured vouchers</h3>
                <p className="text-gray-600">Check back later for featured deals</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid lg:grid-cols-1 xl:grid-cols-2 gap-6">
              {featuredVouchers.map((voucher) => (
                <Card key={voucher.id} className="border-green-500 bg-gradient-to-br from-green-50 to-white">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge className="bg-green-500">Featured</Badge>
                      <Badge variant="outline">{voucher.boost.type}</Badge>
                    </div>
                    <CardTitle className="flex items-center gap-2">
                      {voucher.brand} - {voucher.title}
                      {voucher.isVerified && (
                        <Verified className="h-5 w-5 text-blue-500" />
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600 line-through">
                            {formatPrice(voucher.originalPrice)}
                          </p>
                          <p className="text-3xl font-bold text-green-600">
                            {formatPrice(voucher.salePrice)}
                          </p>
                        </div>
                        <Badge className="bg-orange-100 text-orange-800 text-xl px-4 py-2">
                          {voucher.discount}% OFF
                        </Badge>
                      </div>
                      <p className="text-gray-700">{voucher.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                            <span>{voucher.seller.rating}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4 text-gray-400" />
                            <span>{voucher.views}</span>
                          </div>
                        </div>
                        <Button className="bg-gradient-to-r from-green-600 to-teal-600">
                          Buy Featured Deal
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* My Vouchers Tab */}
        <TabsContent value="mine" className="space-y-6">
          {userVoucherIds.length === 0 ? (
            <Card className="text-center py-12">
              <CardContent>
                <User className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                <h3 className="text-lg font-semibold mb-2">No vouchers posted yet</h3>
                <p className="text-gray-600 mb-4">
                  Start selling your unused vouchers to earn money
                </p>
                <PostVoucherModal 
                  category="vouchers" 
                  onVoucherPosted={handleVoucherPosted}
                  triggerText="Post Your First Voucher"
                  variant="outline"
                />
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-green-600">Your Posted Vouchers</h3>
              <div className="space-y-4">
                {vouchers
                  .filter(voucher => userVoucherIds.includes(voucher.id))
                  .map((voucher) => (
                    <SwipeableVoucherCard
                      key={voucher.id}
                      voucher={voucher}
                      onEdit={(v) => console.log("Edit:", v)}
                      onDelete={(id) => setUserVoucherIds(prev => prev.filter(vId => vId !== String(id)))}
                    />
                  ))
                }
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Popular Brands */}
      <Card className="bg-gradient-to-r from-green-50 to-teal-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gift className="h-5 w-5 text-green-600" />
            Popular Voucher Brands
          </CardTitle>
        </CardHeader>
        <CardContent>
          {brandsLoading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-20" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {brands.slice(0, 12).map((brand) => {
                const brandName = String(brand);
                return (
                  <div 
                    key={brandName} 
                    className="text-center p-4 bg-white rounded-lg hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => {
                      setFilters(prev => ({ ...prev, brand: brandName }));
                      setActiveTab("browse");
                    }}
                  >
                    <div className="text-2xl mb-2">
                      {brandName === "Amazon" && "🛒"}
                      {brandName === "Flipkart" && "🛍️"}
                      {brandName === "Netflix" && "📺"}
                      {brandName === "Spotify" && "🎵"}
                      {brandName === "Zomato" && "🍕"}
                      {brandName === "Swiggy" && "🍽️"}
                      {brandName.includes("Bank") && "🏦"}
                      {brandName.includes("Emirates") && "✈️"}
                      {!["Amazon", "Flipkart", "Netflix", "Spotify", "Zomato", "Swiggy"].includes(brandName) && 
                       !brandName.includes("Bank") && !brandName.includes("Emirates") && "🎁"}
                    </div>
                    <p className="font-semibold text-sm">{brandName}</p>
                    <p className="text-xs text-green-600">Available</p>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Popular Tags */}
      {!tagsLoading && tags.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Trending Tags
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {tags.slice(0, 15).map((tag) => (
                <Badge 
                  key={tag}
                  variant="outline" 
                  className="cursor-pointer hover:bg-gray-100"
                  onClick={() => {
                    setSearchQuery(tag);
                    setActiveTab("browse");
                  }}
                >
                  #{tag}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Safety Notice */}
      <Card className="border-blue-200 bg-blue-50">
        <CardContent className="py-4">
          <div className="flex items-center gap-3">
            <Shield className="text-2xl text-blue-600" />
            <div>
              <h4 className="font-semibold text-blue-900">Safe Transaction Guarantee</h4>
              <p className="text-sm text-blue-700">
                All vouchers are verified before listing. Full refund if voucher is invalid. 
                KYC verified sellers only. Secure payment processing.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default VoucherSection;
