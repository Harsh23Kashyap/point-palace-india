import { useState, useEffect, useCallback } from 'react';
import { subscriptionApi, airlineApi, hotelApi, creditCardApi, discussionApi, hackApi, marketplaceApi, pointsCalculatorApi, voucherApi, type GetSubscriptionsParams, type GetAirlinesParams, type GetHotelsParams, type GetCreditCardsParams, type GetDiscussionsParams, type GetHacksParams, type GetMarketplaceItemsParams, type GetPointTypesParams, type GetVouchersParams } from '../lib/api';
import type { Subscription } from '../demo/subscriptions';
import type { Airline } from '../demo/airlines';
import type { Hotel } from '../demo/hotels';
import type { CreditCard } from '../demo/credit-cards';
import type { Discussion, NewDiscussion } from '../demo/discussions';
import type { Hack, NewHack } from '../demo/hacks';
import type { MarketplaceItem, NewMarketplaceItem } from '../demo/marketplace';
import type { PointType, PointCategory, CalculatePointsParams, CalculationResult, PointsComparison } from '../demo/points-calculator';
import type { Voucher, NewVoucher, VoucherTemplate, VoucherDraft, VoucherType, VoucherCategory } from '../demo/vouchers';

interface UseSubscriptionsState {
  subscriptions: Subscription[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useSubscriptions = (params: GetSubscriptionsParams = {}): UseSubscriptionsState => {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSubscriptions = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await subscriptionApi.getSubscriptions(params);
      
      if (response.status === 200) {
        setSubscriptions(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch subscriptions');
    } finally {
      setLoading(false);
    }
  }, [params.category, params.sortBy, params.limit, params.offset]);

  useEffect(() => {
    fetchSubscriptions();
  }, [fetchSubscriptions]);

  return {
    subscriptions,
    loading,
    error,
    refetch: fetchSubscriptions,
  };
};

// Hook for getting featured subscriptions
export const useFeaturedSubscriptions = () => {
  const [featuredSubscriptions, setFeaturedSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeaturedSubscriptions = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await subscriptionApi.getFeaturedSubscriptions();
        
        if (response.status === 200) {
          setFeaturedSubscriptions(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch featured subscriptions');
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedSubscriptions();
  }, []);

  return {
    featuredSubscriptions,
    loading,
    error,
  };
};

// Hook for getting subscription categories
export const useSubscriptionCategories = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await subscriptionApi.getCategories();
        
        if (response.status === 200) {
          setCategories(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch categories');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
  };
};

// Airline hooks
interface UseAirlinesState {
  airlines: Airline[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useAirlines = (params: GetAirlinesParams = {}): UseAirlinesState => {
  const [airlines, setAirlines] = useState<Airline[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAirlines = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await airlineApi.getAirlines(params);
      
      if (response.status === 200) {
        setAirlines(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch airlines');
    } finally {
      setLoading(false);
    }
  }, [params.category, params.type, params.sortBy, params.limit, params.offset]);

  useEffect(() => {
    fetchAirlines();
  }, [fetchAirlines]);

  return {
    airlines,
    loading,
    error,
    refetch: fetchAirlines,
  };
};

// Hook for getting featured airlines
export const useFeaturedAirlines = () => {
  const [featuredAirlines, setFeaturedAirlines] = useState<Airline[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeaturedAirlines = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await airlineApi.getFeaturedAirlines();
        
        if (response.status === 200) {
          setFeaturedAirlines(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch featured airlines');
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedAirlines();
  }, []);

  return {
    featuredAirlines,
    loading,
    error,
  };
};

// Hook for getting airline categories
export const useAirlineCategories = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await airlineApi.getAirlineCategories();
        
        if (response.status === 200) {
          setCategories(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch airline categories');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
  };
};

// Hotel hooks
interface UseHotelsState {
  hotels: Hotel[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useHotels = (params: GetHotelsParams = {}): UseHotelsState => {
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHotels = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await hotelApi.getHotels(params);
      
      if (response.status === 200) {
        setHotels(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch hotels');
    } finally {
      setLoading(false);
    }
  }, [params.category, params.type, params.sortBy, params.limit, params.offset]);

  useEffect(() => {
    fetchHotels();
  }, [fetchHotels]);

  return {
    hotels,
    loading,
    error,
    refetch: fetchHotels,
  };
};

// Hook for getting featured hotels
export const useFeaturedHotels = () => {
  const [featuredHotels, setFeaturedHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeaturedHotels = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await hotelApi.getFeaturedHotels();
        
        if (response.status === 200) {
          setFeaturedHotels(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch featured hotels');
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedHotels();
  }, []);

  return {
    featuredHotels,
    loading,
    error,
  };
};

// Hook for getting hotel categories
export const useHotelCategories = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await hotelApi.getHotelCategories();
        
        if (response.status === 200) {
          setCategories(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch hotel categories');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
  };
};

// Credit Card hooks
interface UseCreditCardsState {
  creditCards: CreditCard[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useCreditCards = (params: GetCreditCardsParams = {}): UseCreditCardsState => {
  const [creditCards, setCreditCards] = useState<CreditCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCreditCards = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await creditCardApi.getCreditCards(params);
      
      if (response.status === 200) {
        setCreditCards(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch credit cards');
    } finally {
      setLoading(false);
    }
  }, [params.bank, params.category, params.sortBy, params.limit, params.offset]);

  useEffect(() => {
    fetchCreditCards();
  }, [fetchCreditCards]);

  return {
    creditCards,
    loading,
    error,
    refetch: fetchCreditCards,
  };
};

// Hook for getting featured credit cards
export const useFeaturedCreditCards = () => {
  const [featuredCreditCards, setFeaturedCreditCards] = useState<CreditCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeaturedCreditCards = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await creditCardApi.getFeaturedCreditCards();
        
        if (response.status === 200) {
          setFeaturedCreditCards(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch featured credit cards');
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedCreditCards();
  }, []);

  return {
    featuredCreditCards,
    loading,
    error,
  };
};

// Hook for getting credit card banks
export const useCreditCardBanks = () => {
  const [banks, setBanks] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBanks = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await creditCardApi.getCreditCardBanks();
        
        if (response.status === 200) {
          setBanks(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch credit card banks');
      } finally {
        setLoading(false);
      }
    };

    fetchBanks();
  }, []);

  return {
    banks,
    loading,
    error,
  };
};

// Hook for getting credit card categories
export const useCreditCardCategories = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await creditCardApi.getCreditCardCategories();
        
        if (response.status === 200) {
          setCategories(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch credit card categories');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
  };
};

// Discussion hooks
interface UseDiscussionsState {
  discussions: Discussion[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useDiscussions = (params: GetDiscussionsParams = {}): UseDiscussionsState => {
  const [discussions, setDiscussions] = useState<Discussion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDiscussions = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await discussionApi.getDiscussions(params);
      
      if (response.status === 200) {
        setDiscussions(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch discussions');
    } finally {
      setLoading(false);
    }
  }, [params.category, params.sortBy, params.author, params.isPinned, params.limit, params.offset]);

  useEffect(() => {
    fetchDiscussions();
  }, [fetchDiscussions]);

  return {
    discussions,
    loading,
    error,
    refetch: fetchDiscussions,
  };
};

// Hook for getting pinned discussions
export const usePinnedDiscussions = () => {
  const [pinnedDiscussions, setPinnedDiscussions] = useState<Discussion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPinnedDiscussions = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await discussionApi.getPinnedDiscussions();
        
        if (response.status === 200) {
          setPinnedDiscussions(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch pinned discussions');
      } finally {
        setLoading(false);
      }
    };

    fetchPinnedDiscussions();
  }, []);

  return {
    pinnedDiscussions,
    loading,
    error,
  };
};

// Hook for getting popular discussions
export const usePopularDiscussions = (limit: number = 5) => {
  const [popularDiscussions, setPopularDiscussions] = useState<Discussion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPopularDiscussions = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await discussionApi.getPopularDiscussions(limit);
        
        if (response.status === 200) {
          setPopularDiscussions(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch popular discussions');
      } finally {
        setLoading(false);
      }
    };

    fetchPopularDiscussions();
  }, [limit]);

  return {
    popularDiscussions,
    loading,
    error,
  };
};

// Hook for getting discussion categories
export const useDiscussionCategories = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await discussionApi.getDiscussionCategories();
        
        if (response.status === 200) {
          setCategories(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch discussion categories');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
  };
};

// Hook for creating new discussion
export const useCreateDiscussion = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createDiscussion = useCallback(async (discussion: NewDiscussion): Promise<Discussion | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await discussionApi.createDiscussion(discussion);
      
      if (response.status === 201) {
        return response.data;
      } else {
        setError(response.message);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create discussion');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    createDiscussion,
    loading,
    error,
  };
};

// Hook for toggling discussion like
export const useToggleLike = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleLike = useCallback(async (discussionId: string): Promise<{ likes: number; liked: boolean } | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await discussionApi.toggleLike(discussionId);
      
      if (response.status === 200) {
        return response.data;
      } else {
        setError(response.message);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle like');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    toggleLike,
    loading,
    error,
  };
};

// Hook for searching discussions
export const useSearchDiscussions = () => {
  const [searchResults, setSearchResults] = useState<Discussion[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchDiscussions = useCallback(async (query: string): Promise<void> => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await discussionApi.searchDiscussions(query);
      
      if (response.status === 200) {
        setSearchResults(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search discussions');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    searchResults,
    searchDiscussions,
    loading,
    error,
  };
};

// Hack hooks
interface UseHacksState {
  hacks: Hack[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useHacks = (params: GetHacksParams = {}): UseHacksState => {
  const [hacks, setHacks] = useState<Hack[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHacks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await hackApi.getHacks(params);
      
      if (response.status === 200) {
        setHacks(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch hacks');
    } finally {
      setLoading(false);
    }
  }, [params.category, params.sortBy, params.author, params.verified, params.tags, params.limit, params.offset]);

  useEffect(() => {
    fetchHacks();
  }, [fetchHacks]);

  return {
    hacks,
    loading,
    error,
    refetch: fetchHacks,
  };
};

// Hook for getting verified hacks
export const useVerifiedHacks = () => {
  const [verifiedHacks, setVerifiedHacks] = useState<Hack[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchVerifiedHacks = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await hackApi.getVerifiedHacks();
        
        if (response.status === 200) {
          setVerifiedHacks(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch verified hacks');
      } finally {
        setLoading(false);
      }
    };

    fetchVerifiedHacks();
  }, []);

  return {
    verifiedHacks,
    loading,
    error,
  };
};

// Hook for getting popular hacks
export const usePopularHacks = (limit: number = 5) => {
  const [popularHacks, setPopularHacks] = useState<Hack[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPopularHacks = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await hackApi.getPopularHacks(limit);
        
        if (response.status === 200) {
          setPopularHacks(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch popular hacks');
      } finally {
        setLoading(false);
      }
    };

    fetchPopularHacks();
  }, [limit]);

  return {
    popularHacks,
    loading,
    error,
  };
};

// Hook for getting hack categories
export const useHackCategories = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await hackApi.getHackCategories();
        
        if (response.status === 200) {
          setCategories(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch hack categories');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
  };
};

// Hook for getting trending tags
export const useTrendingTags = () => {
  const [trendingTags, setTrendingTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTrendingTags = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await hackApi.getTrendingTags();
        
        if (response.status === 200) {
          setTrendingTags(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch trending tags');
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingTags();
  }, []);

  return {
    trendingTags,
    loading,
    error,
  };
};

// Hook for creating new hack
export const useCreateHack = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createHack = useCallback(async (hack: NewHack): Promise<Hack | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await hackApi.createHack(hack);
      
      if (response.status === 201) {
        return response.data;
      } else {
        setError(response.message);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create hack');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    createHack,
    loading,
    error,
  };
};

// Hook for toggling hack like
export const useToggleHackLike = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleLike = useCallback(async (hackId: string): Promise<{ likes: number; liked: boolean } | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await hackApi.toggleLike(hackId);
      
      if (response.status === 200) {
        return response.data;
      } else {
        setError(response.message);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle like');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    toggleLike,
    loading,
    error,
  };
};

// Hook for toggling hack bookmark
export const useToggleHackBookmark = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleBookmark = useCallback(async (hackId: string): Promise<{ bookmarks: number; bookmarked: boolean } | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await hackApi.toggleBookmark(hackId);
      
      if (response.status === 200) {
        return response.data;
      } else {
        setError(response.message);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle bookmark');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    toggleBookmark,
    loading,
    error,
  };
};

// Hook for sharing hack
export const useShareHack = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shareHack = useCallback(async (hackId: string): Promise<{ shares: number } | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await hackApi.shareHack(hackId);
      
      if (response.status === 200) {
        return response.data;
      } else {
        setError(response.message);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to share hack');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    shareHack,
    loading,
    error,
  };
};

// Hook for searching hacks
export const useSearchHacks = () => {
  const [searchResults, setSearchResults] = useState<Hack[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchHacks = useCallback(async (query: string): Promise<void> => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await hackApi.searchHacks(query);
      
      if (response.status === 200) {
        setSearchResults(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search hacks');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    searchResults,
    searchHacks,
    loading,
    error,
  };
};

// Hook for getting hacks by tag
export const useHacksByTag = (tag: string) => {
  const [hacksByTag, setHacksByTag] = useState<Hack[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!tag.trim()) {
      setHacksByTag([]);
      setLoading(false);
      return;
    }

    const fetchHacksByTag = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await hackApi.getHacksByTag(tag);
        
        if (response.status === 200) {
          setHacksByTag(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch hacks by tag');
      } finally {
        setLoading(false);
      }
    };

    fetchHacksByTag();
  }, [tag]);

  return {
    hacksByTag,
    loading,
    error,
  };
};

// Marketplace hooks
interface UseMarketplaceItemsState {
  items: MarketplaceItem[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useMarketplaceItems = (params: GetMarketplaceItemsParams = {}): UseMarketplaceItemsState => {
  const [items, setItems] = useState<MarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchItems = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await marketplaceApi.getMarketplaceItems(params);
      
      if (response.status === 200) {
        setItems(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch marketplace items');
    } finally {
      setLoading(false);
    }
  }, [params.type, params.category, params.sortBy, params.seller, params.verified, params.priceMin, params.priceMax, params.condition, params.location, params.tags, params.limit, params.offset]);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  return {
    items,
    loading,
    error,
    refetch: fetchItems,
  };
};

// Hook for getting marketplace item by ID
export const useMarketplaceItem = (id: string) => {
  const [item, setItem] = useState<MarketplaceItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setItem(null);
      setLoading(false);
      return;
    }

    const fetchItem = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await marketplaceApi.getMarketplaceItemById(id);
        
        if (response.status === 200) {
          setItem(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch marketplace item');
      } finally {
        setLoading(false);
      }
    };

    fetchItem();
  }, [id]);

  return {
    item,
    loading,
    error,
  };
};

// Hook for getting featured marketplace items
export const useFeaturedMarketplaceItems = (limit: number = 6) => {
  const [featuredItems, setFeaturedItems] = useState<MarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeaturedItems = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await marketplaceApi.getFeaturedMarketplaceItems(limit);
        
        if (response.status === 200) {
          setFeaturedItems(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch featured marketplace items');
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedItems();
  }, [limit]);

  return {
    featuredItems,
    loading,
    error,
  };
};

// Hook for getting marketplace types
export const useMarketplaceTypes = () => {
  const [types, setTypes] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTypes = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await marketplaceApi.getMarketplaceTypes();
        
        if (response.status === 200) {
          setTypes(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch marketplace types');
      } finally {
        setLoading(false);
      }
    };

    fetchTypes();
  }, []);

  return {
    types,
    loading,
    error,
  };
};

// Hook for getting marketplace categories
export const useMarketplaceCategories = () => {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await marketplaceApi.getMarketplaceCategories();
        
        if (response.status === 200) {
          setCategories(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch marketplace categories');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
  };
};

// Hook for getting popular search terms
export const usePopularSearchTerms = () => {
  const [searchTerms, setSearchTerms] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSearchTerms = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await marketplaceApi.getPopularSearchTerms();
        
        if (response.status === 200) {
          setSearchTerms(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch popular search terms');
      } finally {
        setLoading(false);
      }
    };

    fetchSearchTerms();
  }, []);

  return {
    searchTerms,
    loading,
    error,
  };
};

// Hook for creating new marketplace item
export const useCreateMarketplaceItem = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createItem = useCallback(async (item: NewMarketplaceItem): Promise<MarketplaceItem | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await marketplaceApi.createMarketplaceItem(item);
      
      if (response.status === 201) {
        return response.data;
      } else {
        setError(response.message);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create marketplace item');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    createItem,
    loading,
    error,
  };
};

// Hook for toggling favorite status
export const useToggleMarketplaceFavorite = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleFavorite = useCallback(async (itemId: string): Promise<{ favorites: number; favorited: boolean } | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await marketplaceApi.toggleFavorite(itemId);
      
      if (response.status === 200) {
        return response.data;
      } else {
        setError(response.message);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle favorite');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    toggleFavorite,
    loading,
    error,
  };
};

// Hook for incrementing view count
export const useIncrementViews = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const incrementViews = useCallback(async (itemId: string): Promise<{ views: number } | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await marketplaceApi.incrementViews(itemId);
      
      if (response.status === 200) {
        return response.data;
      } else {
        setError(response.message);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to increment views');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    incrementViews,
    loading,
    error,
  };
};

// Hook for searching marketplace items
export const useSearchMarketplaceItems = () => {
  const [searchResults, setSearchResults] = useState<MarketplaceItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchItems = useCallback(async (query: string): Promise<void> => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await marketplaceApi.searchMarketplaceItems(query);
      
      if (response.status === 200) {
        setSearchResults(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search marketplace items');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    searchResults,
    searchItems,
    loading,
    error,
  };
};

// Hook for getting items by seller
export const useItemsBySeller = (seller: string) => {
  const [sellerItems, setSellerItems] = useState<MarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!seller.trim()) {
      setSellerItems([]);
      setLoading(false);
      return;
    }

    const fetchSellerItems = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await marketplaceApi.getItemsBySeller(seller);
        
        if (response.status === 200) {
          setSellerItems(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch items by seller');
      } finally {
        setLoading(false);
      }
    };

    fetchSellerItems();
  }, [seller]);

  return {
    sellerItems,
    loading,
    error,
  };
};

// Hook for getting items by location
export const useItemsByLocation = (location: string) => {
  const [locationItems, setLocationItems] = useState<MarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!location.trim()) {
      setLocationItems([]);
      setLoading(false);
      return;
    }

    const fetchLocationItems = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await marketplaceApi.getItemsByLocation(location);
        
        if (response.status === 200) {
          setLocationItems(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch items by location');
      } finally {
        setLoading(false);
      }
    };

    fetchLocationItems();
  }, [location]);

  return {
    locationItems,
    loading,
    error,
  };
};

