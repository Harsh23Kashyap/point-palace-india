import { subscriptionData, type Subscription } from '../demo/subscriptions';
import { airlineData, type Airline } from '../demo/airlines';
import { hotelData, type Hotel } from '../demo/hotels';
import { creditCardData, type CreditCard } from '../demo/credit-cards';
import { discussionData, discussionCategories, type Discussion, type NewDiscussion } from '../demo/discussions';
import { hackData, hackCategories, trendingTags, type Hack, type NewHack } from '../demo/hacks';
import { marketplaceData, marketplaceTypes, marketplaceCategories, popularSearchTerms, type MarketplaceItem, type NewMarketplaceItem } from '../demo/marketplace';
import { pointTypesData, pointCategoriesData, calculationFormulas, popularCalculations, conversionRates, type PointType, type PointCategory, type CalculatePointsParams, type CalculationResult, type PointsComparison } from '../demo/points-calculator';
import { vouchersData, voucherTemplates, voucherDrafts, voucherTypeMappings, voucherConditions, deliveryMethods, popularBrands, popularTags, type Voucher, type NewVoucher, type VoucherTemplate, type VoucherDraft, type VoucherType, type VoucherCategory } from '../demo/vouchers';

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

export interface GetMarketplaceItemsParams {
  type?: 'credit-card' | 'voucher' | 'airline' | 'subscription' | 'hotel' | 'general' | 'all';
  category?: 'banking' | 'shopping' | 'travel' | 'entertainment' | 'hospitality' | 'food' | 'general' | 'all';
  sortBy?: string;
  seller?: string;
  verified?: boolean;
  priceMin?: number;
  priceMax?: number;
  condition?: 'new' | 'like-new' | 'good' | 'fair';
  location?: string;
  tags?: string[];
  limit?: number;
  offset?: number;
}

export interface GetPointTypesParams {
  category?: 'credit-cards' | 'airlines' | 'hotels' | 'all';
  tier?: 'basic' | 'premium' | 'elite' | 'all';
  isActive?: boolean;
  sortBy?: 'name' | 'rate' | 'lastUpdated';
  limit?: number;
  offset?: number;
}

