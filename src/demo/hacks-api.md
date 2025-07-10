# Hacks API Documentation

## Overview

The Hacks API provides endpoints for managing reward hacks and tips within the PointsPalace platform. This API enables users to discover, share, and interact with money-saving strategies, credit card hacks, travel tips, and voucher deals.

## Base URL
```
https://api.pointspalace.com/v1
```

## Authentication
All API requests require authentication via Bearer token in the header:
```
Authorization: Bearer your_api_token_here
```

## API Endpoints

### 1. GET /hacks - Get All Hacks

Retrieve a list of hacks with optional filtering and sorting.

#### Request Parameters

| Parameter | Type     | Required | Description                                    |
|-----------|----------|----------|------------------------------------------------|
| category  | string   | No       | Filter by category: 'credit-cards', 'airlines', 'hotels', 'vouchers', 'general', 'all' |
| sortBy    | string   | No       | Sort order: 'recent', 'popular', 'shares', 'verified', 'bookmarks' |
| author    | string   | No       | Filter by author name (partial match)         |
| verified  | boolean  | No       | Filter by verification status                  |
| tags      | array    | No       | Filter by tags (comma-separated)              |
| limit     | integer  | No       | Number of results per page (default: 50)      |
| offset    | integer  | No       | Number of results to skip (default: 0)        |

#### Example Request
```bash
curl -X GET "https://api.pointspalace.com/v1/hacks?category=credit-cards&sortBy=popular&limit=10" \
  -H "Authorization: Bearer your_token"
```

#### Example Response
```json
{
  "data": [
    {
      "id": "1",
      "title": "Get 5X rewards on HDFC Infinia for utility payments",
      "content": "Use HDFC Bill Pay portal instead of direct payment to get 5X reward points on utility bills. Works for electricity, gas, and mobile recharges.",
      "author": "CreditCardNinja",
      "category": "credit-cards",
      "likes": 234,
      "shares": 45,
      "timeAgo": "2h ago",
      "verified": true,
      "tags": ["HDFC", "Infinia", "Utility", "5X Points", "Bill Pay"],
      "bookmarks": 89
    }
  ],
  "status": 200,
  "message": "Hacks fetched successfully"
}
```

### 2. GET /hacks/{id} - Get Hack by ID

Retrieve a specific hack by its ID.

#### Path Parameters
| Parameter | Type   | Required | Description |
|-----------|--------|----------|-------------|
| id        | string | Yes      | Hack ID     |

#### Example Request
```bash
curl -X GET "https://api.pointspalace.com/v1/hacks/1" \
  -H "Authorization: Bearer your_token"
```

#### Example Response
```json
{
  "data": {
    "id": "1",
    "title": "Get 5X rewards on HDFC Infinia for utility payments",
    "content": "Use HDFC Bill Pay portal instead of direct payment to get 5X reward points on utility bills. Works for electricity, gas, and mobile recharges.",
    "author": "CreditCardNinja",
    "category": "credit-cards",
    "likes": 234,
    "shares": 45,
    "timeAgo": "2h ago",
    "verified": true,
    "tags": ["HDFC", "Infinia", "Utility", "5X Points", "Bill Pay"],
    "bookmarks": 89
  },
  "status": 200,
  "message": "Hack found"
}
```

### 3. GET /hacks/verified - Get Verified Hacks

Retrieve only verified hacks.

#### Example Request
```bash
curl -X GET "https://api.pointspalace.com/v1/hacks/verified" \
  -H "Authorization: Bearer your_token"
```

#### Example Response
```json
{
  "data": [
    {
      "id": "1",
      "title": "Get 5X rewards on HDFC Infinia for utility payments",
      "verified": true,
      // ... other hack properties
    }
  ],
  "status": 200,
  "message": "Verified hacks fetched successfully"
}
```

### 4. GET /hacks/popular - Get Popular Hacks

Retrieve the most liked hacks.

#### Request Parameters
| Parameter | Type    | Required | Description                     |
|-----------|---------|----------|---------------------------------|
| limit     | integer | No       | Number of results (default: 5) |

#### Example Request
```bash
curl -X GET "https://api.pointspalace.com/v1/hacks/popular?limit=10" \
  -H "Authorization: Bearer your_token"
```

