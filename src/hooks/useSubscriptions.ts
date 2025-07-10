import { useState, useEffect, useCallback } from 'react';
import { subscriptionApi, airlineApi, hotelApi, creditCardApi, discussionApi, hackApi, type GetSubscriptionsParams, type GetAirlinesParams, type GetHotelsParams, type GetCreditCardsParams, type GetDiscussionsParams, type GetHacksParams } from '../lib/api';
import type { Subscription } from '../demo/subscriptions';
import type { Airline } from '../demo/airlines';
import type { Hotel } from '../demo/hotels';
import type { CreditCard } from '../demo/credit-cards';
import type { Discussion, NewDiscussion } from '../demo/discussions';
import type { Hack, NewHack } from '../demo/hacks';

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