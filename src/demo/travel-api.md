# PointsPalace Travel API Documentation

Developer-focused API documentation for Airlines and Hotels marketplace.

## Overview

This API provides endpoints for managing airline miles, hotel points, and travel vouchers. All endpoints return JSON responses with consistent structure.

**Base URL:** `https://api.pointspalace.in/v1` (Demo: Mock API)  
**Authentication:** Bearer Token (Future implementation)

## Data Models

### Airline Object

```typescript
interface Airline {
  id: number;                    // Unique identifier
  airline: string;               // Airline name (e.g., "Emirates", "Air India")
  program: string;               // Loyalty program name (e.g., "Skywards")
  miles: number;                 // Available miles/voucher quantity
  rate: number;                  // Rate per mile or voucher price
  value: number;                 // Total value in INR
  seller: string;                // Seller username
  rating: number;                // Seller rating (1-5)
  timeLeft: string;              // Time remaining for offer
  featured: boolean;             // Featured listing flag
  type: 'miles' | 'voucher';     // Type of offering
  category: 'domestic' | 'international'; // Flight category
  description?: string;          // Optional description for vouchers
}
```

### Hotel Object

```typescript
interface Hotel {
  id: number;                    // Unique identifier
  hotel: string;                 // Hotel chain name (e.g., "Marriott", "Hilton")
  program: string;               // Loyalty program name (e.g., "Bonvoy")
  points: number;                // Available points/voucher quantity
  rate: number;                  // Rate per point or voucher price
  value: number;                 // Total value in INR
  seller: string;                // Seller username
  rating: number;                // Seller rating (1-5)
  timeLeft: string;              // Time remaining for offer
  featured: boolean;             // Featured listing flag
  type: 'points' | 'voucher';    // Type of offering
  category: 'luxury' | 'dining' | 'spa'; // Hotel category
  description?: string;          // Optional description for vouchers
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

## Airlines API Endpoints

### 1. Get Airlines

**Endpoint:** `GET /airlines`

**Description:** Retrieve all airline offers with optional filtering and sorting.

**Query Parameters:**
| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `category` | string | No | Filter by category | `domestic`, `international` |
| `type` | string | No | Filter by type | `miles`, `voucher` |
| `sortBy` | string | No | Sort field | `featured`, `value`, `rating`, `miles` |
| `limit` | number | No | Max results per page | `10` |
| `offset` | number | No | Pagination offset | `0` |

**Request Example:**
```http
GET /airlines?category=international&type=miles&sortBy=value&limit=10
```

**Response Example:**
```json
{
  "data": [
    {
      "id": 1,
      "airline": "Emirates",
      "program": "Skywards",
      "miles": 8000,
      "rate": 0.60,
      "value": 4800,
      "seller": "Rohan P.",
      "rating": 4.9,
      "timeLeft": "6 hours",
      "featured": true,
      "type": "miles",
      "category": "international"
    }
  ],
  "status": 200,
  "message": "Airlines fetched successfully"
}
```

### 2. Get Airline by ID

**Endpoint:** `GET /airlines/{id}`

**Description:** Retrieve a specific airline offer by its ID.

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | number | Yes | Airline offer ID |

**Request Example:**
```http
GET /airlines/1
```

**Response Example:**
```json
{
  "data": {
    "id": 1,
    "airline": "Emirates",
    "program": "Skywards",
    "miles": 8000,
    "rate": 0.60,
    "value": 4800,
    "seller": "Rohan P.",
    "rating": 4.9,
    "timeLeft": "6 hours",
    "featured": true,
    "type": "miles",
    "category": "international"
  },
  "status": 200,
  "message": "Airline found"
}
```

### 3. Get Featured Airlines

**Endpoint:** `GET /airlines/featured`

**Description:** Retrieve only featured airline offers.

**Request Example:**
```http
GET /airlines/featured
```

**Response Example:**
```json
{
  "data": [
    {
      "id": 1,
      "airline": "Emirates",
      "program": "Skywards",
      "miles": 8000,
      "rate": 0.60,
      "value": 4800,
      "seller": "Rohan P.",
      "rating": 4.9,
      "timeLeft": "6 hours",
      "featured": true,
      "type": "miles",
      "category": "international"
    }
  ],
  "status": 200,
  "message": "Featured airlines fetched successfully"
}
```

### 4. Get Airline Categories

**Endpoint:** `GET /airlines/categories`

**Description:** Retrieve all available airline categories.

**Request Example:**
```http
GET /airlines/categories
```

**Response Example:**
```json
{
  "data": ["domestic", "international"],
  "status": 200,
  "message": "Airline categories fetched successfully"
}
```

## Hotels API Endpoints

### 1. Get Hotels

**Endpoint:** `GET /hotels`

**Description:** Retrieve all hotel offers with optional filtering and sorting.

**Query Parameters:**
| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `category` | string | No | Filter by category | `luxury`, `dining`, `spa` |
| `type` | string | No | Filter by type | `points`, `voucher` |
| `sortBy` | string | No | Sort field | `featured`, `value`, `rating`, `points` |
| `limit` | number | No | Max results per page | `10` |
| `offset` | number | No | Pagination offset | `0` |

**Request Example:**
```http
GET /hotels?category=luxury&type=points&sortBy=value&limit=10
```

**Response Example:**
```json
{
  "data": [
    {
      "id": 1,
      "hotel": "Marriott",
      "program": "Bonvoy",
      "points": 10000,
      "rate": 0.55,
      "value": 5500,
      "seller": "Karthik V.",
      "rating": 4.8,
      "timeLeft": "4 hours",
      "featured": true,
      "type": "points",
      "category": "luxury"
    }
  ],
  "status": 200,
  "message": "Hotels fetched successfully"
}
```

### 2. Get Hotel by ID

**Endpoint:** `GET /hotels/{id}`

**Description:** Retrieve a specific hotel offer by its ID.

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | number | Yes | Hotel offer ID |

**Request Example:**
```http
GET /hotels/1
```

**Response Example:**
```json
{
  "data": {
    "id": 1,
    "hotel": "Marriott",
    "program": "Bonvoy",
    "points": 10000,
    "rate": 0.55,
    "value": 5500,
    "seller": "Karthik V.",
    "rating": 4.8,
    "timeLeft": "4 hours",
    "featured": true,
    "type": "points",
    "category": "luxury"
  },
  "status": 200,
  "message": "Hotel found"
}
```

### 3. Get Featured Hotels

**Endpoint:** `GET /hotels/featured`

**Description:** Retrieve only featured hotel offers.

**Request Example:**
```http
GET /hotels/featured
```

**Response Example:**
```json
{
  "data": [
    {
      "id": 1,
      "hotel": "Marriott",
      "program": "Bonvoy",
      "points": 10000,
      "rate": 0.55,
      "value": 5500,
      "seller": "Karthik V.",
      "rating": 4.8,
      "timeLeft": "4 hours",
      "featured": true,
      "type": "points",
      "category": "luxury"
    }
  ],
  "status": 200,
  "message": "Featured hotels fetched successfully"
}
```

### 4. Get Hotel Categories

**Endpoint:** `GET /hotels/categories`

**Description:** Retrieve all available hotel categories.

**Request Example:**
```http
GET /hotels/categories
```

**Response Example:**
```json
{
  "data": ["luxury", "dining", "spa"],
  "status": 200,
  "message": "Hotel categories fetched successfully"
}
```

## Error Handling

All endpoints follow consistent error response structure:

```json
{
  "data": null,
  "status": 404,
  "message": "Airline/Hotel not found"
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
import { useAirlines, useHotels } from '../hooks/useSubscriptions';

// Airlines Hook Usage
const AirlinesComponent = () => {
  const { airlines, loading, error, refetch } = useAirlines({
    category: 'international',
    type: 'miles',
    sortBy: 'value'
  });

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} onRetry={refetch} />;
  
  return (
    <div>
      {airlines.map(airline => (
        <AirlineCard key={airline.id} airline={airline} />
      ))}
    </div>
  );
};

