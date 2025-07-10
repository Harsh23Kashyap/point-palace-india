# Marketplace API Documentation

## Overview

The Marketplace API provides a comprehensive system for managing marketplace items, enabling users to browse, search, and interact with various products and services including credit card points, vouchers, airline miles, subscriptions, and hotel points.

## Base Configuration

```typescript
const BASE_URL = 'https://api.pointspalace.com/v1';
const API_TIMEOUT = 10000; // 10 seconds
```

## Authentication

All API requests require authentication via JWT tokens:

```typescript
headers: {
  'Authorization': `Bearer ${token}`,
  'Content-Type': 'application/json'
}
```

## Data Models

### MarketplaceItem

```typescript
interface MarketplaceItem {
  id: string;
  type: 'credit-card' | 'voucher' | 'airline' | 'subscription' | 'hotel' | 'general';
  title: string;
  description?: string;
  points: number;
  price: number;
  originalValue: number;
  seller: string;
  sellerRating: number;
  timeLeft: string;
  icon: string;
  category?: string;
  verified: boolean;
  tags: string[];
  images?: string[];
  condition?: 'new' | 'like-new' | 'good' | 'fair';
  expiryDate?: string;
  location?: string;
  views?: number;
  favorites?: number;
}
```

### NewMarketplaceItem

```typescript
interface NewMarketplaceItem {
  type: MarketplaceItem['type'];
  title: string;
  description?: string;
  points: number;
  price: number;
  originalValue: number;
  seller: string;
  timeLeft: string;
  category?: string;
  tags: string[];
  images?: string[];
  condition?: MarketplaceItem['condition'];
  expiryDate?: string;
  location?: string;
}
```

### GetMarketplaceItemsParams

```typescript
interface GetMarketplaceItemsParams {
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
```

### ApiResponse

```typescript
interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
}
```

## API Endpoints

### 1. Get Marketplace Items

**Endpoint:** `GET /marketplace/items`

**Description:** Retrieve marketplace items with optional filtering and sorting.

**Query Parameters:**
- `type` (optional): Filter by item type
- `category` (optional): Filter by category
- `sortBy` (optional): Sort criteria (trending, price-low, price-high, rating, discount, views, favorites, recent)
- `seller` (optional): Filter by seller name
- `verified` (optional): Filter by verification status
- `priceMin` (optional): Minimum price filter
- `priceMax` (optional): Maximum price filter
- `condition` (optional): Filter by item condition
- `location` (optional): Filter by location
- `tags` (optional): Filter by tags (comma-separated)
- `limit` (optional): Number of items per page (default: 50)
- `offset` (optional): Number of items to skip (default: 0)

**Request Example:**
```typescript
const response = await marketplaceApi.getMarketplaceItems({
  type: 'credit-card',
  sortBy: 'price-low',
  verified: true,
  limit: 20
});
```

**Response Example:**
```json
{
  "data": [
    {
      "id": "1",
      "type": "credit-card",
      "title": "HDFC Regalia Points",
      "description": "Premium reward points from HDFC Regalia Credit Card.",
      "points": 50000,
      "price": 15000,
      "originalValue": 17500,
      "seller": "Arjun K.",
      "sellerRating": 4.9,
      "timeLeft": "2 hours",
      "icon": "💳",
      "category": "banking",
      "verified": true,
      "tags": ["HDFC", "Regalia", "Premium"],
      "condition": "new",
      "location": "Mumbai",
      "views": 245,
      "favorites": 18
    }
  ],
  "status": 200,
  "message": "Marketplace items fetched successfully"
}
```

### 2. Get Marketplace Item by ID

**Endpoint:** `GET /marketplace/items/{id}`

**Description:** Retrieve a specific marketplace item by its ID.

**Request Example:**
```typescript
const response = await marketplaceApi.getMarketplaceItemById("1");
```

**Response Example:**
```json
{
  "data": {
    "id": "1",
    "type": "credit-card",
    "title": "HDFC Regalia Points",
    "description": "Premium reward points from HDFC Regalia Credit Card.",
    "points": 50000,
    "price": 15000,
    "originalValue": 17500,
    "seller": "Arjun K.",
    "sellerRating": 4.9,
    "timeLeft": "2 hours",
    "icon": "💳",
    "category": "banking",
    "verified": true,
    "tags": ["HDFC", "Regalia", "Premium"],
    "condition": "new",
    "location": "Mumbai",
    "views": 245,
    "favorites": 18
  },
  "status": 200,
  "message": "Marketplace item found"
}
```

