# Voucher API Documentation

## Overview

The Voucher API provides comprehensive functionality for managing vouchers, BOGO offers, gift cards, and other promotional items in the PointsPalace marketplace. This API supports full marketplace operations including posting, searching, filtering, buying, and managing vouchers.

## Base URL
```
https://api.pointspalace.com/v1
```

## Authentication
All API endpoints require authentication via Bearer token:
```
Authorization: Bearer <your_access_token>
```

---

## Data Models

### VoucherImage
```typescript
interface VoucherImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
  uploadedAt: string;
}
```

### VoucherLocation
```typescript
interface VoucherLocation {
  city: string;
  state: string;
  country: string;
  zipCode?: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}
```

### VoucherSeller
```typescript
interface VoucherSeller {
  id: string;
  name: string;
  avatar?: string;
  rating: number;
  totalSales: number;
  joinedDate: string;
  isVerified: boolean;
  location: VoucherLocation;
  responseTime: string;
  description?: string;
}
```

### Voucher
```typescript
interface Voucher {
  id: string;
  title: string;
  brand: string;
  description: string;
  category: VoucherCategory;
  type: VoucherType;
  originalPrice: number;
  salePrice: number;
  discount: number;
  currency: string;
  condition: "new" | "like-new" | "good" | "fair";
  quantity: number;
  availableQuantity: number;
  images: VoucherImage[];
  seller: VoucherSeller;
  tags: string[];
  deliveryMethod: "digital" | "physical" | "pickup" | "both";
  validity: string;
  terms?: string;
  isNegotiable: boolean;
  isVerified: boolean;
  status: "active" | "sold" | "expired" | "draft";
  views: number;
  favorites: number;
  boost: {
    isActive: boolean;
    type: "featured" | "premium" | "urgent";
    expiresAt?: string;
  };
  location?: VoucherLocation;
  createdAt: string;
  updatedAt: string;
  expiresAt?: string;
}
```

### VoucherCategory
```typescript
type VoucherCategory = 
  | "vouchers" 
  | "credit-cards" 
  | "travel" 
  | "subscriptions" 
  | "food" 
  | "shopping" 
  | "services" 
  | "entertainment";
```

### VoucherType
```typescript
type VoucherType = 
  | "gift-card" 
  | "bogo-offer" 
  | "service-voucher" 
  | "subscription" 
  | "points" 
  | "miles-transfer";
```

### NewVoucher
```typescript
interface NewVoucher {
  title: string;
  brand: string;
  description: string;
  category: VoucherCategory;
  type: VoucherType;
  originalPrice: number;
  salePrice: number;
  currency: string;
  condition: "new" | "like-new" | "good" | "fair";
  quantity: number;
  images: File[];
  tags: string[];
  deliveryMethod: "digital" | "physical" | "pickup" | "both";
  validity: string;
  terms?: string;
  isNegotiable: boolean;
  location?: Partial<VoucherLocation>;
}
```

### VoucherTemplate
```typescript
interface VoucherTemplate {
  id: string;
  name: string;
  description: string;
  category: VoucherCategory;
  type: VoucherType;
  defaultFields: Partial<NewVoucher>;
  usageCount: number;
  popularity: number;
  createdAt: string;
  updatedAt: string;
}
```

### VoucherDraft
```typescript
interface VoucherDraft {
  id: string;
  title?: string;
  brand?: string;
  description?: string;
  category?: VoucherCategory;
  type?: VoucherType;
  originalPrice?: number;
  salePrice?: number;
  currency?: string;
  condition?: "new" | "like-new" | "good" | "fair";
  quantity?: number;
  images?: File[];
  tags?: string[];
  deliveryMethod?: "digital" | "physical" | "pickup" | "both";
  validity?: string;
  terms?: string;
  isNegotiable?: boolean;
  location?: Partial<VoucherLocation>;
  lastSaved: string;
  createdAt: string;
}
```

