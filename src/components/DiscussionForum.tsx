
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MessageSquare, ThumbsUp, ThumbsDown, Reply, Plus, Loader2, AlertCircle, Search } from "lucide-react";
import { useDiscussions, useCreateDiscussion, useToggleLike, useSearchDiscussions } from "@/hooks/useSubscriptions";
import type { Discussion, NewDiscussion } from "@/demo/discussions";

const DiscussionForum = () => {
  const [newTopic, setNewTopic] = useState("");
  const [newPost, setNewPost] = useState("");
  const [newCategory, setNewCategory] = useState<Discussion['category']>("General");
  const [showNewTopicForm, setShowNewTopicForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<'All' | Discussion['category']>("All");
  const [sortBy, setSortBy] = useState("default");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  // API hooks
  const { discussions, loading, error, refetch } = useDiscussions({
    category: selectedCategory,
    sortBy: sortBy !== "default" ? sortBy : undefined
  });
  const { createDiscussion, loading: creating, error: createError } = useCreateDiscussion();
  const { toggleLike, loading: liking } = useToggleLike();
  const { searchResults, searchDiscussions, loading: searching } = useSearchDiscussions();

  const categories = ["All", "Credit Cards", "Travel", "Subscriptions", "Vouchers", "General"];

  const handleCreateTopic = async () => {
    if (newTopic.trim() && newPost.trim()) {
      const newDiscussion: NewDiscussion = {
        title: newTopic,
        content: newPost,
        category: newCategory,
        author: "CurrentUser", // In real app, get from auth context
        tags: []
      };

      const result = await createDiscussion(newDiscussion);
      if (result) {
        setNewTopic("");
        setNewPost("");
        setNewCategory("General");
        setShowNewTopicForm(false);
        refetch(); // Refresh discussions list
      }
    }
  };

  const handleLike = async (discussionId: string) => {
    await toggleLike(discussionId);
    refetch(); // Refresh to show updated likes
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      searchDiscussions(searchQuery);
      setShowSearch(true);
    } else {
      setShowSearch(false);
    }
  };

  const displayedDiscussions = showSearch ? searchResults : discussions;

  // Show loading state
  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-center p-8">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <span className="ml-2 text-lg">Loading discussions...</span>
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Discussion Forum</h2>
        <Button 
          onClick={() => setShowNewTopicForm(!showNewTopicForm)}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Topic
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 flex gap-2">
            <Input
              placeholder="Search discussions..."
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
                <SelectItem value="replies">Most Replies</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category as typeof selectedCategory)}
              className={selectedCategory === category ? "bg-blue-600" : ""}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* New Topic Form */}
      {showNewTopicForm && (
        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-lg">Create New Discussion</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              placeholder="Topic title..."
              value={newTopic}
              onChange={(e) => setNewTopic(e.target.value)}
            />
            <Select value={newCategory} onValueChange={(value) => setNewCategory(value as Discussion['category'])}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Credit Cards">Credit Cards</SelectItem>
                <SelectItem value="Travel">Travel</SelectItem>
                <SelectItem value="Subscriptions">Subscriptions</SelectItem>
                <SelectItem value="Vouchers">Vouchers</SelectItem>
                <SelectItem value="General">General</SelectItem>
              </SelectContent>
            </Select>
            <Textarea
              placeholder="Share your thoughts, questions, or tips..."
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              rows={4}
            />
            {createError && (
              <Alert className="border-red-200 bg-red-50">
                <AlertCircle className="h-4 w-4 text-red-500" />
                <AlertDescription className="text-red-700">
                  {createError}
                </AlertDescription>
              </Alert>
            )}
            <div className="flex gap-2">
              <Button 
                onClick={handleCreateTopic} 
                disabled={!newTopic.trim() || !newPost.trim() || creating}
              >
                {creating ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                Post Topic
              </Button>
              <Button variant="outline" onClick={() => setShowNewTopicForm(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Discussion List */}
      <div className="space-y-3">
        {displayedDiscussions.map((discussion) => (
          <Card key={discussion.id} className="bg-white/80 border-0 shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    {discussion.isPinned && (
                      <Badge className="bg-green-500 text-white text-xs">Pinned</Badge>
                    )}
                    <Badge variant="secondary" className="text-xs">{discussion.category}</Badge>
                  </div>
                  
                  <h3 className="font-semibold text-lg hover:text-blue-600 cursor-pointer mb-2">
                    {discussion.title}
                  </h3>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>by {discussion.author}</span>
                    <span>{discussion.timeAgo}</span>
                    <div className="flex items-center gap-1">
                      <MessageSquare className="h-3 w-3" />
                      {discussion.replies} replies
                    </div>
                    <div className="flex items-center gap-1">
                      <ThumbsUp className="h-3 w-3" />
                      {discussion.likes}
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-500 mt-1">
                    Last reply: {discussion.lastReply}
                  </p>
                </div>

                <div className="flex flex-col gap-2 ml-4">
                  <Button 
                    variant="ghost" 
                    size="sm"
                    onClick={() => handleLike(discussion.id)}
                    disabled={liking}
                  >
                    {liking ? <Loader2 className="h-3 w-3 animate-spin" /> : <ThumbsUp className="h-3 w-3" />}
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Reply className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {displayedDiscussions.length === 0 && (
        <div className="text-center py-12">
          <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">
            {showSearch ? "No discussions found matching your search" : "No discussions found in this category"}
          </p>
          <p className="text-sm text-gray-400 mt-2">
            {showSearch ? "Try a different search term" : "Be the first to start a conversation!"}
          </p>
        </div>
      )}
    </div>
  );
};

export default DiscussionForum;