export interface GetVouchersParams {
  category?: VoucherCategory | 'all';
  type?: VoucherType | 'all';
  status?: 'active' | 'sold' | 'expired' | 'draft' | 'pending' | 'rejected' | 'all';
  condition?: 'new' | 'like-new' | 'good' | 'fair' | 'all';
  deliveryMethod?: 'digital' | 'physical' | 'pickup' | 'both' | 'all';
  priceMin?: number;
  priceMax?: number;
  brand?: string;
  sellerId?: string;
  isNegotiable?: boolean;
  isVerified?: boolean;
  tags?: string[];
  location?: string;
  sortBy?: 'newest' | 'oldest' | 'price-low' | 'price-high' | 'discount' | 'popularity' | 'rating';
  searchQuery?: string;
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

// Mock API service for marketplace
export const marketplaceApi = {
  // Get all marketplace items with optional filtering and sorting
  async getMarketplaceItems(params: GetMarketplaceItemsParams = {}): Promise<ApiResponse<MarketplaceItem[]>> {
    await simulateApiDelay();
    
    let data = [...marketplaceData];
    
    // Apply type filter
    if (params.type && params.type !== 'all') {
      data = data.filter(item => item.type === params.type);
    }
    
    // Apply category filter
    if (params.category && params.category !== 'all') {
      data = data.filter(item => item.category === params.category);
    }
    
    // Apply seller filter
    if (params.seller) {
      data = data.filter(item => item.seller.toLowerCase().includes(params.seller.toLowerCase()));
    }
    
    // Apply verified filter
    if (params.verified !== undefined) {
      data = data.filter(item => item.verified === params.verified);
    }
    
    // Apply price range filter
    if (params.priceMin !== undefined) {
      data = data.filter(item => item.price >= params.priceMin!);
    }
    if (params.priceMax !== undefined) {
      data = data.filter(item => item.price <= params.priceMax!);
    }
    
    // Apply condition filter
    if (params.condition) {
      data = data.filter(item => item.condition === params.condition);
    }
    
    // Apply location filter
    if (params.location) {
      data = data.filter(item => item.location?.toLowerCase().includes(params.location!.toLowerCase()));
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
          case 'price-low':
            return a.price - b.price;
          case 'price-high':
            return b.price - a.price;
          case 'rating':
            return b.sellerRating - a.sellerRating;
          case 'discount':
            const discountA = ((a.originalValue - a.price) / a.originalValue) * 100;
            const discountB = ((b.originalValue - b.price) / b.originalValue) * 100;
            return discountB - discountA;
          case 'views':
            return (b.views || 0) - (a.views || 0);
          case 'favorites':
            return (b.favorites || 0) - (a.favorites || 0);
          case 'recent':
            return new Date(b.timeLeft).getTime() - new Date(a.timeLeft).getTime();
          default: // trending
            // Complex trending algorithm based on views, favorites, and rating
            const scoreA = ((a.views || 0) * 0.4) + ((a.favorites || 0) * 0.4) + (a.sellerRating * 20);
            const scoreB = ((b.views || 0) * 0.4) + ((b.favorites || 0) * 0.4) + (b.sellerRating * 20);
            return scoreB - scoreA;
        }
      });
    } else {
      // Default sort: verified first, then by trending score
      data.sort((a, b) => {
        if (a.verified && !b.verified) return -1;
        if (!a.verified && b.verified) return 1;
        const scoreA = ((a.views || 0) * 0.4) + ((a.favorites || 0) * 0.4) + (a.sellerRating * 20);
        const scoreB = ((b.views || 0) * 0.4) + ((b.favorites || 0) * 0.4) + (b.sellerRating * 20);
        return scoreB - scoreA;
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
      message: 'Marketplace items fetched successfully'
    };
  },

  // Get marketplace item by ID
  async getMarketplaceItemById(id: string): Promise<ApiResponse<MarketplaceItem | null>> {
    await simulateApiDelay();
    
    const item = marketplaceData.find(item => item.id === id);
    
    return {
      data: item || null,
      status: item ? 200 : 404,
      message: item ? 'Marketplace item found' : 'Marketplace item not found'
    };
  },

  // Get featured marketplace items
  async getFeaturedMarketplaceItems(limit: number = 6): Promise<ApiResponse<MarketplaceItem[]>> {
    await simulateApiDelay();
    
    // Get top items based on trending score and verification
    const featuredData = [...marketplaceData]
      .filter(item => item.verified)
      .sort((a, b) => {
        const scoreA = ((a.views || 0) * 0.4) + ((a.favorites || 0) * 0.4) + (a.sellerRating * 20);
        const scoreB = ((b.views || 0) * 0.4) + ((b.favorites || 0) * 0.4) + (b.sellerRating * 20);
        return scoreB - scoreA;
      })
      .slice(0, limit);
    
    return {
      data: featuredData,
      status: 200,
      message: 'Featured marketplace items fetched successfully'
    };
  },

  // Get marketplace item types
  async getMarketplaceTypes(): Promise<ApiResponse<string[]>> {
    await simulateApiDelay();
    
    return {
      data: [...marketplaceTypes],
      status: 200,
      message: 'Marketplace types fetched successfully'
    };
  },

  // Get marketplace categories
  async getMarketplaceCategories(): Promise<ApiResponse<string[]>> {
    await simulateApiDelay();
    
    return {
      data: [...marketplaceCategories],
      status: 200,
      message: 'Marketplace categories fetched successfully'
    };
  },

  // Get popular search terms
  async getPopularSearchTerms(): Promise<ApiResponse<string[]>> {
    await simulateApiDelay();
    
    return {
      data: [...popularSearchTerms],
      status: 200,
      message: 'Popular search terms fetched successfully'
    };
  },

  // Create new marketplace item
  async createMarketplaceItem(item: NewMarketplaceItem): Promise<ApiResponse<MarketplaceItem>> {
    await simulateApiDelay();
    
    const newItem: MarketplaceItem = {
      id: (marketplaceData.length + 1).toString(),
      type: item.type,
      title: item.title,
      description: item.description,
      points: item.points,
      price: item.price,
      originalValue: item.originalValue,
      seller: item.seller,
      sellerRating: 4.0, // Default rating for new sellers
      timeLeft: item.timeLeft,
      icon: getDefaultIcon(item.type),
      category: item.category,
      verified: false, // New items need verification
      tags: item.tags || [],
      images: item.images || [],
      condition: item.condition || 'new',
      expiryDate: item.expiryDate,
      location: item.location,
      views: 0,
      favorites: 0
    };
    
    // In a real implementation, this would save to the database
    marketplaceData.unshift(newItem);
    
    return {
      data: newItem,
      status: 201,
      message: 'Marketplace item created successfully'
    };
  },

  // Add to favorites
  async toggleFavorite(id: string): Promise<ApiResponse<{ favorites: number; favorited: boolean }>> {
    await simulateApiDelay();
    
    const item = marketplaceData.find(item => item.id === id);
    
    if (!item) {
      return {
        data: { favorites: 0, favorited: false },
        status: 404,
        message: 'Marketplace item not found'
      };
    }
    
    // Simple toggle logic (in real app, would track user favorites)
    const isFavorited = Math.random() > 0.5; // Mock current favorite status
    item.favorites = (item.favorites || 0) + (isFavorited ? -1 : 1);
    
    return {
      data: { favorites: item.favorites, favorited: !isFavorited },
      status: 200,
      message: 'Favorite status updated successfully'
    };
  },

  // Increment view count
  async incrementViews(id: string): Promise<ApiResponse<{ views: number }>> {
    await simulateApiDelay();
    
    const item = marketplaceData.find(item => item.id === id);
    
    if (!item) {
      return {
        data: { views: 0 },
        status: 404,
        message: 'Marketplace item not found'
      };
    }
    
    item.views = (item.views || 0) + 1;
    
    return {
      data: { views: item.views },
      status: 200,
      message: 'View count updated successfully'
    };
  },

  // Search marketplace items
  async searchMarketplaceItems(query: string): Promise<ApiResponse<MarketplaceItem[]>> {
    await simulateApiDelay();
    
    const searchResults = marketplaceData.filter(item => 
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      (item.description && item.description.toLowerCase().includes(query.toLowerCase())) ||
      item.seller.toLowerCase().includes(query.toLowerCase()) ||
      item.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ||
      (item.category && item.category.toLowerCase().includes(query.toLowerCase()))
    );
    
    return {
      data: searchResults,
      status: 200,
      message: 'Search completed successfully'
    };
  },

  // Get items by seller
  async getItemsBySeller(seller: string): Promise<ApiResponse<MarketplaceItem[]>> {
    await simulateApiDelay();
    
    const sellerItems = marketplaceData.filter(item => 
      item.seller.toLowerCase().includes(seller.toLowerCase())
    );
    
    return {
      data: sellerItems,
      status: 200,
      message: 'Items by seller fetched successfully'
    };
  },

  // Get items by location
  async getItemsByLocation(location: string): Promise<ApiResponse<MarketplaceItem[]>> {
    await simulateApiDelay();
    
    const locationItems = marketplaceData.filter(item => 
      item.location?.toLowerCase().includes(location.toLowerCase())
    );
    
    return {
      data: locationItems,
      status: 200,
      message: 'Items by location fetched successfully'
    };
  },

  // Get trending items
  async getTrendingItems(limit: number = 10): Promise<ApiResponse<MarketplaceItem[]>> {
    await simulateApiDelay();
    
    const trendingData = [...marketplaceData]
      .sort((a, b) => {
        const scoreA = ((a.views || 0) * 0.4) + ((a.favorites || 0) * 0.4) + (a.sellerRating * 20);
        const scoreB = ((b.views || 0) * 0.4) + ((b.favorites || 0) * 0.4) + (b.sellerRating * 20);
        return scoreB - scoreA;
      })
      .slice(0, limit);
    
    return {
      data: trendingData,
      status: 200,
      message: 'Trending items fetched successfully'
    };
  },

  // Get price range statistics
  async getPriceRangeStats(): Promise<ApiResponse<{ min: number; max: number; avg: number }>> {
    await simulateApiDelay();
    
    const prices = marketplaceData.map(item => item.price);
    const min = Math.min(...prices);
    const max = Math.max(...prices);
    const avg = Math.round(prices.reduce((sum, price) => sum + price, 0) / prices.length);
    
    return {
      data: { min, max, avg },
      status: 200,
      message: 'Price range statistics fetched successfully'
    };
  }
};