### 5. GET /hacks/categories - Get Hack Categories

Retrieve available hack categories.

#### Example Request
```bash
curl -X GET "https://api.pointspalace.com/v1/hacks/categories" \
  -H "Authorization: Bearer your_token"
```

#### Example Response
```json
{
  "data": [
    "all",
    "credit-cards",
    "airlines",
    "hotels",
    "vouchers",
    "general"
  ],
  "status": 200,
  "message": "Hack categories fetched successfully"
}
```

### 6. GET /hacks/trending-tags - Get Trending Tags

Retrieve trending hack tags.

#### Example Request
```bash
curl -X GET "https://api.pointspalace.com/v1/hacks/trending-tags" \
  -H "Authorization: Bearer your_token"
```

#### Example Response
```json
{
  "data": [
    "5X Points",
    "Cashback",
    "Miles Transfer",
    "Prime Day",
    "Netflix Hack",
    "Flight Deals",
    "Credit Card Tricks",
    "Hotel Upgrades",
    "HDFC",
    "Axis Magnus",
    "Marriott",
    "Vistara"
  ],
  "status": 200,
  "message": "Trending tags fetched successfully"
}
```

### 7. POST /hacks - Create New Hack

Create a new hack entry.

#### Request Body
```json
{
  "title": "Your hack title",
  "content": "Detailed explanation of the hack",
  "category": "credit-cards",
  "author": "YourUsername",
  "tags": ["HDFC", "Cashback", "Utility"]
}
```

#### Example Request
```bash
curl -X POST "https://api.pointspalace.com/v1/hacks" \
  -H "Authorization: Bearer your_token" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Credit Card Hack",
    "content": "This is how you maximize rewards...",
    "category": "credit-cards",
    "author": "HackMaster",
    "tags": ["HDFC", "Rewards"]
  }'
```

#### Example Response
```json
{
  "data": {
    "id": "11",
    "title": "New Credit Card Hack",
    "content": "This is how you maximize rewards...",
    "author": "HackMaster",
    "category": "credit-cards",
    "likes": 0,
    "shares": 0,
    "timeAgo": "just now",
    "verified": false,
    "tags": ["HDFC", "Rewards"],
    "bookmarks": 0
  },
  "status": 201,
  "message": "Hack created successfully"
}
```

### 8. POST /hacks/{id}/like - Toggle Like Status

Like or unlike a hack.

#### Path Parameters
| Parameter | Type   | Required | Description |
|-----------|--------|----------|-------------|
| id        | string | Yes      | Hack ID     |

#### Example Request
```bash
curl -X POST "https://api.pointspalace.com/v1/hacks/1/like" \
  -H "Authorization: Bearer your_token"
```

#### Example Response
```json
{
  "data": {
    "likes": 235,
    "liked": true
  },
  "status": 200,
  "message": "Like status updated successfully"
}
```

### 9. POST /hacks/{id}/bookmark - Toggle Bookmark Status

Bookmark or unbookmark a hack.

#### Path Parameters
| Parameter | Type   | Required | Description |
|-----------|--------|----------|-------------|
| id        | string | Yes      | Hack ID     |

#### Example Request
```bash
curl -X POST "https://api.pointspalace.com/v1/hacks/1/bookmark" \
  -H "Authorization: Bearer your_token"
```

#### Example Response
```json
{
  "data": {
    "bookmarks": 90,
    "bookmarked": true
  },
  "status": 200,
  "message": "Bookmark status updated successfully"
}
```

### 10. POST /hacks/{id}/share - Share Hack

Increment the share count for a hack.

#### Path Parameters
| Parameter | Type   | Required | Description |
|-----------|--------|----------|-------------|
| id        | string | Yes      | Hack ID     |

#### Example Request
```bash
curl -X POST "https://api.pointspalace.com/v1/hacks/1/share" \
  -H "Authorization: Bearer your_token"
```

#### Example Response
```json
{
  "data": {
    "shares": 46
  },
  "status": 200,
  "message": "Hack shared successfully"
}
```

### 11. GET /hacks/search - Search Hacks

Search hacks by title, content, tags, or author.

#### Request Parameters
| Parameter | Type   | Required | Description           |
|-----------|--------|----------|-----------------------|
| q         | string | Yes      | Search query string   |