// Hook for getting trending items
export const useTrendingMarketplaceItems = (limit: number = 10) => {
  const [trendingItems, setTrendingItems] = useState<MarketplaceItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTrendingItems = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await marketplaceApi.getTrendingItems(limit);
        
        if (response.status === 200) {
          setTrendingItems(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch trending items');
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingItems();
  }, [limit]);

  return {
    trendingItems,
    loading,
    error,
  };
};

// Hook for getting price range statistics
export const usePriceRangeStats = () => {
  const [priceStats, setPriceStats] = useState<{ min: number; max: number; avg: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPriceStats = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await marketplaceApi.getPriceRangeStats();
        
        if (response.status === 200) {
          setPriceStats(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch price range statistics');
      } finally {
        setLoading(false);
      }
    };

    fetchPriceStats();
  }, []);

  return {
    priceStats,
    loading,
    error,
  };
};

// Points Calculator hooks
interface UsePointTypesState {
  pointTypes: PointType[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const usePointTypes = (params: GetPointTypesParams = {}): UsePointTypesState => {
  const [pointTypes, setPointTypes] = useState<PointType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPointTypes = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await pointsCalculatorApi.getPointTypes(params);
      
      if (response.status === 200) {
        setPointTypes(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch point types');
    } finally {
      setLoading(false);
    }
  }, [params.category, params.tier, params.isActive, params.sortBy, params.limit, params.offset]);

  useEffect(() => {
    fetchPointTypes();
  }, [fetchPointTypes]);

  return {
    pointTypes,
    loading,
    error,
    refetch: fetchPointTypes,
  };
};

// Hook for getting point type by ID
export const usePointType = (id: string) => {
  const [pointType, setPointType] = useState<PointType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setPointType(null);
      setLoading(false);
      return;
    }

