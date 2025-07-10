# PointsPalace Discussion Forum API Documentation

Developer-focused API documentation for the Discussion Forum platform.

## Overview

This API provides endpoints for managing community discussions across various categories like Credit Cards, Travel, Subscriptions, and Vouchers. All endpoints return JSON responses with consistent structure.

**Base URL:** `https://api.pointspalace.in/v1` (Demo: Mock API)  
**Authentication:** Bearer Token (Future implementation)

## Data Models

### Discussion Object

```typescript
interface Discussion {
  id: string;                          // Unique identifier
  title: string;                       // Discussion title
  author: string;                      // Author username
  category: 'Credit Cards' | 'Travel' | 'Subscriptions' | 'Vouchers' | 'General'; // Discussion category
  replies: number;                     // Number of replies
  likes: number;                       // Number of likes
  timeAgo: string;                     // Time since posted (e.g., "2h ago")
  isPinned: boolean;                   // Admin pinned status
  lastReply: string;                   // Last reply info
  content?: string;                    // Discussion content
  tags?: string[];                     // Associated tags
}
```

### NewDiscussion Object

```typescript
interface NewDiscussion {
  title: string;                       // Discussion title
  content: string;                     // Discussion content
  category: Discussion['category'];    // Discussion category
  author: string;                      // Author username
  tags?: string[];                     // Optional tags
}
```

### API Response Wrapper

```typescript
interface ApiResponse<T> {
  data: T;                            // Response payload
  status: number;                     // HTTP status code
  message: string;                    // Response message
}
```

## Discussion API Endpoints

### 1. Get Discussions

**Endpoint:** `GET /discussions`

**Description:** Retrieve all discussions with optional filtering and sorting.

**Query Parameters:**
| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `category` | string | No | Filter by category | `Credit Cards`, `Travel`, `All` |
| `sortBy` | string | No | Sort field | `recent`, `popular`, `replies`, `pinned` |
| `author` | string | No | Filter by author name | `CreditExpert` |
| `isPinned` | boolean | No | Filter by pinned status | `true`, `false` |
| `limit` | number | No | Max results per page | `10` |
| `offset` | number | No | Pagination offset | `0` |

**Request Example:**
```http
GET /discussions?category=Credit%20Cards&sortBy=popular&limit=10
```

**Response Example:**
```json
{
  "data": [
    {
      "id": "1",
      "title": "Best credit card for reward points in 2024?",
      "author": "CreditExpert",
      "category": "Credit Cards",
      "replies": 23,
      "likes": 45,
      "timeAgo": "2h ago",
      "isPinned": true,
      "lastReply": "Just now by RewardMaster",
      "content": "Looking for recommendations on the best credit cards for maximizing reward points this year.",
      "tags": ["credit-cards", "rewards", "2024"]
    }
  ],
  "status": 200,
  "message": "Discussions fetched successfully"
}
```

### 2. Get Discussion by ID

**Endpoint:** `GET /discussions/{id}`

**Description:** Retrieve a specific discussion by its ID.

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Discussion ID |

**Request Example:**
```http
GET /discussions/1
```

**Response Example:**
```json
{
  "data": {
    "id": "1",
    "title": "Best credit card for reward points in 2024?",
    "author": "CreditExpert",
    "category": "Credit Cards",
    "replies": 23,
    "likes": 45,
    "timeAgo": "2h ago",
    "isPinned": true,
    "lastReply": "Just now by RewardMaster",
    "content": "Looking for recommendations on the best credit cards for maximizing reward points this year.",
    "tags": ["credit-cards", "rewards", "2024"]
  },
  "status": 200,
  "message": "Discussion found"
}
```

### 3. Get Pinned Discussions

**Endpoint:** `GET /discussions/pinned`

**Description:** Retrieve only pinned (admin-highlighted) discussions.

**Request Example:**
```http
GET /discussions/pinned
```

