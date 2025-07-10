# PointsPalace Credit Cards API Documentation

Developer-focused API documentation for the Credit Card Points marketplace.

## Overview

This API provides endpoints for managing credit card reward points trading. All endpoints return JSON responses with consistent structure.

**Base URL:** `https://api.pointspalace.in/v1` (Demo: Mock API)  
**Authentication:** Bearer Token (Future implementation)

## Data Models

### CreditCard Object

```typescript
interface CreditCard {
  id: number;                    // Unique identifier
  bank: string;                  // Bank name (e.g., "HDFC Bank", "Axis Bank")
  card: string;                  // Card name (e.g., "Regalia Gold", "Magnus")
  points: number;                // Available reward points
  value: number;                 // Total value of points in INR
  salePrice: number;             // Selling price in INR
  ratePerPoint: number;          // Rate per point in INR
  seller: string;                // Seller username
  rating: number;                // Seller rating (1-5)
  timeLeft: string;              // Time remaining for offer
  category: 'premium' | 'super-premium' | 'basic'; // Card category
  featured: boolean;             // Featured listing flag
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

## Credit Cards API Endpoints

### 1. Get Credit Cards

**Endpoint:** `GET /credit-cards`

**Description:** Retrieve all credit card point offers with optional filtering and sorting.

**Query Parameters:**
| Parameter | Type | Required | Description | Example |
|-----------|------|----------|-------------|---------|
| `bank` | string | No | Filter by bank name | `HDFC Bank`, `Axis Bank` |
| `category` | string | No | Filter by category | `premium`, `super-premium`, `basic` |
| `sortBy` | string | No | Sort field | `featured`, `value`, `rating`, `points`, `salePrice` |
| `limit` | number | No | Max results per page | `10` |
| `offset` | number | No | Pagination offset | `0` |

**Request Example:**
```http
GET /credit-cards?bank=HDFC%20Bank&category=premium&sortBy=value&limit=10
```

**Response Example:**
```json
{
  "data": [
    {
      "id": 1,
      "bank": "HDFC Bank",
      "card": "Regalia Gold",
      "points": 50000,
      "value": 17500,
      "salePrice": 15000,
      "ratePerPoint": 0.30,
      "seller": "Arjun K.",
      "rating": 4.9,
      "timeLeft": "2 hours",
      "category": "premium",
      "featured": true
    }
  ],
  "status": 200,
  "message": "Credit cards fetched successfully"
}
```

### 2. Get Credit Card by ID

**Endpoint:** `GET /credit-cards/{id}`

**Description:** Retrieve a specific credit card offer by its ID.

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | number | Yes | Credit card offer ID |

**Request Example:**
```http
GET /credit-cards/1
```

**Response Example:**
```json
{
  "data": {
    "id": 1,
    "bank": "HDFC Bank",
    "card": "Regalia Gold",
    "points": 50000,
    "value": 17500,
    "salePrice": 15000,
    "ratePerPoint": 0.30,
    "seller": "Arjun K.",
    "rating": 4.9,
    "timeLeft": "2 hours",
    "category": "premium",
    "featured": true
  },
  "status": 200,
  "message": "Credit card found"
}
```

### 3. Get Featured Credit Cards

**Endpoint:** `GET /credit-cards/featured`

**Description:** Retrieve only featured credit card offers.

**Request Example:**
```http
GET /credit-cards/featured
```

**Response Example:**
```json
{
  "data": [
    {
      "id": 1,
      "bank": "HDFC Bank",
      "card": "Regalia Gold",
      "points": 50000,
      "value": 17500,
      "salePrice": 15000,
      "ratePerPoint": 0.30,
      "seller": "Arjun K.",
      "rating": 4.9,
      "timeLeft": "2 hours",
      "category": "premium",
      "featured": true
    }
  ],
  "status": 200,
  "message": "Featured credit cards fetched successfully"
}
```

### 4. Get Credit Card Banks

**Endpoint:** `GET /credit-cards/banks`

**Description:** Retrieve all available credit card banks.

**Request Example:**
```http
GET /credit-cards/banks
```

**Response Example:**
```json
{
  "data": [
    "HDFC Bank",
    "Axis Bank", 
    "ICICI Bank",
    "SBI Bank",
    "Standard Chartered",
    "Kotak Mahindra"
  ],
  "status": 200,
  "message": "Credit card banks fetched successfully"
}
```

### 5. Get Credit Card Categories

**Endpoint:** `GET /credit-cards/categories`

**Description:** Retrieve all available credit card categories.

**Request Example:**
```http
GET /credit-cards/categories
```

**Response Example:**
```json
{
  "data": ["premium", "super-premium", "basic"],
  "status": 200,
  "message": "Credit card categories fetched successfully"
}
```

## Error Handling

All endpoints follow consistent error response structure:

```json
{
  "data": null,
  "status": 404,
  "message": "Credit card not found"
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
import { useCreditCards } from '../hooks/useSubscriptions';

// Credit Cards Hook Usage
const CreditCardsComponent = () => {
  const { creditCards, loading, error, refetch } = useCreditCards({
    bank: 'HDFC Bank',
    category: 'premium',
    sortBy: 'value'
  });

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} onRetry={refetch} />;
  
  return (
    <div>
      {creditCards.map(card => (
        <CreditCardCard key={card.id} creditCard={card} />
      ))}
    </div>
  );
};
```

### Available React Hooks

| Hook | Purpose | Parameters | Returns |
|------|---------|------------|---------|
| `useCreditCards()` | Fetch credit cards list | `GetCreditCardsParams` | `{creditCards, loading, error, refetch}` |
| `useFeaturedCreditCards()` | Fetch featured credit cards | None | `{featuredCreditCards, loading, error}` |
| `useCreditCardBanks()` | Fetch credit card banks | None | `{banks, loading, error}` |
| `useCreditCardCategories()` | Fetch credit card categories | None | `{categories, loading, error}` |

### API Service Layer

Direct API calls (used internally by hooks):

```typescript
import { creditCardApi } from '../lib/api';