    const fetchPointType = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await pointsCalculatorApi.getPointTypeById(id);
        
        if (response.status === 200) {
          setPointType(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch point type');
      } finally {
        setLoading(false);
      }
    };

    fetchPointType();
  }, [id]);

  return {
    pointType,
    loading,
    error,
  };
};

// Hook for getting point categories
export const usePointCategories = () => {
  const [categories, setCategories] = useState<PointCategory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await pointsCalculatorApi.getPointCategories();
        
        if (response.status === 200) {
          setCategories(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch point categories');
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return {
    categories,
    loading,
    error,
  };
};

// Hook for getting point types by category
export const usePointTypesByCategory = (categoryId: string) => {
  const [pointTypes, setPointTypes] = useState<PointType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!categoryId) {
      setPointTypes([]);
      setLoading(false);
      return;
    }

    const fetchPointTypes = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await pointsCalculatorApi.getPointTypesByCategory(categoryId);
        
        if (response.status === 200) {
          setPointTypes(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch point types by category');
      } finally {
        setLoading(false);
      }
    };

    fetchPointTypes();
  }, [categoryId]);

  return {
    pointTypes,
    loading,
    error,
  };
};

// Hook for calculating points value
export const useCalculatePoints = () => {
  const [calculation, setCalculation] = useState<CalculationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const calculatePoints = useCallback(async (params: CalculatePointsParams): Promise<CalculationResult | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await pointsCalculatorApi.calculatePointsValue(params);
      
      if (response.status === 200) {
        setCalculation(response.data);
        return response.data;
      } else {
        setError(response.message);
        setCalculation(null);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to calculate points');
      setCalculation(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    calculation,
    calculatePoints,
    loading,
    error,
  };
};

// Hook for comparing point types
export const useComparePointTypes = () => {
  const [comparison, setComparison] = useState<PointsComparison | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const comparePoints = useCallback(async (pointType1Id: string, pointType2Id: string, points: number): Promise<PointsComparison | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await pointsCalculatorApi.comparePointTypes(pointType1Id, pointType2Id, points);
      
      if (response.status === 200) {
        setComparison(response.data);
        return response.data;
      } else {
        setError(response.message);
        setComparison(null);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to compare point types');
      setComparison(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    comparison,
    comparePoints,
    loading,
    error,
  };
};

// Hook for getting popular calculations
export const usePopularCalculations = () => {
  const [calculations, setCalculations] = useState<CalculationResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCalculations = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await pointsCalculatorApi.getPopularCalculations();
        
        if (response.status === 200) {
          setCalculations(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch popular calculations');
      } finally {
        setLoading(false);
      }
    };

    fetchCalculations();
  }, []);

  return {
    calculations,
    loading,
    error,
  };
};

// Hook for getting top value point types
export const useTopValuePointTypes = (limit: number = 10) => {
  const [topPointTypes, setTopPointTypes] = useState<PointType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTopPointTypes = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await pointsCalculatorApi.getTopValuePointTypes(limit);
        
        if (response.status === 200) {
          setTopPointTypes(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch top value point types');
      } finally {
        setLoading(false);
      }
    };

    fetchTopPointTypes();
  }, [limit]);

  return {
    topPointTypes,
    loading,
    error,
  };
};

