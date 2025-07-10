
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  User, 
  Shield, 
  TrendingUp, 
  Calendar, 
  Phone, 
  Mail, 
  Star, 
  IndianRupee,
  ShoppingBag,
  Award,
  Clock,
  CheckCircle,
  XCircle
} from "lucide-react";
import KYCModal from "./KYCModal";

interface ProfileSectionProps {
  user: {
    id: string;
    name: string;
    email?: string;
    phone?: string;
    avatar: string;
    kycStatus: 'verified' | 'pending' | 'rejected' | 'not-started';
    totalTrades: number;
    successRate: number;
    joinDate: string;
    totalEarnings: number;
  };
  onUserUpdate: (updatedUser: any) => void;
}

const ProfileSection = ({ user, onUserUpdate }: ProfileSectionProps) => {
  const [activeTab, setActiveTab] = useState("overview");

  const handleKYCStatusUpdate = (newStatus: 'verified' | 'pending' | 'rejected') => {
    const updatedUser = { ...user, kycStatus: newStatus };
    onUserUpdate(updatedUser);
  };

  // Safe name handling
  const userName = user?.name || 'User';
  const userInitials = userName.split(' ').map(n => n?.[0] || '').join('').toUpperCase() || 'U';

  const mockTrades = [
    {
      id: 1,
      type: 'bought',
      item: 'HDFC Credit Card Points',
      amount: 50000,
      price: 15000,
      date: '2024-06-28',
      status: 'completed',
      seller: 'RahulTrader'
    },
    {
      id: 2,
      type: 'sold',
      item: 'Axis Bank Reward Points',
      amount: 25000,
      price: 8750,
      date: '2024-06-25',
      status: 'completed',
      buyer: 'PointsCollector'
    },
    {
      id: 3,
      type: 'bought',
      item: 'Amazon Prime Subscription',
      amount: 1,
      price: 800,
      date: '2024-06-20',
      status: 'pending',
      seller: 'PrimeDeals'
    }
  ];

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" className="flex items-center space-x-2 hover:bg-gray-100 text-gray-700">
          <Avatar className="h-8 w-8">
            <AvatarImage src={user.avatar} alt={userName} />
            <AvatarFallback className="bg-blue-100 text-blue-600">
              {userInitials}
            </AvatarFallback>
          </Avatar>
          <span className="hidden md:block font-medium">{userName}</span>
        </Button>
      </DialogTrigger>
      
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-gray-800">Profile</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Profile Header */}
          <Card className="border-0 bg-gradient-to-r from-blue-50 to-green-50">
            <CardContent className="pt-6">
              <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6">
                <Avatar className="h-24 w-24">
                  <AvatarImage src={user.avatar} alt={userName} />
                  <AvatarFallback className="bg-blue-500 text-white text-2xl">
                    {userInitials}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 text-center md:text-left">
                  <div className="flex flex-col md:flex-row md:items-center md:space-x-3 mb-2">
                    <h2 className="text-2xl font-bold text-gray-800">{userName}</h2>
                    <div className="flex gap-2 justify-center md:justify-start mt-2 md:mt-0">
                      <Badge 
                        className={`${
                          user.kycStatus === 'verified' 
                            ? 'bg-green-100 text-green-800 border-green-200' 
                            : user.kycStatus === 'pending'
                            ? 'bg-yellow-100 text-yellow-800 border-yellow-200'
                            : 'bg-red-100 text-red-800 border-red-200'
                        }`}
                      >
                        <Shield className="h-3 w-3 mr-1" />
                        KYC {user.kycStatus === 'not-started' ? 'Not Started' : user.kycStatus}
                      </Badge>
                      <KYCModal 
                        currentStatus={user.kycStatus}
                        onStatusUpdate={handleKYCStatusUpdate}
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-1 text-sm text-gray-600">
                    {user.email && (
                      <div className="flex items-center justify-center md:justify-start space-x-2">
                        <Mail className="h-4 w-4" />
                        <span>{user.email}</span>
                      </div>
                    )}
                    {user.phone && (
                      <div className="flex items-center justify-center md:justify-start space-x-2">
                        <Phone className="h-4 w-4" />
                        <span>{user.phone}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-center md:justify-start space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>Joined {new Date(user.joinDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-blue-600">{user.totalTrades}</div>
                    <div className="text-xs text-gray-600">Total Trades</div>
                  </div>
                  <div className="space-y-1">
                    <div className="text-2xl font-bold text-green-600">{user.successRate}%</div>
                    <div className="text-xs text-gray-600">Success Rate</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="text-center border-0 bg-white shadow-sm">
              <CardContent className="pt-4 pb-3">
                <IndianRupee className="h-6 w-6 mx-auto mb-2 text-green-600" />
                <div className="text-lg font-bold text-gray-800">₹{user.totalEarnings.toLocaleString()}</div>
                <p className="text-xs text-gray-600">Total Earnings</p>
              </CardContent>
            </Card>
            
            <Card className="text-center border-0 bg-white shadow-sm">
              <CardContent className="pt-4 pb-3">
                <Star className="h-6 w-6 mx-auto mb-2 text-yellow-500" />
                <div className="text-lg font-bold text-gray-800">4.8</div>
                <p className="text-xs text-gray-600">Rating</p>
              </CardContent>
            </Card>
            
            <Card className="text-center border-0 bg-white shadow-sm">
              <CardContent className="pt-4 pb-3">
                <ShoppingBag className="h-6 w-6 mx-auto mb-2 text-blue-600" />
                <div className="text-lg font-bold text-gray-800">23</div>
                <p className="text-xs text-gray-600">Active Listings</p>
              </CardContent>
            </Card>
            
            <Card className="text-center border-0 bg-white shadow-sm">
              <CardContent className="pt-4 pb-3">
                <Award className="h-6 w-6 mx-auto mb-2 text-purple-600" />
                <div className="text-lg font-bold text-gray-800">Gold</div>
                <p className="text-xs text-gray-600">Member Tier</p>
              </CardContent>
            </Card>
          </div>

          {/* Tabs for detailed information */}
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="trades">Trade History</TabsTrigger>
              <TabsTrigger value="listings">My Listings</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center space-x-2">
                      <TrendingUp className="h-5 w-5 text-green-600" />
                      <span>Recent Activity</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-3 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Sold 25K Axis points for ₹8,750</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Bought HDFC points worth ₹15,000</span>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <Clock className="h-4 w-4 text-yellow-600" />
                      <span>Listed Netflix subscription</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Achievements</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <Badge className="bg-gold text-yellow-800">🏆 First Trade</Badge>
                      <span className="text-sm text-gray-600">Completed first transaction</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge className="bg-blue-100 text-blue-800">⭐ Trusted Seller</Badge>
                      <span className="text-sm text-gray-600">95%+ success rate</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Badge className="bg-green-100 text-green-800">💎 Premium Member</Badge>
                      <span className="text-sm text-gray-600">50+ trades completed</span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="trades" className="space-y-4">
              <div className="space-y-3">
                {mockTrades.map((trade) => (
                  <Card key={trade.id} className="border-l-4 border-l-blue-500">
                    <CardContent className="pt-4">
                      <div className="flex items-center justify-between">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <Badge className={trade.type === 'bought' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'}>
                              {trade.type === 'bought' ? 'Bought' : 'Sold'}
                            </Badge>
                            <Badge className={trade.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                              {trade.status}
                            </Badge>
                          </div>
                          <h4 className="font-medium text-gray-800">{trade.item}</h4>
                          <p className="text-sm text-gray-600">
                            {trade.type === 'bought' ? `From: ${trade.seller}` : `To: ${trade.buyer}`}
                          </p>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-lg text-gray-800">₹{trade.price.toLocaleString()}</div>
                          <div className="text-sm text-gray-600">{new Date(trade.date).toLocaleDateString()}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="listings" className="space-y-4">
              <Card>
                <CardContent className="pt-6 text-center">
                  <ShoppingBag className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <h3 className="font-medium text-gray-800 mb-2">No Active Listings</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Start selling your points, vouchers, or subscriptions to earn money
                  </p>
                  <Button className="bg-gradient-to-r from-blue-600 to-green-600">
                    Create First Listing
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProfileSection;