### GetVouchersParams
```typescript
interface GetVouchersParams {
  category?: VoucherCategory | "all";
  type?: VoucherType | "all";
  condition?: "new" | "like-new" | "good" | "fair" | "all";
  deliveryMethod?: "digital" | "physical" | "pickup" | "both" | "all";
  priceMin?: number;
  priceMax?: number;
  brand?: string;
  seller?: string;
  isNegotiable?: boolean;
  isVerified?: boolean;
  tags?: string[];
  location?: Partial<VoucherLocation>;
  sortBy?: "newest" | "oldest" | "price-low" | "price-high" | "discount" | "popularity" | "rating";
  page?: number;
  limit?: number;
}
```

### ApiResponse<T>
```typescript
interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
  meta?: {
    total: number;
    page: number;
    limit: number;
    pages: number;
  };
}
```

---

## API Endpoints

### 1. Get Vouchers
**GET** `/vouchers`

Retrieves a paginated list of vouchers based on search and filter criteria.

#### Query Parameters
| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| category | string | Filter by voucher category | "all" |
| type | string | Filter by voucher type | "all" |
| condition | string | Filter by condition | "all" |
| deliveryMethod | string | Filter by delivery method | "all" |
| priceMin | number | Minimum price filter | - |
| priceMax | number | Maximum price filter | - |
| brand | string | Filter by brand name | - |
| seller | string | Filter by seller ID | - |
| isNegotiable | boolean | Filter negotiable vouchers | - |
| isVerified | boolean | Filter verified vouchers | - |
| tags | string | Comma-separated tags | - |
| city | string | Filter by city | - |
| state | string | Filter by state | - |
| sortBy | string | Sort criteria | "newest" |
| page | number | Page number | 1 |
| limit | number | Items per page | 20 |

#### Response
```json
{
  "success": true,
  "data": [
    {
      "id": "voucher_123",
      "title": "Amazon Gift Card",
      "brand": "Amazon",
      "description": "Valid for 1 year, works on all products",
      "category": "shopping",
      "type": "gift-card",
      "originalPrice": 1000,
      "salePrice": 940,
      "discount": 6,
      "currency": "INR",
      "condition": "new",
      "quantity": 1,
      "availableQuantity": 1,
      "images": [
        {
          "id": "img_123",
          "url": "https://cdn.pointspalace.com/vouchers/amazon_123.jpg",
          "alt": "Amazon Gift Card",
          "isPrimary": true,
          "uploadedAt": "2024-01-15T10:30:00.000Z"
        }
      ],
      "seller": {
        "id": "seller_123",
        "name": "Rahul M.",
        "avatar": "https://cdn.pointspalace.com/avatars/rahul.jpg",
        "rating": 4.9,
        "totalSales": 156,
        "joinedDate": "2023-06-15T00:00:00.000Z",
        "isVerified": true,
        "location": {
          "city": "Mumbai",
          "state": "Maharashtra",
          "country": "India"
        },
        "responseTime": "< 1 hour"
      },
      "tags": ["gift-card", "amazon", "shopping", "instant"],
      "deliveryMethod": "digital",
      "validity": "1 year from activation",
      "terms": "Valid for 1 year from purchase. Non-transferable. Can be used for any product on Amazon.in",
      "isNegotiable": false,
      "isVerified": true,
      "status": "active",
      "views": 245,
      "favorites": 18,
      "boost": {
        "isActive": true,
        "type": "featured",
        "expiresAt": "2024-01-20T23:59:59.000Z"
      },
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ],
  "meta": {
    "total": 156,
    "page": 1,
    "limit": 20,
    "pages": 8
  }
}
```

#### cURL Example
```bash
curl -X GET "https://api.pointspalace.com/v1/vouchers?category=shopping&sortBy=discount&limit=10" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json"
```

### 2. Get Voucher by ID
**GET** `/vouchers/{id}`

Retrieves detailed information about a specific voucher.

#### Response
```json
{
  "success": true,
  "data": {
    "id": "voucher_123",
    "title": "Amazon Gift Card",
    // ... full voucher object
  }
}
```