// Hook for searching point types
export const useSearchPointTypes = () => {
  const [searchResults, setSearchResults] = useState<PointType[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchPoints = useCallback(async (query: string): Promise<void> => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await pointsCalculatorApi.searchPointTypes(query);
      
      if (response.status === 200) {
        setSearchResults(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search point types');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    searchResults,
    searchPoints,
    loading,
    error,
  };
};

// Hook for getting point type statistics
export const usePointTypeStatistics = () => {
  const [statistics, setStatistics] = useState<{
    totalPointTypes: number;
    averageRate: number;
    topRate: number;
    categoryCounts: { [key: string]: number };
    tierCounts: { [key: string]: number };
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await pointsCalculatorApi.getPointTypeStatistics();
        
        if (response.status === 200) {
          setStatistics(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch point type statistics');
      } finally {
        setLoading(false);
      }
    };

    fetchStatistics();
  }, []);

  return {
    statistics,
    loading,
    error,
  };
};

// Hook for getting conversion rates
export const useConversionRates = (fromPointTypeId: string) => {
  const [conversionRates, setConversionRates] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!fromPointTypeId) {
      setConversionRates(null);
      setLoading(false);
      return;
    }

    const fetchConversionRates = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await pointsCalculatorApi.getConversionRates(fromPointTypeId);
        
        if (response.status === 200) {
          setConversionRates(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch conversion rates');
      } finally {
        setLoading(false);
      }
    };

    fetchConversionRates();
  }, [fromPointTypeId]);

  return {
    conversionRates,
    loading,
    error,
  };
};

