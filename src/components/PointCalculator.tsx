
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calculator, ArrowRight } from "lucide-react";

const pointsData = {
  "credit-cards": {
    "axis-edge-rewards": { name: "Axis EDGE Rewards", rate: 0.20 },
    "axis-edge-miles": { name: "Axis EDGE Miles", rate: 0.20 },
    "hdfc-infinia": { name: "HDFC Infinia/Regalia", rate: 0.50 },
    "icici-payback": { name: "ICICI Payback", rate: 0.25 },
    "yes-rewards": { name: "Yes Bank Rewards", rate: 0.10 },
    "sbi-simplysave": { name: "SBI SimplySave/Elite", rate: 0.25 },
    "sc-rewards": { name: "Standard Chartered Rewards", rate: 0.20 },
  },
  "airlines": {
    "air-india": { name: "Air India Flying Returns", rate: 0.35 },
    "vistara": { name: "Vistara Club Vistara", rate: 0.50 },
    "emirates": { name: "Emirates Skywards", rate: 0.60 },
    "qatar": { name: "Qatar Privilege Club", rate: 0.55 },
  },
  "hotels": {
    "marriott": { name: "Marriott Bonvoy", rate: 0.55 },
    "accor": { name: "Accor ALL (per 2,000 points)", rate: 0.50 },
    "ihg": { name: "IHG Rewards", rate: 0.40 },
    "hilton": { name: "Hilton Honors", rate: 0.35 },
  },
};

const PointCalculator = () => {
  const [category, setCategory] = useState("");
  const [pointType, setPointType] = useState("");
  const [points, setPoints] = useState("");
  const [calculatedValue, setCalculatedValue] = useState(0);

  const handleCalculate = () => {
    if (!category || !pointType || !points) return;
    
    const pointsNum = parseInt(points);
    const rate = pointsData[category as keyof typeof pointsData][pointType]?.rate || 0;
    
    let value = pointsNum * rate;
    if (pointType === "accor") {
      // Special case for Accor - rate is per 2,000 points
      value = (pointsNum / 2000) * 1000;
    }
    
    setCalculatedValue(value);
  };

  const getCurrentPointTypes = () => {
    if (!category) return [];
    return Object.entries(pointsData[category as keyof typeof pointsData] || {});
  };

  return (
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
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Select category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="credit-cards">Credit Cards</SelectItem>
                <SelectItem value="airlines">Airlines</SelectItem>
                <SelectItem value="hotels">Hotels</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Point Type</label>
            <Select value={pointType} onValueChange={setPointType} disabled={!category}>
              <SelectTrigger>
                <SelectValue placeholder="Select point type" />
              </SelectTrigger>
              <SelectContent>
                {getCurrentPointTypes().map(([key, data]) => (
                  <SelectItem key={key} value={key}>
                    {data.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Number of Points</label>
            <Input
              type="number"
              placeholder="Enter points"
              value={points}
              onChange={(e) => setPoints(e.target.value)}
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Button 
            onClick={handleCalculate}
            className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
            disabled={!category || !pointType || !points}
          >
            Calculate Value
          </Button>

          {calculatedValue > 0 && (
            <div className="flex items-center gap-2 text-2xl font-bold">
              <span className="text-gray-600">{points} points</span>
              <ArrowRight className="h-5 w-5 text-gray-400" />
              <span className="text-green-600">₹{calculatedValue.toFixed(2)}</span>
            </div>
          )}
        </div>

        {category && pointType && (
          <div className="bg-white p-4 rounded-lg border">
            <h4 className="font-semibold mb-2">Rate Information</h4>
            <p className="text-sm text-gray-600">
              {pointsData[category as keyof typeof pointsData][pointType]?.name}: 
              <span className="font-medium text-green-600 ml-1">
                ₹{pointsData[category as keyof typeof pointsData][pointType]?.rate} per point
              </span>
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PointCalculator;