#### cURL Example
```bash
curl -X GET "https://api.pointspalace.com/v1/vouchers/voucher_123" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 3. Create Voucher
**POST** `/vouchers`

Creates a new voucher listing.

#### Request Body
```json
{
  "title": "Netflix Premium Subscription",
  "brand": "Netflix",
  "description": "1-year Netflix Premium subscription with 4K streaming",
  "category": "subscriptions",
  "type": "subscription",
  "originalPrice": 7999,
  "salePrice": 6000,
  "currency": "INR",
  "condition": "new",
  "quantity": 1,
  "tags": ["netflix", "streaming", "subscription", "premium"],
  "deliveryMethod": "digital",
  "validity": "1 year from activation",
  "terms": "Account credentials will be shared after payment confirmation",
  "isNegotiable": true,
  "location": {
    "city": "Delhi",
    "state": "Delhi",
    "country": "India"
  }
}
```

#### Response
```json
{
  "success": true,
  "data": {
    "id": "voucher_124",
    "title": "Netflix Premium Subscription",
    // ... full created voucher object
  },
  "message": "Voucher created successfully"
}
```

#### cURL Example
```bash
curl -X POST "https://api.pointspalace.com/v1/vouchers" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Netflix Premium Subscription",
    "brand": "Netflix",
    "description": "1-year Netflix Premium subscription with 4K streaming",
    "category": "subscriptions",
    "type": "subscription",
    "originalPrice": 7999,
    "salePrice": 6000,
    "currency": "INR",
    "condition": "new",
    "quantity": 1,
    "tags": ["netflix", "streaming", "subscription", "premium"],
    "deliveryMethod": "digital",
    "validity": "1 year from activation",
    "isNegotiable": true
  }'
```

### 4. Update Voucher
**PUT** `/vouchers/{id}`

Updates an existing voucher (only by the owner).

#### Request Body
```json
{
  "salePrice": 5500,
  "isNegotiable": false,
  "description": "Updated: 1-year Netflix Premium subscription with 4K streaming - Final price!"
}
```

#### Response
```json
{
  "success": true,
  "data": {
    "id": "voucher_124",
    // ... updated voucher object
  },
  "message": "Voucher updated successfully"
}
```

### 5. Delete Voucher
**DELETE** `/vouchers/{id}`

Deletes a voucher (only by the owner).

#### Response
```json
{
  "success": true,
  "message": "Voucher deleted successfully"
}
```

### 6. Get Featured Vouchers
**GET** `/vouchers/featured`

Retrieves featured/boosted vouchers.

#### Query Parameters
| Parameter | Type | Description | Default |
|-----------|------|-------------|---------|
| limit | number | Number of featured vouchers | 10 |

#### Response
```json
{
  "success": true,
  "data": [
    {
      "id": "voucher_123",
      // ... voucher object with boost.isActive = true
    }
  ]
}
```

### 7. Search Vouchers
**GET** `/vouchers/search`

Full-text search across vouchers.

#### Query Parameters
| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| q | string | Search query | Yes |
| limit | number | Number of results | No |

#### Response
```json
{
  "success": true,
  "data": [
    {
      "id": "voucher_123",
      // ... matching voucher objects
    }
  ],
  "meta": {
    "query": "amazon gift card",
    "total": 45,
    "limit": 20
  }
}
```

#### cURL Example
```bash
curl -X GET "https://api.pointspalace.com/v1/vouchers/search?q=amazon%20gift%20card&limit=10" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

### 8. Get Voucher Templates
**GET** `/vouchers/templates`

Retrieves voucher templates for quick posting.