// Hotels Hook Usage
const HotelsComponent = () => {
  const { hotels, loading, error, refetch } = useHotels({
    category: 'luxury',
    type: 'points',
    sortBy: 'featured'
  });

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} onRetry={refetch} />;
  
  return (
    <div>
      {hotels.map(hotel => (
        <HotelCard key={hotel.id} hotel={hotel} />
      ))}
    </div>
  );
};
```

### Available React Hooks

| Hook | Purpose | Parameters | Returns |
|------|---------|------------|---------|
| `useAirlines()` | Fetch airlines list | `GetAirlinesParams` | `{airlines, loading, error, refetch}` |
| `useFeaturedAirlines()` | Fetch featured airlines | None | `{featuredAirlines, loading, error}` |
| `useAirlineCategories()` | Fetch airline categories | None | `{categories, loading, error}` |
| `useHotels()` | Fetch hotels list | `GetHotelsParams` | `{hotels, loading, error, refetch}` |
| `useFeaturedHotels()` | Fetch featured hotels | None | `{featuredHotels, loading, error}` |
| `useHotelCategories()` | Fetch hotel categories | None | `{categories, loading, error}` |

### API Service Layer

Direct API calls (used internally by hooks):

```typescript
import { airlineApi, hotelApi } from '../lib/api';

