
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Calculator, ArrowRight, TrendingUp, Info, AlertCircle, RefreshCw, Search, Star, Clock } from "lucide-react";
import { usePointCategories, usePointTypesByCategory, useCalculatePoints, usePopularCalculations, useTopValuePointTypes, useSearchPointTypes, useConversionRates } from '../hooks/useSubscriptions';
import type { CalculationResult } from '../demo/points-calculator';

const PointCalculator = () => {
  const [category, setCategory] = useState("");
  const [pointType, setPointType] = useState("");
  const [points, setPoints] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // Hooks for API data
  const { categories, loading: categoriesLoading, error: categoriesError } = usePointCategories();
  const { pointTypes, loading: pointTypesLoading, error: pointTypesError } = usePointTypesByCategory(category);
  const { calculation, calculatePoints, loading: calculationLoading, error: calculationError } = useCalculatePoints();
  const { calculations: popularCalculations, loading: popularLoading } = usePopularCalculations();
  const { topPointTypes, loading: topPointTypesLoading } = useTopValuePointTypes(5);
  const { searchResults, searchPoints, loading: searchLoading } = useSearchPointTypes();
  const { conversionRates, loading: conversionLoading } = useConversionRates(pointType);

  // Handle search
  useEffect(() => {
    if (searchQuery.trim()) {
      const debounceTimer = setTimeout(() => {
        searchPoints(searchQuery);
      }, 300);
      return () => clearTimeout(debounceTimer);
    }
  }, [searchQuery, searchPoints]);

  const handleCalculate = async () => {
    if (!pointType || !points) return;
    
    const pointsNum = parseInt(points);
    if (isNaN(pointsNum) || pointsNum <= 0) return;
    
    await calculatePoints({
      pointTypeId: pointType,
      points: pointsNum
    });
  };

  const handlePopularCalculation = async (calc: CalculationResult) => {
    setCategory(calc.pointTypeId.includes('credit') ? 'credit-cards' : 
                calc.pointTypeId.includes('air') || calc.pointTypeId.includes('vistara') || calc.pointTypeId.includes('emirates') || calc.pointTypeId.includes('qatar') || calc.pointTypeId.includes('indigo') || calc.pointTypeId.includes('spicejet') ? 'airlines' : 'hotels');
    setPointType(calc.pointTypeId);
    setPoints(calc.inputPoints.toString());
    await calculatePoints({
      pointTypeId: calc.pointTypeId,
      points: calc.inputPoints
    });
  };

  const getCurrentPointTypes = () => {
    if (searchQuery.trim()) {
      return searchResults;
    }
    return pointTypes;
  };

  const selectedPointType = pointTypes.find(pt => pt.id === pointType);

  if (categoriesError) {
    return (
      <Card className="bg-gradient-to-br from-blue-50 to-green-50 border-2 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Calculator className="h-6 w-6 text-blue-600" />
            Points Value Calculator
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Alert className="border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800">
              Failed to load calculator data: {categoriesError}
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => window.location.reload()}
                className="ml-2"
              >
                <RefreshCw className="h-3 w-3 mr-1" />
                Retry
              </Button>
            </AlertDescription>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-br from-blue-50 to-green-50 border-2 border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-2xl">
            <Calculator className="h-6 w-6 text-blue-600" />
            Points Value Calculator
          </CardTitle>
          <p className="text-gray-600">
            Calculate the exact cash value of your reward points instantly
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <Input
              placeholder="Search point types (e.g., HDFC, Vistara, Marriott)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Main Calculator */}
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              {categoriesLoading ? (
                <Skeleton className="h-10 w-full" />
              ) : (
                <Select value={category} onValueChange={setCategory} disabled={!!searchQuery.trim()}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        <div className="flex items-center gap-2">
                          <span>{cat.icon}</span>
                          <span>{cat.name}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Point Type</label>
              {pointTypesLoading || searchLoading ? (
                <Skeleton className="h-10 w-full" />
              ) : (
                <Select value={pointType} onValueChange={setPointType} disabled={!category && !searchQuery.trim()}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select point type" />
                  </SelectTrigger>
                  <SelectContent>
                    {getCurrentPointTypes().map((pt) => (
                      <SelectItem key={pt.id} value={pt.id}>
                        <div className="flex items-center justify-between w-full">
                          <span>{pt.name}</span>
                          <Badge className={`ml-2 ${pt.tier === 'elite' ? 'bg-purple-100 text-purple-800' : 
                                          pt.tier === 'premium' ? 'bg-blue-100 text-blue-800' : 
                                          'bg-gray-100 text-gray-800'}`}>
                            ₹{pt.rate}
                          </Badge>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
              {pointTypesError && (
                <p className="text-sm text-red-600 mt-1">{pointTypesError}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Number of Points</label>
              <Input
                type="number"
                placeholder="Enter points"
                value={points}
                onChange={(e) => setPoints(e.target.value)}
                min={selectedPointType?.minPoints || 1}
                max={selectedPointType?.maxPoints || undefined}
              />
              {selectedPointType && (
                <p className="text-xs text-gray-500 mt-1">
                  Min: {selectedPointType.minPoints?.toLocaleString()} | 
                  Max: {selectedPointType.maxPoints?.toLocaleString()}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
                         <Button 
               onClick={handleCalculate}
               className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
               disabled={!pointType || !points || calculationLoading}
             >
               {calculationLoading ? 'Calculating...' : 'Calculate Value'}
             </Button>

            {calculation && calculation.calculatedValue > 0 && (
              <div className="flex items-center gap-2 text-2xl font-bold">
                <span className="text-gray-600">{calculation.inputPoints.toLocaleString()} points</span>
                <ArrowRight className="h-5 w-5 text-gray-400" />
                <span className="text-green-600">₹{calculation.calculatedValue.toFixed(2)}</span>
              </div>
            )}
          </div>

          {calculationError && (
            <Alert className="border-red-200 bg-red-50">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertDescription className="text-red-800">
                {calculationError}
              </AlertDescription>
            </Alert>
          )}

          {/* Calculation Details */}
          {calculation && (
            <div className="bg-white p-4 rounded-lg border space-y-3">
              <h4 className="font-semibold flex items-center gap-2">
                <Info className="h-4 w-4" />
                Calculation Details
              </h4>
              <div className="space-y-2 text-sm">
                <p><strong>Point Type:</strong> {calculation.pointTypeName}</p>
                <p><strong>Formula:</strong> {calculation.formula}</p>
                <p><strong>Rate:</strong> ₹{calculation.rate} per point</p>
                {calculation.specialNotes && (
                  <p className="text-blue-600"><strong>Note:</strong> {calculation.specialNotes}</p>
                )}
              </div>
            </div>
          )}

          {/* Point Type Details */}
          {selectedPointType && (
            <div className="bg-white p-4 rounded-lg border space-y-3">
              <h4 className="font-semibold">Point Type Information</h4>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <p><strong>Description:</strong> {selectedPointType.description}</p>
                  <p><strong>Tier:</strong> 
                    <Badge className={`ml-2 ${selectedPointType.tier === 'elite' ? 'bg-purple-100 text-purple-800' : 
                                    selectedPointType.tier === 'premium' ? 'bg-blue-100 text-blue-800' : 
                                    'bg-gray-100 text-gray-800'}`}>
                      {selectedPointType.tier}
                    </Badge>
                  </p>
                  <p><strong>Expiry:</strong> {selectedPointType.expiryPeriod}</p>
                </div>
                <div>
                  <p><strong>Transfer Partners:</strong></p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {selectedPointType.transferPartners?.slice(0, 3).map((partner, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {partner}
                      </Badge>
                    ))}
                    {(selectedPointType.transferPartners?.length || 0) > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{(selectedPointType.transferPartners?.length || 0) - 3} more
                      </Badge>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Conversion Rates */}
          {conversionRates && Object.keys(conversionRates).length > 0 && (
            <div className="bg-white p-4 rounded-lg border">
              <h4 className="font-semibold mb-3">Available Conversions</h4>
              <div className="space-y-2">
                {Object.entries(conversionRates).map(([key, value]: [string, any]) => (
                  <div key={key} className="flex items-center justify-between text-sm">
                    <span>{value.description}</span>
                    <Badge variant="outline">{value.ratio}</Badge>
                  </div>
                ))}
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Popular Calculations */}
      {popularCalculations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Popular Calculations
            </CardTitle>
            <p className="text-gray-600 text-sm">Quick access to commonly calculated point values</p>
          </CardHeader>
          <CardContent>
            {popularLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[...Array(6)].map((_, index) => (
                  <Skeleton key={index} className="h-20 w-full" />
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {popularCalculations.map((calc, index) => (
                  <Card 
                    key={index} 
                    className="cursor-pointer hover:shadow-md transition-shadow border-2 hover:border-blue-200"
                    onClick={() => handlePopularCalculation(calc)}
                  >
                    <CardContent className="p-4">
                      <div className="text-center space-y-2">
                        <h5 className="font-medium text-sm">{calc.pointTypeName}</h5>
                        <p className="text-lg font-bold text-blue-600">
                          {calc.inputPoints.toLocaleString()} pts
                        </p>
                        <ArrowRight className="h-4 w-4 mx-auto text-gray-400" />
                        <p className="text-lg font-bold text-green-600">
                          ₹{calc.calculatedValue.toFixed(2)}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Top Value Point Types */}
      {topPointTypes.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Highest Value Point Types
            </CardTitle>
            <p className="text-gray-600 text-sm">Point types offering the best redemption rates</p>
          </CardHeader>
          <CardContent>
            {topPointTypesLoading ? (
              <div className="space-y-3">
                {[...Array(5)].map((_, index) => (
                  <Skeleton key={index} className="h-16 w-full" />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {topPointTypes.map((pt, index) => (
                  <div key={pt.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-full font-bold text-sm">
                        {index + 1}
                      </div>
                      <div>
                        <h5 className="font-medium">{pt.name}</h5>
                        <p className="text-sm text-gray-600">{pt.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <Badge className={`${pt.tier === 'elite' ? 'bg-purple-100 text-purple-800' : 
                                      pt.tier === 'premium' ? 'bg-blue-100 text-blue-800' : 
                                      'bg-gray-100 text-gray-800'}`}>
                        ₹{pt.rate} per point
                      </Badge>
                      <p className="text-xs text-gray-500 mt-1">{pt.category.replace('-', ' ')}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default PointCalculator;
