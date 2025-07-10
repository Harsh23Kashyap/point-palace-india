
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";
import { Lightbulb, TrendingUp, Clock, Star, ThumbsUp, Share2, Bookmark, Plus, CreditCard, Plane, Building, Gift, Loader2, AlertCircle, Search } from "lucide-react";
import { useHacks, useToggleHackLike, useToggleHackBookmark, useShareHack, useSearchHacks, useTrendingTags } from "@/hooks/useSubscriptions";
import type { Hack } from "@/demo/hacks";

const HacksSection = () => {
  const [likedHacks, setLikedHacks] = useState<string[]>([]);
  const [bookmarkedHacks, setBookmarkedHacks] = useState<string[]>([]);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'credit-cards' | 'airlines' | 'hotels' | 'vouchers' | 'general'>("all");
  const [sortBy, setSortBy] = useState("default");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  // API hooks
  const { hacks, loading, error, refetch } = useHacks({
    category: categoryFilter,
    sortBy: sortBy !== "default" ? sortBy : undefined
  });
  const { toggleLike: apiToggleLike, loading: liking } = useToggleHackLike();
  const { toggleBookmark: apiToggleBookmark, loading: bookmarking } = useToggleHackBookmark();
  const { shareHack, loading: sharing } = useShareHack();
  const { searchResults, searchHacks, loading: searching } = useSearchHacks();
  const { trendingTags, loading: loadingTags } = useTrendingTags();

  const displayedHacks = showSearch ? searchResults : hacks;

  const handleLike = async (hackId: string) => {
    await apiToggleLike(hackId);
    setLikedHacks(prev => 
      prev.includes(hackId) 
        ? prev.filter(id => id !== hackId)
        : [...prev, hackId]
    );
    refetch(); // Refresh to show updated likes
  };

  const handleBookmark = (hackId: string) => {
    apiToggleBookmark(hackId);
    setBookmarkedHacks(prev => 
      prev.includes(hackId) 
        ? prev.filter(id => id !== hackId)
        : [...prev, hackId]
    );
  };

  const handleShare = async (hackId: string) => {
    await shareHack(hackId);
    refetch(); // Refresh to show updated shares
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      searchHacks(searchQuery);
      setShowSearch(true);
    } else {
      setShowSearch(false);
    }
  };

  // Show loading state
  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-center p-8">
          <Loader2 className="h-8 w-8 animate-spin text-yellow-500" />
          <span className="ml-2 text-lg">Loading hacks...</span>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="space-y-6">
        <Alert className="border-red-200 bg-red-50">
          <AlertCircle className="h-4 w-4 text-red-500" />
          <AlertDescription className="text-red-700">
            {error}
            <Button 
              variant="outline" 
              size="sm" 
              className="ml-2" 
              onClick={refetch}
            >
              Try Again
            </Button>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "credit-cards": return <CreditCard className="h-4 w-4" />;
      case "airlines": return <Plane className="h-4 w-4" />;
      case "hotels": return <Building className="h-4 w-4" />;
      case "vouchers": return <Gift className="h-4 w-4" />;
      default: return <Lightbulb className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Lightbulb className="h-6 w-6 text-yellow-500" />
          Reward Hacks & Tips
        </h2>
        <Button className="bg-yellow-500 hover:bg-yellow-600 transform hover:scale-105 transition-all duration-200">
          <Plus className="h-4 w-4 mr-2" />
          Share Hack
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex gap-2">
            <Input
              placeholder="Search hacks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
            <Button 
              onClick={handleSearch} 
              disabled={searching}
              variant="outline"
            >
              {searching ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
            </Button>
            {showSearch && (
              <Button 
                onClick={() => {
                  setShowSearch(false);
                  setSearchQuery("");
                }}
                variant="outline"
              >
                Clear
              </Button>
            )}
          </div>
          
          <div className="flex gap-2">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">Default</SelectItem>
                <SelectItem value="recent">Recent</SelectItem>
                <SelectItem value="popular">Popular</SelectItem>
                <SelectItem value="verified">Verified</SelectItem>
                <SelectItem value="bookmarks">Most Saved</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Category:</span>
            <Select value={categoryFilter} onValueChange={(value) => setCategoryFilter(value as typeof categoryFilter)}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="credit-cards">Credit Cards</SelectItem>
                <SelectItem value="airlines">Airlines</SelectItem>
                <SelectItem value="hotels">Hotels</SelectItem>
                <SelectItem value="vouchers">Vouchers</SelectItem>
                <SelectItem value="general">General</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="grid gap-4">
        {displayedHacks.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500">
              {showSearch ? "No hacks found matching your search." : "No hacks available."}
            </p>
          </div>
        ) : (
          displayedHacks.map((hack) => (
          <Card key={hack.id} className="bg-white/95 border-0 shadow-sm hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary" className="flex items-center gap-1">
                      {getCategoryIcon(hack.category)}
                      {hack.category.replace('-', ' ')}
                    </Badge>
                    {hack.verified && (
                      <Badge className="bg-blue-100 text-blue-800 text-xs">
                        ✓ Verified
                      </Badge>
                    )}
                  </div>
                  
                  <CardTitle className="text-lg leading-tight">
                    {hack.title}
                  </CardTitle>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
                    <span>by {hack.author}</span>
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {hack.timeAgo}
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="h-3 w-3" />
                      {hack.likes} likes
                    </div>
                  </div>
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleBookmark(hack.id)}
                  disabled={bookmarking}
                  className={`${bookmarkedHacks.includes(hack.id) ? "text-blue-600" : "text-gray-400"} hover:scale-110 transition-all duration-200`}
                >
                  {bookmarking ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Bookmark className={`h-4 w-4 ${bookmarkedHacks.includes(hack.id) ? "fill-current" : ""}`} />
                  )}
                </Button>
              </div>
            </CardHeader>
            
            <CardContent>
              <p className="text-gray-700 mb-4 leading-relaxed">
                {hack.content}
              </p>
              
              <div className="flex flex-wrap gap-1 mb-4">
                {hack.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-xs hover:bg-gray-100 cursor-pointer transition-colors duration-200">
                    #{tag}
                  </Badge>
                ))}
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLike(hack.id)}
                    disabled={liking}
                    className={`${likedHacks.includes(hack.id) ? "text-red-500" : "text-gray-600"} hover:text-red-500 hover:scale-110 transition-all duration-200`}
                  >
                    {liking ? (
                      <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                    ) : (
                      <ThumbsUp className={`h-4 w-4 mr-1 ${likedHacks.includes(hack.id) ? "fill-current" : ""}`} />
                    )}
                    {hack.likes + (likedHacks.includes(hack.id) ? 1 : 0)}
                  </Button>
                  
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => handleShare(hack.id)}
                    disabled={sharing}
                    className="text-gray-600 hover:text-blue-500 hover:scale-110 transition-all duration-200"
                  >
                    {sharing ? (
                      <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                    ) : (
                      <Share2 className="h-4 w-4 mr-1" />
                    )}
                    {hack.shares}
                  </Button>
                </div>
                
                <Button variant="outline" size="sm" className="hover:bg-yellow-50 hover:border-yellow-300 transition-all duration-200 transform hover:scale-105">
                  Try This Hack
                </Button>
              </div>
            </CardContent>
          </Card>
          ))
        )}
      </div>

      {/* Trending Tags */}
      <Card className="bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Star className="h-5 w-5 text-yellow-500" />
            Trending Hack Tags
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loadingTags ? (
            <div className="flex items-center justify-center p-4">
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
              <span>Loading trending tags...</span>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {trendingTags.map((tag) => (
                <Badge 
                  key={tag} 
                  className="bg-yellow-100 text-yellow-800 hover:bg-yellow-200 cursor-pointer transform hover:scale-105 transition-all duration-200"
                  onClick={() => {
                    setSearchQuery(tag);
                    handleSearch();
                  }}
                >
                  #{tag}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default HacksSection;