// Direct Credit Cards API usage
const fetchCreditCards = async () => {
  try {
    const response = await creditCardApi.getCreditCards({
      bank: 'HDFC Bank',
      category: 'premium',
      sortBy: 'value',
      limit: 10
    });
    
    if (response.status === 200) {
      console.log('Credit Cards:', response.data);
    }
  } catch (error) {
    console.error('API Error:', error);
  }
};

// Get featured credit cards
const fetchFeaturedCards = async () => {
  try {
    const response = await creditCardApi.getFeaturedCreditCards();
    if (response.status === 200) {
      console.log('Featured Cards:', response.data);
    }
  } catch (error) {
    console.error('API Error:', error);
  }
};
```

## Backend Implementation Requirements

### Database Schema (Recommended)

```sql
-- Credit Cards table
CREATE TABLE credit_cards (
  id SERIAL PRIMARY KEY,
  bank VARCHAR(255) NOT NULL,
  card VARCHAR(255) NOT NULL,
  points INTEGER NOT NULL,
  value DECIMAL(10,2) NOT NULL,
  sale_price DECIMAL(10,2) NOT NULL,
  rate_per_point DECIMAL(5,2) NOT NULL,
  seller VARCHAR(255) NOT NULL,
  rating DECIMAL(2,1) NOT NULL,
  time_left VARCHAR(50) NOT NULL,
  category ENUM('premium', 'super-premium', 'basic') NOT NULL,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_bank (bank),
  INDEX idx_category (category),
  INDEX idx_featured (featured),
  INDEX idx_rating (rating)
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
GET /credit-cards?limit=10&offset=20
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

## Business Logic

### Point Value Calculation

```typescript
// Calculate savings for buyers
const calculateSavings = (card: CreditCard) => {
  return card.value - card.salePrice;
};

// Calculate rate comparison
const compareRates = (cards: CreditCard[]) => {
  return cards.sort((a, b) => b.ratePerPoint - a.ratePerPoint);
};

// Filter by minimum value
const filterByMinValue = (cards: CreditCard[], minValue: number) => {
  return cards.filter(card => card.value >= minValue);
};
```

### Security Considerations

1. **Seller Verification**: Verify seller identity before listing
2. **Point Validation**: Validate points balance before purchase
3. **Rate Monitoring**: Monitor for unusual rate fluctuations
4. **Transaction Limits**: Implement daily/monthly transaction limits

## Testing

### API Testing with cURL

```bash
# Get all credit cards
curl -X GET "https://api.pointspalace.in/v1/credit-cards"

# Get filtered credit cards
curl -X GET "https://api.pointspalace.in/v1/credit-cards?bank=HDFC%20Bank&category=premium"

# Get credit card by ID
curl -X GET "https://api.pointspalace.in/v1/credit-cards/1"

# Get featured credit cards
curl -X GET "https://api.pointspalace.in/v1/credit-cards/featured"

# Get available banks
curl -X GET "https://api.pointspalace.in/v1/credit-cards/banks"

# Get categories
curl -X GET "https://api.pointspalace.in/v1/credit-cards/categories"
```

### Sample Test Cases

```javascript
// Test filtering by bank
describe('Credit Cards API', () => {
  test('should filter by bank correctly', async () => {
    const response = await creditCardApi.getCreditCards({ bank: 'HDFC Bank' });
    expect(response.status).toBe(200);
    expect(response.data.every(card => card.bank === 'HDFC Bank')).toBe(true);
  });

  test('should sort by value correctly', async () => {
    const response = await creditCardApi.getCreditCards({ sortBy: 'value' });
    expect(response.status).toBe(200);
    const values = response.data.map(card => card.value);
    expect(values).toEqual(values.sort((a, b) => b - a));
  });

  test('should return featured cards only', async () => {
    const response = await creditCardApi.getFeaturedCreditCards();
    expect(response.status).toBe(200);
    expect(response.data.every(card => card.featured)).toBe(true);
  });
});
```

## Demo vs Production

### Current Demo Implementation
- Mock data from `src/demo/credit-cards.ts`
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
- Real-time point balance validation

### Migration Path

1. **Update API Base URL:**
```typescript
// In src/lib/api.ts
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://api.pointspalace.in/v1';
```

2. **Replace Mock Calls:**
```typescript
// Replace this:
const data = creditCardData.filter(...);

// With this:
const response = await fetch(`${API_BASE_URL}/credit-cards`);
const data = await response.json();
```

3. **Add Authentication:**
```typescript
const headers = {
  'Authorization': `Bearer ${getAuthToken()}`,
  'Content-Type': 'application/json'
};
```

4. **Implement Real Validation:**
```typescript
// Validate points before purchase
const validatePoints = async (cardId: number, pointsRequired: number) => {
  const response = await fetch(`${API_BASE_URL}/credit-cards/${cardId}/validate`);
  return response.json();
};
```

## Popular Banks & Average Rates

| Bank | Card Types | Avg Rate/Point | Popular Cards |
|------|------------|----------------|---------------|
| HDFC Bank | Premium, Super-Premium | ₹0.30-0.35 | Regalia, Diners Club |
| Axis Bank | Premium, Super-Premium | ₹0.35-0.40 | Magnus, Reserve |
| ICICI Bank | Premium, Basic | ₹0.25-0.30 | Sapphire, Platinum |
| SBI Bank | Premium, Basic | ₹0.25-0.30 | Elite, Prime |
| Standard Chartered | Super-Premium | ₹0.35-0.40 | Ultimate, Priority |
| Kotak Mahindra | Premium | ₹0.30-0.35 | Zenith, Signature | 