### 3. Get Featured Marketplace Items

**Endpoint:** `GET /marketplace/items/featured`

**Description:** Retrieve featured marketplace items (verified and highly rated).

**Query Parameters:**
- `limit` (optional): Number of featured items (default: 6)

**Request Example:**
```typescript
const response = await marketplaceApi.getFeaturedMarketplaceItems(8);
```

### 4. Get Marketplace Types

**Endpoint:** `GET /marketplace/types`

**Description:** Retrieve all available marketplace item types.

**Request Example:**
```typescript
const response = await marketplaceApi.getMarketplaceTypes();
```

**Response Example:**
```json
{
  "data": [
    "all",
    "credit-card",
    "voucher", 
    "airline",
    "subscription",
    "hotel",
    "general"
  ],
  "status": 200,
  "message": "Marketplace types fetched successfully"
}
```

### 5. Get Marketplace Categories

**Endpoint:** `GET /marketplace/categories`

**Description:** Retrieve all available marketplace categories.

**Request Example:**
```typescript
const response = await marketplaceApi.getMarketplaceCategories();
```

**Response Example:**
```json
{
  "data": [
    "all",
    "banking",
    "shopping",
    "travel",
    "entertainment",
    "hospitality",
    "food",
    "general"
  ],
  "status": 200,
  "message": "Marketplace categories fetched successfully"
}
```

### 6. Get Popular Search Terms

**Endpoint:** `GET /marketplace/search/popular`

**Description:** Retrieve popular search terms for marketplace items.

**Request Example:**
```typescript
const response = await marketplaceApi.getPopularSearchTerms();
```

**Response Example:**
```json
{
  "data": [
    "HDFC Points",
    "Amazon Gift Card", 
    "Vistara",
    "Netflix",
    "Marriott",
    "Flipkart",
    "Credit Card Points",
    "Airline Miles",
    "Hotel Points",
    "Vouchers"
  ],
  "status": 200,
  "message": "Popular search terms fetched successfully"
}
```

### 7. Create Marketplace Item

**Endpoint:** `POST /marketplace/items`

**Description:** Create a new marketplace item listing.

**Request Body:**
```json
{
  "type": "voucher",
  "title": "Amazon Gift Card",
  "description": "Digital Amazon gift card with instant delivery.",
  "points": 0,
  "price": 950,
  "originalValue": 1000,
  "seller": "Priya M.",
  "timeLeft": "5 hours",
  "category": "shopping",
  "tags": ["Amazon", "Gift Card", "Digital"],
  "condition": "new",
  "location": "Delhi"
}
```

**Request Example:**
```typescript
const newItem: NewMarketplaceItem = {
  type: 'voucher',
  title: 'Amazon Gift Card',
  price: 950,
  originalValue: 1000,
  seller: 'Priya M.',
  timeLeft: '5 hours',
  tags: ['Amazon', 'Gift Card']
};

const response = await marketplaceApi.createMarketplaceItem(newItem);
```

**Response Example:**
```json
{
  "data": {
    "id": "13",
    "type": "voucher",
    "title": "Amazon Gift Card",
    "points": 0,
    "price": 950,
    "originalValue": 1000,
    "seller": "Priya M.",
    "sellerRating": 4.0,
    "timeLeft": "5 hours",
    "icon": "🛒",
    "verified": false,
    "views": 0,
    "favorites": 0
  },
  "status": 201,
  "message": "Marketplace item created successfully"
}
```

### 8. Toggle Favorite

**Endpoint:** `POST /marketplace/items/{id}/favorite`

**Description:** Toggle favorite status for a marketplace item.

**Request Example:**
```typescript
const response = await marketplaceApi.toggleFavorite("1");
```

**Response Example:**
```json
{
  "data": {
    "favorites": 19,
    "favorited": true
  },
  "status": 200,
  "message": "Favorite status updated successfully"
}
```

### 9. Increment Views

