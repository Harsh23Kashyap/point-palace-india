# PointsPalace Subscriptions API Documentation

Developer-focused API documentation for the PointsPalace subscription marketplace.

## Overview

This API provides endpoints for managing and retrieving subscription marketplace data. All endpoints return JSON responses with consistent structure.

**Base URL:** `https://api.pointspalace.in/v1` (Demo: Mock API)  
**Authentication:** Bearer Token (Future implementation)

## Data Models

### Subscription Object

```typescript
interface Subscription {
  id: number;                    // Unique identifier
  service: string;               // Service name (e.g., "Netflix Premium")
  plan: string;                  // Plan duration (e.g., "1 Month", "1 Year")
  originalPrice: number;         // Original price in INR
  salePrice: number;             // Discounted price in INR
  discount: number;              // Discount percentage
  seller: string;                // Seller username
  rating: number;                // Seller rating (1-5)
  timeLeft: string;              // Time remaining for offer
  category: string;              // Service category
  featured: boolean;             // Featured listing flag
  icon: string;                  // Emoji icon for service
}
```

### API Response Wrapper

```typescript
interface ApiResponse<T> {
  data: T;                       // Response payload
  status: number;                // HTTP status code
  message: string;               // Response message
}
```

## API Endpoints

### 1. Get Subscriptions

**Endpoint:** `GET /subscriptions`

**Description:** Retrieve all subscriptions with optional filtering and sorting.

**Query Parameters:**
| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `category` | string | No | Filter by category | `streaming`, `music` |
| `sortBy` | string | No | Sort field | `featured`, `discount`, `price`, `rating` |
| `limit` | number | No | Max results per page | `10` |
| `offset` | number | No | Pagination offset | `0` |

**Request Example:**
```http
GET /subscriptions?category=streaming&sortBy=discount&limit=10&offset=0
```

**Response Example:**
```json
{
  "data": [
    {
      "id": 1,
      "service": "Netflix Premium",
      "plan": "1 Month",
      "originalPrice": 649,
      "salePrice": 599,
      "discount": 7.7,
      "seller": "Arun K.",
      "rating": 4.9,
      "timeLeft": "2 hours",
      "category": "streaming",
      "featured": true,
      "icon": "🍿"
    }
  ],
  "status": 200,
  "message": "Subscriptions fetched successfully"
}
```

### 2. Get Subscription by ID

**Endpoint:** `GET /subscriptions/{id}`

**Description:** Retrieve a specific subscription by its ID.

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | number | Yes | Subscription ID |

**Request Example:**
```http
GET /subscriptions/1
```

**Response Example:**
```json
{
  "data": {
    "id": 1,
    "service": "Netflix Premium",
    "plan": "1 Month",
    "originalPrice": 649,
    "salePrice": 599,
    "discount": 7.7,
    "seller": "Arun K.",
    "rating": 4.9,
    "timeLeft": "2 hours",
    "category": "streaming",
    "featured": true,
    "icon": "🍿"
  },
  "status": 200,
  "message": "Subscription found"
}
```

### 3. Get Featured Subscriptions

**Endpoint:** `GET /subscriptions/featured`

**Description:** Retrieve only featured subscription listings.

**Request Example:**
```http
GET /subscriptions/featured
```

**Response Example:**
```json
{
  "data": [
    {
      "id": 1,
      "service": "Netflix Premium",
      "plan": "1 Month",
      "originalPrice": 649,
      "salePrice": 599,
      "discount": 7.7,
      "seller": "Arun K.",
      "rating": 4.9,
      "timeLeft": "2 hours",
      "category": "streaming",
      "featured": true,
      "icon": "🍿"
    }
  ],
  "status": 200,
  "message": "Featured subscriptions fetched successfully"
}
```

### 4. Get Categories

**Endpoint:** `GET /subscriptions/categories`

**Description:** Retrieve all available subscription categories.

**Request Example:**
```http
GET /subscriptions/categories
```

**Response Example:**
```json
{
  "data": ["streaming", "music"],
  "status": 200,
  "message": "Categories fetched successfully"
}
```

## Error Handling

All endpoints follow consistent error response structure:

```json
{
  "data": null,
  "status": 404,
  "message": "Subscription not found"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `404` - Resource not found
- `400` - Bad request
- `500` - Internal server error

## Frontend Integration

### React Hooks Implementation

The frontend uses custom React hooks for seamless API integration:

```typescript
import { useSubscriptions } from '../hooks/useSubscriptions';