#### Response
```json
{
  "success": true,
  "data": [
    {
      "id": "template_123",
      "name": "Gift Card Template",
      "description": "Standard gift card template",
      "category": "shopping",
      "type": "gift-card",
      "defaultFields": {
        "deliveryMethod": "digital",
        "condition": "new",
        "currency": "INR"
      },
      "usageCount": 156,
      "popularity": 89,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### 9. Get Voucher Drafts
**GET** `/vouchers/drafts`

Retrieves user's saved drafts.

#### Response
```json
{
  "success": true,
  "data": [
    {
      "id": "draft_123",
      "title": "Zomato Gold Membership",
      "brand": "Zomato",
      "category": "food",
      "type": "subscription",
      "originalPrice": 1200,
      "salePrice": 900,
      "lastSaved": "2024-01-15T09:45:00.000Z",
      "createdAt": "2024-01-15T09:30:00.000Z"
    }
  ]
}
```

### 10. Save Voucher Draft
**POST** `/vouchers/drafts`

Saves a voucher as draft for later completion.

#### Request Body
```json
{
  "title": "Spotify Premium",
  "brand": "Spotify",
  "category": "subscriptions",
  "originalPrice": 1299,
  "salePrice": 999
}
```

#### Response
```json
{
  "success": true,
  "data": {
    "id": "draft_124",
    "title": "Spotify Premium",
    // ... draft object
  },
  "message": "Draft saved successfully"
}
```

### 11. Get Voucher Types by Category
**GET** `/vouchers/types`

Retrieves available voucher types for a specific category.

#### Query Parameters
| Parameter | Type | Description | Required |
|-----------|------|-------------|----------|
| category | string | Voucher category | Yes |

#### Response
```json
{
  "success": true,
  "data": [
    {
      "type": "gift-card",
      "label": "Gift Card",
      "description": "Digital or physical gift cards"
    },
    {
      "type": "bogo-offer",
      "label": "BOGO Offer",
      "description": "Buy one get one offers"
    }
  ]
}
```

### 12. Get Popular Brands
**GET** `/vouchers/brands`

Retrieves list of popular brands with voucher listings.

#### Response
```json
{
  "success": true,
  "data": [
    "Amazon",
    "Flipkart",
    "Netflix",
    "Spotify",
    "Zomato",
    "Swiggy",
    "HDFC Bank",
    "Emirates",
    "Taj Hotels",
    "BookMyShow"
  ]
}
```

### 13. Get Popular Tags
**GET** `/vouchers/tags`

Retrieves trending tags in voucher listings.

#### Response
```json
{
  "success": true,
  "data": [
    "gift-card",
    "instant-delivery",
    "no-expiry",
    "verified-seller",
    "negotiable",
    "bulk-discount",
    "premium",
    "limited-time",
    "cashback",
    "bonus-points"
  ]
}
```

### 14. Upload Voucher Images
**POST** `/vouchers/images`

Uploads images for voucher listings.

#### Request Body (multipart/form-data)
```
images: File[] (max 5 files, 5MB each)
```

#### Response
```json
{
  "success": true,
  "data": [
    {
      "id": "img_125",
      "url": "https://cdn.pointspalace.com/vouchers/uploaded_125.jpg",
      "alt": "Voucher image",
      "isPrimary": false,
      "uploadedAt": "2024-01-15T11:00:00.000Z"
    }
  ],
  "message": "Images uploaded successfully"
}
```

#### cURL Example
```bash
curl -X POST "https://api.pointspalace.com/v1/vouchers/images" \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \
  -F "images=@image1.jpg" \
  -F "images=@image2.jpg"
