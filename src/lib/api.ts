import { subscriptionData, type Subscription } from '../demo/subscriptions';
import { airlineData, type Airline } from '../demo/airlines';
import { hotelData, type Hotel } from '../demo/hotels';
import { creditCardData, type CreditCard } from '../demo/credit-cards';
import { discussionData, discussionCategories, type Discussion, type NewDiscussion } from '../demo/discussions';
import { hackData, hackCategories, trendingTags, type Hack, type NewHack } from '../demo/hacks';

// Simulate API delay
const simulateApiDelay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms));

export interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}

export interface GetSubscriptionsParams {
  category?: string;
  sortBy?: string;
  limit?: number;
  offset?: number;
}

export interface GetAirlinesParams {
  category?: 'domestic' | 'international' | 'all';
  type?: 'miles' | 'voucher' | 'all';
  sortBy?: string;
  limit?: number;
  offset?: number;
}

export interface GetHotelsParams {
  category?: 'luxury' | 'dining' | 'spa' | 'all';
  type?: 'points' | 'voucher' | 'all';
  sortBy?: string;
  limit?: number;
  offset?: number;
}

export interface GetCreditCardsParams {
  bank?: string;
  category?: 'premium' | 'super-premium' | 'basic' | 'all';
  sortBy?: string;
  limit?: number;
  offset?: number;
}

export interface GetDiscussionsParams {
  category?: 'Credit Cards' | 'Travel' | 'Subscriptions' | 'Vouchers' | 'General' | 'All';
  sortBy?: string;
  author?: string;
  isPinned?: boolean;
  limit?: number;
  offset?: number;
}

export interface GetHacksParams {
  category?: 'credit-cards' | 'airlines' | 'hotels' | 'vouchers' | 'general' | 'all';
  sortBy?: string;
  author?: string;
  verified?: boolean;
  tags?: string[];
  limit?: number;
  offset?: number;
}

// Mock API service for subscriptions
export const subscriptionApi = {
  // Get all subscriptions with optional filtering and sorting
  async getSubscriptions(params: GetSubscriptionsParams = {}): Promise<ApiResponse<Subscription[]>> {
    await simulateApiDelay();
    
    let data = [...subscriptionData];
    
    // Apply category filter
    if (params.category && params.category !== 'all') {
      data = data.filter(item => item.category === params.category);
    }
    
    // Apply sorting
    if (params.sortBy) {
      data.sort((a, b) => {
        switch (params.sortBy) {
          case 'featured':
            return b.featured ? 1 : -1;
          case 'discount':
            return b.discount - a.discount;
          case 'price':
            return a.salePrice - b.salePrice;
          case 'rating':
            return b.rating - a.rating;
          default:
            return 0;
        }
      });
    }
    
    // Apply pagination
    if (params.limit || params.offset) {
      const offset = params.offset || 0;
      const limit = params.limit || data.length;
      data = data.slice(offset, offset + limit);
    }
    
    return {
      data,
      status: 200,
      message: 'Subscriptions fetched successfully'
    };
  },

  // Get subscription by ID
  async getSubscriptionById(id: number): Promise<ApiResponse<Subscription | null>> {
    await simulateApiDelay();
    
    const subscription = subscriptionData.find(item => item.id === id);
    
    return {
      data: subscription || null,
      status: subscription ? 200 : 404,
      message: subscription ? 'Subscription found' : 'Subscription not found'
    };
  },

  // Get featured subscriptions
  async getFeaturedSubscriptions(): Promise<ApiResponse<Subscription[]>> {
    await simulateApiDelay();
    
    const featuredData = subscriptionData.filter(item => item.featured);
    
    return {
      data: featuredData,
      status: 200,
      message: 'Featured subscriptions fetched successfully'
    };
  },

  // Get categories
  async getCategories(): Promise<ApiResponse<string[]>> {
    await simulateApiDelay();
    
    const categories = [...new Set(subscriptionData.map(item => item.category))];
    
    return {
      data: categories,
      status: 200,
      message: 'Categories fetched successfully'
    };
  }
};