// Hook for batch calculation
export const useBatchCalculate = () => {
  const [results, setResults] = useState<CalculationResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const batchCalculate = useCallback(async (calculations: CalculatePointsParams[]): Promise<CalculationResult[] | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await pointsCalculatorApi.batchCalculate(calculations);
      
      if (response.status === 200) {
        setResults(response.data);
        return response.data;
      } else {
        setError(response.message);
        setResults([]);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to perform batch calculation');
      setResults([]);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    results,
    batchCalculate,
    loading,
    error,
  };
};

// Voucher hooks
interface UseVouchersState {
  vouchers: Voucher[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useVouchers = (params: GetVouchersParams = {}): UseVouchersState => {
  const [vouchers, setVouchers] = useState<Voucher[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchVouchers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await voucherApi.getVouchers(params);
      
      if (response.status === 200) {
        setVouchers(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch vouchers');
    } finally {
      setLoading(false);
    }
  }, [params.category, params.type, params.status, params.condition, params.deliveryMethod, 
      params.priceMin, params.priceMax, params.brand, params.sellerId, params.isNegotiable, 
      params.isVerified, params.sortBy, params.searchQuery, params.limit, params.offset]);

  useEffect(() => {
    fetchVouchers();
  }, [fetchVouchers]);

  return {
    vouchers,
    loading,
    error,
    refetch: fetchVouchers,
  };
};

// Hook for getting voucher by ID
export const useVoucher = (id: string) => {
  const [voucher, setVoucher] = useState<Voucher | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setVoucher(null);
      setLoading(false);
      return;
    }

    const fetchVoucher = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await voucherApi.getVoucherById(id);
        
        if (response.status === 200) {
          setVoucher(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch voucher');
      } finally {
        setLoading(false);
      }
    };

    fetchVoucher();
  }, [id]);

  return {
    voucher,
    loading,
    error,
  };
};