#### Example Request
```bash
curl -X GET "https://api.pointspalace.com/v1/hacks/search?q=HDFC%20cashback" \
  -H "Authorization: Bearer your_token"
```

#### Example Response
```json
{
  "data": [
    {
      "id": "1",
      "title": "Get 5X rewards on HDFC Infinia for utility payments",
      "content": "Use HDFC Bill Pay portal...",
      "tags": ["HDFC", "Infinia", "Utility", "5X Points", "Bill Pay"]
      // ... other hack properties
    }
  ],
  "status": 200,
  "message": "Search completed successfully"
}
```

### 12. GET /hacks/tags/{tag} - Get Hacks by Tag

Retrieve hacks filtered by a specific tag.

#### Path Parameters
| Parameter | Type   | Required | Description |
|-----------|--------|----------|-------------|
| tag       | string | Yes      | Tag name    |

#### Example Request
```bash
curl -X GET "https://api.pointspalace.com/v1/hacks/tags/HDFC" \
  -H "Authorization: Bearer your_token"
```

#### Example Response
```json
{
  "data": [
    {
      "id": "1",
      "title": "Get 5X rewards on HDFC Infinia for utility payments",
      "tags": ["HDFC", "Infinia", "Utility", "5X Points", "Bill Pay"]
      // ... other hack properties
    }
  ],
  "status": 200,
  "message": "Hacks by tag fetched successfully"
}
```

## Data Models

### Hack Model
```typescript
interface Hack {
  id: string;
  title: string;
  content: string;
  author: string;
  category: 'credit-cards' | 'airlines' | 'hotels' | 'vouchers' | 'general';
  likes: number;
  shares: number;
  timeAgo: string;
  verified: boolean;
  tags: string[];
  bookmarks?: number;
}
```

### NewHack Model (for creation)
```typescript
interface NewHack {
  title: string;
  content: string;
  category: Hack['category'];
  author: string;
  tags: string[];
}
```

### GetHacksParams Model
```typescript
interface GetHacksParams {
  category?: 'credit-cards' | 'airlines' | 'hotels' | 'vouchers' | 'general' | 'all';
  sortBy?: string;
  author?: string;
  verified?: boolean;
  tags?: string[];
  limit?: number;
  offset?: number;
}
```

## Database Schema

### hacks Table
```sql
CREATE TABLE hacks (
  id VARCHAR(36) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  author VARCHAR(100) NOT NULL,
  category ENUM('credit-cards', 'airlines', 'hotels', 'vouchers', 'general') NOT NULL,
  likes INT DEFAULT 0,
  shares INT DEFAULT 0,
  verified BOOLEAN DEFAULT FALSE,
  bookmarks INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_category (category),
  INDEX idx_author (author),
  INDEX idx_verified (verified),
  INDEX idx_created_at (created_at),
  INDEX idx_likes (likes),
  INDEX idx_shares (shares),
  INDEX idx_bookmarks (bookmarks),
  FULLTEXT(title, content)
);
```

### hack_tags Table
```sql
CREATE TABLE hack_tags (
  id INT AUTO_INCREMENT PRIMARY KEY,
  hack_id VARCHAR(36) NOT NULL,
  tag VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (hack_id) REFERENCES hacks(id) ON DELETE CASCADE,
  UNIQUE KEY unique_hack_tag (hack_id, tag),
  INDEX idx_tag (tag)
);
```

### user_hack_likes Table
```sql
CREATE TABLE user_hack_likes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  hack_id VARCHAR(36) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (hack_id) REFERENCES hacks(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_hack_like (user_id, hack_id),
  INDEX idx_user_id (user_id),
  INDEX idx_hack_id (hack_id)
);
```

### user_hack_bookmarks Table
```sql
CREATE TABLE user_hack_bookmarks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  hack_id VARCHAR(36) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (hack_id) REFERENCES hacks(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_hack_bookmark (user_id, hack_id),
  INDEX idx_user_id (user_id),
  INDEX idx_hack_id (hack_id)
);
```

