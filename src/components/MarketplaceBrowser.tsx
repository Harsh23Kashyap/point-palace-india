import { useState, useEffect, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, Filter, Star, Clock, TrendingUp, Gift, CreditCard, Plane, Play, Heart, Eye, X, AlertCircle, RefreshCw } from "lucide-react";
import ChatModal from "./ChatModal";
import { useMarketplaceItems, useSearchMarketplaceItems, useToggleMarketplaceFavorite, useIncrementViews, usePopularSearchTerms } from '../hooks/useSubscriptions';
import type { MarketplaceItem } from '../demo/marketplace';

const MarketplaceBrowser = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [sortBy, setSortBy] = useState("trending");
  const [searchMode, setSearchMode] = useState(false);

  // Hooks for API data
  const { items, loading, error, refetch } = useMarketplaceItems({
    type: filterType as any,
    sortBy: sortBy
  });
  
  const { searchResults, searchItems, loading: searchLoading } = useSearchMarketplaceItems();
  const { toggleFavorite, loading: favoriteLoading } = useToggleMarketplaceFavorite();
  const { incrementViews } = useIncrementViews();
  const { searchTerms: popularTerms } = usePopularSearchTerms();

  // Handle search
  useEffect(() => {
    if (searchQuery.trim()) {
      setSearchMode(true);
      const debounceTimer = setTimeout(() => {
        searchItems(searchQuery);
      }, 300);

      return () => clearTimeout(debounceTimer);
    } else {
      setSearchMode(false);
    }
  }, [searchQuery, searchItems]);

  // Get displayed items based on search mode
  const displayedItems = useMemo(() => {
    if (searchMode) {
      return searchResults;
    }
    return items;
  }, [searchMode, searchResults, items]);

  const isLoading = searchMode ? searchLoading : loading;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "credit-card": return <CreditCard className="h-4 w-4" />;
      case "airline": return <Plane className="h-4 w-4" />;
      case "subscription": return <Play className="h-4 w-4" />;
      case "voucher": return <Gift className="h-4 w-4" />;
      case "hotel": return <TrendingUp className="h-4 w-4" />;
      default: return <TrendingUp className="h-4 w-4" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "credit-card": return "bg-blue-100 text-blue-800";
      case "airline": return "bg-orange-100 text-orange-800";
      case "subscription": return "bg-purple-100 text-purple-800";
      case "voucher": return "bg-green-100 text-green-800";
      case "hotel": return "bg-pink-100 text-pink-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const handleFavorite = async (itemId: string) => {
    const result = await toggleFavorite(itemId);
    if (result) {
      // In a real app, you might want to update the local state
      // For demo purposes, we'll just trigger a refetch
      refetch();
    }
  };

  const handleViewItem = async (itemId: string) => {
    await incrementViews(itemId);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setSearchMode(false);
  };

  const handlePopularTermClick = (term: string) => {
    setSearchQuery(term);
  };

  if (error) {
    return (
      <div className="space-y-6">
        <div className="text-center py-6">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Browse Marketplace
          </h2>
          <p className="text-gray-600">Discover the best deals from verified sellers</p>
        </div>

        <Alert className="border-red-200 bg-red-50">
          <AlertCircle className="h-4 w-4 text-red-600" />
          <AlertDescription className="text-red-800">
            Failed to load marketplace items: {error}
            <Button 
              variant="outline" 
              size="sm" 
              onClick={refetch}
              className="ml-2"
            >
              <RefreshCw className="h-3 w-3 mr-1" />
              Try Again
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center py-6">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
          Browse Marketplace
        </h2>
        <p className="text-gray-600">Discover the best deals from verified sellers</p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search by title, seller, or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearSearch}
              className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
        
        {!searchMode && (
          <>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="credit-card">Credit Cards</SelectItem>
                <SelectItem value="airline">Airlines</SelectItem>
                <SelectItem value="subscription">Subscriptions</SelectItem>
                <SelectItem value="voucher">Vouchers</SelectItem>
                <SelectItem value="hotel">Hotels</SelectItem>
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="trending">Trending</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="discount">Best Discount</SelectItem>
                <SelectItem value="views">Most Viewed</SelectItem>
                <SelectItem value="favorites">Most Favorited</SelectItem>
                <SelectItem value="recent">Recently Listed</SelectItem>
              </SelectContent>
            </Select>
          </>
        )}
      </div>

      {/* Search Info */}
      {searchMode && (
        <div className="flex items-center justify-between bg-blue-50 p-4 rounded-lg">
          <div>
            <p className="text-sm text-blue-800">
              {isLoading ? "Searching..." : `Found ${displayedItems.length} result(s) for "${searchQuery}"`}
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={clearSearch}>
            Clear Search
          </Button>
        </div>
      )}

      {/* Popular Search Terms */}
      {!searchMode && popularTerms.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-700">Popular searches:</p>
          <div className="flex flex-wrap gap-2">
            {popularTerms.slice(0, 8).map((term, index) => (
              <Button
                key={index}
                variant="outline"
                size="sm"
                onClick={() => handlePopularTermClick(term)}
                className="text-xs"
              >
                {term}
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, index) => (
            <Card key={index} className="border-0 bg-gradient-to-br from-white to-gray-50/50">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-3">
                  <Skeleton className="w-8 h-8 rounded" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-20" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-2">
                    <Skeleton className="h-3 w-16" />
                    <Skeleton className="h-6 w-20" />
                  </div>
                  <Skeleton className="h-6 w-16" />
                </div>
                <div className="flex gap-2">
                  <Skeleton className="h-9 flex-1" />
                  <Skeleton className="h-9 flex-1" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Results */}
      {!isLoading && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedItems.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-all duration-300 border-0 bg-gradient-to-br from-white to-gray-50/50">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-2xl">{item.icon}</div>
                    <div>
                      <h3 className="font-semibold">{item.title}</h3>
                      {item.points > 0 && (
                        <p className="text-sm text-gray-600">{item.points.toLocaleString()} points</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.verified && (
                      <Badge className="bg-green-100 text-green-800 text-xs">
                        Verified
                      </Badge>
                    )}
                    <Badge className={getTypeColor(item.type)}>
                      {getTypeIcon(item.type)}
                      <span className="ml-1 capitalize">{item.type.replace('-', ' ')}</span>
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 line-through">₹{item.originalValue}</p>
                    <p className="text-2xl font-bold text-green-600">₹{item.price}</p>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-red-100 text-red-800">
                      {Math.round(((item.originalValue - item.price) / item.originalValue) * 100)}% OFF
                    </Badge>
                    <div className="flex items-center gap-1 mt-1">
                      <Clock className="h-3 w-3 text-gray-400" />
                      <span className="text-xs text-gray-500">{item.timeLeft}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{item.sellerRating}</span>
                    <span className="text-gray-600">• {item.seller}</span>
                  </div>
                  {item.location && (
                    <span className="text-xs text-gray-500">{item.location}</span>
                  )}
                </div>

                {/* Stats */}
                {(item.views || item.favorites) && (
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    {item.views && (
                      <div className="flex items-center gap-1">
                        <Eye className="h-3 w-3" />
                        <span>{item.views}</span>
                      </div>
                    )}
                    {item.favorites && (
                      <div className="flex items-center gap-1">
                        <Heart className="h-3 w-3" />
                        <span>{item.favorites}</span>
                      </div>
                    )}
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleFavorite(item.id)}
                    disabled={favoriteLoading}
                    className="flex items-center gap-1"
                  >
                    <Heart className="h-3 w-3" />
                  </Button>
                  <ChatModal 
                    sellerName={item.seller}
                    sellerRating={item.sellerRating}
                    productTitle={item.title}
                    productPrice={item.price}
                  />
                  <Button 
                    className="flex-1 bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
                    onClick={() => handleViewItem(item.id)}
                  >
                    Buy Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* No Results */}
      {!isLoading && displayedItems.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold mb-2">
            {searchMode ? "No search results found" : "No items found"}
          </h3>
          <p className="text-gray-600">
            {searchMode 
              ? `Try adjusting your search terms or browse our popular categories` 
              : "Try adjusting your filters or check back later for new items"
            }
          </p>
          {searchMode && (
            <Button 
              variant="outline" 
              onClick={clearSearch}
              className="mt-4"
            >
              Browse All Items
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default MarketplaceBrowser;