// Mock API service for airlines
export const airlineApi = {
  // Get all airlines with optional filtering and sorting
  async getAirlines(params: GetAirlinesParams = {}): Promise<ApiResponse<Airline[]>> {
    await simulateApiDelay();
    
    let data = [...airlineData];
    
    // Apply category filter
    if (params.category && params.category !== 'all') {
      data = data.filter(item => item.category === params.category);
    }
    
    // Apply type filter
    if (params.type && params.type !== 'all') {
      data = data.filter(item => item.type === params.type);
    }
    
    // Apply sorting
    if (params.sortBy) {
      data.sort((a, b) => {
        switch (params.sortBy) {
          case 'featured':
            return b.featured ? 1 : -1;
          case 'value':
            return b.value - a.value;
          case 'rating':
            return b.rating - a.rating;
          case 'miles':
            return b.miles - a.miles;
          default:
            return 0;
        }
      });
    }
    
    // Apply pagination
    if (params.limit || params.offset) {
      const offset = params.offset || 0;
      const limit = params.limit || data.length;
      data = data.slice(offset, offset + limit);
    }
    
    return {
      data,
      status: 200,
      message: 'Airlines fetched successfully'
    };
  },

  // Get airline by ID
  async getAirlineById(id: number): Promise<ApiResponse<Airline | null>> {
    await simulateApiDelay();
    
    const airline = airlineData.find(item => item.id === id);
    
    return {
      data: airline || null,
      status: airline ? 200 : 404,
      message: airline ? 'Airline found' : 'Airline not found'
    };
  },

  // Get featured airlines
  async getFeaturedAirlines(): Promise<ApiResponse<Airline[]>> {
    await simulateApiDelay();
    
    const featuredData = airlineData.filter(item => item.featured);
    
    return {
      data: featuredData,
      status: 200,
      message: 'Featured airlines fetched successfully'
    };
  },

  // Get airline categories
  async getAirlineCategories(): Promise<ApiResponse<string[]>> {
    await simulateApiDelay();
    
    const categories = [...new Set(airlineData.map(item => item.category))];
    
    return {
      data: categories,
      status: 200,
      message: 'Airline categories fetched successfully'
    };
  }
};

// Mock API service for hotels
export const hotelApi = {
  // Get all hotels with optional filtering and sorting
  async getHotels(params: GetHotelsParams = {}): Promise<ApiResponse<Hotel[]>> {
    await simulateApiDelay();
    
    let data = [...hotelData];
    
    // Apply category filter
    if (params.category && params.category !== 'all') {
      data = data.filter(item => item.category === params.category);
    }
    
    // Apply type filter
    if (params.type && params.type !== 'all') {
      data = data.filter(item => item.type === params.type);
    }
    
    // Apply sorting
    if (params.sortBy) {
      data.sort((a, b) => {
        switch (params.sortBy) {
          case 'featured':
            return b.featured ? 1 : -1;
          case 'value':
            return b.value - a.value;
          case 'rating':
            return b.rating - a.rating;
          case 'points':
            return b.points - a.points;
          default:
            return 0;
        }
      });
    }
    
    // Apply pagination
    if (params.limit || params.offset) {
      const offset = params.offset || 0;
      const limit = params.limit || data.length;
      data = data.slice(offset, offset + limit);
    }
    
    return {
      data,
      status: 200,
      message: 'Hotels fetched successfully'
    };
  },

  // Get hotel by ID
  async getHotelById(id: number): Promise<ApiResponse<Hotel | null>> {
    await simulateApiDelay();
    
    const hotel = hotelData.find(item => item.id === id);
    
    return {
      data: hotel || null,
      status: hotel ? 200 : 404,
      message: hotel ? 'Hotel found' : 'Hotel not found'
    };
  },

  // Get featured hotels
  async getFeaturedHotels(): Promise<ApiResponse<Hotel[]>> {
    await simulateApiDelay();
    
    const featuredData = hotelData.filter(item => item.featured);
    
    return {
      data: featuredData,
      status: 200,
      message: 'Featured hotels fetched successfully'
    };
  },

  // Get hotel categories
  async getHotelCategories(): Promise<ApiResponse<string[]>> {
    await simulateApiDelay();
    
    const categories = [...new Set(hotelData.map(item => item.category))];
    
    return {
      data: categories,
      status: 200,
      message: 'Hotel categories fetched successfully'
    };
  }
};