```

### 15. Toggle Voucher Favorite
**POST** `/vouchers/{id}/favorite`

Adds or removes voucher from user's favorites.

#### Response
```json
{
  "success": true,
  "data": {
    "isFavorited": true,
    "favoriteCount": 19
  },
  "message": "Voucher added to favorites"
}
```

### 16. Increment Voucher Views
**POST** `/vouchers/{id}/view`

Increments the view count for a voucher.

#### Response
```json
{
  "success": true,
  "data": {
    "views": 246
  }
}
```

### 17. Get Voucher Statistics
**GET** `/vouchers/statistics`

Retrieves overall marketplace statistics.

#### Response
```json
{
  "success": true,
  "data": {
    "activeVouchers": 1543,
    "totalValue": 45670000,
    "averageDiscount": 18.5,
    "topCategories": [
      {
        "category": "shopping",
        "count": 456,
        "percentage": 29.5
      },
      {
        "category": "subscriptions",
        "count": 234,
        "percentage": 15.2
      }
    ],
    "popularBrands": [
      {
        "brand": "Amazon",
        "count": 123
      },
      {
        "brand": "Netflix",
        "count": 89
      }
    ]
  }
}
```

---

## Error Handling

### Error Response Format
```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": {
    "field": "validation error details"
  }
}
```

### Common Error Codes
- `VALIDATION_ERROR` (400) - Invalid request data
- `UNAUTHORIZED` (401) - Invalid or missing authentication
- `FORBIDDEN` (403) - Insufficient permissions
- `NOT_FOUND` (404) - Resource not found
- `CONFLICT` (409) - Resource conflict
- `RATE_LIMIT_EXCEEDED` (429) - Too many requests
- `INTERNAL_ERROR` (500) - Server error

### Validation Rules

#### Voucher Creation
- `title`: Required, 3-100 characters
- `brand`: Required, 2-50 characters
- `description`: Required, 10-1000 characters
- `originalPrice`: Required, > 0, ≤ 10,000,000
- `salePrice`: Required, > 0, ≤ originalPrice
- `quantity`: Required, 1-100
- `images`: Max 5 files, 5MB each, JPG/PNG only
- `tags`: Max 10 tags, 2-20 characters each
- `validity`: Required, date format or descriptive text

---

## Business Logic

### Discount Calculation
```typescript
const calculateDiscount = (originalPrice: number, salePrice: number): number => {
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100 * 100) / 100;
};
```

### Popularity Algorithm
```typescript
const calculatePopularity = (voucher: Voucher): number => {
  const viewWeight = 0.3;
  const favoriteWeight = 0.5;
  const ageWeight = 0.2;
  
  const viewScore = Math.min(voucher.views / 1000, 1);
  const favoriteScore = Math.min(voucher.favorites / 100, 1);
  const ageScore = Math.max(0, 1 - (daysSinceCreated / 30));
  
  return (viewScore * viewWeight) + (favoriteScore * favoriteWeight) + (ageScore * ageWeight);
};
```

### Auto-save Timing
- **Draft Auto-save**: Every 2 seconds after user stops typing
- **Image Upload**: Real-time with progress tracking
- **Form Validation**: Real-time with debounced API calls

---

## Database Schema

### vouchers Table
```sql
CREATE TABLE vouchers (
  id VARCHAR(50) PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  brand VARCHAR(50) NOT NULL,
  description TEXT NOT NULL,
  category ENUM('vouchers', 'credit-cards', 'travel', 'subscriptions', 'food', 'shopping', 'services', 'entertainment') NOT NULL,
  type ENUM('gift-card', 'bogo-offer', 'service-voucher', 'subscription', 'points', 'miles-transfer') NOT NULL,
  original_price DECIMAL(10,2) NOT NULL,
  sale_price DECIMAL(10,2) NOT NULL,
  discount DECIMAL(5,2) GENERATED ALWAYS AS (((original_price - sale_price) / original_price) * 100) STORED,
  currency VARCHAR(3) DEFAULT 'INR',
  condition ENUM('new', 'like-new', 'good', 'fair') NOT NULL,
  quantity INT NOT NULL DEFAULT 1,
  available_quantity INT NOT NULL,
  seller_id VARCHAR(50) NOT NULL,
  delivery_method ENUM('digital', 'physical', 'pickup', 'both') NOT NULL,
  validity VARCHAR(200) NOT NULL,
  terms TEXT,
  is_negotiable BOOLEAN DEFAULT FALSE,
  is_verified BOOLEAN DEFAULT FALSE,
  status ENUM('active', 'sold', 'expired', 'draft') DEFAULT 'active',
  views INT DEFAULT 0,
  favorites INT DEFAULT 0,
  boost_active BOOLEAN DEFAULT FALSE,
  boost_type ENUM('featured', 'premium', 'urgent'),
  boost_expires_at TIMESTAMP NULL,
  location_city VARCHAR(100),
  location_state VARCHAR(100),
  location_country VARCHAR(100) DEFAULT 'India',
  location_zip VARCHAR(20),
  location_lat DECIMAL(10,8),
  location_lng DECIMAL(11,8),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  expires_at TIMESTAMP NULL,
  
  INDEX idx_category (category),
  INDEX idx_type (type),
  INDEX idx_brand (brand),
  INDEX idx_seller (seller_id),
  INDEX idx_price_range (sale_price),
  INDEX idx_condition (condition),
  INDEX idx_status (status),
  INDEX idx_location (location_city, location_state),
  INDEX idx_boost (boost_active, boost_expires_at),
  INDEX idx_created (created_at),
  FULLTEXT idx_search (title, brand, description, tags)
);
```

### voucher_images Table
```sql
CREATE TABLE voucher_images (
  id VARCHAR(50) PRIMARY KEY,
  voucher_id VARCHAR(50) NOT NULL,
  url VARCHAR(500) NOT NULL,
  alt VARCHAR(200),
  is_primary BOOLEAN DEFAULT FALSE,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (voucher_id) REFERENCES vouchers(id) ON DELETE CASCADE,
  INDEX idx_voucher (voucher_id)
);
```

### voucher_tags Table
```sql
CREATE TABLE voucher_tags (
  voucher_id VARCHAR(50) NOT NULL,
  tag VARCHAR(50) NOT NULL,
  
  PRIMARY KEY (voucher_id, tag),
  FOREIGN KEY (voucher_id) REFERENCES vouchers(id) ON DELETE CASCADE,
  INDEX idx_tag (tag)
);
```

### voucher_templates Table
```sql
CREATE TABLE voucher_templates (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  category ENUM('vouchers', 'credit-cards', 'travel', 'subscriptions', 'food', 'shopping', 'services', 'entertainment') NOT NULL,
  type ENUM('gift-card', 'bogo-offer', 'service-voucher', 'subscription', 'points', 'miles-transfer') NOT NULL,
  default_fields JSON,
  usage_count INT DEFAULT 0,
  popularity DECIMAL(3,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  
  INDEX idx_category (category),
  INDEX idx_popularity (popularity DESC)
);
```

### voucher_drafts Table
```sql
CREATE TABLE voucher_drafts (
  id VARCHAR(50) PRIMARY KEY,
  user_id VARCHAR(50) NOT NULL,
  draft_data JSON NOT NULL,
  last_saved TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  INDEX idx_user (user_id),
  INDEX idx_last_saved (last_saved)
);
```

### user_voucher_favorites Table
```sql
CREATE TABLE user_voucher_favorites (
  user_id VARCHAR(50) NOT NULL,
  voucher_id VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  PRIMARY KEY (user_id, voucher_id),
  FOREIGN KEY (voucher_id) REFERENCES vouchers(id) ON DELETE CASCADE,
  INDEX idx_user (user_id),
  INDEX idx_voucher (voucher_id)
);
```

### voucher_views Table
```sql
CREATE TABLE voucher_views (
  id VARCHAR(50) PRIMARY KEY,
  voucher_id VARCHAR(50) NOT NULL,
  user_id VARCHAR(50),
  ip_address VARCHAR(45),
  user_agent TEXT,
  viewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (voucher_id) REFERENCES vouchers(id) ON DELETE CASCADE,
  INDEX idx_voucher (voucher_id),
  INDEX idx_user (user_id),
  INDEX idx_viewed_at (viewed_at)
);
```

---

## React Hooks Usage

### useVouchers Hook
```typescript
import { useVouchers } from '@/hooks/useSubscriptions';

const { vouchers, loading, error, refetch } = useVouchers({
  category: 'shopping',
  sortBy: 'discount',
  limit: 20
});

// Usage in component
if (loading) return <LoadingSpinner />;
if (error) return <ErrorMessage error={error} onRetry={refetch} />;

return (
  <div>
    {vouchers.map(voucher => (
      <VoucherCard key={voucher.id} voucher={voucher} />
    ))}
  </div>
);
```

### useCreateVoucher Hook
```typescript
import { useCreateVoucher } from '@/hooks/useSubscriptions';

const { createVoucher, loading, error } = useCreateVoucher();

const handleSubmit = async (voucherData: NewVoucher) => {
  const result = await createVoucher(voucherData);
  if (result) {
    toast.success('Voucher created successfully!');
    navigate('/my-vouchers');
  }
};
```

### useSearchVouchers Hook
```typescript
import { useSearchVouchers } from '@/hooks/useSubscriptions';

const { searchResults, searchVouchers, loading } = useSearchVouchers();

const handleSearch = (query: string) => {
  if (query.trim()) {
    searchVouchers(query);
  }
};
```

---

## Authentication & Authorization

### Required Permissions
- **Read Vouchers**: Public (no authentication required)
- **Create Voucher**: Authenticated user
- **Update Voucher**: Voucher owner or admin
- **Delete Voucher**: Voucher owner or admin
- **Boost Voucher**: Voucher owner with valid subscription
- **View Statistics**: Admin only

### Rate Limiting
- **General API**: 1000 requests/hour per user
- **Search API**: 100 requests/minute per user
- **Image Upload**: 20 uploads/hour per user
- **Voucher Creation**: 10 vouchers/day per user

---

## Security Considerations

### Input Validation
- All user inputs are sanitized to prevent XSS
- SQL injection protection via parameterized queries
- File upload validation (type, size, malware scanning)
- Image processing to remove EXIF data

### Data Privacy
- Personal information is encrypted at rest
- PII is removed from logs
- GDPR compliance for EU users
- User can request data deletion

### Image Security
- Virus scanning on upload
- Image resizing and optimization
- CDN delivery with access controls
- Automatic EXIF data removal

---

## Performance Optimization

### Database Optimization
- Proper indexing on search and filter columns
- Query optimization with EXPLAIN ANALYZE
- Database connection pooling
- Read replicas for heavy read operations

### Caching Strategy
- Redis caching for popular vouchers (15 minutes)
- CDN caching for images (24 hours)
- API response caching (5 minutes)
- Search result caching (10 minutes)

### API Optimization
- Pagination for large result sets
- Lazy loading for images
- Compression for API responses
- GraphQL for complex queries

---

## Monitoring & Analytics

### Metrics Tracked
- API response times
- Error rates by endpoint
- User engagement (views, favorites)
- Conversion rates (views to purchases)
- Popular search terms
- Geographic distribution

### Alerts Configuration
- API response time > 2 seconds
- Error rate > 5%
- Database connection issues
- Storage space < 20%
- Unusual traffic patterns

---

## Testing Examples

### Unit Tests
```typescript
// Test discount calculation
describe('calculateDiscount', () => {
  it('should calculate correct discount percentage', () => {
    expect(calculateDiscount(1000, 850)).toBe(15);
    expect(calculateDiscount(500, 450)).toBe(10);
  });
});

// Test voucher validation
describe('validateVoucher', () => {
  it('should validate required fields', () => {
    const voucher = { title: '', brand: 'Amazon' };
    const errors = validateVoucher(voucher);
    expect(errors.title).toBe('Title is required');
  });
});
```

### Integration Tests
```bash
# Test voucher creation flow
curl -X POST "https://api.pointspalace.com/v1/vouchers" \
  -H "Authorization: Bearer test_token" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Voucher",
    "brand": "Test Brand",
    "description": "Test description for integration testing",
    "category": "shopping",
    "type": "gift-card",
    "originalPrice": 1000,
    "salePrice": 900,
    "currency": "INR",
    "condition": "new",
    "quantity": 1,
    "deliveryMethod": "digital",
    "validity": "1 year"
  }'