**Endpoint:** `POST /marketplace/items/{id}/views`

**Description:** Increment view count for a marketplace item.

**Request Example:**
```typescript
const response = await marketplaceApi.incrementViews("1");
```

**Response Example:**
```json
{
  "data": {
    "views": 246
  },
  "status": 200,
  "message": "View count updated successfully"
}
```

### 10. Search Marketplace Items

**Endpoint:** `GET /marketplace/search`

**Description:** Search marketplace items by query string.

**Query Parameters:**
- `q`: Search query string

**Request Example:**
```typescript
const response = await marketplaceApi.searchMarketplaceItems("HDFC points");
```

**Response Example:**
```json
{
  "data": [
    {
      "id": "1",
      "type": "credit-card",
      "title": "HDFC Regalia Points",
      "points": 50000,
      "price": 15000,
      "originalValue": 17500,
      "seller": "Arjun K.",
      "sellerRating": 4.9,
      "timeLeft": "2 hours",
      "verified": true
    }
  ],
  "status": 200,
  "message": "Search completed successfully"
}
```

### 11. Get Items by Seller

**Endpoint:** `GET /marketplace/sellers/{seller}/items`

**Description:** Retrieve items by a specific seller.

**Request Example:**
```typescript
const response = await marketplaceApi.getItemsBySeller("Arjun K.");
```

### 12. Get Items by Location

**Endpoint:** `GET /marketplace/locations/{location}/items`

**Description:** Retrieve items by location.

**Request Example:**
```typescript
const response = await marketplaceApi.getItemsByLocation("Mumbai");
```

### 13. Get Trending Items

**Endpoint:** `GET /marketplace/items/trending`

**Description:** Retrieve trending marketplace items.

**Query Parameters:**
- `limit` (optional): Number of trending items (default: 10)

**Request Example:**
```typescript
const response = await marketplaceApi.getTrendingItems(15);
```

### 14. Get Price Range Statistics

**Endpoint:** `GET /marketplace/stats/prices`

**Description:** Retrieve price range statistics for marketplace items.

**Request Example:**
```typescript
const response = await marketplaceApi.getPriceRangeStats();
```

**Response Example:**
```json
{
  "data": {
    "min": 475,
    "max": 35000,
    "avg": 12458
  },
  "status": 200,
  "message": "Price range statistics fetched successfully"
}
```

## React Hooks Usage

### useMarketplaceItems

```typescript
import { useMarketplaceItems } from '../hooks/useSubscriptions';

const MarketplaceComponent = () => {
  const { items, loading, error, refetch } = useMarketplaceItems({
    type: 'credit-card',
    sortBy: 'price-low',
    verified: true
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {items.map(item => (
        <div key={item.id}>{item.title}</div>
      ))}
    </div>
  );
};
```

### useSearchMarketplaceItems

```typescript
import { useSearchMarketplaceItems } from '../hooks/useSubscriptions';

const SearchComponent = () => {
  const { searchResults, searchItems, loading } = useSearchMarketplaceItems();

  const handleSearch = (query: string) => {
    searchItems(query);
  };

  return (
    <div>
      <input onChange={(e) => handleSearch(e.target.value)} />
      {loading ? <div>Searching...</div> : (
        <div>
          {searchResults.map(item => (
            <div key={item.id}>{item.title}</div>
          ))}
        </div>
      )}
    </div>
  );
};
```

### useToggleMarketplaceFavorite

```typescript
import { useToggleMarketplaceFavorite } from '../hooks/useSubscriptions';

const FavoriteButton = ({ itemId }: { itemId: string }) => {
  const { toggleFavorite, loading } = useToggleMarketplaceFavorite();

  const handleToggle = async () => {
    const result = await toggleFavorite(itemId);
    if (result) {
      console.log(`Item ${result.favorited ? 'added to' : 'removed from'} favorites`);
    }
  };

  return (
    <button onClick={handleToggle} disabled={loading}>
      {loading ? 'Processing...' : 'Toggle Favorite'}
    </button>
  );
};
```

## Database Schema

### marketplace_items