**Response Example:**
```json
{
  "data": [
    {
      "id": "1",
      "title": "Best credit card for reward points in 2024?",
      "author": "CreditExpert",
      "category": "Credit Cards",
      "replies": 23,
      "likes": 45,
      "timeAgo": "2h ago",
      "isPinned": true,
      "lastReply": "Just now by RewardMaster"
    }
  ],
  "status": 200,
  "message": "Pinned discussions fetched successfully"
}
```

### 4. Get Popular Discussions

**Endpoint:** `GET /discussions/popular`

**Description:** Retrieve most liked discussions.

**Query Parameters:**
| Parameter | Type | Required | Description | Default |
|-----------|------|----------|-------------|---------|
| `limit` | number | No | Number of results | `5` |

**Request Example:**
```http
GET /discussions/popular?limit=3
```

**Response Example:**
```json
{
  "data": [
    {
      "id": "3",
      "title": "Netflix family plan sharing - is it worth it?",
      "author": "StreamingSaver",
      "category": "Subscriptions",
      "replies": 41,
      "likes": 67,
      "timeAgo": "1d ago",
      "isPinned": false,
      "lastReply": "2h ago by BingeWatcher"
    }
  ],
  "status": 200,
  "message": "Popular discussions fetched successfully"
}
```

### 5. Get Discussion Categories

**Endpoint:** `GET /discussions/categories`

**Description:** Retrieve all available discussion categories.

**Request Example:**
```http
GET /discussions/categories
```

**Response Example:**
```json
{
  "data": [
    "All",
    "Credit Cards", 
    "Travel",
    "Subscriptions",
    "Vouchers",
    "General"
  ],
  "status": 200,
  "message": "Discussion categories fetched successfully"
}
```

### 6. Create Discussion

**Endpoint:** `POST /discussions`

**Description:** Create a new discussion topic.

**Request Body:**
```json
{
  "title": "New Discussion Topic",
  "content": "Discussion content goes here...",
  "category": "Credit Cards",
  "author": "username",
  "tags": ["optional", "tags"]
}
```

**Request Example:**
```http
POST /discussions
Content-Type: application/json

{
  "title": "ICICI Amazon Pay vs HDFC Regalia comparison",
  "content": "Looking for a detailed comparison between these two popular cards for online shopping.",
  "category": "Credit Cards",
  "author": "CardComparison",
  "tags": ["icici", "hdfc", "comparison"]
}
```

**Response Example:**
```json
{
  "data": {
    "id": "9",
    "title": "ICICI Amazon Pay vs HDFC Regalia comparison",
    "content": "Looking for a detailed comparison between these two popular cards for online shopping.",
    "author": "CardComparison",
    "category": "Credit Cards",
    "replies": 0,
    "likes": 0,
    "timeAgo": "just now",
    "isPinned": false,
    "lastReply": "No replies yet",
    "tags": ["icici", "hdfc", "comparison"]
  },
  "status": 201,
  "message": "Discussion created successfully"
}
```

### 7. Toggle Like

**Endpoint:** `POST /discussions/{id}/like`

**Description:** Like or unlike a discussion.

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Discussion ID |

**Request Example:**
```http
POST /discussions/1/like
```

**Response Example:**
```json
{
  "data": {
    "likes": 46,
    "liked": true
  },
  "status": 200,
  "message": "Like status updated successfully"
}
```

### 8. Search Discussions

**Endpoint:** `GET /discussions/search`

**Description:** Search discussions by title, content, or tags.

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `q` | string | Yes | Search query |

**Request Example:**
```http
GET /discussions/search?q=netflix
```

**Response Example:**
```json
{
  "data": [
    {
      "id": "3",
      "title": "Netflix family plan sharing - is it worth it?",
      "author": "StreamingSaver",
      "category": "Subscriptions",
      "replies": 41,
      "likes": 67,
      "timeAgo": "1d ago",
      "isPinned": false,
      "lastReply": "2h ago by BingeWatcher",
      "tags": ["netflix", "family-plan", "streaming"]
    }
  ],
  "status": 200,
  "message": "Search completed successfully"
}
```

## Error Handling

All endpoints follow consistent error response structure:

```json
{
  "data": null,
  "status": 404,
  "message": "Discussion not found"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `201` - Created (for new discussions)
- `404` - Resource not found
- `400` - Bad request (validation errors)
- `401` - Unauthorized
- `403` - Forbidden
- `500` - Internal server error

## Frontend Integration

### React Hooks Implementation

The frontend uses custom React hooks for seamless API integration:

```typescript
import { useDiscussions, useCreateDiscussion } from '../hooks/useSubscriptions';

// Basic Discussion List
const DiscussionList = () => {
  const { discussions, loading, error, refetch } = useDiscussions({
    category: 'Credit Cards',
    sortBy: 'popular'
  });

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} onRetry={refetch} />;
  
  return (
    <div>
      {discussions.map(discussion => (
        <DiscussionCard key={discussion.id} discussion={discussion} />
      ))}
    </div>
  );
};

// Create New Discussion
const CreateDiscussion = () => {
  const { createDiscussion, loading, error } = useCreateDiscussion();

  const handleSubmit = async (data: NewDiscussion) => {
    const result = await createDiscussion(data);
    if (result) {
      console.log('Discussion created:', result);
    }
  };

  return (
    <DiscussionForm onSubmit={handleSubmit} loading={loading} error={error} />
  );
};
```

### Available React Hooks

| Hook | Purpose | Parameters | Returns |
|------|---------|------------|---------|
| `useDiscussions()` | Fetch discussions list | `GetDiscussionsParams` | `{discussions, loading, error, refetch}` |
| `usePinnedDiscussions()` | Fetch pinned discussions | None | `{pinnedDiscussions, loading, error}` |
| `usePopularDiscussions()` | Fetch popular discussions | `limit?: number` | `{popularDiscussions, loading, error}` |
| `useDiscussionCategories()` | Fetch categories | None | `{categories, loading, error}` |
| `useCreateDiscussion()` | Create new discussion | None | `{createDiscussion, loading, error}` |
| `useToggleLike()` | Like/unlike discussion | None | `{toggleLike, loading, error}` |
| `useSearchDiscussions()` | Search discussions | None | `{searchResults, searchDiscussions, loading, error}` |

### API Service Layer

Direct API calls (used internally by hooks):

```typescript
import { discussionApi } from '../lib/api';

// Get discussions with filtering
const fetchDiscussions = async () => {
  try {
    const response = await discussionApi.getDiscussions({
      category: 'Credit Cards',
      sortBy: 'popular',
      limit: 10
    });
    
    if (response.status === 200) {
      console.log('Discussions:', response.data);
    }
  } catch (error) {
    console.error('API Error:', error);
  }
};

// Create new discussion
const createNewDiscussion = async () => {
  try {
    const response = await discussionApi.createDiscussion({
      title: 'My Discussion',
      content: 'Discussion content',
      category: 'General',
      author: 'username'
    });
    
    if (response.status === 201) {
      console.log('Created:', response.data);
    }
  } catch (error) {
    console.error('API Error:', error);
  }
};

// Search discussions
const searchDiscussions = async (query: string) => {
  try {
    const response = await discussionApi.searchDiscussions(query);
    if (response.status === 200) {
      console.log('Search results:', response.data);
    }
  } catch (error) {
    console.error('API Error:', error);
  }
};
```

## Backend Implementation Requirements

### Database Schema (Recommended)

```sql
-- Discussions table
CREATE TABLE discussions (
  id VARCHAR(50) PRIMARY KEY,
  title VARCHAR(500) NOT NULL,
  content TEXT NOT NULL,
  author VARCHAR(255) NOT NULL,
  category ENUM('Credit Cards', 'Travel', 'Subscriptions', 'Vouchers', 'General') NOT NULL,
  replies INTEGER DEFAULT 0,
  likes INTEGER DEFAULT 0,
  time_ago VARCHAR(50) NOT NULL,
  is_pinned BOOLEAN DEFAULT FALSE,
  last_reply VARCHAR(500),
  tags JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category (category),
  INDEX idx_author (author),
  INDEX idx_pinned (is_pinned),
  INDEX idx_likes (likes),
  INDEX idx_created (created_at),
  FULLTEXT idx_search (title, content)
);

