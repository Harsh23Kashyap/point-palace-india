
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Star, 
  Shield, 
  TrendingUp, 
  Calendar, 
  CheckCircle,
  Award,
  Clock
} from "lucide-react";

interface SellerCardProps {
  seller: {
    name: string;
    rating: number;
    totalTransactions: number;
    successRate: number;
    joinDate: string;
    kycStatus: 'verified' | 'pending' | 'rejected';
    memberTier: 'bronze' | 'silver' | 'gold' | 'platinum';
    responseTime: string;
    lastActive: string;
    totalEarnings?: number;
    avatar?: string;
    verificationBadges?: string[];
  };
  showDetailed?: boolean;
}

const SellerCard = ({ seller, showDetailed = false }: SellerCardProps) => {
  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'platinum': return 'text-purple-600 bg-purple-100';
      case 'gold': return 'text-yellow-600 bg-yellow-100';
      case 'silver': return 'text-gray-600 bg-gray-100';
      default: return 'text-orange-600 bg-orange-100';
    }
  };

  const getTrustScore = () => {
    let score = 50;
    if (seller.kycStatus === 'verified') score += 25;
    if (seller.successRate >= 95) score += 15;
    if (seller.totalTransactions >= 50) score += 10;
    return Math.min(score, 100);
  };

  // Safe name extraction
  const sellerName = seller?.name || 'Anonymous';
  const nameInitial = sellerName.charAt(0).toUpperCase();

  if (!showDetailed) {
    return (
      <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
        <Avatar className="h-10 w-10">
          <AvatarImage src={seller.avatar} alt={sellerName} />
          <AvatarFallback className="bg-blue-100 text-blue-600">
            {nameInitial}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="font-medium text-sm truncate">{sellerName}</p>
            {seller.kycStatus === 'verified' && (
              <CheckCircle className="h-4 w-4 text-green-600" />
            )}
          </div>
          <div className="flex items-center gap-3 text-xs text-gray-600">
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              <span>{seller.rating}</span>
            </div>
            <span>•</span>
            <span>{seller.totalTransactions} trades</span>
          </div>
        </div>
        <Badge className={`text-xs ${getTierColor(seller.memberTier)}`}>
          {seller.memberTier}
        </Badge>
      </div>
    );
  }

  return (
    <Card className="w-full">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage src={seller.avatar} alt={sellerName} />
            <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xl">
              {nameInitial}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-xl font-bold">{sellerName}</h3>
              {seller.kycStatus === 'verified' && (
                <Badge className="bg-green-100 text-green-800">
                  <Shield className="h-3 w-3 mr-1" />
                  KYC Verified
                </Badge>
              )}
              <Badge className={`${getTierColor(seller.memberTier)}`}>
                <Award className="h-3 w-3 mr-1" />
                {seller.memberTier} Member
              </Badge>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-2xl font-bold text-gray-800">{seller.rating}</span>
                </div>
                <p className="text-xs text-gray-600">Rating</p>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">{seller.totalTransactions}</div>
                <p className="text-xs text-gray-600">Total Trades</p>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600 mb-1">{seller.successRate}%</div>
                <p className="text-xs text-gray-600">Success Rate</p>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600 mb-1">{getTrustScore()}</div>
                <p className="text-xs text-gray-600">Trust Score</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>Joined {new Date(seller.joinDate).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>Avg response: {seller.responseTime}</span>
              </div>
              <div className="flex items-center gap-1">
                <TrendingUp className="h-4 w-4" />
                <span>Active {seller.lastActive}</span>
              </div>
            </div>
            
            {seller.verificationBadges && seller.verificationBadges.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {seller.verificationBadges.map((badge, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {badge}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">Trust Level:</span>
            <div className="flex items-center gap-2">
              <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-green-400 to-blue-500 transition-all duration-300"
                  style={{ width: `${getTrustScore()}%` }}
                ></div>
              </div>
              <span className="font-semibold text-green-600">{getTrustScore()}/100</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SellerCard;