// Mock API service for credit cards
export const creditCardApi = {
  // Get all credit cards with optional filtering and sorting
  async getCreditCards(params: GetCreditCardsParams = {}): Promise<ApiResponse<CreditCard[]>> {
    await simulateApiDelay();
    
    let data = [...creditCardData];
    
    // Apply bank filter
    if (params.bank && params.bank !== 'all') {
      data = data.filter(item => item.bank === params.bank);
    }
    
    // Apply category filter
    if (params.category && params.category !== 'all') {
      data = data.filter(item => item.category === params.category);
    }
    
    // Apply sorting
    if (params.sortBy) {
      data.sort((a, b) => {
        switch (params.sortBy) {
          case 'featured':
            return b.featured ? 1 : -1;
          case 'value':
            return b.value - a.value;
          case 'rating':
            return b.rating - a.rating;
          case 'points':
            return b.points - a.points;
          case 'salePrice':
            return a.salePrice - b.salePrice;
          default:
            return 0;
        }
      });
    }
    
    // Apply pagination
    if (params.limit || params.offset) {
      const offset = params.offset || 0;
      const limit = params.limit || data.length;
      data = data.slice(offset, offset + limit);
    }
    
    return {
      data,
      status: 200,
      message: 'Credit cards fetched successfully'
    };
  },

  // Get credit card by ID
  async getCreditCardById(id: number): Promise<ApiResponse<CreditCard | null>> {
    await simulateApiDelay();
    
    const creditCard = creditCardData.find(item => item.id === id);
    
    return {
      data: creditCard || null,
      status: creditCard ? 200 : 404,
      message: creditCard ? 'Credit card found' : 'Credit card not found'
    };
  },

  // Get featured credit cards
  async getFeaturedCreditCards(): Promise<ApiResponse<CreditCard[]>> {
    await simulateApiDelay();
    
    const featuredData = creditCardData.filter(item => item.featured);
    
    return {
      data: featuredData,
      status: 200,
      message: 'Featured credit cards fetched successfully'
    };
  },

  // Get credit card banks
  async getCreditCardBanks(): Promise<ApiResponse<string[]>> {
    await simulateApiDelay();
    
    const banks = [...new Set(creditCardData.map(item => item.bank))];
    
    return {
      data: banks,
      status: 200,
      message: 'Credit card banks fetched successfully'
    };
  },

  // Get credit card categories
  async getCreditCardCategories(): Promise<ApiResponse<string[]>> {
    await simulateApiDelay();
    
    const categories = [...new Set(creditCardData.map(item => item.category))];
    
    return {
      data: categories,
      status: 200,
      message: 'Credit card categories fetched successfully'
    };
  }
};

// Mock API service for discussions
export const discussionApi = {
  // Get all discussions with optional filtering and sorting
  async getDiscussions(params: GetDiscussionsParams = {}): Promise<ApiResponse<Discussion[]>> {
    await simulateApiDelay();
    
    let data = [...discussionData];
    
    // Apply category filter
    if (params.category && params.category !== 'All') {
      data = data.filter(item => item.category === params.category);
    }
    
    // Apply author filter
    if (params.author) {
      data = data.filter(item => item.author.toLowerCase().includes(params.author.toLowerCase()));
    }
    
    // Apply pinned filter
    if (params.isPinned !== undefined) {
      data = data.filter(item => item.isPinned === params.isPinned);
    }
    
    // Apply sorting
    if (params.sortBy) {
      data.sort((a, b) => {
        switch (params.sortBy) {
          case 'recent':
            return new Date(b.timeAgo).getTime() - new Date(a.timeAgo).getTime();
          case 'popular':
            return b.likes - a.likes;
          case 'replies':
            return b.replies - a.replies;
          case 'pinned':
            return b.isPinned ? 1 : -1;
          default:
            return 0;
        }
      });
    } else {
      // Default sort: pinned first, then by likes
      data.sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        return b.likes - a.likes;
      });
    }
    
    // Apply pagination
    if (params.limit || params.offset) {
      const offset = params.offset || 0;
      const limit = params.limit || data.length;
      data = data.slice(offset, offset + limit);
    }
    
    return {
      data,
      status: 200,
      message: 'Discussions fetched successfully'
    };
  },

  // Get discussion by ID
  async getDiscussionById(id: string): Promise<ApiResponse<Discussion | null>> {
    await simulateApiDelay();
    
    const discussion = discussionData.find(item => item.id === id);
    
    return {
      data: discussion || null,
      status: discussion ? 200 : 404,
      message: discussion ? 'Discussion found' : 'Discussion not found'
    };
  },

  // Get pinned discussions
  async getPinnedDiscussions(): Promise<ApiResponse<Discussion[]>> {
    await simulateApiDelay();
    
    const pinnedData = discussionData.filter(item => item.isPinned);
    
    return {
      data: pinnedData,
      status: 200,
      message: 'Pinned discussions fetched successfully'
    };
  },

  // Get popular discussions (most liked)
  async getPopularDiscussions(limit: number = 5): Promise<ApiResponse<Discussion[]>> {
    await simulateApiDelay();
    
    const popularData = [...discussionData]
      .sort((a, b) => b.likes - a.likes)
      .slice(0, limit);
    
    return {
      data: popularData,
      status: 200,
      message: 'Popular discussions fetched successfully'
    };
  },

  // Get discussion categories
  async getDiscussionCategories(): Promise<ApiResponse<string[]>> {
    await simulateApiDelay();
    
    return {
      data: [...discussionCategories],
      status: 200,
      message: 'Discussion categories fetched successfully'
    };
  },

  // Create new discussion
  async createDiscussion(discussion: NewDiscussion): Promise<ApiResponse<Discussion>> {
    await simulateApiDelay();
    
    const newDiscussion: Discussion = {
      id: (discussionData.length + 1).toString(),
      title: discussion.title,
      content: discussion.content,
      author: discussion.author,
      category: discussion.category,
      replies: 0,
      likes: 0,
      timeAgo: 'just now',
      isPinned: false,
      lastReply: 'No replies yet',
      tags: discussion.tags || []
    };
    
    // In a real implementation, this would save to the database
    discussionData.unshift(newDiscussion);
    
    return {
      data: newDiscussion,
      status: 201,
      message: 'Discussion created successfully'
    };
  },

  // Like/Unlike discussion
  async toggleLike(id: string): Promise<ApiResponse<{ likes: number; liked: boolean }>> {
    await simulateApiDelay();
    
    const discussion = discussionData.find(item => item.id === id);
    
    if (!discussion) {
      return {
        data: { likes: 0, liked: false },
        status: 404,
        message: 'Discussion not found'
      };
    }
    
    // Simple toggle logic (in real app, would track user likes)
    const isLiked = Math.random() > 0.5; // Mock current like status
    discussion.likes += isLiked ? -1 : 1;
    
    return {
      data: { likes: discussion.likes, liked: !isLiked },
      status: 200,
      message: 'Like status updated successfully'
    };
  },

  // Search discussions
  async searchDiscussions(query: string): Promise<ApiResponse<Discussion[]>> {
    await simulateApiDelay();
    
    const searchResults = discussionData.filter(item => 
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.content?.toLowerCase().includes(query.toLowerCase()) ||
      item.tags?.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );
    
    return {
      data: searchResults,
      status: 200,
      message: 'Search completed successfully'
    };
  }
};