-- Discussion likes table (for tracking user likes)
CREATE TABLE discussion_likes (
  id SERIAL PRIMARY KEY,
  discussion_id VARCHAR(50) NOT NULL,
  user_id VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (discussion_id) REFERENCES discussions(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_discussion (user_id, discussion_id),
  INDEX idx_discussion (discussion_id),
  INDEX idx_user (user_id)
);

-- Discussion replies table
CREATE TABLE discussion_replies (
  id SERIAL PRIMARY KEY,
  discussion_id VARCHAR(50) NOT NULL,
  author VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  likes INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (discussion_id) REFERENCES discussions(id) ON DELETE CASCADE,
  INDEX idx_discussion (discussion_id),
  INDEX idx_author (author),
  INDEX idx_created (created_at)
);
```

### Expected Backend Response Headers

```http
Content-Type: application/json
Access-Control-Allow-Origin: *
Cache-Control: no-cache
X-Total-Count: 150    // Total discussions count
X-Page-Count: 15      // Total pages
X-Current-Page: 1     // Current page number
```

### Pagination Implementation

Backend should support pagination via query parameters:

```http
GET /discussions?limit=10&offset=20
```

Response should include metadata:

```json
{
  "data": [...],
  "status": 200,
  "message": "Success",
  "meta": {
    "total": 150,
    "limit": 10,
    "offset": 20,
    "hasNext": true,
    "hasPrev": true,
    "currentPage": 3,
    "totalPages": 15
  }
}
```

## Business Logic

### Discussion Ranking Algorithm

```typescript
// Calculate discussion score for ranking
const calculateDiscussionScore = (discussion: Discussion) => {
  const ageInHours = getAgeInHours(discussion.timeAgo);
  const likesWeight = 2;
  const repliesWeight = 1.5;
  const ageDecay = 0.1;
  
  return (discussion.likes * likesWeight + discussion.replies * repliesWeight) / Math.pow(ageInHours + 1, ageDecay);
};

// Sort by trending (combination of recent activity and engagement)
const sortByTrending = (discussions: Discussion[]) => {
  return discussions.sort((a, b) => calculateDiscussionScore(b) - calculateDiscussionScore(a));
};

// Filter spam or inappropriate content
const moderateDiscussion = (discussion: Discussion) => {
  const spamKeywords = ['spam', 'advertisement', 'buy now'];
  const hasSpam = spamKeywords.some(keyword => 
    discussion.title.toLowerCase().includes(keyword) ||
    discussion.content?.toLowerCase().includes(keyword)
  );
  
  return !hasSpam;
};
```

### Real-time Features (WebSocket)

```typescript
// WebSocket events for real-time updates
interface DiscussionEvent {
  type: 'NEW_DISCUSSION' | 'NEW_REPLY' | 'LIKE_UPDATE' | 'PIN_UPDATE';
  discussionId: string;
  data: any;
}

// Client-side WebSocket handler
const handleDiscussionEvent = (event: DiscussionEvent) => {
  switch (event.type) {
    case 'NEW_DISCUSSION':
      // Update discussions list
      break;
    case 'NEW_REPLY':
      // Update reply count
      break;
    case 'LIKE_UPDATE':
      // Update like count
      break;
    case 'PIN_UPDATE':
      // Update pinned status
      break;
  }
};
```

## Security Considerations

1. **Content Moderation**: Implement automated and manual content moderation
2. **Rate Limiting**: Limit discussion creation (e.g., 5 per hour per user)
3. **Authentication**: Verify user identity before allowing posts
4. **Spam Prevention**: Implement CAPTCHA and content analysis
5. **User Permissions**: Different permissions for regular users vs moderators

## Testing

### API Testing with cURL

```bash
# Get all discussions
curl -X GET "https://api.pointspalace.in/v1/discussions"

# Get discussions by category
curl -X GET "https://api.pointspalace.in/v1/discussions?category=Credit%20Cards"

# Get popular discussions
curl -X GET "https://api.pointspalace.in/v1/discussions/popular?limit=5"

# Create new discussion
curl -X POST "https://api.pointspalace.in/v1/discussions" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "title": "Test Discussion",
    "content": "Test content",
    "category": "General",
    "author": "testuser"
  }'

