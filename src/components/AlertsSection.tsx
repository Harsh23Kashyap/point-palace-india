
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Bell, Plus, Trash2, Settings, Target, TrendingDown, TrendingUp, CheckCircle, X } from "lucide-react";

const AlertsSection = () => {
  const [alerts, setAlerts] = useState([
    {
      id: "1",
      type: "price",
      category: "Credit Cards",
      item: "HDFC Infinia Points",
      condition: "below",
      targetValue: "₹0.45",
      currentValue: "₹0.50",
      status: "active",
      created: "2 days ago"
    },
    {
      id: "2",
      type: "availability",
      category: "Subscriptions",
      item: "Netflix Premium",
      condition: "available",
      targetValue: "Under ₹600/month",
      currentValue: "₹649/month",
      status: "triggered",
      created: "1 week ago"
    },
    {
      id: "3",
      type: "price",
      category: "Airlines",
      item: "Vistara Club Points",
      condition: "below",
      targetValue: "₹0.40",
      currentValue: "₹0.50",
      status: "active",
      created: "3 days ago"
    }
  ]);

  const [showCreateAlert, setShowCreateAlert] = useState(false);
  const [newAlert, setNewAlert] = useState({
    type: "price",
    category: "credit-cards",
    item: "",
    condition: "below",
    targetValue: "",
    notificationMethod: "email"
  });

  const handleCreateAlert = () => {
    const alert = {
      id: Date.now().toString(),
      type: newAlert.type,
      category: newAlert.category.replace("-", " ").replace(/\b\w/g, l => l.toUpperCase()),
      item: newAlert.item,
      condition: newAlert.condition,
      targetValue: newAlert.targetValue,
      currentValue: "Market Price",
      status: "active",
      created: "Just now"
    };
    setAlerts([alert, ...alerts]);
    setNewAlert({
      type: "price",
      category: "credit-cards",
      item: "",
      condition: "below",
      targetValue: "",
      notificationMethod: "email"
    });
    setShowCreateAlert(false);
  };

  const handleDeleteAlert = (alertId: string) => {
    setAlerts(alerts.filter(alert => alert.id !== alertId));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-blue-100 text-blue-800";
      case "triggered": return "bg-green-100 text-green-800";
      case "paused": return "bg-gray-100 text-gray-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active": return <Bell className="h-3 w-3" />;
      case "triggered": return <CheckCircle className="h-3 w-3" />;
      case "paused": return <Settings className="h-3 w-3" />;
      default: return <Bell className="h-3 w-3" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-2">
            <Bell className="h-8 w-8 text-blue-500" />
            Smart Alerts
          </h2>
          <p className="text-gray-600 mt-1">Get notified when your favorite deals become available</p>
        </div>
        <Button
          onClick={() => setShowCreateAlert(true)}
          className="bg-blue-600 hover:bg-blue-700 transform hover:scale-105 transition-all duration-200"
        >
          <Plus className="h-4 w-4 mr-2" />
          Create Alert
        </Button>
      </div>

      {/* Alert Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
          <CardContent className="pt-4 pb-3 text-center">
            <div className="text-2xl font-bold text-blue-600">{alerts.filter(a => a.status === 'active').length}</div>
            <p className="text-xs text-gray-600">Active Alerts</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
          <CardContent className="pt-4 pb-3 text-center">
            <div className="text-2xl font-bold text-green-600">{alerts.filter(a => a.status === 'triggered').length}</div>
            <p className="text-xs text-gray-600">Triggered Today</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
          <CardContent className="pt-4 pb-3 text-center">
            <div className="text-2xl font-bold text-orange-600">₹12,500</div>
            <p className="text-xs text-gray-600">Savings This Month</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
          <CardContent className="pt-4 pb-3 text-center">
            <div className="text-2xl font-bold text-purple-600">94%</div>
            <p className="text-xs text-gray-600">Alert Accuracy</p>
          </CardContent>
        </Card>
      </div>

      {/* Active Alerts */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Your Alerts</h3>
        {alerts.map((alert) => (
          <Card key={alert.id} className="bg-white/95 border-0 shadow-sm hover:shadow-md transition-all duration-200">
            <CardContent className="pt-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={getStatusColor(alert.status)}>
                      {getStatusIcon(alert.status)}
                      <span className="ml-1 capitalize">{alert.status}</span>
                    </Badge>
                    <Badge variant="outline" className="text-xs">{alert.category}</Badge>
                    <span className="text-xs text-gray-500">{alert.created}</span>
                  </div>
                  
                  <h4 className="font-medium text-gray-900 mb-1">{alert.item}</h4>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <Target className="h-3 w-3" />
                      <span>Target: {alert.targetValue}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {alert.condition === "below" ? (
                        <TrendingDown className="h-3 w-3 text-green-500" />
                      ) : (
                        <TrendingUp className="h-3 w-3 text-red-500" />
                      )}
                      <span>Current: {alert.currentValue}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-600">
                    <Settings className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeleteAlert(alert.id)}
                    className="text-gray-400 hover:text-red-500"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Create Alert Modal */}
      {showCreateAlert && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md bg-white animate-scale-in">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">Create New Alert</CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowCreateAlert(false)}
                  className="h-6 w-6 p-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Alert Type</label>
                  <Select value={newAlert.type} onValueChange={(value) => setNewAlert({...newAlert, type: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="price">Price Alert</SelectItem>
                      <SelectItem value="availability">Availability Alert</SelectItem>
                      <SelectItem value="new-listing">New Listing Alert</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                  <Select value={newAlert.category} onValueChange={(value) => setNewAlert({...newAlert, category: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="credit-cards">Credit Cards</SelectItem>
                      <SelectItem value="airlines">Airlines</SelectItem>
                      <SelectItem value="hotels">Hotels</SelectItem>
                      <SelectItem value="subscriptions">Subscriptions</SelectItem>
                      <SelectItem value="vouchers">Vouchers</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Item/Product</label>
                  <Input
                    placeholder="e.g., HDFC Infinia Points, Netflix Premium"
                    value={newAlert.item}
                    onChange={(e) => setNewAlert({...newAlert, item: e.target.value})}
                  />
                </div>

                {newAlert.type === "price" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Condition</label>
                      <Select value={newAlert.condition} onValueChange={(value) => setNewAlert({...newAlert, condition: value})}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="below">Price drops below</SelectItem>
                          <SelectItem value="above">Price goes above</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Target Price</label>
                      <Input
                        placeholder="e.g., ₹0.45, ₹500"
                        value={newAlert.targetValue}
                        onChange={(e) => setNewAlert({...newAlert, targetValue: e.target.value})}
                      />
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Notification Method</label>
                  <Select value={newAlert.notificationMethod} onValueChange={(value) => setNewAlert({...newAlert, notificationMethod: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="push">Push Notification</SelectItem>
                      <SelectItem value="sms">SMS</SelectItem>
                      <SelectItem value="all">All Methods</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    variant="outline"
                    onClick={() => setShowCreateAlert(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={handleCreateAlert}
                    disabled={!newAlert.item || (newAlert.type === "price" && !newAlert.targetValue)}
                    className="flex-1 bg-blue-600 hover:bg-blue-700"
                  >
                    Create Alert
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Popular Alert Templates */}
      <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
        <CardHeader>
          <CardTitle className="text-lg">Popular Alert Templates</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-3">
            <Button
              variant="outline"
              className="justify-start h-auto p-3 bg-white/80 hover:bg-white"
              onClick={() => {
                setNewAlert({
                  type: "price",
                  category: "credit-cards",
                  item: "HDFC Infinia Points",
                  condition: "below",
                  targetValue: "₹0.45",
                  notificationMethod: "email"
                });
                setShowCreateAlert(true);
              }}
            >
              <div className="text-left">
                <div className="font-medium">HDFC Infinia Points</div>
                <div className="text-xs text-gray-500">Alert when below ₹0.45/point</div>
              </div>
            </Button>
            <Button
              variant="outline"
              className="justify-start h-auto p-3 bg-white/80 hover:bg-white"
              onClick={() => {
                setNewAlert({
                  type: "price",
                  category: "subscriptions",
                  item: "Netflix Premium",
                  condition: "below",
                  targetValue: "₹600",
                  notificationMethod: "email"
                });
                setShowCreateAlert(true);
              }}
            >
              <div className="text-left">
                <div className="font-medium">Netflix Premium</div>
                <div className="text-xs text-gray-500">Alert when below ₹600/month</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AlertsSection;
