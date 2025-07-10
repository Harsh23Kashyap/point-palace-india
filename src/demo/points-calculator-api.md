# Points Calculator API Documentation

Complete API documentation for the Points Value Calculator system that enables users to calculate reward points value, compare point types, and analyze redemption opportunities.

## Table of Contents
1. [Overview](#overview)
2. [Data Models](#data-models)
3. [API Endpoints](#api-endpoints)
4. [Request/Response Examples](#requestresponse-examples)
5. [React Hooks](#react-hooks)
6. [Component Integration](#component-integration)
7. [Database Schema](#database-schema)
8. [Business Logic](#business-logic)
9. [Error Handling](#error-handling)
10. [Security Considerations](#security-considerations)
11. [Performance Optimization](#performance-optimization)
12. [Testing](#testing)
13. [Migration & Deployment](#migration--deployment)

## Overview

The Points Calculator API provides comprehensive functionality for:
- **Point Valuation**: Calculate exact cash value of reward points
- **Point Type Management**: Handle different point programs (credit cards, airlines, hotels)
- **Comparison Tools**: Compare value across different point types
- **Popular Calculations**: Pre-calculated popular point scenarios
- **Search & Discovery**: Find optimal point redemption options
- **Conversion Rates**: Track point-to-point transfer ratios
- **Statistics & Analytics**: Analyze point program performance

### Key Features
- 20+ point types across 3 categories
- Special calculation formulas for different programs
- Real-time point value calculations
- Batch calculation support
- Point transfer partner tracking
- Tier-based point classification
- Expiry period management
- Search and filtering capabilities

## Data Models

### Core Interfaces

#### PointType
```typescript
interface PointType {
  id: string;                    // Unique identifier (e.g., "hdfc-infinia")
  name: string;                  // Display name (e.g., "HDFC Infinia/Regalia")
  rate: number;                  // Base rate per point (e.g., 0.50)
  category: 'credit-cards' | 'airlines' | 'hotels';
  description?: string;          // Detailed description
  specialCalculation?: 'per_2000_points' | 'per_1000_points' | 'standard';
  minPoints?: number;            // Minimum redemption threshold
  maxPoints?: number;            // Maximum allowed points
  transferPartners?: string[];   // Available transfer partners
  expiryPeriod?: string;        // Point expiry timeframe
  tier?: 'basic' | 'premium' | 'elite';  // Program tier
  isActive: boolean;             // Whether currently available
  lastUpdated: string;           // Last modification date
}
```

#### PointCategory
```typescript
interface PointCategory {
  id: string;           // Category identifier
  name: string;         // Display name
  description: string;  // Category description
  icon: string;         // Emoji or icon
  pointTypes: string[]; // Array of point type IDs
}
```

#### CalculatePointsParams
```typescript
interface CalculatePointsParams {
  pointTypeId: string;  // Point type to calculate
  points: number;       // Number of points to calculate
}
```

#### CalculationResult
```typescript
interface CalculationResult {
  pointTypeId: string;     // Original point type ID
  pointTypeName: string;   // Point type display name
  inputPoints: number;     // Input points amount
  calculatedValue: number; // Calculated cash value
  rate: number;            // Rate used in calculation
  formula: string;         // Calculation formula shown to user
  specialNotes?: string;   // Additional notes or warnings
}
```

#### PointsComparison
```typescript
interface PointsComparison {
  pointType1: string;    // First point type name
  pointType2: string;    // Second point type name
  points: number;        // Points amount compared
  value1: number;        // Value from first point type
  value2: number;        // Value from second point type
  difference: number;    // Absolute difference
  betterOption: string;  // Which option is better
}
```

### Request Parameters

#### GetPointTypesParams
```typescript
interface GetPointTypesParams {
  category?: 'credit-cards' | 'airlines' | 'hotels' | 'all';
  tier?: 'basic' | 'premium' | 'elite' | 'all';
  isActive?: boolean;
  sortBy?: 'name' | 'rate' | 'lastUpdated';
  limit?: number;
  offset?: number;
}
```

## API Endpoints

### 1. Get Point Types
**GET** `/api/point-types`

Retrieve point types with optional filtering and sorting.

#### Parameters
- `category` (optional): Filter by point category
- `tier` (optional): Filter by tier level
- `isActive` (optional): Filter by active status
- `sortBy` (optional): Sort order
- `limit` (optional): Number of results to return
- `offset` (optional): Pagination offset

#### Response
```typescript
ApiResponse<PointType[]>
```

### 2. Get Point Type by ID
**GET** `/api/point-types/{id}`

Retrieve specific point type details.

#### Parameters
- `id` (required): Point type identifier

#### Response
```typescript
ApiResponse<PointType | null>
```

### 3. Get Point Categories
**GET** `/api/point-categories`

Retrieve all available point categories.

#### Response
```typescript
ApiResponse<PointCategory[]>
```

### 4. Get Point Types by Category
**GET** `/api/point-categories/{categoryId}/point-types`

Retrieve all active point types in a specific category.

#### Parameters
- `categoryId` (required): Category identifier

#### Response
```typescript
ApiResponse<PointType[]>
```

### 5. Calculate Points Value
**POST** `/api/calculate-points`

Calculate the cash value of points for a specific point type.

#### Request Body
```typescript
{
  pointTypeId: string;
  points: number;
}
```

#### Response
```typescript
ApiResponse<CalculationResult>
```

### 6. Compare Point Types
**POST** `/api/compare-points`

Compare value between two point types for the same points amount.

#### Request Body
```typescript
{
  pointType1Id: string;
  pointType2Id: string;
  points: number;
}
```

#### Response
```typescript
ApiResponse<PointsComparison>
```

### 7. Get Popular Calculations
**GET** `/api/popular-calculations`

Retrieve pre-calculated popular point scenarios.

#### Response
```typescript
ApiResponse<CalculationResult[]>
```

### 8. Get Top Value Point Types
**GET** `/api/top-value-point-types`

Retrieve point types with highest redemption rates.

#### Parameters
- `limit` (optional): Number of results (default: 10)

#### Response
```typescript
ApiResponse<PointType[]>
```

### 9. Search Point Types
**GET** `/api/search-point-types`

Search point types by name, description, or transfer partners.

#### Parameters
- `query` (required): Search query string

#### Response
```typescript
ApiResponse<PointType[]>
```

### 10. Get Point Type Statistics
**GET** `/api/point-type-statistics`

Retrieve aggregated statistics about point types.

#### Response
```typescript
ApiResponse<{
  totalPointTypes: number;
  averageRate: number;
  topRate: number;
  categoryCounts: { [key: string]: number };
  tierCounts: { [key: string]: number };
}>
```

### 11. Get Conversion Rates
**GET** `/api/conversion-rates/{pointTypeId}`

Retrieve available point-to-point conversion rates.

#### Parameters
- `pointTypeId` (required): Source point type ID

#### Response
```typescript
ApiResponse<any>
```

### 12. Batch Calculate
**POST** `/api/batch-calculate`

Calculate values for multiple point types simultaneously.

#### Request Body
```typescript
{
  calculations: CalculatePointsParams[];
}
```

#### Response
```typescript
ApiResponse<CalculationResult[]>
```

## Request/Response Examples

### Calculate HDFC Infinia Points
```bash
# Request
curl -X POST "/api/calculate-points" \
  -H "Content-Type: application/json" \
  -d '{
    "pointTypeId": "hdfc-infinia",
    "points": 50000
  }'

# Response
{
  "data": {
    "pointTypeId": "hdfc-infinia",
    "pointTypeName": "HDFC Infinia/Regalia",
    "inputPoints": 50000,
    "calculatedValue": 25000.00,
    "rate": 0.50,
    "formula": "50000 × ₹0.5 = ₹25000.00",
    "specialNotes": "Expires in: 5 years"
  },
  "status": 200,
  "message": "Points value calculated successfully"
}
```

### Search Point Types
```bash
# Request
curl "/api/search-point-types?query=vistara"

# Response
{
  "data": [
    {
      "id": "vistara",
      "name": "Vistara Club Vantage",
      "rate": 0.50,
      "category": "airlines",
      "description": "Vistara's premium frequent flyer program with tier benefits",
      "tier": "premium",
      "transferPartners": ["Singapore Airlines", "Club Vantage Partners"],
      "expiryPeriod": "3 years",
      "isActive": true
    }
  ],
  "status": 200,
  "message": "Search completed successfully"
}
```

### Compare Point Types
```bash
# Request
curl -X POST "/api/compare-points" \
  -H "Content-Type: application/json" \
  -d '{
    "pointType1Id": "hdfc-infinia",
    "pointType2Id": "vistara",
    "points": 25000
  }'

# Response
{
  "data": {
    "pointType1": "HDFC Infinia/Regalia",
    "pointType2": "Vistara Club Vantage",
    "points": 25000,
    "value1": 12500.00,
    "value2": 12500.00,
    "difference": 0.00,
    "betterOption": "Equal"
  },
  "status": 200,
  "message": "Point types compared successfully"
}
```

### Get Point Type Statistics
```bash
# Request
curl "/api/point-type-statistics"

# Response
{
  "data": {
    "totalPointTypes": 20,
    "averageRate": 0.375,
    "topRate": 0.60,
    "categoryCounts": {
      "credit-cards": 8,
      "airlines": 6,
      "hotels": 6
    },
    "tierCounts": {
      "basic": 6,
      "premium": 8,
      "elite": 6
    }
  },
  "status": 200,
  "message": "Point type statistics fetched successfully"
}
```

## React Hooks

### usePointTypes
Fetch point types with filtering and sorting.

```typescript
const { pointTypes, loading, error, refetch } = usePointTypes({
  category: 'credit-cards',
  tier: 'premium',
  sortBy: 'rate',
  limit: 10
});
```

### useCalculatePoints
Calculate point values with loading state management.

```typescript
const { calculation, calculatePoints, loading, error } = useCalculatePoints();

// Usage
const handleCalculate = async () => {
  const result = await calculatePoints({
    pointTypeId: 'hdfc-infinia',
    points: 50000
  });
};
```

### usePopularCalculations
Fetch pre-calculated popular scenarios.

```typescript
const { calculations, loading, error } = usePopularCalculations();
```

### useTopValuePointTypes
Get highest value point types.

```typescript
const { topPointTypes, loading, error } = useTopValuePointTypes(5);
```

### useSearchPointTypes
Search functionality with debouncing.

```typescript
const { searchResults, searchPoints, loading, error } = useSearchPointTypes();

// Usage
useEffect(() => {
  if (query.trim()) {
    const timer = setTimeout(() => searchPoints(query), 300);
    return () => clearTimeout(timer);
  }
}, [query]);
```

### useComparePointTypes
Compare two point types.

```typescript
const { comparison, comparePoints, loading, error } = useComparePointTypes();

// Usage
const handleCompare = async () => {
  const result = await comparePoints('hdfc-infinia', 'vistara', 25000);
};
```

## Component Integration

### Basic Calculator Implementation
```tsx
import { useState } from 'react';
import { usePointCategories, usePointTypesByCategory, useCalculatePoints } from '../hooks/useSubscriptions';

const PointCalculator = () => {
  const [category, setCategory] = useState('');
  const [pointType, setPointType] = useState('');
  const [points, setPoints] = useState('');

  const { categories, loading: categoriesLoading } = usePointCategories();
  const { pointTypes } = usePointTypesByCategory(category);
  const { calculation, calculatePoints, loading } = useCalculatePoints();

  const handleCalculate = async () => {
    if (!pointType || !points) return;
    await calculatePoints({
      pointTypeId: pointType,
      points: parseInt(points)
    });
  };

  return (
    <div className="space-y-4">
      {/* Category Selection */}
      <select 
        value={category} 
        onChange={(e) => setCategory(e.target.value)}
        disabled={categoriesLoading}
      >
        <option value="">Select Category</option>
        {categories.map(cat => (
          <option key={cat.id} value={cat.id}>{cat.name}</option>
        ))}
      </select>

      {/* Point Type Selection */}
      <select 
        value={pointType} 
        onChange={(e) => setPointType(e.target.value)}
        disabled={!category}
      >
        <option value="">Select Point Type</option>
        {pointTypes.map(pt => (
          <option key={pt.id} value={pt.id}>{pt.name}</option>
        ))}
      </select>

      {/* Points Input */}
      <input
        type="number"
        value={points}
        onChange={(e) => setPoints(e.target.value)}
        placeholder="Enter points"
      />

      {/* Calculate Button */}
      <button 
        onClick={handleCalculate}
        disabled={!pointType || !points || loading}
      >
        {loading ? 'Calculating...' : 'Calculate Value'}
      </button>

      {/* Result Display */}
      {calculation && (
        <div>
          <h3>Result: ₹{calculation.calculatedValue.toFixed(2)}</h3>
          <p>{calculation.formula}</p>
          {calculation.specialNotes && (
            <p className="text-blue-600">{calculation.specialNotes}</p>
          )}
        </div>
      )}
    </div>
  );
};
```

### Advanced Features Implementation
```tsx
// Popular calculations section
const PopularCalculations = () => {
  const { calculations, loading } = usePopularCalculations();
  const { calculatePoints } = useCalculatePoints();

  const handleQuickCalculate = async (calc: CalculationResult) => {
    await calculatePoints({
      pointTypeId: calc.pointTypeId,
      points: calc.inputPoints
    });
  };

  return (
    <div className="grid grid-cols-3 gap-4">
      {calculations.map((calc, index) => (
        <div 
          key={index}
          onClick={() => handleQuickCalculate(calc)}
          className="cursor-pointer p-4 border rounded hover:bg-gray-50"
        >
          <h4>{calc.pointTypeName}</h4>
          <p>{calc.inputPoints.toLocaleString()} points</p>
          <p className="font-bold">₹{calc.calculatedValue.toFixed(2)}</p>
        </div>
      ))}
    </div>
  );
};

// Comparison tool
const PointComparison = () => {
  const { comparison, comparePoints, loading } = useComparePointTypes();
  const [pointType1, setPointType1] = useState('');
  const [pointType2, setPointType2] = useState('');
  const [points, setPoints] = useState('');

  const handleCompare = async () => {
    if (!pointType1 || !pointType2 || !points) return;
    await comparePoints(pointType1, pointType2, parseInt(points));
  };

  return (
    <div>
      {/* Comparison inputs */}
      <div className="grid grid-cols-3 gap-4">
        <select value={pointType1} onChange={(e) => setPointType1(e.target.value)}>
          <option value="">First Point Type</option>
          {/* Point type options */}
        </select>
        <select value={pointType2} onChange={(e) => setPointType2(e.target.value)}>
          <option value="">Second Point Type</option>
          {/* Point type options */}
        </select>
        <input
          type="number"
          value={points}
          onChange={(e) => setPoints(e.target.value)}
          placeholder="Points to compare"
        />
      </div>

      <button onClick={handleCompare} disabled={loading}>
        Compare
      </button>

      {/* Comparison result */}
      {comparison && (
        <div className="mt-4 p-4 border rounded">
          <h3>Comparison Result</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4>{comparison.pointType1}</h4>
              <p>₹{comparison.value1.toFixed(2)}</p>
            </div>
            <div>
              <h4>{comparison.pointType2}</h4>
              <p>₹{comparison.value2.toFixed(2)}</p>
            </div>
          </div>
          <p className="mt-2 font-bold">
            Better Option: {comparison.betterOption}
            {comparison.difference > 0 && (
              <span> (₹{comparison.difference.toFixed(2)} difference)</span>
            )}
          </p>
        </div>
      )}
    </div>
  );
};
```

## Database Schema

### Tables

#### point_types
```sql
CREATE TABLE point_types (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  rate DECIMAL(10,4) NOT NULL,
  category ENUM('credit-cards', 'airlines', 'hotels') NOT NULL,
  description TEXT,
  special_calculation ENUM('per_2000_points', 'per_1000_points', 'standard') DEFAULT 'standard',
  min_points INT DEFAULT 1,
  max_points INT,
  expiry_period VARCHAR(50),
  tier ENUM('basic', 'premium', 'elite') DEFAULT 'basic',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category (category),
  INDEX idx_tier (tier),
  INDEX idx_active (is_active),
  INDEX idx_rate (rate)
);
```

#### point_categories
```sql
CREATE TABLE point_categories (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  icon VARCHAR(10),
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### point_transfer_partners
```sql
CREATE TABLE point_transfer_partners (
  id INT AUTO_INCREMENT PRIMARY KEY,
  point_type_id VARCHAR(50),
  partner_name VARCHAR(200) NOT NULL,
  transfer_ratio VARCHAR(20),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (point_type_id) REFERENCES point_types(id) ON DELETE CASCADE,
  INDEX idx_point_type (point_type_id)
);
```

#### point_calculations_log
```sql
CREATE TABLE point_calculations_log (
  id INT AUTO_INCREMENT PRIMARY KEY,
  point_type_id VARCHAR(50),
  points_amount INT NOT NULL,
  calculated_value DECIMAL(10,2) NOT NULL,
  rate_used DECIMAL(10,4) NOT NULL,
  user_session VARCHAR(100),
  ip_address VARCHAR(45),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (point_type_id) REFERENCES point_types(id),
  INDEX idx_point_type (point_type_id),
  INDEX idx_created_at (created_at)
);
```

#### point_conversion_rates
```sql
CREATE TABLE point_conversion_rates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  from_point_type_id VARCHAR(50),
  to_point_type_id VARCHAR(50),
  ratio_from INT NOT NULL,
  ratio_to INT NOT NULL,
  description VARCHAR(200),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (from_point_type_id) REFERENCES point_types(id),
  FOREIGN KEY (to_point_type_id) REFERENCES point_types(id),
  UNIQUE KEY unique_conversion (from_point_type_id, to_point_type_id)
);
```

### Indexes and Performance
```sql
-- Composite indexes for common queries
CREATE INDEX idx_category_tier_active ON point_types(category, tier, is_active);
CREATE INDEX idx_rate_desc ON point_types(rate DESC);
CREATE INDEX idx_updated_desc ON point_types(updated_at DESC);

-- Full-text search index for point type names and descriptions
ALTER TABLE point_types ADD FULLTEXT(name, description);

-- Partitioning for calculation logs (by month)
ALTER TABLE point_calculations_log 
PARTITION BY RANGE (YEAR(created_at)*100 + MONTH(created_at)) (
  PARTITION p202401 VALUES LESS THAN (202402),
  PARTITION p202402 VALUES LESS THAN (202403),
  -- ... additional partitions
  PARTITION pmax VALUES LESS THAN MAXVALUE
);
```

## Business Logic

### Calculation Formulas

#### Standard Calculation
```typescript
const standardCalculation = (points: number, rate: number): number => {
  return points * rate;
};
```

#### Per 2,000 Points (Accor ALL)
```typescript
const per2000PointsCalculation = (points: number, rate: number): number => {
  return (points / 2000) * 1000;
};
```

#### Per 1,000 Points
```typescript
const per1000PointsCalculation = (points: number, rate: number): number => {
  return (points / 1000) * rate * 1000;
};
```

### Validation Rules

#### Point Amount Validation
```typescript
const validatePointAmount = (pointType: PointType, points: number): ValidationResult => {
  if (points < (pointType.minPoints || 1)) {
    return {
      isValid: false,
      error: `Minimum ${pointType.minPoints} points required`
    };
  }
  
  if (pointType.maxPoints && points > pointType.maxPoints) {
    return {
      isValid: false,
      error: `Maximum ${pointType.maxPoints} points allowed`
    };
  }
  
  return { isValid: true };
};
```

#### Rate Calculation Logic
```typescript
const calculatePointValue = (pointType: PointType, points: number): CalculationResult => {
  // Validate inputs
  const validation = validatePointAmount(pointType, points);
  if (!validation.isValid) {
    throw new Error(validation.error);
  }
  
  // Check if point type is active
  if (!pointType.isActive) {
    throw new Error('Point type is not active');
  }
  
  // Apply calculation formula
  const calculationType = pointType.specialCalculation || 'standard';
  let calculatedValue: number;
  let formula: string;
  
  switch (calculationType) {
    case 'per_2000_points':
      calculatedValue = (points / 2000) * 1000;
      formula = `(${points} ÷ 2000) × ₹1000 = ₹${calculatedValue.toFixed(2)}`;
      break;
    case 'per_1000_points':
      calculatedValue = (points / 1000) * pointType.rate * 1000;
      formula = `(${points} ÷ 1000) × ₹${pointType.rate * 1000} = ₹${calculatedValue.toFixed(2)}`;
      break;
    default:
      calculatedValue = points * pointType.rate;
      formula = `${points} × ₹${pointType.rate} = ₹${calculatedValue.toFixed(2)}`;
  }
  
  return {
    pointTypeId: pointType.id,
    pointTypeName: pointType.name,
    inputPoints: points,
    calculatedValue,
    rate: pointType.rate,
    formula
  };
};
```

### Point Comparison Algorithm
```typescript
const comparePointTypes = (
  pointType1: PointType, 
  pointType2: PointType, 
  points: number
): PointsComparison => {
  const result1 = calculatePointValue(pointType1, points);
  const result2 = calculatePointValue(pointType2, points);
  
  const difference = Math.abs(result1.calculatedValue - result2.calculatedValue);
  const betterOption = result1.calculatedValue > result2.calculatedValue ? 
    pointType1.name : 
    result2.calculatedValue > result1.calculatedValue ? 
    pointType2.name : 
    'Equal';
  
  return {
    pointType1: pointType1.name,
    pointType2: pointType2.name,
    points,
    value1: result1.calculatedValue,
    value2: result2.calculatedValue,
    difference,
    betterOption
  };
};
```

## Error Handling

### Error Types
```typescript
enum PointCalculatorErrorCodes {
  POINT_TYPE_NOT_FOUND = 'POINT_TYPE_NOT_FOUND',
  POINT_TYPE_INACTIVE = 'POINT_TYPE_INACTIVE',
  INVALID_POINT_AMOUNT = 'INVALID_POINT_AMOUNT',
  POINTS_BELOW_MINIMUM = 'POINTS_BELOW_MINIMUM',
  POINTS_ABOVE_MAXIMUM = 'POINTS_ABOVE_MAXIMUM',
  CALCULATION_ERROR = 'CALCULATION_ERROR',
  VALIDATION_ERROR = 'VALIDATION_ERROR'
}
```

### Error Response Format
```typescript
interface ErrorResponse {
  error: {
    code: PointCalculatorErrorCodes;
    message: string;
    details?: any;
    timestamp: string;
  };
  status: number;
}
```

### Client-Side Error Handling
```typescript
const handleCalculationError = (error: any) => {
  switch (error.code) {
    case PointCalculatorErrorCodes.POINT_TYPE_NOT_FOUND:
      showError('Point type not found. Please select a valid point type.');
      break;
    case PointCalculatorErrorCodes.POINTS_BELOW_MINIMUM:
      showError(`Minimum ${error.details.minPoints} points required for this redemption.`);
      break;
    case PointCalculatorErrorCodes.POINTS_ABOVE_MAXIMUM:
      showError(`Maximum ${error.details.maxPoints} points allowed for this redemption.`);
      break;
    default:
      showError('An error occurred while calculating points. Please try again.');
  }
};
```

## Security Considerations

### Input Validation
```typescript
// Sanitize point amounts
const sanitizePointAmount = (points: any): number => {
  const parsed = parseInt(points);
  if (isNaN(parsed) || parsed < 0) {
    throw new Error('Invalid point amount');
  }
  if (parsed > 10000000) { // 10 million max
    throw new Error('Point amount too large');
  }
  return parsed;
};

// Validate point type IDs
const validatePointTypeId = (id: string): boolean => {
  return /^[a-z0-9\-]+$/.test(id) && id.length <= 50;
};
```

### Rate Limiting
```typescript
// Rate limiting configuration
const rateLimits = {
  calculate: { requests: 100, window: '1h' },
  search: { requests: 200, window: '1h' },
  compare: { requests: 50, window: '1h' }
};

// Implementation
app.use('/api/calculate-points', rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 100, // 100 requests per hour
  message: 'Too many calculation requests, please try again later.'
}));
```

### Data Protection
- Point types marked as `isActive: false` are excluded from public APIs
- Calculation logs anonymize user data after 90 days
- Transfer partner information is cached and updated daily
- Rate updates require admin authentication

### XSS Prevention
```typescript
// Sanitize user inputs
import DOMPurify from 'dompurify';

const sanitizeSearchQuery = (query: string): string => {
  return DOMPurify.sanitize(query).substring(0, 100);
};
```

## Performance Optimization

### Caching Strategy
```typescript
// Redis caching for point types
const CACHE_KEYS = {
  POINT_TYPES: 'point_types:all',
  POINT_CATEGORIES: 'point_categories:all',
  TOP_VALUE_TYPES: 'point_types:top_value',
  POPULAR_CALCULATIONS: 'calculations:popular'
};

// Cache implementation
const getCachedPointTypes = async (): Promise<PointType[]> => {
  const cached = await redis.get(CACHE_KEYS.POINT_TYPES);
  if (cached) {
    return JSON.parse(cached);
  }
  
  const pointTypes = await fetchPointTypesFromDB();
  await redis.setex(CACHE_KEYS.POINT_TYPES, 3600, JSON.stringify(pointTypes)); // 1 hour TTL
  return pointTypes;
};
```

### Database Optimization
```sql
-- Optimized query for point type search
SELECT pt.*, GROUP_CONCAT(ptp.partner_name) as transfer_partners
FROM point_types pt
LEFT JOIN point_transfer_partners ptp ON pt.id = ptp.point_type_id AND ptp.is_active = TRUE
WHERE pt.is_active = TRUE
  AND (pt.name LIKE ? OR pt.description LIKE ?)
GROUP BY pt.id
ORDER BY pt.rate DESC
LIMIT 20;

-- Index for search optimization
CREATE INDEX idx_search ON point_types(is_active, name, description);
```

### Frontend Optimization
```typescript
// Memoized calculations
const memoizedCalculations = useMemo(() => {
  return calculations.reduce((acc, calc) => {
    acc[`${calc.pointTypeId}_${calc.inputPoints}`] = calc;
    return acc;
  }, {} as Record<string, CalculationResult>);
}, [calculations]);

// Debounced search
const debouncedSearch = useCallback(
  debounce((query: string) => {
    searchPoints(query);
  }, 300),
  [searchPoints]
);

// Virtual scrolling for large lists
const VirtualizedPointTypeList = ({ pointTypes }) => {
  return (
    <FixedSizeList
      height={400}
      itemCount={pointTypes.length}
      itemSize={60}
      itemData={pointTypes}
    >
      {PointTypeRow}
    </FixedSizeList>
  );
};
```

## Testing

### Unit Tests
```typescript
// Point calculation tests
describe('Point Calculator', () => {
  describe('calculatePointValue', () => {
    it('should calculate standard points correctly', () => {
      const pointType: PointType = {
        id: 'test-points',
        name: 'Test Points',
        rate: 0.5,
        category: 'credit-cards',
        specialCalculation: 'standard',
        isActive: true,
        lastUpdated: '2024-01-01'
      };
      
      const result = calculatePointValue(pointType, 1000);
      
      expect(result.calculatedValue).toBe(500);
      expect(result.formula).toBe('1000 × ₹0.5 = ₹500.00');
    });
    
    it('should handle per_2000_points calculation', () => {
      const pointType: PointType = {
        id: 'accor',
        name: 'Accor ALL',
        rate: 0.5,
        category: 'hotels',
        specialCalculation: 'per_2000_points',
        isActive: true,
        lastUpdated: '2024-01-01'
      };
      
      const result = calculatePointValue(pointType, 4000);
      
      expect(result.calculatedValue).toBe(2000);
      expect(result.formula).toBe('(4000 ÷ 2000) × ₹1000 = ₹2000.00');
    });
    
    it('should validate minimum points', () => {
      const pointType: PointType = {
        id: 'test-points',
        name: 'Test Points',
        rate: 0.5,
        category: 'credit-cards',
        minPoints: 1000,
        isActive: true,
        lastUpdated: '2024-01-01'
      };
      
      expect(() => calculatePointValue(pointType, 500))
        .toThrow('Minimum 1000 points required');
    });
  });
  
  describe('comparePointTypes', () => {
    it('should compare two point types correctly', () => {
      const pointType1: PointType = {
        id: 'type1',
        name: 'Type 1',
        rate: 0.4,
        category: 'credit-cards',
        isActive: true,
        lastUpdated: '2024-01-01'
      };
      
      const pointType2: PointType = {
        id: 'type2',
        name: 'Type 2',
        rate: 0.6,
        category: 'credit-cards',
        isActive: true,
        lastUpdated: '2024-01-01'
      };
      
      const comparison = comparePointTypes(pointType1, pointType2, 1000);
      
      expect(comparison.value1).toBe(400);
      expect(comparison.value2).toBe(600);
      expect(comparison.difference).toBe(200);
      expect(comparison.betterOption).toBe('Type 2');
    });
  });
});
```

### Integration Tests
```typescript
// API endpoint tests
describe('Points Calculator API', () => {
  it('should calculate points via API', async () => {
    const response = await request(app)
      .post('/api/calculate-points')
      .send({
        pointTypeId: 'hdfc-infinia',
        points: 50000
      })
      .expect(200);
    
    expect(response.body.data.calculatedValue).toBe(25000);
    expect(response.body.data.pointTypeName).toBe('HDFC Infinia/Regalia');
  });
  
  it('should handle invalid point type', async () => {
    const response = await request(app)
      .post('/api/calculate-points')
      .send({
        pointTypeId: 'invalid-type',
        points: 1000
      })
      .expect(404);
    
    expect(response.body.message).toBe('Point type not found');
  });
  
  it('should search point types', async () => {
    const response = await request(app)
      .get('/api/search-point-types?query=hdfc')
      .expect(200);
    
    expect(response.body.data).toBeInstanceOf(Array);
    expect(response.body.data.length).toBeGreaterThan(0);
    expect(response.body.data[0].name).toContain('HDFC');
  });
});
```

### React Component Tests
```typescript
// Component tests
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { PointCalculator } from '../PointCalculator';

describe('PointCalculator Component', () => {
  it('should render calculator form', () => {
    render(<PointCalculator />);
    
    expect(screen.getByText('Points Value Calculator')).toBeInTheDocument();
    expect(screen.getByLabelText('Category')).toBeInTheDocument();
    expect(screen.getByLabelText('Point Type')).toBeInTheDocument();
    expect(screen.getByLabelText('Number of Points')).toBeInTheDocument();
  });
  
  it('should calculate points on form submission', async () => {
    render(<PointCalculator />);
    
    // Select category
    fireEvent.change(screen.getByLabelText('Category'), {
      target: { value: 'credit-cards' }
    });
    
    // Wait for point types to load
    await waitFor(() => {
      expect(screen.getByText('HDFC Infinia/Regalia')).toBeInTheDocument();
    });
    
    // Select point type
    fireEvent.change(screen.getByLabelText('Point Type'), {
      target: { value: 'hdfc-infinia' }
    });
    
    // Enter points
    fireEvent.change(screen.getByLabelText('Number of Points'), {
      target: { value: '50000' }
    });
    
    // Submit form
    fireEvent.click(screen.getByText('Calculate Value'));
    
    // Check result
    await waitFor(() => {
      expect(screen.getByText('₹25000.00')).toBeInTheDocument();
    });
  });
  
  it('should show error for invalid inputs', async () => {
    render(<PointCalculator />);
    
    // Try to calculate without selections
    fireEvent.click(screen.getByText('Calculate Value'));
    
    // Should remain disabled
    expect(screen.getByText('Calculate Value')).toBeDisabled();
  });
});
```

## Migration & Deployment

### Environment Variables
```bash
# Points Calculator Configuration
POINTS_CALCULATOR_API_URL=https://api.pointspalace.com/v1
POINTS_CALCULATOR_CACHE_TTL=3600
POINTS_CALCULATOR_RATE_LIMIT_REQUESTS=100
POINTS_CALCULATOR_RATE_LIMIT_WINDOW=3600

# Database Configuration
POINTS_DB_HOST=localhost
POINTS_DB_PORT=3306
POINTS_DB_NAME=points_calculator
POINTS_DB_USER=points_user
POINTS_DB_PASS=secure_password

# Redis Configuration (for caching)
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=redis_password

# Monitoring
POINTS_CALCULATOR_LOG_LEVEL=info
SENTRY_DSN=https://your-sentry-dsn
```

### Docker Configuration
```dockerfile
# Dockerfile for Points Calculator Service
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy application code
COPY . .

# Build application
RUN npm run build

# Expose port
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3000/health || exit 1

# Start application
CMD ["npm", "start"]
```

### Database Migration Scripts
```sql
-- V1__create_points_calculator_tables.sql
-- Create initial point types table
CREATE TABLE point_types (
  id VARCHAR(50) PRIMARY KEY,
  name VARCHAR(200) NOT NULL,
  rate DECIMAL(10,4) NOT NULL,
  category ENUM('credit-cards', 'airlines', 'hotels') NOT NULL,
  description TEXT,
  special_calculation ENUM('per_2000_points', 'per_1000_points', 'standard') DEFAULT 'standard',
  min_points INT DEFAULT 1,
  max_points INT,
  expiry_period VARCHAR(50),
  tier ENUM('basic', 'premium', 'elite') DEFAULT 'basic',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert initial data
INSERT INTO point_types (id, name, rate, category, tier, description, min_points, max_points, expiry_period) VALUES
('hdfc-infinia', 'HDFC Infinia/Regalia', 0.50, 'credit-cards', 'premium', 'Premium HDFC credit card rewards with high-value redemption options', 500, 2000000, '5 years'),
('vistara', 'Vistara Club Vantage', 0.50, 'airlines', 'premium', 'Vistara\'s premium frequent flyer program with tier benefits', 2500, 1000000, '3 years'),
('marriott', 'Marriott Bonvoy', 0.55, 'hotels', 'elite', 'Marriott\'s global hotel loyalty program with elite benefits', 1000, 2000000, '2 years');

-- V2__add_transfer_partners.sql
CREATE TABLE point_transfer_partners (
  id INT AUTO_INCREMENT PRIMARY KEY,
  point_type_id VARCHAR(50),
  partner_name VARCHAR(200) NOT NULL,
  transfer_ratio VARCHAR(20),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (point_type_id) REFERENCES point_types(id) ON DELETE CASCADE
);

-- V3__add_calculation_logging.sql
CREATE TABLE point_calculations_log (
  id INT AUTO_INCREMENT PRIMARY KEY,
  point_type_id VARCHAR(50),
  points_amount INT NOT NULL,
  calculated_value DECIMAL(10,2) NOT NULL,
  rate_used DECIMAL(10,4) NOT NULL,
  user_session VARCHAR(100),
  ip_address VARCHAR(45),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (point_type_id) REFERENCES point_types(id),
  INDEX idx_point_type (point_type_id),
  INDEX idx_created_at (created_at)
);
```