# Like a discussion
curl -X POST "https://api.pointspalace.in/v1/discussions/1/like" \
  -H "Authorization: Bearer TOKEN"

# Search discussions
curl -X GET "https://api.pointspalace.in/v1/discussions/search?q=credit%20card"
```

### Sample Test Cases

```javascript
// Test discussion creation
describe('Discussion API', () => {
  test('should create discussion successfully', async () => {
    const newDiscussion = {
      title: 'Test Discussion',
      content: 'Test content',
      category: 'General',
      author: 'testuser'
    };
    
    const response = await discussionApi.createDiscussion(newDiscussion);
    expect(response.status).toBe(201);
    expect(response.data.title).toBe(newDiscussion.title);
  });

  test('should filter by category correctly', async () => {
    const response = await discussionApi.getDiscussions({ category: 'Credit Cards' });
    expect(response.status).toBe(200);
    expect(response.data.every(d => d.category === 'Credit Cards')).toBe(true);
  });

  test('should search discussions correctly', async () => {
    const response = await discussionApi.searchDiscussions('netflix');
    expect(response.status).toBe(200);
    expect(response.data.every(d => 
      d.title.toLowerCase().includes('netflix') ||
      d.content?.toLowerCase().includes('netflix')
    )).toBe(true);
  });
});
```

## Demo vs Production

### Current Demo Implementation
- Mock data from `src/demo/discussions.ts`
- Simulated 500ms API delay
- Client-side filtering and sorting
- Mock like functionality
- No authentication required

### Production Requirements
- Replace mock service with real HTTP client (axios/fetch)
- Implement authentication (JWT/OAuth)
- Add request/response interceptors
- Real database persistence
- WebSocket for real-time updates
- Content moderation system
- User permission management
- Analytics and reporting

### Migration Path

1. **Update API Base URL:**
```typescript
// In src/lib/api.ts
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://api.pointspalace.in/v1';
```

2. **Replace Mock Calls:**
```typescript
// Replace this:
const data = discussionData.filter(...);

// With this:
const response = await fetch(`${API_BASE_URL}/discussions`);
const data = await response.json();
```

3. **Add Authentication:**
```typescript
const headers = {
  'Authorization': `Bearer ${getAuthToken()}`,
  'Content-Type': 'application/json'
};
```

4. **Implement Real-time Updates:**
```typescript
// WebSocket connection for live updates
const ws = new WebSocket(`wss://api.pointspalace.in/v1/discussions/live`);
ws.onmessage = (event) => {
  const update = JSON.parse(event.data);
  handleDiscussionUpdate(update);
};
```

## Community Guidelines

### Discussion Categories & Examples

| Category | Description | Example Topics |
|----------|-------------|----------------|
| **Credit Cards** | Credit card rewards, comparisons, tips | "HDFC vs Axis Magnus comparison", "Best cashback cards 2024" |
| **Travel** | Flight miles, hotel points, travel hacks | "Vistara points redemption tips", "Best travel credit cards" |
| **Subscriptions** | Streaming, software, service subscriptions | "Netflix vs Prime Video value", "Spotify family plan sharing" |
| **Vouchers** | Gift cards, vouchers, deals discussion | "Amazon voucher rates", "Flipkart gift card deals" |
| **General** | Platform-related, general money-saving tips | "Platform updates", "General savings strategies" |

### Content Moderation Rules

1. **No Spam**: No repetitive or promotional content
2. **Stay On Topic**: Keep discussions relevant to the category
3. **Be Respectful**: No personal attacks or offensive language
4. **No Illegal Content**: No discussion of illegal activities
5. **Provide Value**: Share genuine experiences and helpful information 