
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Shield, 
  Upload, 
  CheckCircle, 
  AlertCircle, 
  User, 
  CreditCard, 
  MapPin,
  Camera,
  FileText
} from "lucide-react";

interface KYCModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  currentStatus: 'verified' | 'pending' | 'rejected' | 'not-started';
  onStatusUpdate: (status: 'verified' | 'pending' | 'rejected') => void;
}

const KYCModal = ({ isOpen, onClose, currentStatus, onStatusUpdate }: KYCModalProps) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    dateOfBirth: '',
    gender: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    panNumber: '',
    aadharNumber: '',
    occupation: '',
    annualIncome: ''
  });
  const [documents, setDocuments] = useState({
    panCard: null,
    aadharFront: null,
    aadharBack: null,
    selfie: null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileUpload = (type: string, file: File) => {
    setDocuments(prev => ({ ...prev, [type]: file }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    // Simulate KYC verification process
    setTimeout(() => {
      onStatusUpdate('pending');
      setIsSubmitting(false);
      onClose?.();
      // Simulate approval after some time
      setTimeout(() => {
        onStatusUpdate('verified');
      }, 5000);
    }, 2000);
  };

  const getStatusInfo = () => {
    switch (currentStatus) {
      case 'verified':
        return {
          icon: <CheckCircle className="h-6 w-6 text-green-600" />,
          title: 'KYC Verified',
          description: 'Your account is fully verified',
          color: 'text-green-600',
          bgColor: 'bg-green-50'
        };
      case 'pending':
        return {
          icon: <AlertCircle className="h-6 w-6 text-yellow-600" />,
          title: 'KYC Under Review',
          description: 'Your documents are being reviewed (24-48 hours)',
          color: 'text-yellow-600',
          bgColor: 'bg-yellow-50'
        };
      case 'rejected':
        return {
          icon: <AlertCircle className="h-6 w-6 text-red-600" />,
          title: 'KYC Rejected',
          description: 'Please resubmit with correct documents',
          color: 'text-red-600',
          bgColor: 'bg-red-50'
        };
      default:
        return {
          icon: <Shield className="h-6 w-6 text-blue-600" />,
          title: 'Complete KYC Verification',
          description: 'Verify your identity to start trading',
          color: 'text-blue-600',
          bgColor: 'bg-blue-50'
        };
    }
  };

  const statusInfo = getStatusInfo();

  if (currentStatus === 'verified') {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm" className="bg-green-50 text-green-700 border-green-200">
            <Shield className="h-4 w-4 mr-2" />
            KYC Verified
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {statusInfo.icon}
              {statusInfo.title}
            </DialogTitle>
          </DialogHeader>
          <div className={`p-4 rounded-lg ${statusInfo.bgColor}`}>
            <p className="text-sm">{statusInfo.description}</p>
            <div className="mt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span>Trust Score:</span>
                <span className="font-semibold text-green-600">95/100</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Verification Level:</span>
                <span className="font-semibold">Level 3 (Complete)</span>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className={currentStatus === 'pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-200' : 'bg-blue-50 text-blue-700 border-blue-200'}>
          <Shield className="h-4 w-4 mr-2" />
          {currentStatus === 'pending' ? 'KYC Pending' : 'Complete KYC'}
        </Button>
      </DialogTrigger>
      
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {statusInfo.icon}
            {statusInfo.title}
          </DialogTitle>
        </DialogHeader>

        {currentStatus === 'pending' ? (
          <div className={`p-6 rounded-lg ${statusInfo.bgColor} text-center`}>
            <div className="animate-spin h-8 w-8 border-4 border-yellow-400 border-t-transparent rounded-full mx-auto mb-4"></div>
            <h3 className="font-semibold mb-2">Verification in Progress</h3>
            <p className="text-sm text-gray-600">{statusInfo.description}</p>
          </div>
        ) : (
          <Tabs value={`step${step}`} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="step1" className="text-xs">Personal Info</TabsTrigger>
              <TabsTrigger value="step2" className="text-xs">Documents</TabsTrigger>
              <TabsTrigger value="step3" className="text-xs">Review</TabsTrigger>
            </TabsList>

            <TabsContent value="step1" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    placeholder="As per government ID"
                  />
                </div>
                <div>
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                  />
                </div>
                <div>
                  <Label htmlFor="gender">Gender</Label>
                  <Select value={formData.gender} onValueChange={(value) => handleInputChange('gender', value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div className="col-span-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => handleInputChange('address', e.target.value)}
                    placeholder="Full address"
                  />
                </div>
                <div>
                  <Label htmlFor="panNumber">PAN Number</Label>
                  <Input
                    id="panNumber"
                    value={formData.panNumber}
                    onChange={(e) => handleInputChange('panNumber', e.target.value)}
                    placeholder="ABCDE1234F"
                  />
                </div>
                <div>
                  <Label htmlFor="aadharNumber">Aadhar Number</Label>
                  <Input
                    id="aadharNumber"
                    value={formData.aadharNumber}
                    onChange={(e) => handleInputChange('aadharNumber', e.target.value)}
                    placeholder="1234 5678 9012"
                  />
                </div>
              </div>
              <Button onClick={() => setStep(2)} className="w-full">
                Next: Upload Documents
              </Button>
            </TabsContent>

            <TabsContent value="step2" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <FileText className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                    <p className="font-medium mb-2">PAN Card</p>
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <CreditCard className="h-8 w-8 mx-auto mb-2 text-green-600" />
                    <p className="font-medium mb-2">Aadhar Front</p>
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <CreditCard className="h-8 w-8 mx-auto mb-2 text-green-600" />
                    <p className="font-medium mb-2">Aadhar Back</p>
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Camera className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                    <p className="font-medium mb-2">Selfie</p>
                    <Button variant="outline" size="sm">
                      <Upload className="h-4 w-4 mr-2" />
                      Upload
                    </Button>
                  </CardContent>
                </Card>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                  Previous
                </Button>
                <Button onClick={() => setStep(3)} className="flex-1">
                  Next: Review
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="step3" className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold mb-4">Review Your Information</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Name:</span>
                    <span>{formData.fullName || 'Not provided'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>PAN:</span>
                    <span>{formData.panNumber || 'Not provided'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Phone:</span>
                    <span>{formData.phone || 'Not provided'}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1">
                  Previous
                </Button>
                <Button 
                  onClick={handleSubmit} 
                  disabled={isSubmitting}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit for Verification'}
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default KYCModal;