```sql
CREATE TABLE marketplace_items (
  id SERIAL PRIMARY KEY,
  type VARCHAR(20) NOT NULL CHECK (type IN ('credit-card', 'voucher', 'airline', 'subscription', 'hotel', 'general')),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  points INTEGER DEFAULT 0,
  price DECIMAL(10,2) NOT NULL,
  original_value DECIMAL(10,2) NOT NULL,
  seller_id INTEGER NOT NULL REFERENCES users(id),
  seller_name VARCHAR(100) NOT NULL,
  seller_rating DECIMAL(3,2) DEFAULT 4.0,
  time_left VARCHAR(50),
  icon VARCHAR(10),
  category VARCHAR(50),
  verified BOOLEAN DEFAULT FALSE,
  condition VARCHAR(20) DEFAULT 'new' CHECK (condition IN ('new', 'like-new', 'good', 'fair')),
  expiry_date DATE,
  location VARCHAR(100),
  views INTEGER DEFAULT 0,
  favorites INTEGER DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP NULL,
  
  INDEX idx_type (type),
  INDEX idx_category (category),
  INDEX idx_seller_id (seller_id),
  INDEX idx_verified (verified),
  INDEX idx_price (price),
  INDEX idx_location (location),
  INDEX idx_created_at (created_at),
  FULLTEXT INDEX idx_search (title, description)
);
```

### marketplace_item_tags

```sql
CREATE TABLE marketplace_item_tags (
  id SERIAL PRIMARY KEY,
  item_id INTEGER NOT NULL REFERENCES marketplace_items(id) ON DELETE CASCADE,
  tag VARCHAR(50) NOT NULL,
  
  UNIQUE KEY unique_item_tag (item_id, tag),
  INDEX idx_tag (tag)
);
```

### marketplace_item_images

```sql
CREATE TABLE marketplace_item_images (
  id SERIAL PRIMARY KEY,
  item_id INTEGER NOT NULL REFERENCES marketplace_items(id) ON DELETE CASCADE,
  image_url VARCHAR(500) NOT NULL,
  display_order INTEGER DEFAULT 0,
  
  INDEX idx_item_id (item_id)
);
```

### user_marketplace_favorites

```sql
CREATE TABLE user_marketplace_favorites (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  item_id INTEGER NOT NULL REFERENCES marketplace_items(id) ON DELETE CASCADE,
  favorited_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  UNIQUE KEY unique_user_item (user_id, item_id),
  INDEX idx_user_id (user_id),
  INDEX idx_item_id (item_id)
);
```

### marketplace_item_views

```sql
CREATE TABLE marketplace_item_views (
  id SERIAL PRIMARY KEY,
  item_id INTEGER NOT NULL REFERENCES marketplace_items(id) ON DELETE CASCADE,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  ip_address VARCHAR(45),
  user_agent TEXT,
  viewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_item_id (item_id),
  INDEX idx_user_id (user_id),
  INDEX idx_viewed_at (viewed_at)
);
```

## Business Logic

### Trending Algorithm

Items are ranked using a weighted scoring system:

```typescript
const trendingScore = (views * 0.4) + (favorites * 0.4) + (sellerRating * 20);
```

### Verification Process

- New items start as unverified
- Admin verification includes:
  - Seller identity verification
  - Item authenticity check
  - Price reasonableness validation
  - Terms compliance review

### Price Range Validation

```typescript
const isValidPrice = (price: number, originalValue: number) => {
  return price > 0 && 
         price <= originalValue && 
         (originalValue - price) / originalValue <= 0.8; // Max 80% discount
};
```

### Search Ranking

Search results are ranked by:
1. Exact title match
2. Title contains query
3. Description contains query
4. Tags contain query
5. Seller name contains query

## Error Codes

- **400**: Bad Request - Invalid parameters
- **401**: Unauthorized - Invalid or missing token
- **403**: Forbidden - Insufficient permissions
- **404**: Not Found - Item not found
- **409**: Conflict - Item already exists
- **422**: Unprocessable Entity - Validation errors
- **429**: Too Many Requests - Rate limit exceeded
- **500**: Internal Server Error - Server error

## Rate Limiting

- **Search API**: 30 requests per minute per user
- **Create Item API**: 5 requests per hour per user
- **Favorite/View APIs**: 100 requests per minute per user
- **General APIs**: 60 requests per minute per user

## Security Considerations

### Input Validation