### hack_shares Table
```sql
CREATE TABLE hack_shares (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id VARCHAR(36) NOT NULL,
  hack_id VARCHAR(36) NOT NULL,
  platform VARCHAR(50), -- 'twitter', 'facebook', 'whatsapp', etc.
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (hack_id) REFERENCES hacks(id) ON DELETE CASCADE,
  INDEX idx_user_id (user_id),
  INDEX idx_hack_id (hack_id),
  INDEX idx_platform (platform)
);
```

## React Hooks Usage

### Basic Hooks
```typescript
import { 
  useHacks, 
  useVerifiedHacks, 
  usePopularHacks, 
  useHackCategories,
  useTrendingTags,
  useCreateHack,
  useToggleHackLike,
  useToggleHackBookmark,
  useShareHack,
  useSearchHacks,
  useHacksByTag
} from '@/hooks/useSubscriptions';

// Get all hacks with filtering
const { hacks, loading, error, refetch } = useHacks({
  category: 'credit-cards',
  sortBy: 'popular'
});

// Get verified hacks only
const { verifiedHacks, loading } = useVerifiedHacks();

// Get popular hacks
const { popularHacks, loading } = usePopularHacks(10);

// Get categories and trending tags
const { categories } = useHackCategories();
const { trendingTags } = useTrendingTags();

// Interactive hooks
const { createHack, loading: creating } = useCreateHack();
const { toggleLike, loading: liking } = useToggleHackLike();
const { toggleBookmark, loading: bookmarking } = useToggleHackBookmark();
const { shareHack, loading: sharing } = useShareHack();

// Search functionality
const { searchResults, searchHacks, loading: searching } = useSearchHacks();
const { hacksByTag, loading } = useHacksByTag('HDFC');
```

### Component Example
```typescript
const HacksComponent = () => {
  const [category, setCategory] = useState('all');
  const { hacks, loading, error } = useHacks({ category });
  const { toggleLike } = useToggleHackLike();

  const handleLike = async (hackId: string) => {
    await toggleLike(hackId);
    // Handle UI updates
  };

  if (loading) return <div>Loading hacks...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {hacks.map(hack => (
        <div key={hack.id}>
          <h3>{hack.title}</h3>
          <p>{hack.content}</p>
          <button onClick={() => handleLike(hack.id)}>
            Like ({hack.likes})
          </button>
        </div>
      ))}
    </div>
  );
};
```

## Business Logic & Rules

### Hack Verification
- New hacks are created with `verified: false`
- Only admins/moderators can verify hacks
- Verified hacks get priority in default sorting
- Verified badge appears on UI for trusted content

### Engagement Metrics
- **Likes**: User appreciation for helpful hacks
- **Shares**: Virality metric (external sharing)
- **Bookmarks**: Save for later functionality
- **Views**: Track hack popularity (requires additional tracking)

### Content Moderation
- All hacks go through automated content filtering
- Flagging system for inappropriate content
- Community reporting mechanisms
- Admin review queue for reported content

### Tag Management
- Automatic tag extraction from content
- Tag normalization (case-insensitive, duplicate removal)
- Trending tags based on recent hack frequency
- Maximum 10 tags per hack

### Search & Discovery
- Full-text search on title and content
- Tag-based filtering
- Category-based browsing
- Personalized recommendations (future feature)

### Sorting Logic
- **Default**: Verified hacks first, then by likes
- **Recent**: Newest hacks first
- **Popular**: Most liked hacks first
- **Shares**: Most shared hacks first
- **Verified**: Verified status priority
- **Bookmarks**: Most bookmarked hacks first

## Security Considerations

### Input Validation
- Sanitize all user inputs (title, content, tags)
- XSS prevention in content display
- SQL injection protection
- Rate limiting on API endpoints

### Authentication & Authorization
- JWT token validation required
- User ownership validation for modifications
- Admin-only verification capabilities
- Audit logging for sensitive operations

### Data Privacy
- GDPR compliance for user data
- Right to deletion (cascade delete user content)
- Data anonymization for analytics
- Secure handling of personal information

## Error Codes

| Code | Description                    |
|------|--------------------------------|
| 200  | Success                        |
| 201  | Created successfully           |
| 400  | Bad request/Invalid parameters |
| 401  | Unauthorized                   |
| 403  | Forbidden                      |
| 404  | Hack not found                 |
| 409  | Conflict (duplicate action)    |
| 429  | Rate limit exceeded            |
| 500  | Internal server error          |