// Direct Airlines API usage
const fetchAirlines = async () => {
  try {
    const response = await airlineApi.getAirlines({
      category: 'international',
      type: 'miles',
      sortBy: 'value',
      limit: 10
    });
    
    if (response.status === 200) {
      console.log('Airlines:', response.data);
    }
  } catch (error) {
    console.error('API Error:', error);
  }
};

// Direct Hotels API usage
const fetchHotels = async () => {
  try {
    const response = await hotelApi.getHotels({
      category: 'luxury',
      type: 'points',
      sortBy: 'featured',
      limit: 10
    });
    
    if (response.status === 200) {
      console.log('Hotels:', response.data);
    }
  } catch (error) {
    console.error('API Error:', error);
  }
};
```

## Backend Implementation Requirements

### Database Schema (Recommended)

```sql
-- Airlines table
CREATE TABLE airlines (
  id SERIAL PRIMARY KEY,
  airline VARCHAR(255) NOT NULL,
  program VARCHAR(255) NOT NULL,
  miles INTEGER NOT NULL,
  rate DECIMAL(10,2) NOT NULL,
  value DECIMAL(10,2) NOT NULL,
  seller VARCHAR(255) NOT NULL,
  rating DECIMAL(2,1) NOT NULL,
  time_left VARCHAR(50) NOT NULL,
  featured BOOLEAN DEFAULT FALSE,
  type ENUM('miles', 'voucher') NOT NULL,
  category ENUM('domestic', 'international') NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Hotels table
CREATE TABLE hotels (
  id SERIAL PRIMARY KEY,
  hotel VARCHAR(255) NOT NULL,
  program VARCHAR(255) NOT NULL,
  points INTEGER NOT NULL,
  rate DECIMAL(10,2) NOT NULL,
  value DECIMAL(10,2) NOT NULL,
  seller VARCHAR(255) NOT NULL,
  rating DECIMAL(2,1) NOT NULL,
  time_left VARCHAR(50) NOT NULL,
  featured BOOLEAN DEFAULT FALSE,
  type ENUM('points', 'voucher') NOT NULL,
  category ENUM('luxury', 'dining', 'spa') NOT NULL,
  description TEXT,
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

## Testing

### API Testing with cURL

```bash
# Airlines API
curl -X GET "https://api.pointspalace.in/v1/airlines"
curl -X GET "https://api.pointspalace.in/v1/airlines?category=international&type=miles"
curl -X GET "https://api.pointspalace.in/v1/airlines/1"
curl -X GET "https://api.pointspalace.in/v1/airlines/featured"
curl -X GET "https://api.pointspalace.in/v1/airlines/categories"

# Hotels API
curl -X GET "https://api.pointspalace.in/v1/hotels"
curl -X GET "https://api.pointspalace.in/v1/hotels?category=luxury&type=points"
curl -X GET "https://api.pointspalace.in/v1/hotels/1"
curl -X GET "https://api.pointspalace.in/v1/hotels/featured"
curl -X GET "https://api.pointspalace.in/v1/hotels/categories"
```

## Demo vs Production

### Current Demo Implementation
- Mock data from `src/demo/airlines.ts` and `src/demo/hotels.ts`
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
const data = airlineData.filter(...);

// With this:
const response = await fetch(`${API_BASE_URL}/airlines`);
const data = await response.json();
```

3. **Add Authentication:**
```typescript
const headers = {
  'Authorization': `Bearer ${getAuthToken()}`,
  'Content-Type': 'application/json'
};
``` 