// Mock API service for points calculator
export const pointsCalculatorApi = {
  // Get all point types with optional filtering and sorting
  async getPointTypes(params: GetPointTypesParams = {}): Promise<ApiResponse<PointType[]>> {
    await simulateApiDelay();
    
    let data = [...pointTypesData];
    
    // Apply category filter
    if (params.category && params.category !== 'all') {
      data = data.filter(item => item.category === params.category);
    }
    
    // Apply tier filter
    if (params.tier && params.tier !== 'all') {
      data = data.filter(item => item.tier === params.tier);
    }
    
    // Apply active filter
    if (params.isActive !== undefined) {
      data = data.filter(item => item.isActive === params.isActive);
    }
    
    // Apply sorting
    if (params.sortBy) {
      data.sort((a, b) => {
        switch (params.sortBy) {
          case 'name':
            return a.name.localeCompare(b.name);
          case 'rate':
            return b.rate - a.rate;
          case 'lastUpdated':
            return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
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
      message: 'Point types fetched successfully'
    };
  },

  // Get point type by ID
  async getPointTypeById(id: string): Promise<ApiResponse<PointType | null>> {
    await simulateApiDelay();
    
    const pointType = pointTypesData.find(item => item.id === id);
    
    return {
      data: pointType || null,
      status: pointType ? 200 : 404,
      message: pointType ? 'Point type found' : 'Point type not found'
    };
  },

  // Get all point categories
  async getPointCategories(): Promise<ApiResponse<PointCategory[]>> {
    await simulateApiDelay();
    
    return {
      data: [...pointCategoriesData],
      status: 200,
      message: 'Point categories fetched successfully'
    };
  },

  // Get point types by category
  async getPointTypesByCategory(categoryId: string): Promise<ApiResponse<PointType[]>> {
    await simulateApiDelay();
    
    const category = pointCategoriesData.find(cat => cat.id === categoryId);
    if (!category) {
      return {
        data: [],
        status: 404,
        message: 'Category not found'
      };
    }
    
    const pointTypes = pointTypesData.filter(pt => 
      category.pointTypes.includes(pt.id) && pt.isActive
    );
    
    return {
      data: pointTypes,
      status: 200,
      message: 'Point types by category fetched successfully'
    };
  },

  // Calculate points value
  async calculatePointsValue(params: CalculatePointsParams): Promise<ApiResponse<CalculationResult>> {
    await simulateApiDelay();
    
    const pointType = pointTypesData.find(pt => pt.id === params.pointTypeId);
    
    if (!pointType) {
      return {
        data: {
          pointTypeId: params.pointTypeId,
          pointTypeName: 'Unknown',
          inputPoints: params.points,
          calculatedValue: 0,
          rate: 0,
          formula: 'Error: Point type not found'
        },
        status: 404,
        message: 'Point type not found'
      };
    }
    
    if (!pointType.isActive) {
      return {
        data: {
          pointTypeId: params.pointTypeId,
          pointTypeName: pointType.name,
          inputPoints: params.points,
          calculatedValue: 0,
          rate: pointType.rate,
          formula: 'Error: Point type is inactive'
        },
        status: 400,
        message: 'Point type is not active'
      };
    }
    
    if (params.points < (pointType.minPoints || 0)) {
      return {
        data: {
          pointTypeId: params.pointTypeId,
          pointTypeName: pointType.name,
          inputPoints: params.points,
          calculatedValue: 0,
          rate: pointType.rate,
          formula: `Error: Minimum ${pointType.minPoints} points required`,
          specialNotes: `Minimum redemption: ${pointType.minPoints} points`
        },
        status: 400,
        message: 'Points below minimum threshold'
      };
    }
    
    if (params.points > (pointType.maxPoints || Infinity)) {
      return {
        data: {
          pointTypeId: params.pointTypeId,
          pointTypeName: pointType.name,
          inputPoints: params.points,
          calculatedValue: 0,
          rate: pointType.rate,
          formula: `Error: Maximum ${pointType.maxPoints} points exceeded`,
          specialNotes: `Maximum allowed: ${pointType.maxPoints} points`
        },
        status: 400,
        message: 'Points exceed maximum threshold'
      };
    }
    
    const calculationType = pointType.specialCalculation || 'standard';
    const calculatedValue = calculationFormulas[calculationType](params.points, pointType.rate);
    
    let formula = '';
    let specialNotes = '';
    
    switch (calculationType) {
      case 'per_2000_points':
        formula = `(${params.points} ÷ 2000) × ₹1000 = ₹${calculatedValue.toFixed(2)}`;
        specialNotes = 'Rate calculated per 2,000 points';
        break;
      case 'per_1000_points':
        formula = `(${params.points} ÷ 1000) × ₹${pointType.rate * 1000} = ₹${calculatedValue.toFixed(2)}`;
        specialNotes = 'Rate calculated per 1,000 points';
        break;
      default:
        formula = `${params.points} × ₹${pointType.rate} = ₹${calculatedValue.toFixed(2)}`;
    }
    
    if (pointType.expiryPeriod && pointType.expiryPeriod !== 'No expiry') {
      specialNotes += specialNotes ? ` | Expires in: ${pointType.expiryPeriod}` : `Expires in: ${pointType.expiryPeriod}`;
    }
    
    return {
      data: {
        pointTypeId: params.pointTypeId,
        pointTypeName: pointType.name,
        inputPoints: params.points,
        calculatedValue,
        rate: pointType.rate,
        formula,
        specialNotes: specialNotes || undefined
      },
      status: 200,
      message: 'Points value calculated successfully'
    };
  },

  // Compare two point types
  async comparePointTypes(pointType1Id: string, pointType2Id: string, points: number): Promise<ApiResponse<PointsComparison>> {
    await simulateApiDelay();
    
    const result1 = await this.calculatePointsValue({ pointTypeId: pointType1Id, points });
    const result2 = await this.calculatePointsValue({ pointTypeId: pointType2Id, points });
    
    if (result1.status !== 200 || result2.status !== 200) {
      return {
        data: {
          pointType1: pointType1Id,
          pointType2: pointType2Id,
          points,
          value1: 0,
          value2: 0,
          difference: 0,
          betterOption: 'Error'
        },
        status: 400,
        message: 'Error comparing point types'
      };
    }
    
    const value1 = result1.data.calculatedValue;
    const value2 = result2.data.calculatedValue;
    const difference = Math.abs(value1 - value2);
    const betterOption = value1 > value2 ? result1.data.pointTypeName : 
                        value2 > value1 ? result2.data.pointTypeName : 'Equal';
    
    return {
      data: {
        pointType1: result1.data.pointTypeName,
        pointType2: result2.data.pointTypeName,
        points,
        value1,
        value2,
        difference,
        betterOption
      },
      status: 200,
      message: 'Point types compared successfully'
    };
  },

  // Get popular calculations
  async getPopularCalculations(): Promise<ApiResponse<CalculationResult[]>> {
    await simulateApiDelay();
    
    const results: CalculationResult[] = [];
    
    for (const calc of popularCalculations) {
      const result = await this.calculatePointsValue({
        pointTypeId: calc.pointTypeId,
        points: calc.points
      });
      
      if (result.status === 200) {
        results.push(result.data);
      }
    }
    
    return {
      data: results,
      status: 200,
      message: 'Popular calculations fetched successfully'
    };
  },

  // Get top value point types
  async getTopValuePointTypes(limit: number = 10): Promise<ApiResponse<PointType[]>> {
    await simulateApiDelay();
    
    const topPointTypes = [...pointTypesData]
      .filter(pt => pt.isActive)
      .sort((a, b) => b.rate - a.rate)
      .slice(0, limit);
    
    return {
      data: topPointTypes,
      status: 200,
      message: 'Top value point types fetched successfully'
    };
  },

  // Search point types
  async searchPointTypes(query: string): Promise<ApiResponse<PointType[]>> {
    await simulateApiDelay();
    
    const searchResults = pointTypesData.filter(pt => 
      pt.isActive && (
        pt.name.toLowerCase().includes(query.toLowerCase()) ||
        pt.description?.toLowerCase().includes(query.toLowerCase()) ||
        pt.transferPartners?.some(partner => 
          partner.toLowerCase().includes(query.toLowerCase())
        )
      )
    );
    
    return {
      data: searchResults,
      status: 200,
      message: 'Search completed successfully'
    };
  },

  // Get point type statistics
  async getPointTypeStatistics(): Promise<ApiResponse<{
    totalPointTypes: number;
    averageRate: number;
    topRate: number;
    categoryCounts: { [key: string]: number };
    tierCounts: { [key: string]: number };
  }>> {
    await simulateApiDelay();
    
    const activePointTypes = pointTypesData.filter(pt => pt.isActive);
    const rates = activePointTypes.map(pt => pt.rate);
    
    const categoryCounts = activePointTypes.reduce((acc, pt) => {
      acc[pt.category] = (acc[pt.category] || 0) + 1;
      return acc;
    }, {} as { [key: string]: number });
    
    const tierCounts = activePointTypes.reduce((acc, pt) => {
      acc[pt.tier || 'unknown'] = (acc[pt.tier || 'unknown'] || 0) + 1;
      return acc;
    }, {} as { [key: string]: number });
    
    return {
      data: {
        totalPointTypes: activePointTypes.length,
        averageRate: rates.reduce((sum, rate) => sum + rate, 0) / rates.length,
        topRate: Math.max(...rates),
        categoryCounts,
        tierCounts
      },
      status: 200,
      message: 'Point type statistics fetched successfully'
    };
  },

  // Get conversion rates
  async getConversionRates(fromPointTypeId: string): Promise<ApiResponse<any>> {
    await simulateApiDelay();
    
    const conversions = conversionRates[fromPointTypeId as keyof typeof conversionRates];
    
    if (!conversions) {
      return {
        data: {},
        status: 404,
        message: 'No conversion rates found for this point type'
      };
    }
    
    return {
      data: conversions,
      status: 200,
      message: 'Conversion rates fetched successfully'
    };
  },

  // Batch calculate multiple point types
  async batchCalculate(calculations: CalculatePointsParams[]): Promise<ApiResponse<CalculationResult[]>> {
    await simulateApiDelay();
    
    const results: CalculationResult[] = [];
    
    for (const calc of calculations) {
      const result = await this.calculatePointsValue(calc);
      if (result.status === 200) {
        results.push(result.data);
      }
    }
    
    return {
      data: results,
      status: 200,
      message: 'Batch calculation completed successfully'
    };
  }
};

// Mock API service for vouchers
export const voucherApi = {
  // Get vouchers with filtering and sorting
  async getVouchers(params: GetVouchersParams = {}): Promise<ApiResponse<Voucher[]>> {
    await simulateApiDelay();
    
    let data = [...vouchersData];
    
    // Apply search query filter
    if (params.searchQuery) {
      const query = params.searchQuery.toLowerCase();
      data = data.filter(voucher =>
        voucher.title.toLowerCase().includes(query) ||
        voucher.description.toLowerCase().includes(query) ||
        voucher.brand.toLowerCase().includes(query) ||
        voucher.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }
    
    // Apply category filter
    if (params.category && params.category !== 'all') {
      data = data.filter(voucher => voucher.category === params.category);
    }
    
    // Apply type filter
    if (params.type && params.type !== 'all') {
      data = data.filter(voucher => voucher.type === params.type);
    }
    
    // Apply status filter
    if (params.status && params.status !== 'all') {
      data = data.filter(voucher => voucher.status === params.status);
    }
    
    // Apply condition filter
    if (params.condition && params.condition !== 'all') {
      data = data.filter(voucher => voucher.condition === params.condition);
    }
    
    // Apply delivery method filter
    if (params.deliveryMethod && params.deliveryMethod !== 'all') {
      data = data.filter(voucher => voucher.deliveryMethod === params.deliveryMethod || voucher.deliveryMethod === 'both');
    }
    
    // Apply price range filter
    if (params.priceMin !== undefined) {
      data = data.filter(voucher => voucher.salePrice >= params.priceMin!);
    }
    if (params.priceMax !== undefined) {
      data = data.filter(voucher => voucher.salePrice <= params.priceMax!);
    }
    
    // Apply brand filter
    if (params.brand) {
      data = data.filter(voucher => voucher.brand.toLowerCase().includes(params.brand!.toLowerCase()));
    }
    
    // Apply seller filter
    if (params.sellerId) {
      data = data.filter(voucher => voucher.seller.id === params.sellerId);
    }
    
    // Apply negotiable filter
    if (params.isNegotiable !== undefined) {
      data = data.filter(voucher => voucher.isNegotiable === params.isNegotiable);
    }
    
    // Apply verified filter
    if (params.isVerified !== undefined) {
      data = data.filter(voucher => voucher.isVerified === params.isVerified);
    }
    
    // Apply tags filter
    if (params.tags && params.tags.length > 0) {
      data = data.filter(voucher => 
        params.tags!.some(tag => 
          voucher.tags.some(voucherTag => 
            voucherTag.toLowerCase().includes(tag.toLowerCase())
          )
        )
      );
    }
    
    // Apply location filter
    if (params.location) {
      data = data.filter(voucher => 
        voucher.seller.location.city?.toLowerCase().includes(params.location!.toLowerCase()) ||
        voucher.seller.location.state?.toLowerCase().includes(params.location!.toLowerCase())
      );
    }
    
    // Apply sorting
    if (params.sortBy) {
      data.sort((a, b) => {
        switch (params.sortBy) {
          case 'newest':
            return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
          case 'oldest':
            return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          case 'price-low':
            return a.salePrice - b.salePrice;
          case 'price-high':
            return b.salePrice - a.salePrice;
          case 'discount':
            return b.discount - a.discount;
          case 'popularity':
            return (b.views + b.favorites) - (a.views + a.favorites);
          case 'rating':
            return b.seller.rating - a.seller.rating;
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
      message: 'Vouchers fetched successfully'
    };
  },

  // Get voucher by ID
  async getVoucherById(id: string): Promise<ApiResponse<Voucher | null>> {
    await simulateApiDelay();
    
    const voucher = vouchersData.find(v => v.id === id);
    
    return {
      data: voucher || null,
      status: voucher ? 200 : 404,
      message: voucher ? 'Voucher found' : 'Voucher not found'
    };
  },

  // Create new voucher
  async createVoucher(voucherData: NewVoucher): Promise<ApiResponse<Voucher>> {
    await simulateApiDelay();
    
    // Validate required fields
    if (!voucherData.title || !voucherData.originalPrice || !voucherData.salePrice) {
      return {
        data: null as any,
        status: 400,
        message: 'Missing required fields: title, originalPrice, and salePrice are required'
      };
    }
    
    if (voucherData.salePrice >= voucherData.originalPrice) {
      return {
        data: null as any,
        status: 400,
        message: 'Sale price must be less than original price'
      };
    }
    
    // Calculate discount
    const discount = ((voucherData.originalPrice - voucherData.salePrice) / voucherData.originalPrice * 100);
    
    // Generate new voucher
    const newVoucher: Voucher = {
      id: `voucher-${Date.now()}`,
      title: voucherData.title,
      description: voucherData.description,
      originalPrice: voucherData.originalPrice,
      salePrice: voucherData.salePrice,
      discount: Math.round(discount * 10) / 10,
      type: voucherData.type,
      brand: voucherData.brand,
      category: voucherData.category,
      validity: voucherData.validity,
      terms: voucherData.terms,
      images: voucherData.images.map((img, index) => ({
        id: `img-${Date.now()}-${index}`,
        url: typeof img === 'string' ? img : URL.createObjectURL(img),
        alt: voucherData.title,
        isPrimary: index === 0,
        size: typeof img === 'string' ? 0 : img.size,
        mimeType: typeof img === 'string' ? 'image/jpeg' : img.type,
        uploadedAt: new Date().toISOString()
      })),
             seller: {
         id: 'current-user',
         name: 'Current User',
         email: 'user@example.com',
         rating: 0,
         totalSales: 0,
         joinedDate: new Date().toISOString(),
         isVerified: false,
         location: {
           country: voucherData.location?.country || 'India',
           state: voucherData.location?.state || 'Unknown',
           city: voucherData.location?.city || 'Unknown',
           pincode: voucherData.location?.pincode,
           coordinates: voucherData.location?.coordinates
         }
       },
      status: 'draft',
      views: 0,
      favorites: 0,
      isNegotiable: voucherData.isNegotiable || false,
      quantity: voucherData.quantity || 1,
      tags: voucherData.tags || [],
      condition: voucherData.condition || 'new',
      expiryDate: voucherData.expiryDate,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      reportCount: 0,
             isVerified: false,
       deliveryMethod: voucherData.deliveryMethod || 'digital',
       location: voucherData.location ? {
         country: voucherData.location.country || 'India',
         state: voucherData.location.state,
         city: voucherData.location.city,
         pincode: voucherData.location.pincode,
         coordinates: voucherData.location.coordinates
       } : undefined,
      boost: {
        isActive: false
      }
    };
    
    return {
      data: newVoucher,
      status: 201,
      message: 'Voucher created successfully'
    };
  },

  // Update voucher
  async updateVoucher(id: string, updates: Partial<NewVoucher>): Promise<ApiResponse<Voucher>> {
    await simulateApiDelay();
    
    const existingVoucher = vouchersData.find(v => v.id === id);
    if (!existingVoucher) {
      return {
        data: null as any,
        status: 404,
        message: 'Voucher not found'
      };
    }
    
    // Recalculate discount if prices changed
    let discount = existingVoucher.discount;
    if (updates.originalPrice || updates.salePrice) {
      const originalPrice = updates.originalPrice || existingVoucher.originalPrice;
      const salePrice = updates.salePrice || existingVoucher.salePrice;
      discount = ((originalPrice - salePrice) / originalPrice * 100);
    }
    
         // Handle images separately if provided
     const updatedImages = updates.images ? 
       updates.images.map((img, index) => ({
         id: `img-${Date.now()}-${index}`,
         url: typeof img === 'string' ? img : URL.createObjectURL(img),
         alt: updates.title || existingVoucher.title,
         isPrimary: index === 0,
         size: typeof img === 'string' ? 0 : img.size,
         mimeType: typeof img === 'string' ? 'image/jpeg' : img.type,
         uploadedAt: new Date().toISOString()
       })) : existingVoucher.images;

     // Handle location separately if provided
     const updatedLocation = updates.location ? {
       country: updates.location.country || existingVoucher.location?.country || 'India',
       state: updates.location.state || existingVoucher.location?.state,
       city: updates.location.city || existingVoucher.location?.city,
       pincode: updates.location.pincode || existingVoucher.location?.pincode,
       coordinates: updates.location.coordinates || existingVoucher.location?.coordinates
     } : existingVoucher.location;

     const { images, location, ...otherUpdates } = updates;
     
     const updatedVoucher: Voucher = {
       ...existingVoucher,
       ...otherUpdates,
       images: updatedImages,
       location: updatedLocation,
       discount: Math.round(discount * 10) / 10,
       updatedAt: new Date().toISOString()
     };
    
    return {
      data: updatedVoucher,
      status: 200,
      message: 'Voucher updated successfully'
    };
  },

  // Delete voucher
  async deleteVoucher(id: string): Promise<ApiResponse<boolean>> {
    await simulateApiDelay();
    
    const voucher = vouchersData.find(v => v.id === id);
    if (!voucher) {
      return {
        data: false,
        status: 404,
        message: 'Voucher not found'
      };
    }
    
    return {
      data: true,
      status: 200,
      message: 'Voucher deleted successfully'
    };
  },

  // Get voucher templates
  async getVoucherTemplates(category?: VoucherCategory): Promise<ApiResponse<VoucherTemplate[]>> {
    await simulateApiDelay();
    
    let templates = [...voucherTemplates];
    
    if (category) {
      templates = templates.filter(template => template.category === category);
    }
    
    // Sort by popularity
    templates.sort((a, b) => {
      if (a.isPopular && !b.isPopular) return -1;
      if (!a.isPopular && b.isPopular) return 1;
      return b.usageCount - a.usageCount;
    });
    
    return {
      data: templates,
      status: 200,
      message: 'Voucher templates fetched successfully'
    };
  },

  // Get voucher drafts
  async getVoucherDrafts(): Promise<ApiResponse<VoucherDraft[]>> {
    await simulateApiDelay();
    
    return {
      data: [...voucherDrafts],
      status: 200,
      message: 'Voucher drafts fetched successfully'
    };
  },

  // Save voucher draft
  async saveVoucherDraft(draftData: Partial<NewVoucher>): Promise<ApiResponse<VoucherDraft>> {
    await simulateApiDelay();
    
    const draft: VoucherDraft = {
      id: `draft-${Date.now()}`,
      voucherData: draftData,
      lastSaved: new Date().toISOString(),
      autoSaved: false
    };
    
    return {
      data: draft,
      status: 201,
      message: 'Draft saved successfully'
    };
  },

  // Get voucher types by category
  async getVoucherTypesByCategory(category: VoucherCategory): Promise<ApiResponse<VoucherType[]>> {
    await simulateApiDelay();
    
    const types = voucherTypeMappings[category] || [];
    
    return {
      data: types,
      status: 200,
      message: 'Voucher types fetched successfully'
    };
  },

  // Get popular brands
  async getPopularBrands(): Promise<ApiResponse<string[]>> {
    await simulateApiDelay();
    
    return {
      data: [...popularBrands],
      status: 200,
      message: 'Popular brands fetched successfully'
    };
  },

  // Get popular tags
  async getPopularTags(): Promise<ApiResponse<string[]>> {
    await simulateApiDelay();
    
    return {
      data: [...popularTags],
      status: 200,
      message: 'Popular tags fetched successfully'
    };
  },

  // Get voucher conditions
  async getVoucherConditions(): Promise<ApiResponse<typeof voucherConditions>> {
    await simulateApiDelay();
    
    return {
      data: [...voucherConditions],
      status: 200,
      message: 'Voucher conditions fetched successfully'
    };
  },

  // Get delivery methods
  async getDeliveryMethods(): Promise<ApiResponse<typeof deliveryMethods>> {
    await simulateApiDelay();
    
    return {
      data: [...deliveryMethods],
      status: 200,
      message: 'Delivery methods fetched successfully'
    };
  },

  // Upload voucher images
  async uploadVoucherImages(files: File[]): Promise<ApiResponse<string[]>> {
    await simulateApiDelay();
    
    // Simulate image upload
    const imageUrls = files.map((file, index) => `/voucher-images/${Date.now()}-${index}-${file.name}`);
    
    return {
      data: imageUrls,
      status: 200,
      message: 'Images uploaded successfully'
    };
  },

  // Toggle voucher favorite
  async toggleVoucherFavorite(voucherId: string): Promise<ApiResponse<boolean>> {
    await simulateApiDelay();
    
    const voucher = vouchersData.find(v => v.id === voucherId);
    if (!voucher) {
      return {
        data: false,
        status: 404,
        message: 'Voucher not found'
      };
    }
    
    // Simulate toggling favorite
    const newFavoriteState = Math.random() > 0.5;
    
    return {
      data: newFavoriteState,
      status: 200,
      message: newFavoriteState ? 'Added to favorites' : 'Removed from favorites'
    };
  },

  // Increment voucher views
  async incrementVoucherViews(voucherId: string): Promise<ApiResponse<number>> {
    await simulateApiDelay();
    
    const voucher = vouchersData.find(v => v.id === voucherId);
    if (!voucher) {
      return {
        data: 0,
        status: 404,
        message: 'Voucher not found'
      };
    }
    
    const newViewCount = voucher.views + 1;
    
    return {
      data: newViewCount,
      status: 200,
      message: 'View count updated'
    };
  },

  // Get featured vouchers
  async getFeaturedVouchers(): Promise<ApiResponse<Voucher[]>> {
    await simulateApiDelay();
    
    const featuredVouchers = vouchersData
      .filter(voucher => voucher.boost.isActive && voucher.boost.type === 'featured')
      .slice(0, 10);
    
    return {
      data: featuredVouchers,
      status: 200,
      message: 'Featured vouchers fetched successfully'
    };
  },

  // Search vouchers
  async searchVouchers(query: string): Promise<ApiResponse<Voucher[]>> {
    await simulateApiDelay();
    
    if (!query.trim()) {
      return {
        data: [],
        status: 200,
        message: 'Empty search query'
      };
    }
    
    const searchResults = vouchersData.filter(voucher =>
      voucher.title.toLowerCase().includes(query.toLowerCase()) ||
      voucher.description.toLowerCase().includes(query.toLowerCase()) ||
      voucher.brand.toLowerCase().includes(query.toLowerCase()) ||
      voucher.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase()))
    );
    
    // Sort by relevance (simple relevance scoring)
    searchResults.sort((a, b) => {
      const aScore = (a.title.toLowerCase().includes(query.toLowerCase()) ? 3 : 0) +
                    (a.brand.toLowerCase().includes(query.toLowerCase()) ? 2 : 0) +
                    (a.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ? 1 : 0);
      const bScore = (b.title.toLowerCase().includes(query.toLowerCase()) ? 3 : 0) +
                    (b.brand.toLowerCase().includes(query.toLowerCase()) ? 2 : 0) +
                    (b.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())) ? 1 : 0);
      return bScore - aScore;
    });
    
    return {
      data: searchResults.slice(0, 20), // Limit to 20 results
      status: 200,
      message: 'Search completed successfully'
    };
  },

  // Get voucher statistics
  async getVoucherStatistics(): Promise<ApiResponse<{
    totalVouchers: number;
    activeVouchers: number;
    totalValue: number;
    averageDiscount: number;
    popularCategories: { category: string; count: number }[];
    popularBrands: { brand: string; count: number }[];
  }>> {
    await simulateApiDelay();
    
    const activeVouchers = vouchersData.filter(v => v.status === 'active');
    const totalValue = activeVouchers.reduce((sum, v) => sum + v.salePrice, 0);
    const averageDiscount = activeVouchers.reduce((sum, v) => sum + v.discount, 0) / activeVouchers.length;
    
    // Calculate popular categories
    const categoryCount = activeVouchers.reduce((acc, v) => {
      acc[v.category] = (acc[v.category] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    const popularCategories = Object.entries(categoryCount)
      .map(([category, count]) => ({ category, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
    
    // Calculate popular brands
    const brandCount = activeVouchers.reduce((acc, v) => {
      acc[v.brand] = (acc[v.brand] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    const popularBrandsStats = Object.entries(brandCount)
      .map(([brand, count]) => ({ brand, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
    
    return {
      data: {
        totalVouchers: vouchersData.length,
        activeVouchers: activeVouchers.length,
        totalValue,
        averageDiscount: Math.round(averageDiscount * 10) / 10,
        popularCategories,
        popularBrands: popularBrandsStats
      },
      status: 200,
      message: 'Voucher statistics fetched successfully'
    };
  }
};

// Helper function to get default icon based on type
function getDefaultIcon(type: string): string {
  switch (type) {
    case 'credit-card': return '💳';
    case 'voucher': return '🛒';
    case 'airline': return '✈️';
    case 'subscription': return '📺';
    case 'hotel': return '🏨';
    default: return '🎁';
  }
} 