// Hook Usage Example
const MyComponent = () => {
  const { subscriptions, loading, error, refetch } = useSubscriptions({
    category: 'streaming',
    sortBy: 'discount'
  });

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} onRetry={refetch} />;
  
  return (
    <div>
      {subscriptions.map(sub => (
        <SubscriptionCard key={sub.id} subscription={sub} />
      ))}
    </div>
  );
};
```

### Available React Hooks

| Hook | Purpose | Parameters | Returns |
|------|---------|------------|---------|
| `useSubscriptions()` | Fetch subscriptions list | `GetSubscriptionsParams` | `{subscriptions, loading, error, refetch}` |
| `useFeaturedSubscriptions()` | Fetch featured only | None | `{featuredSubscriptions, loading, error}` |
| `useSubscriptionCategories()` | Fetch categories | None | `{categories, loading, error}` |

### API Service Layer

Direct API calls (used internally by hooks):

```typescript
import { subscriptionApi } from '../lib/api';

// Direct API usage
const fetchData = async () => {
  try {
    const response = await subscriptionApi.getSubscriptions({
      category: 'streaming',
      sortBy: 'discount',
      limit: 10
    });
    
    if (response.status === 200) {
      console.log('Subscriptions:', response.data);
    }
  } catch (error) {
    console.error('API Error:', error);
  }
};
```

## Backend Implementation Requirements

### Database Schema (Recommended)

```sql
CREATE TABLE subscriptions (
  id SERIAL PRIMARY KEY,
  service VARCHAR(255) NOT NULL,
  plan VARCHAR(100) NOT NULL,
  original_price DECIMAL(10,2) NOT NULL,
  sale_price DECIMAL(10,2) NOT NULL,
  discount DECIMAL(5,2) NOT NULL,
  seller VARCHAR(255) NOT NULL,
  rating DECIMAL(2,1) NOT NULL,
  time_left VARCHAR(50) NOT NULL,
  category VARCHAR(100) NOT NULL,
  featured BOOLEAN DEFAULT FALSE,
  icon VARCHAR(10) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Expected Backend Response Headers

```http
Content-Type: application/json
Access-Control-Allow-Origin: *
Cache-Control: no-cache
X-Total-Count: 100    // For pagination
X-Page-Count: 10      // For pagination
```

### Pagination Implementation

Backend should support pagination via query parameters:

```http
GET /subscriptions?limit=10&offset=20
```

Response should include metadata:

```json
{
  "data": [...],
  "status": 200,
  "message": "Success",
  "meta": {
    "total": 100,
    "limit": 10,
    "offset": 20,
    "hasNext": true,
    "hasPrev": true
  }
}
```

## Demo vs Production

### Current Demo Implementation
- Mock data from `src/demo/subscriptions.ts`
- Simulated 500ms API delay
- Client-side filtering and sorting
- No authentication required

### Production Requirements
- Replace mock service with real HTTP client (axios/fetch)
- Implement authentication (JWT/OAuth)
- Add request/response interceptors
- Implement proper error handling
- Add request caching/invalidation
- Server-side filtering and pagination

### Migration Path

1. **Update API Base URL:**
```typescript
// In src/lib/api.ts
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://api.pointspalace.in/v1';
```

2. **Replace Mock Calls:**
```typescript
// Replace this:
const data = subscriptionData.filter(...);

// With this:
const response = await fetch(`${API_BASE_URL}/subscriptions`);
const data = await response.json();
```

3. **Add Authentication:**
```typescript
const headers = {
  'Authorization': `Bearer ${getAuthToken()}`,
  'Content-Type': 'application/json'
};
```

## Testing

### API Testing with cURL

```bash
# Get all subscriptions
curl -X GET "https://api.pointspalace.in/v1/subscriptions"

# Get filtered subscriptions
curl -X GET "https://api.pointspalace.in/v1/subscriptions?category=streaming&sortBy=discount"

# Get subscription by ID
curl -X GET "https://api.pointspalace.in/v1/subscriptions/1"

# Get featured subscriptions
curl -X GET "https://api.pointspalace.in/v1/subscriptions/featured"

# Get categories
curl -X GET "https://api.pointspalace.in/v1/subscriptions/categories"
``` 