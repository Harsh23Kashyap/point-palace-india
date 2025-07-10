# Voucher Management API Documentation

This document provides comprehensive documentation for the PointsPalace Voucher Management API system, including voucher posting, management, templates, drafts, and trading functionality.

## Table of Contents
- [Overview](#overview)
- [Authentication](#authentication)
- [Data Models](#data-models)
- [API Endpoints](#api-endpoints)
- [React Hooks](#react-hooks)
- [Database Schema](#database-schema)
- [Business Logic](#business-logic)
- [Error Handling](#error-handling)
- [Testing](#testing)
- [Performance](#performance)
- [Security](#security)
- [Deployment](#deployment)

## Overview

The Voucher Management API enables users to:
- Post and manage vouchers across multiple categories
- Use templates for quick voucher creation
- Save and manage drafts with auto-save functionality
- Search and filter vouchers with advanced criteria
- Upload and manage voucher images
- Track favorites, views, and engagement metrics
- Handle negotiations and transactions

### Key Features
- **Multi-category Support**: vouchers, credit-cards, travel, subscriptions, entertainment, shopping, food, services
- **Template System**: Pre-built templates for popular voucher types
- **Draft Management**: Auto-save functionality with manual draft management
- **Image Management**: Multi-image upload with preview and primary image selection
- **Advanced Search**: Full-text search with filtering and sorting
- **Engagement Tracking**: Views, favorites, and popularity metrics
- **Verification System**: Seller and voucher verification process
- **Location-based Features**: Location filtering and delivery methods

## Authentication

All voucher management endpoints require authentication. Include the authentication token in the Authorization header:

```bash
Authorization: Bearer <your-jwt-token>
```

### Permissions
- **User**: Can create, read, update own vouchers
- **Verified User**: Can post verified vouchers, access premium features
- **Moderator**: Can moderate vouchers, verify sellers
- **Admin**: Full access to all voucher management features

## Data Models

### Core Interfaces

```typescript
interface VoucherImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
  size: number; // in bytes
  mimeType: string;
  uploadedAt: string;
}

interface VoucherLocation {
  country: string;
  state?: string;
  city?: string;
  pincode?: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

interface VoucherSeller {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  rating: number;
  totalSales: number;
  joinedDate: string;
  isVerified: boolean;
  location: VoucherLocation;
}

interface Voucher {
  id: string;
  title: string;
  description: string;
  originalPrice: number;
  salePrice: number;
  discount: number; // calculated percentage
  type: VoucherType;
  brand: string;
  category: VoucherCategory;
  validity: string;
  terms: string;
  images: VoucherImage[];
  seller: VoucherSeller;
  status: 'active' | 'sold' | 'expired' | 'draft' | 'pending' | 'rejected';
  views: number;
  favorites: number;
  isNegotiable: boolean;
  quantity: number;
  tags: string[];
  condition: 'new' | 'like-new' | 'good' | 'fair';
  expiryDate?: string;
  createdAt: string;
  updatedAt: string;
  soldAt?: string;
  featuredUntil?: string;
  reportCount: number;
  isVerified: boolean;
  deliveryMethod: 'digital' | 'physical' | 'pickup' | 'both';
  location?: VoucherLocation;
  boost: {
    isActive: boolean;
    expiresAt?: string;
    type?: 'premium' | 'featured' | 'highlighted';
  };
}

interface NewVoucher {
  title: string;
  description: string;
  originalPrice: number;
  salePrice: number;
  type: VoucherType;
  brand: string;
  category: VoucherCategory;
  validity: string;
  terms: string;
  images: File[] | string[];
  isNegotiable?: boolean;
  quantity?: number;
  tags?: string[];
  condition?: 'new' | 'like-new' | 'good' | 'fair';
  expiryDate?: string;
  deliveryMethod?: 'digital' | 'physical' | 'pickup' | 'both';
  location?: Partial<VoucherLocation>;
}

type VoucherType = 
  | 'gift-card' | 'service-voucher' | 'dining-voucher' | 'bogo-offer' | 'subscription'
  | 'points' | 'cashback' | 'miles-transfer' | 'flight-voucher' | 'hotel-voucher' 
  | 'upgrade-voucher' | 'lounge-access' | 'streaming' | 'music' | 'software' 
  | 'fitness' | 'other';

type VoucherCategory = 
  | 'vouchers' | 'credit-cards' | 'travel' | 'subscriptions' | 'entertainment' 
  | 'shopping' | 'food' | 'services' | 'other';

interface VoucherTemplate {
  id: string;
  name: string;
  description: string;
  template: Partial<NewVoucher>;
  category: VoucherCategory;
  usageCount: number;
  isPopular: boolean;
  createdAt: string;
}

interface VoucherDraft {
  id: string;
  voucherData: Partial<NewVoucher>;
  lastSaved: string;
  autoSaved: boolean;
}
```

## API Endpoints

### 1. Get Vouchers

Retrieve vouchers with advanced filtering and sorting.

**Endpoint:** `GET /api/vouchers`

**Query Parameters:**
```typescript
interface GetVouchersParams {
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
```

**Example Request:**
```bash
curl -X GET "https://api.pointspalace.com/vouchers?category=vouchers&sortBy=newest&limit=20" \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json"
```

**Example Response:**
```json
{
  "data": [
    {
      "id": "voucher-001",
      "title": "Amazon Gift Card - ₹5000",
      "description": "Unused Amazon gift card valid for all products...",
      "originalPrice": 5000,
      "salePrice": 4750,
      "discount": 5.0,
      "type": "gift-card",
      "brand": "Amazon",
      "category": "vouchers",
      "validity": "Valid till December 2025",
      "terms": "Non-transferable after purchase...",
      "images": [
        {
          "id": "img-001",
          "url": "/voucher-images/amazon-gift-card.jpg",
          "alt": "Amazon Gift Card",
          "isPrimary": true,
          "size": 245760,
          "mimeType": "image/jpeg",
          "uploadedAt": "2024-01-15T10:30:00Z"
        }
      ],
      "seller": {
        "id": "seller-001",
        "name": "Priya Sharma",
        "email": "priya.sharma@email.com",
        "rating": 4.8,
        "totalSales": 127,
        "isVerified": true,
        "location": {
          "country": "India",
          "state": "Maharashtra",
          "city": "Mumbai"
        }
      },
      "status": "active",
      "views": 234,
      "favorites": 18,
      "isNegotiable": false,
      "quantity": 1,
      "tags": ["amazon", "gift-card", "shopping"],
      "condition": "new",
      "createdAt": "2024-01-15T10:30:00Z",
      "deliveryMethod": "digital",
      "isVerified": true,
      "boost": {
        "isActive": false
      }
    }
  ],
  "status": 200,
  "message": "Vouchers fetched successfully"
}
```

### 2. Get Voucher by ID

Retrieve a specific voucher by its ID.

**Endpoint:** `GET /api/vouchers/:id`

**Example Request:**
```bash
curl -X GET "https://api.pointspalace.com/vouchers/voucher-001" \
  -H "Authorization: Bearer <token>"
```

### 3. Create Voucher

Create a new voucher listing.

**Endpoint:** `POST /api/vouchers`

**Request Body:**
```json
{
  "title": "Netflix Premium Subscription - 6 Months",
  "description": "6-month Netflix premium subscription with 4K streaming...",
  "originalPrice": 2400,
  "salePrice": 1800,
  "type": "streaming",
  "brand": "Netflix",
  "category": "subscriptions",
  "validity": "5 months remaining (till June 2024)",
  "terms": "Account credentials will be shared...",
  "images": ["base64-encoded-image-data"],
  "isNegotiable": true,
  "quantity": 1,
  "tags": ["netflix", "streaming", "premium"],
  "condition": "like-new",
  "deliveryMethod": "digital"
}
```

**Example Response:**
```json
{
  "data": {
    "id": "voucher-new-123",
    "title": "Netflix Premium Subscription - 6 Months",
    "status": "draft",
    "createdAt": "2024-01-28T10:30:00Z"
  },
  "status": 201,
  "message": "Voucher created successfully"
}
```

### 4. Update Voucher

Update an existing voucher.

**Endpoint:** `PUT /api/vouchers/:id`

**Request Body:** Partial voucher data to update

### 5. Delete Voucher

Delete a voucher listing.

**Endpoint:** `DELETE /api/vouchers/:id`

### 6. Get Voucher Templates

Retrieve voucher templates for quick creation.

**Endpoint:** `GET /api/vouchers/templates`

**Query Parameters:**
- `category` (optional): Filter templates by category

**Example Response:**
```json
{
  "data": [
    {
      "id": "template-001",
      "name": "Amazon Gift Card",
      "description": "Standard Amazon gift card template",
      "template": {
        "brand": "Amazon",
        "category": "vouchers",
        "type": "gift-card",
        "terms": "Valid for Indian Amazon site only...",
        "condition": "new",
        "deliveryMethod": "digital"
      },
      "category": "vouchers",
      "usageCount": 234,
      "isPopular": true
    }
  ],
  "status": 200,
  "message": "Templates fetched successfully"
}
```

### 7. Get Voucher Drafts

Retrieve saved drafts for the current user.

**Endpoint:** `GET /api/vouchers/drafts`

### 8. Save Voucher Draft

Save a voucher draft with auto-save support.

**Endpoint:** `POST /api/vouchers/drafts`

### 9. Get Voucher Types by Category

Get available voucher types for a specific category.

**Endpoint:** `GET /api/vouchers/types/:category`

### 10. Upload Voucher Images

Upload images for vouchers.

**Endpoint:** `POST /api/vouchers/images`

**Request:** Multipart form data with image files

### 11. Search Vouchers

Full-text search across vouchers.

**Endpoint:** `GET /api/vouchers/search`

**Query Parameters:**
- `q`: Search query string

### 12. Get Featured Vouchers

Retrieve featured/boosted vouchers.

**Endpoint:** `GET /api/vouchers/featured`

### 13. Toggle Voucher Favorite

Add or remove a voucher from favorites.

**Endpoint:** `POST /api/vouchers/:id/favorite`

### 14. Increment Voucher Views

Track voucher view count.

**Endpoint:** `POST /api/vouchers/:id/views`

### 15. Get Voucher Statistics

Retrieve comprehensive voucher statistics.

**Endpoint:** `GET /api/vouchers/statistics`

**Example Response:**
```json
{
  "data": {
    "totalVouchers": 1250,
    "activeVouchers": 896,
    "totalValue": 2450000,
    "averageDiscount": 18.5,
    "popularCategories": [
      { "category": "vouchers", "count": 450 },
      { "category": "subscriptions", "count": 320 }
    ],
    "popularBrands": [
      { "brand": "Amazon", "count": 180 },
      { "brand": "Netflix", "count": 95 }
    ]
  },
  "status": 200,
  "message": "Statistics fetched successfully"
}
```

### 16. Get Popular Brands

**Endpoint:** `GET /api/vouchers/brands`

### 17. Get Popular Tags

**Endpoint:** `GET /api/vouchers/tags`

## React Hooks

### useVouchers
Fetch and manage vouchers with filtering.

```typescript
const { vouchers, loading, error, refetch } = useVouchers({
  category: 'vouchers',
  sortBy: 'newest',
  limit: 20
});
```

### useVoucher
Get a specific voucher by ID.

```typescript
const { voucher, loading, error } = useVoucher('voucher-001');
```

### useCreateVoucher
Create new vouchers.

```typescript
const { createVoucher, loading, error } = useCreateVoucher();

const handleCreate = async (voucherData) => {
  const result = await createVoucher(voucherData);
  if (result) {
    console.log('Voucher created:', result);
  }
};
```

### useVoucherTemplates
Manage voucher templates.

```typescript
const { templates, loading, error } = useVoucherTemplates('vouchers');
```

### useVoucherDrafts
Handle draft management.

```typescript
const { drafts, loading, error } = useVoucherDrafts();
const { saveDraft, loading: saving } = useSaveVoucherDraft();
```

### useSearchVouchers
Search functionality.

```typescript
const { searchResults, searchVouchers, loading } = useSearchVouchers();

const handleSearch = (query) => {
  searchVouchers(query);
};
```

## Database Schema

### Tables

#### vouchers
```sql
CREATE TABLE vouchers (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    original_price DECIMAL(10,2) NOT NULL,
    sale_price DECIMAL(10,2) NOT NULL,
    discount DECIMAL(5,2) GENERATED ALWAYS AS (
        ((original_price - sale_price) / original_price * 100)
    ) STORED,
    type ENUM('gift-card', 'service-voucher', 'dining-voucher', 'bogo-offer', 
              'subscription', 'points', 'cashback', 'miles-transfer', 
              'flight-voucher', 'hotel-voucher', 'upgrade-voucher', 
              'lounge-access', 'streaming', 'music', 'software', 'fitness', 'other') NOT NULL,
    brand VARCHAR(100) NOT NULL,
    category ENUM('vouchers', 'credit-cards', 'travel', 'subscriptions', 
                  'entertainment', 'shopping', 'food', 'services', 'other') NOT NULL,
    validity TEXT NOT NULL,
    terms TEXT,
    seller_id VARCHAR(50) NOT NULL,
    status ENUM('active', 'sold', 'expired', 'draft', 'pending', 'rejected') DEFAULT 'draft',
    views INT DEFAULT 0,
    favorites INT DEFAULT 0,
    is_negotiable BOOLEAN DEFAULT FALSE,
    quantity INT DEFAULT 1,
    condition ENUM('new', 'like-new', 'good', 'fair') DEFAULT 'new',
    expiry_date DATE,
    delivery_method ENUM('digital', 'physical', 'pickup', 'both') DEFAULT 'digital',
    location_country VARCHAR(50),
    location_state VARCHAR(50),
    location_city VARCHAR(50),
    location_pincode VARCHAR(10),
    location_lat DECIMAL(10,8),
    location_lng DECIMAL(11,8),
    is_verified BOOLEAN DEFAULT FALSE,
    report_count INT DEFAULT 0,
    boost_active BOOLEAN DEFAULT FALSE,
    boost_expires_at TIMESTAMP NULL,
    boost_type ENUM('premium', 'featured', 'highlighted'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    sold_at TIMESTAMP NULL,
    featured_until TIMESTAMP NULL,
    
    INDEX idx_category (category),
    INDEX idx_type (type),
    INDEX idx_brand (brand),
    INDEX idx_seller (seller_id),
    INDEX idx_status (status),
    INDEX idx_price (sale_price),
    INDEX idx_location (location_country, location_state, location_city),
    INDEX idx_created (created_at),
    INDEX idx_boost (boost_active, boost_expires_at),
    FULLTEXT idx_search (title, description, brand),
    
    FOREIGN KEY (seller_id) REFERENCES users(id) ON DELETE CASCADE
);
```

#### voucher_images
```sql
CREATE TABLE voucher_images (
    id VARCHAR(50) PRIMARY KEY,
    voucher_id VARCHAR(50) NOT NULL,
    url VARCHAR(500) NOT NULL,
    alt_text VARCHAR(200),
    is_primary BOOLEAN DEFAULT FALSE,
    file_size INT,
    mime_type VARCHAR(50),
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_voucher (voucher_id),
    INDEX idx_primary (voucher_id, is_primary),
    
    FOREIGN KEY (voucher_id) REFERENCES vouchers(id) ON DELETE CASCADE
);
```

#### voucher_tags
```sql
CREATE TABLE voucher_tags (
    id VARCHAR(50) PRIMARY KEY,
    voucher_id VARCHAR(50) NOT NULL,
    tag VARCHAR(50) NOT NULL,
    
    UNIQUE KEY unique_voucher_tag (voucher_id, tag),
    INDEX idx_tag (tag),
    
    FOREIGN KEY (voucher_id) REFERENCES vouchers(id) ON DELETE CASCADE
);
```

#### voucher_templates
```sql
CREATE TABLE voucher_templates (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    template_data JSON NOT NULL,
    category ENUM('vouchers', 'credit-cards', 'travel', 'subscriptions', 
                  'entertainment', 'shopping', 'food', 'services', 'other') NOT NULL,
    usage_count INT DEFAULT 0,
    is_popular BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_category (category),
    INDEX idx_popular (is_popular, usage_count)
);
```

#### voucher_drafts
```sql
CREATE TABLE voucher_drafts (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL,
    draft_data JSON NOT NULL,
    last_saved TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    auto_saved BOOLEAN DEFAULT TRUE,
    
    INDEX idx_user (user_id),
    INDEX idx_saved (last_saved),
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

#### user_voucher_favorites
```sql
CREATE TABLE user_voucher_favorites (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL,
    voucher_id VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE KEY unique_user_voucher (user_id, voucher_id),
    INDEX idx_user (user_id),
    INDEX idx_voucher (voucher_id),
    
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (voucher_id) REFERENCES vouchers(id) ON DELETE CASCADE
);
```

#### voucher_views
```sql
CREATE TABLE voucher_views (
    id VARCHAR(50) PRIMARY KEY,
    voucher_id VARCHAR(50) NOT NULL,
    user_id VARCHAR(50),
    ip_address VARCHAR(45),
    user_agent TEXT,
    viewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_voucher (voucher_id),
    INDEX idx_user (user_id),
    INDEX idx_viewed (viewed_at),
    
    FOREIGN KEY (voucher_id) REFERENCES vouchers(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);
```

## Business Logic

### Discount Calculation
```sql
-- Automatic discount calculation
discount = ((original_price - sale_price) / original_price * 100)
```

### Popularity Algorithm
```typescript
const calculatePopularity = (voucher: Voucher): number => {
  const viewWeight = 1;
  const favoriteWeight = 5;
  const recentWeight = isRecent(voucher.createdAt) ? 2 : 1;
  const verifiedWeight = voucher.isVerified ? 1.5 : 1;
  
  return (voucher.views * viewWeight + 
          voucher.favorites * favoriteWeight) * 
          recentWeight * verifiedWeight;
};
```

### Auto-save Logic
- Triggers 2 seconds after form changes
- Only saves if form has meaningful content
- Prevents excessive API calls
- Provides visual feedback

### Image Upload Rules
- Maximum 5 images per voucher
- Maximum 5MB per image
- Supported formats: JPEG, PNG, WebP
- First image automatically set as primary
- Automatic image optimization and thumbnail generation

## Error Handling

### Common Error Codes

| Code | Description | Resolution |
|------|-------------|------------|
| 400 | Invalid voucher data | Check required fields and validation rules |
| 401 | Unauthorized | Verify authentication token |
| 403 | Forbidden | Check user permissions |
| 404 | Voucher not found | Verify voucher ID exists |
| 409 | Duplicate voucher | Check for existing similar vouchers |
| 413 | File too large | Reduce image size below 5MB |
| 422 | Validation failed | Fix validation errors in request |
| 429 | Rate limit exceeded | Reduce request frequency |

### Error Response Format
```json
{
  "data": null,
  "status": 400,
  "message": "Validation failed",
  "errors": [
    {
      "field": "salePrice",
      "message": "Sale price must be less than original price"
    }
  ]
}
```

## Testing

### Unit Tests

```typescript
// Test voucher creation
describe('createVoucher', () => {
  it('should create voucher with valid data', async () => {
    const voucherData = {
      title: 'Test Voucher',
      originalPrice: 1000,
      salePrice: 900,
      // ... other required fields
    };
    
    const result = await voucherApi.createVoucher(voucherData);
    expect(result.status).toBe(201);
    expect(result.data.discount).toBe(10);
  });
  
  it('should reject invalid pricing', async () => {
    const voucherData = {
      title: 'Test Voucher',
      originalPrice: 900,
      salePrice: 1000, // Invalid: sale > original
    };
    
    const result = await voucherApi.createVoucher(voucherData);
    expect(result.status).toBe(400);
  });
});

// Test search functionality
describe('searchVouchers', () => {
  it('should return relevant results', async () => {
    const result = await voucherApi.searchVouchers('Amazon');
    expect(result.data.length).toBeGreaterThan(0);
    expect(result.data[0].title).toContain('Amazon');
  });
});
```

### Integration Tests

```bash
# Test voucher creation flow
curl -X POST "http://localhost:3000/api/vouchers" \
  -H "Authorization: Bearer test-token" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test Voucher",
    "originalPrice": 1000,
    "salePrice": 900,
    "type": "gift-card",
    "brand": "Test Brand",
    "category": "vouchers",
    "validity": "Valid till December 2024"
  }'

# Test search
curl -X GET "http://localhost:3000/api/vouchers/search?q=Amazon" \
  -H "Authorization: Bearer test-token"

# Test image upload
curl -X POST "http://localhost:3000/api/vouchers/images" \
  -H "Authorization: Bearer test-token" \
  -F "images=@test-image.jpg"
```

### Performance Tests

```typescript
// Load testing for voucher search
describe('Performance Tests', () => {
  it('should handle 1000 concurrent searches', async () => {
    const promises = Array(1000).fill().map(() => 
      voucherApi.searchVouchers('test')
    );
    
    const startTime = Date.now();
    await Promise.all(promises);
    const endTime = Date.now();
    
    expect(endTime - startTime).toBeLessThan(5000); // 5 seconds
  });
});
```

## Performance

### Optimization Strategies

#### Database Optimization
```sql
-- Composite indexes for common queries
CREATE INDEX idx_category_status_created ON vouchers (category, status, created_at);
CREATE INDEX idx_seller_status ON vouchers (seller_id, status);
CREATE INDEX idx_price_range ON vouchers (sale_price, original_price);

-- Partitioning for large datasets
ALTER TABLE vouchers PARTITION BY RANGE (YEAR(created_at)) (
    PARTITION p2024 VALUES LESS THAN (2025),
    PARTITION p2025 VALUES LESS THAN (2026),
    PARTITION p_future VALUES LESS THAN MAXVALUE
);
```

#### Caching Strategy
```typescript
// Redis caching for popular queries
const cacheKey = `vouchers:${category}:${sortBy}:${page}`;
const cached = await redis.get(cacheKey);

if (cached) {
  return JSON.parse(cached);
}

const result = await database.query(/* ... */);
await redis.setex(cacheKey, 300, JSON.stringify(result)); // 5 min cache
```

#### CDN Integration
```typescript
// Image optimization and CDN delivery
const optimizedImageUrl = `https://cdn.pointspalace.com/vouchers/${voucherId}/${imageId}?w=400&h=300&f=webp`;
```

### Monitoring

```typescript
// Performance monitoring
const performanceMetrics = {
  searchLatency: '< 200ms',
  imageUploadTime: '< 2s',
  draftSaveTime: '< 100ms',
  templateLoadTime: '< 50ms'
};

// Alert thresholds
const alerts = {
  highSearchLatency: 500, // ms
  highErrorRate: 5, // percentage
  lowCacheHitRate: 80 // percentage
};
```

## Security

### Input Validation
```typescript
// Server-side validation
const voucherValidation = {
  title: {
    required: true,
    maxLength: 200,
    sanitize: true
  },
  originalPrice: {
    required: true,
    type: 'number',
    min: 1,
    max: 1000000
  },
  salePrice: {
    required: true,
    type: 'number',
    min: 1,
    custom: (value, data) => value < data.originalPrice
  },
  images: {
    maxCount: 5,
    maxSize: 5242880, // 5MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp']
  }
};
```

### File Upload Security
```typescript
// Image upload security
const validateImage = async (file: Buffer): Promise<boolean> => {
  // Check file signature
  const signature = file.slice(0, 4);
  const validSignatures = [
    [0xFF, 0xD8, 0xFF], // JPEG
    [0x89, 0x50, 0x4E, 0x47], // PNG
    [0x52, 0x49, 0x46, 0x46] // WebP
  ];
  
  // Virus scanning
  await virusScanner.scan(file);
  
  // Image processing to strip metadata
  return sharp(file).jpeg({ quality: 85 }).toBuffer();
};
```

### Data Privacy
```typescript
// GDPR compliance
const anonymizeVoucher = (voucher: Voucher): PublicVoucher => {
  return {
    ...voucher,
    seller: {
      id: voucher.seller.id,
      name: voucher.seller.name,
      rating: voucher.seller.rating,
      isVerified: voucher.seller.isVerified,
      // Remove sensitive data
      email: undefined,
      phone: undefined
    }
  };
};
```

## Deployment

### Environment Variables
```bash
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=pointspalace
DB_USER=voucher_service
DB_PASSWORD=secure_password

# Redis
REDIS_URL=redis://localhost:6379

# File Storage
AWS_S3_BUCKET=pointspalace-vouchers
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key

# CDN
CLOUDFLARE_ZONE_ID=your_zone_id
CLOUDFLARE_API_TOKEN=your_api_token

# Search
ELASTICSEARCH_URL=http://localhost:9200

# Monitoring
SENTRY_DSN=your_sentry_dsn
NEW_RELIC_LICENSE_KEY=your_newrelic_key
```

### Docker Configuration
```dockerfile
# Dockerfile for voucher service
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Kubernetes Deployment
```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: voucher-service
spec:
  replicas: 3
  selector:
    matchLabels:
      app: voucher-service
  template:
    metadata:
      labels:
        app: voucher-service
    spec:
      containers:
      - name: voucher-service
        image: pointspalace/voucher-service:latest
        ports:
        - containerPort: 3000
        env:
        - name: NODE_ENV
          value: "production"
        - name: DB_HOST
          valueFrom:
            secretKeyRef:
              name: db-secret
              key: host
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
```

### Database Migration
```sql
-- Migration script for voucher system
-- Run with: npm run migrate

-- Create vouchers table
CREATE TABLE vouchers (
    -- Schema as defined above
);

-- Insert initial templates
INSERT INTO voucher_templates (id, name, description, template_data, category, is_popular) VALUES
('template-001', 'Amazon Gift Card', 'Standard Amazon gift card template', 
 '{"brand":"Amazon","category":"vouchers","type":"gift-card","condition":"new","deliveryMethod":"digital"}', 
 'vouchers', true);

-- Create indexes
CREATE INDEX CONCURRENTLY idx_vouchers_search ON vouchers USING gin(to_tsvector('english', title || ' ' || description));
```

### Monitoring and Alerting
```yaml
# monitoring/alerts.yml
groups:
  - name: voucher_service
    rules:
      - alert: VoucherServiceDown
        expr: up{job="voucher_service"} == 0
        for: 5m
        labels:
          severity: critical
        annotations:
          summary: "Voucher service is down"
          
      - alert: HighVoucherSearchLatency
        expr: histogram_quantile(0.95, rate(http_request_duration_seconds_bucket{job="voucher_service",endpoint="/search"}[5m])) > 0.5
        for: 10m
        labels:
          severity: warning
        annotations:
          summary: "High search latency detected"
          
      - alert: HighImageUploadFailures
        expr: rate(voucher_image_upload_failures_total[5m]) > 0.1
        for: 5m
        labels:
          severity: warning
        annotations:
          summary: "High image upload failure rate"
```

### Deployment Scripts
```bash
#!/bin/bash
# deploy-voucher-service.sh

set -e

echo "Starting voucher service deployment..."

# Pull latest code
git pull origin main

# Install dependencies
npm ci

# Run database migrations
npm run migrate

# Build application
npm run build

# Run tests
npm test

# Build Docker image
docker build -t voucher-service:latest .

# Deploy to production
kubectl apply -f k8s/
kubectl rollout status deployment/voucher-service

# Health check
echo "Waiting for service to be healthy..."
timeout 60 bash -c 'while [[ "$(curl -s -o /dev/null -w ''%{http_code}'' http://localhost:3000/health)" != "200" ]]; do sleep 5; done'

echo "Voucher service deployed successfully!"
```

---

This completes the comprehensive Voucher Management API documentation. The system provides a complete solution for voucher posting and management with advanced features, proper error handling, security considerations, and production-ready deployment configurations. 