## Rate Limiting

| Endpoint | Limit | Window |
|----------|-------|--------|
| GET      | 1000  | 1 hour |
| POST     | 100   | 1 hour |
| Search   | 200   | 1 hour |
| Like     | 500   | 1 hour |

## Testing Examples

### cURL Testing
```bash
# Test getting all hacks
curl -X GET "https://api.pointspalace.com/v1/hacks" \
  -H "Authorization: Bearer test_token"

# Test getting hacks by category
curl -X GET "https://api.pointspalace.com/v1/hacks?category=credit-cards&sortBy=popular" \
  -H "Authorization: Bearer test_token"

# Test creating a hack
curl -X POST "https://api.pointspalace.com/v1/hacks" \
  -H "Authorization: Bearer test_token" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Hack",
    "content": "This is a test hack",
    "category": "credit-cards",
    "author": "TestUser",
    "tags": ["Test", "Demo"]
  }'

# Test liking a hack
curl -X POST "https://api.pointspalace.com/v1/hacks/1/like" \
  -H "Authorization: Bearer test_token"

# Test bookmarking a hack
curl -X POST "https://api.pointspalace.com/v1/hacks/1/bookmark" \
  -H "Authorization: Bearer test_token"

# Test sharing a hack
curl -X POST "https://api.pointspalace.com/v1/hacks/1/share" \
  -H "Authorization: Bearer test_token"

# Test search
curl -X GET "https://api.pointspalace.com/v1/hacks/search?q=HDFC" \
  -H "Authorization: Bearer test_token"

# Test getting hacks by tag
curl -X GET "https://api.pointspalace.com/v1/hacks/tags/HDFC" \
  -H "Authorization: Bearer test_token"

# Test getting verified hacks
curl -X GET "https://api.pointspalace.com/v1/hacks/verified" \
  -H "Authorization: Bearer test_token"

# Test getting popular hacks
curl -X GET "https://api.pointspalace.com/v1/hacks/popular?limit=5" \
  -H "Authorization: Bearer test_token"

# Test getting categories
curl -X GET "https://api.pointspalace.com/v1/hacks/categories" \
  -H "Authorization: Bearer test_token"

# Test getting trending tags
curl -X GET "https://api.pointspalace.com/v1/hacks/trending-tags" \
  -H "Authorization: Bearer test_token"
```

## Production Migration

### From Demo to Production
1. **Replace mock API calls** with actual HTTP requests using fetch/axios
2. **Implement proper authentication flow** with JWT tokens
3. **Add error boundary components** for better error handling
4. **Set up monitoring and analytics** (Google Analytics, Mixpanel)
5. **Configure caching strategies** (React Query, SWR)
6. **Implement offline functionality** with service workers
7. **Add push notifications** for new hacks and trending content
8. **Set up automated content moderation** using AI/ML services

### Performance Optimization
- **Implement pagination** for large datasets (virtual scrolling)
- **Add caching layer** (Redis) for frequently accessed data
- **Optimize database queries** with proper indexes and query optimization
- **Use CDN** for image assets and static content
- **Implement lazy loading** for hack content and images
- **Add infinite scroll** for better UX instead of traditional pagination
- **Optimize bundle size** with code splitting and tree shaking

### Monitoring & Analytics
- **Track user engagement metrics** (likes, shares, bookmarks, time spent)
- **Monitor API performance** (response times, error rates)
- **Set up error reporting** (Sentry, Bugsnag)
- **Implement A/B testing** for features (conversion rates, engagement)
- **Analytics for hack popularity trends** and user behavior
- **User behavior tracking** (with proper consent management)
- **Real-time monitoring** with dashboards (Grafana, DataDog)

### Additional Features for Production
- **Real-time notifications** when hacks are liked/shared
- **User reputation system** based on hack quality and engagement
- **Content recommendation engine** using collaborative filtering
- **Social sharing integration** (Twitter, Facebook, WhatsApp)
- **Email newsletters** with trending hacks
- **Mobile app** with push notifications
- **Admin dashboard** for content moderation and analytics

This comprehensive documentation provides everything needed to implement and maintain the Hacks API system, from development through production deployment.