// Hook for creating vouchers
export const useCreateVoucher = () => {
  const [voucher, setVoucher] = useState<Voucher | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createVoucher = useCallback(async (voucherData: NewVoucher): Promise<Voucher | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await voucherApi.createVoucher(voucherData);
      
      if (response.status === 201) {
        setVoucher(response.data);
        return response.data;
      } else {
        setError(response.message);
        setVoucher(null);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create voucher');
      setVoucher(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    voucher,
    createVoucher,
    loading,
    error,
  };
};

// Hook for updating vouchers
export const useUpdateVoucher = () => {
  const [voucher, setVoucher] = useState<Voucher | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateVoucher = useCallback(async (id: string, updates: Partial<NewVoucher>): Promise<Voucher | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await voucherApi.updateVoucher(id, updates);
      
      if (response.status === 200) {
        setVoucher(response.data);
        return response.data;
      } else {
        setError(response.message);
        setVoucher(null);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update voucher');
      setVoucher(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    voucher,
    updateVoucher,
    loading,
    error,
  };
};

// Hook for deleting vouchers
export const useDeleteVoucher = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deleteVoucher = useCallback(async (id: string): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);
      const response = await voucherApi.deleteVoucher(id);
      
      if (response.status === 200) {
        return true;
      } else {
        setError(response.message);
        return false;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete voucher');
      return false;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    deleteVoucher,
    loading,
    error,
  };
};

// Hook for getting voucher templates
export const useVoucherTemplates = (category?: VoucherCategory) => {
  const [templates, setTemplates] = useState<VoucherTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTemplates = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await voucherApi.getVoucherTemplates(category);
        
        if (response.status === 200) {
          setTemplates(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch voucher templates');
      } finally {
        setLoading(false);
      }
    };

    fetchTemplates();
  }, [category]);

  return {
    templates,
    loading,
    error,
  };
};

// Hook for getting voucher drafts
export const useVoucherDrafts = () => {
  const [drafts, setDrafts] = useState<VoucherDraft[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDrafts = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await voucherApi.getVoucherDrafts();
        
        if (response.status === 200) {
          setDrafts(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch voucher drafts');
      } finally {
        setLoading(false);
      }
    };

    fetchDrafts();
  }, []);

  return {
    drafts,
    loading,
    error,
  };
};