// Mock API service for hacks
export const hackApi = {
  // Get all hacks with optional filtering and sorting
  async getHacks(params: GetHacksParams = {}): Promise<ApiResponse<Hack[]>> {
    await simulateApiDelay();
    
    let data = [...hackData];
    
    // Apply category filter
    if (params.category && params.category !== 'all') {
      data = data.filter(item => item.category === params.category);
    }
    
    // Apply author filter
    if (params.author) {
      data = data.filter(item => item.author.toLowerCase().includes(params.author.toLowerCase()));
    }
    
    // Apply verified filter
    if (params.verified !== undefined) {
      data = data.filter(item => item.verified === params.verified);
    }
    
    // Apply tags filter
    if (params.tags && params.tags.length > 0) {
      data = data.filter(item => 
        params.tags!.some(tag => 
          item.tags.some(itemTag => 
            itemTag.toLowerCase().includes(tag.toLowerCase())
          )
        )
      );
    }
    
    // Apply sorting
    if (params.sortBy) {
      data.sort((a, b) => {
        switch (params.sortBy) {
          case 'recent':
            return new Date(b.timeAgo).getTime() - new Date(a.timeAgo).getTime();
          case 'popular':
            return b.likes - a.likes;
          case 'shares':
            return b.shares - a.shares;
          case 'verified':
            return b.verified ? 1 : -1;
          case 'bookmarks':
            return (b.bookmarks || 0) - (a.bookmarks || 0);
          default:
            return 0;
        }
      });
    } else {
      // Default sort: verified first, then by likes
      data.sort((a, b) => {
        if (a.verified && !b.verified) return -1;
        if (!a.verified && b.verified) return 1;
        return b.likes - a.likes;
      });
    }
    
    // Apply pagination
    if (params.limit || params.offset) {
      const offset = params.offset || 0;
      const limit = params.limit || data.length;
      data = data.slice(offset, offset + limit);
    }
    
    return {
      data,
      status: 200,
      message: 'Hacks fetched successfully'
    };
  },

  // Get hack by ID
  async getHackById(id: string): Promise<ApiResponse<Hack | null>> {
    await simulateApiDelay();
    
    const hack = hackData.find(item => item.id === id);
    
    return {
      data: hack || null,
      status: hack ? 200 : 404,
      message: hack ? 'Hack found' : 'Hack not found'
    };
  },

  // Get verified hacks
  async getVerifiedHacks(): Promise<ApiResponse<Hack[]>> {
    await simulateApiDelay();
    
    const verifiedData = hackData.filter(item => item.verified);
    
    return {
      data: verifiedData,
      status: 200,
      message: 'Verified hacks fetched successfully'
    };
  },

  // Get popular hacks (most liked)
  async getPopularHacks(limit: number = 5): Promise<ApiResponse<Hack[]>> {
    await simulateApiDelay();
    
    const popularData = [...hackData]
      .sort((a, b) => b.likes - a.likes)
      .slice(0, limit);
    
    return {
      data: popularData,
      status: 200,
      message: 'Popular hacks fetched successfully'
    };
  },

  // Get hack categories
  async getHackCategories(): Promise<ApiResponse<string[]>> {
    await simulateApiDelay();
    
    return {
      data: [...hackCategories],
      status: 200,
      message: 'Hack categories fetched successfully'
    };
  },

  // Get trending tags
  async getTrendingTags(): Promise<ApiResponse<string[]>> {
    await simulateApiDelay();
    
    return {
      data: [...trendingTags],
      status: 200,
      message: 'Trending tags fetched successfully'
    };
  },

  // Create new hack
  async createHack(hack: NewHack): Promise<ApiResponse<Hack>> {
    await simulateApiDelay();
    
    const newHack: Hack = {
      id: (hackData.length + 1).toString(),
      title: hack.title,
      content: hack.content,
      author: hack.author,
      category: hack.category,
      likes: 0,
      shares: 0,
      timeAgo: 'just now',
      verified: false, // New hacks need verification
      tags: hack.tags || [],
      bookmarks: 0
    };
    
    // In a real implementation, this would save to the database
    hackData.unshift(newHack);
    
    return {
      data: newHack,
      status: 201,
      message: 'Hack created successfully'
    };
  },

  // Like/Unlike hack
  async toggleLike(id: string): Promise<ApiResponse<{ likes: number; liked: boolean }>> {
    await simulateApiDelay();
    
    const hack = hackData.find(item => item.id === id);
    
    if (!hack) {
      return {
        data: { likes: 0, liked: false },
        status: 404,
        message: 'Hack not found'
      };
    }
    
    // Simple toggle logic (in real app, would track user likes)
    const isLiked = Math.random() > 0.5; // Mock current like status
    hack.likes += isLiked ? -1 : 1;
    
    return {
      data: { likes: hack.likes, liked: !isLiked },
      status: 200,
      message: 'Like status updated successfully'
    };
  },

  // Bookmark/Unbookmark hack
  async toggleBookmark(id: string): Promise<ApiResponse<{ bookmarks: number; bookmarked: boolean }>> {
    await simulateApiDelay();
    
    const hack = hackData.find(item => item.id === id);
    
    if (!hack) {
      return {
        data: { bookmarks: 0, bookmarked: false },
        status: 404,
        message: 'Hack not found'
      };
    }
    
    // Simple toggle logic (in real app, would track user bookmarks)
    const isBookmarked = Math.random() > 0.5; // Mock current bookmark status
    hack.bookmarks = (hack.bookmarks || 0) + (isBookmarked ? -1 : 1);
    
    return {
      data: { bookmarks: hack.bookmarks, bookmarked: !isBookmarked },
      status: 200,
      message: 'Bookmark status updated successfully'
    };
  },

  // Share hack
  async shareHack(id: string): Promise<ApiResponse<{ shares: number }>> {
    await simulateApiDelay();
    
    const hack = hackData.find(item => item.id === id);
    
    if (!hack) {
      return {
        data: { shares: 0 },
        status: 404,
        message: 'Hack not found'
      };
    }
    
    hack.shares += 1;
    
    return {
      data: { shares: hack.shares },
      status: 200,
      message: 'Hack shared successfully'
    };
  },

  // Search hacks
  async searchHacks(query: string): Promise<ApiResponse<Hack[]>> {
    await simulateApiDelay();
    
    const searchResults = hackData.filter(item => 
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.content.toLowerCase().includes(query.toLowerCase()) ||
      item.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ||
      item.author.toLowerCase().includes(query.toLowerCase())
    );
    
    return {
      data: searchResults,
      status: 200,
      message: 'Search completed successfully'
    };
  },

  // Get hacks by tag
  async getHacksByTag(tag: string): Promise<ApiResponse<Hack[]>> {
    await simulateApiDelay();
    
    const tagResults = hackData.filter(item => 
      item.tags.some(itemTag => 
        itemTag.toLowerCase().includes(tag.toLowerCase())
      )
    );
    
    return {
      data: tagResults,
      status: 200,
      message: 'Hacks by tag fetched successfully'
    };
  }
}; 