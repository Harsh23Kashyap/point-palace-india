
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Phone, Mail } from "lucide-react";

interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSignIn: (userData: any) => void;
}

const SignInModal = ({ isOpen, onClose, onSignIn }: SignInModalProps) => {
  const [authMode, setAuthMode] = useState<'phone' | 'google'>('google');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleSignIn = () => {
    setIsLoading(true);
    // Simulate Google sign-in
    setTimeout(() => {
      const userData = {
        id: 'user123',
        name: 'John Doe',
        email: 'john.doe@gmail.com',
        phone: '+91 98765 43210',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
        kycStatus: 'verified',
        totalTrades: 47,
        successRate: 96.2,
        joinDate: '2023-06-15',
        totalEarnings: 125000
      };
      onSignIn(userData);
      setIsLoading(false);
      onClose();
    }, 2000);
  };

  const handlePhoneSignIn = () => {
    if (!otpSent) {
      setIsLoading(true);
      // Simulate sending OTP
      setTimeout(() => {
        setOtpSent(true);
        setIsLoading(false);
      }, 1500);
    } else {
      setIsLoading(true);
      // Simulate OTP verification
      setTimeout(() => {
        const userData = {
          id: 'user123',
          name: 'User',
          phone: phoneNumber,
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=User',
          kycStatus: 'pending',
          totalTrades: 0,
          successRate: 0,
          joinDate: new Date().toISOString().split('T')[0],
          totalEarnings: 0
        };
        onSignIn(userData);
        setIsLoading(false);
        onClose();
      }, 1500);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md bg-white">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
            Welcome to RewardBazaar
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* Google Sign In */}
          <Button
            onClick={handleGoogleSignIn}
            disabled={isLoading}
            className="w-full h-12 bg-white border-2 border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all duration-200"
          >
            <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            {isLoading && authMode === 'google' ? 'Signing in...' : 'Continue with Google'}
          </Button>

          <div className="relative">
            <Separator />
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2 text-sm text-gray-500">
              or
            </span>
          </div>

          {/* Phone Sign In */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-gray-700">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-500" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="pl-10 text-gray-800"
                  disabled={otpSent}
                />
              </div>
            </div>

            {otpSent && (
              <div className="space-y-2">
                <Label htmlFor="otp" className="text-gray-700">Enter OTP</Label>
                <Input
                  id="otp"
                  type="text"
                  placeholder="123456"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="text-gray-800"
                  maxLength={6}
                />
                <p className="text-sm text-gray-600">
                  OTP sent to {phoneNumber}. Valid for 5 minutes.
                </p>
              </div>
            )}

            <Button
              onClick={handlePhoneSignIn}
              disabled={isLoading || !phoneNumber || (otpSent && !otp)}
              className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
            >
              {isLoading && authMode === 'phone' 
                ? (otpSent ? 'Verifying...' : 'Sending OTP...') 
                : (otpSent ? 'Verify OTP' : 'Send OTP')
              }
            </Button>
          </div>

          <div className="text-center text-sm text-gray-600">
            By signing in, you agree to our{' '}
            <a href="#" className="text-blue-600 hover:underline">Terms of Service</a>
            {' '}and{' '}
            <a href="#" className="text-blue-600 hover:underline">Privacy Policy</a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SignInModal;