// Hook for saving voucher drafts
export const useSaveVoucherDraft = () => {
  const [draft, setDraft] = useState<VoucherDraft | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const saveDraft = useCallback(async (draftData: Partial<NewVoucher>): Promise<VoucherDraft | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await voucherApi.saveVoucherDraft(draftData);
      
      if (response.status === 201) {
        setDraft(response.data);
        return response.data;
      } else {
        setError(response.message);
        setDraft(null);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save draft');
      setDraft(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    draft,
    saveDraft,
    loading,
    error,
  };
};

// Hook for getting voucher types by category
export const useVoucherTypesByCategory = (category: VoucherCategory) => {
  const [types, setTypes] = useState<VoucherType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!category) {
      setTypes([]);
      setLoading(false);
      return;
    }

    const fetchTypes = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await voucherApi.getVoucherTypesByCategory(category);
        
        if (response.status === 200) {
          setTypes(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch voucher types');
      } finally {
        setLoading(false);
      }
    };

    fetchTypes();
  }, [category]);

  return {
    types,
    loading,
    error,
  };
};

// Hook for getting popular brands
export const usePopularBrands = () => {
  const [brands, setBrands] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await voucherApi.getPopularBrands();
        
        if (response.status === 200) {
          setBrands(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch popular brands');
      } finally {
        setLoading(false);
      }
    };

    fetchBrands();
  }, []);

  return {
    brands,
    loading,
    error,
  };
};