```typescript
const validateMarketplaceItem = (item: NewMarketplaceItem) => {
  // Sanitize HTML in title and description
  item.title = sanitizeHtml(item.title);
  item.description = sanitizeHtml(item.description || '');
  
  // Validate price ranges
  if (item.price <= 0 || item.originalValue <= 0) {
    throw new Error('Prices must be positive');
  }
  
  if (item.price > item.originalValue) {
    throw new Error('Price cannot exceed original value');
  }
};
```

### XSS Prevention

All user inputs are sanitized and escaped before storage and display.

### GDPR Compliance

- User data retention: 2 years after account deletion
- Right to be forgotten: Complete data removal on request
- Data portability: JSON export of user marketplace data

## Testing Examples

### cURL Commands

**Get all marketplace items:**
```bash
curl -H "Authorization: Bearer $TOKEN" \
     "https://api.pointspalace.com/v1/marketplace/items"
```

**Search for items:**
```bash
curl -H "Authorization: Bearer $TOKEN" \
     "https://api.pointspalace.com/v1/marketplace/search?q=HDFC"
```

**Create new item:**
```bash
curl -X POST \
     -H "Authorization: Bearer $TOKEN" \
     -H "Content-Type: application/json" \
     -d '{
       "type": "voucher",
       "title": "Test Voucher",
       "price": 100,
       "originalValue": 120,
       "seller": "Test User",
       "timeLeft": "1 day"
     }' \
     "https://api.pointspalace.com/v1/marketplace/items"
```

**Toggle favorite:**
```bash
curl -X POST \
     -H "Authorization: Bearer $TOKEN" \
     "https://api.pointspalace.com/v1/marketplace/items/1/favorite"
```

### Unit Test Examples

```typescript
describe('Marketplace API', () => {
  test('should fetch marketplace items', async () => {
    const response = await marketplaceApi.getMarketplaceItems();
    expect(response.status).toBe(200);
    expect(Array.isArray(response.data)).toBe(true);
  });

  test('should filter items by type', async () => {
    const response = await marketplaceApi.getMarketplaceItems({
      type: 'credit-card'
    });
    expect(response.data.every(item => item.type === 'credit-card')).toBe(true);
  });

  test('should search items', async () => {
    const response = await marketplaceApi.searchMarketplaceItems('HDFC');
    expect(response.status).toBe(200);
    expect(response.data.length).toBeGreaterThan(0);
  });
});
```

## Performance Optimization

### Caching Strategy

- **Item Lists**: Cache for 5 minutes
- **Item Details**: Cache for 15 minutes
- **Search Results**: Cache for 2 minutes
- **Categories/Types**: Cache for 1 hour

### Database Optimization

- Use appropriate indexes for filtering and sorting
- Implement pagination to limit result sets
- Use read replicas for search queries
- Implement database connection pooling

### CDN Integration

- Cache static assets (images, icons)
- Implement edge caching for API responses
- Use compression for API responses

## Migration and Deployment

### Database Migrations

```sql
-- Migration 001: Create marketplace tables
CREATE TABLE marketplace_items (...);
CREATE TABLE marketplace_item_tags (...);
CREATE TABLE marketplace_item_images (...);
CREATE TABLE user_marketplace_favorites (...);
CREATE TABLE marketplace_item_views (...);

-- Migration 002: Add indexes
CREATE INDEX idx_marketplace_type ON marketplace_items(type);
CREATE INDEX idx_marketplace_price ON marketplace_items(price);
CREATE FULLTEXT INDEX idx_marketplace_search ON marketplace_items(title, description);
```

### Environment Variables

```bash
# Production
MARKETPLACE_API_URL=https://api.pointspalace.com/v1
MARKETPLACE_DB_HOST=prod-db.pointspalace.com
MARKETPLACE_CACHE_TTL=300

# Development
MARKETPLACE_API_URL=http://localhost:3000/v1
MARKETPLACE_DB_HOST=localhost
MARKETPLACE_CACHE_TTL=60
```

### Monitoring and Logging

- Track API response times
- Monitor error rates by endpoint
- Log all marketplace transactions
- Set up alerts for high error rates
- Monitor database performance

This documentation provides a complete reference for implementing and using the Marketplace API system in the PointsPalace application. 