# Expected response: 201 Created with voucher object
```

### Performance Tests
```bash
# Load test with Apache Bench
ab -n 1000 -c 10 -H "Authorization: Bearer test_token" \
  "https://api.pointspalace.com/v1/vouchers?limit=20"

# Expected: Average response time < 500ms
```

---

## Deployment Configuration

### Environment Variables
```env
# Database
DB_HOST=localhost
DB_PORT=3306
DB_NAME=pointspalace_vouchers
DB_USER=voucher_service
DB_PASSWORD=secure_password

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=redis_password

# File Storage
S3_BUCKET=pointspalace-vouchers
S3_REGION=ap-south-1
S3_ACCESS_KEY=your_access_key
S3_SECRET_KEY=your_secret_key

# API Configuration
API_BASE_URL=https://api.pointspalace.com
JWT_SECRET=your_jwt_secret
RATE_LIMIT_WINDOW=3600
RATE_LIMIT_MAX=1000

# External Services
IMAGE_PROCESSING_SERVICE=https://images.pointspalace.com
NOTIFICATION_SERVICE=https://notifications.pointspalace.com
```

### Docker Configuration
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

### Kubernetes Deployment
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: voucher-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: voucher-api
  template:
    metadata:
      labels:
        app: voucher-api
    spec:
      containers:
      - name: voucher-api
        image: pointspalace/voucher-api:latest
        ports:
        - containerPort: 3000
        env:
        - name: DB_HOST
          valueFrom:
            secretKeyRef:
              name: voucher-secrets
              key: db-host
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
```