// Hook for getting popular tags
export const usePopularTags = () => {
  const [tags, setTags] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTags = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await voucherApi.getPopularTags();
        
        if (response.status === 200) {
          setTags(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch popular tags');
      } finally {
        setLoading(false);
      }
    };

    fetchTags();
  }, []);

  return {
    tags,
    loading,
    error,
  };
};

// Hook for uploading voucher images
export const useUploadVoucherImages = () => {
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const uploadImages = useCallback(async (files: File[]): Promise<string[] | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await voucherApi.uploadVoucherImages(files);
      
      if (response.status === 200) {
        setImageUrls(response.data);
        return response.data;
      } else {
        setError(response.message);
        setImageUrls([]);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to upload images');
      setImageUrls([]);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    imageUrls,
    uploadImages,
    loading,
    error,
  };
};

// Hook for searching vouchers
export const useSearchVouchers = () => {
  const [searchResults, setSearchResults] = useState<Voucher[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchVouchers = useCallback(async (query: string): Promise<void> => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);
      const response = await voucherApi.searchVouchers(query);
      
      if (response.status === 200) {
        setSearchResults(response.data);
      } else {
        setError(response.message);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to search vouchers');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    searchResults,
    searchVouchers,
    loading,
    error,
  };
};

// Hook for getting featured vouchers
export const useFeaturedVouchers = () => {
  const [featuredVouchers, setFeaturedVouchers] = useState<Voucher[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFeaturedVouchers = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await voucherApi.getFeaturedVouchers();
        
        if (response.status === 200) {
          setFeaturedVouchers(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch featured vouchers');
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedVouchers();
  }, []);

  return {
    featuredVouchers,
    loading,
    error,
  };
};

// Hook for toggling voucher favorites
export const useToggleVoucherFavorite = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleFavorite = useCallback(async (voucherId: string): Promise<boolean | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await voucherApi.toggleVoucherFavorite(voucherId);
      
      if (response.status === 200) {
        return response.data;
      } else {
        setError(response.message);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle favorite');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    toggleFavorite,
    loading,
    error,
  };
};

// Hook for incrementing voucher views
export const useIncrementVoucherViews = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const incrementViews = useCallback(async (voucherId: string): Promise<number | null> => {
    try {
      setLoading(true);
      setError(null);
      const response = await voucherApi.incrementVoucherViews(voucherId);
      
      if (response.status === 200) {
        return response.data;
      } else {
        setError(response.message);
        return null;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to increment views');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    incrementViews,
    loading,
    error,
  };
};

// Hook for getting voucher statistics
export const useVoucherStatistics = () => {
  const [statistics, setStatistics] = useState<{
    totalVouchers: number;
    activeVouchers: number;
    totalValue: number;
    averageDiscount: number;
    popularCategories: { category: string; count: number }[];
    popularBrands: { brand: string; count: number }[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await voucherApi.getVoucherStatistics();
        
        if (response.status === 200) {
          setStatistics(response.data);
        } else {
          setError(response.message);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch voucher statistics');
      } finally {
        setLoading(false);
      }
    };

    fetchStatistics();
  }, []);

  return {
    statistics,
    loading,
    error,
  };
}; 