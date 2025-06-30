
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { MessageSquare, ThumbsUp, ThumbsDown, Reply, Plus } from "lucide-react";

const DiscussionForum = () => {
  const [newTopic, setNewTopic] = useState("");
  const [newPost, setNewPost] = useState("");
  const [showNewTopicForm, setShowNewTopicForm] = useState(false);

  const discussions = [
    {
      id: "1",
      title: "Best credit card for reward points in 2024?",
      author: "CreditExpert",
      category: "Credit Cards",
      replies: 23,
      likes: 45,
      timeAgo: "2h ago",
      isPinned: true,
      lastReply: "Just now by RewardMaster"
    },
    {
      id: "2",
      title: "How to maximize Vistara Club points redemption",
      author: "TravelGuru",
      category: "Travel",
      replies: 18,
      likes: 32,
      timeAgo: "4h ago",
      isPinned: false,
      lastReply: "30min ago by FlightHacker"
    },
    {
      id: "3",
      title: "Netflix family plan sharing - is it worth it?",
      author: "StreamingSaver",
      category: "Subscriptions",
      replies: 41,
      likes: 67,
      timeAgo: "1d ago",
      isPinned: false,
      lastReply: "2h ago by BingeWatcher"
    },
    {
      id: "4",
      title: "Amazon voucher vs direct purchase - price comparison",
      author: "VoucherHunter",
      category: "Vouchers",
      replies: 15,
      likes: 28,
      timeAgo: "2d ago",
      isPinned: false,
      lastReply: "4h ago by DealsDetective"
    }
  ];

  const categories = ["All", "Credit Cards", "Travel", "Subscriptions", "Vouchers", "General"];
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredDiscussions = selectedCategory === "All" 
    ? discussions 
    : discussions.filter(d => d.category === selectedCategory);

  const handleCreateTopic = () => {
    if (newTopic.trim() && newPost.trim()) {
      console.log("Creating new topic:", { title: newTopic, content: newPost });
      setNewTopic("");
      setNewPost("");
      setShowNewTopicForm(false);
    }
  };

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

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant={selectedCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category)}
            className={selectedCategory === category ? "bg-blue-600" : ""}
          >
            {category}
          </Button>
        ))}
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
            <Textarea
              placeholder="Share your thoughts, questions, or tips..."
              value={newPost}
              onChange={(e) => setNewPost(e.target.value)}
              rows={4}
            />
            <div className="flex gap-2">
              <Button onClick={handleCreateTopic} disabled={!newTopic.trim() || !newPost.trim()}>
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
        {filteredDiscussions.map((discussion) => (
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
                  <Button variant="ghost" size="sm">
                    <ThumbsUp className="h-3 w-3" />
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

      {filteredDiscussions.length === 0 && (
        <div className="text-center py-12">
          <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500">No discussions found in this category</p>
          <p className="text-sm text-gray-400 mt-2">Be the first to start a conversation!</p>
        </div>
      )}
    </div>
  );
};

export default DiscussionForum;