---

## Migration Scripts

### Initial Setup
```sql
-- Create indexes for performance
CREATE INDEX idx_vouchers_search ON vouchers(category, status, created_at);
CREATE INDEX idx_vouchers_price ON vouchers(sale_price);
CREATE INDEX idx_vouchers_location ON vouchers(location_city, location_state);

-- Add triggers for automatic calculations
DELIMITER //
CREATE TRIGGER update_voucher_discount 
  BEFORE UPDATE ON vouchers
  FOR EACH ROW
BEGIN
  SET NEW.discount = ((NEW.original_price - NEW.sale_price) / NEW.original_price) * 100;
END//
DELIMITER ;

-- Seed template data
INSERT INTO voucher_templates (id, name, description, category, type, default_fields) VALUES
('tpl_gift_card', 'Gift Card Template', 'Standard gift card template', 'shopping', 'gift-card', 
 '{"deliveryMethod": "digital", "condition": "new", "currency": "INR"}'),
('tpl_subscription', 'Subscription Template', 'Subscription service template', 'subscriptions', 'subscription',
 '{"deliveryMethod": "digital", "condition": "new", "currency": "INR"}');
```

---

## API Versioning

### Version Strategy
- **Current Version**: v1
- **Version Header**: `API-Version: v1`
- **URL Versioning**: `/v1/vouchers`
- **Backward Compatibility**: 6 months support for previous versions

### Version Migration
```json
{
  "v1": {
    "deprecated": false,
    "sunset": null,
    "features": ["basic_crud", "search", "favorites", "analytics"]
  },
  "v2": {
    "deprecated": false,
    "sunset": null,
    "features": ["basic_crud", "search", "favorites", "analytics", "ai_recommendations", "video_support"]
  }
}
```

---

## Support & Documentation

### API Status Page
**URL**: https://status.pointspalace.com/vouchers

### Developer Portal
**URL**: https://developers.pointspalace.com/vouchers

### Support Channels
- **Email**: api-support@pointspalace.com
- **Slack**: #voucher-api-support
- **GitHub**: https://github.com/pointspalace/voucher-api

### SLA Commitments
- **Uptime**: 99.9%
- **Response Time**: < 500ms (95th percentile)
- **Support Response**: < 4 hours (business hours)

---

*Last Updated: January 15, 2024*
*API Version: v1.0*
*Documentation Version: 1.0* 