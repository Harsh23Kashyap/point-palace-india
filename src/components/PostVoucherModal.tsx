
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Upload, Plus, X } from "lucide-react";

interface PostVoucherModalProps {
  category: string;
  onPost: (voucher: any) => void;
}

const PostVoucherModal = ({ category, onPost }: PostVoucherModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    originalPrice: "",
    salePrice: "",
    type: "",
    brand: "",
    validity: "",
    terms: "",
    images: [] as string[]
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    // Simulate image upload - in real app would upload to server
    const imageUrls = files.map(file => URL.createObjectURL(file));
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...imageUrls]
    }));
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newVoucher = {
      ...formData,
      id: Date.now(),
      category,
      discount: ((parseFloat(formData.originalPrice) - parseFloat(formData.salePrice)) / parseFloat(formData.originalPrice) * 100).toFixed(1),
      seller: "You",
      rating: 0,
      timeLeft: "Just posted",
      featured: false,
      isOwn: true
    };
    onPost(newVoucher);
    setIsOpen(false);
    setFormData({
      title: "",
      description: "",
      originalPrice: "",
      salePrice: "",
      type: "",
      brand: "",
      validity: "",
      terms: "",
      images: []
    });
  };

  const getTypeOptions = () => {
    switch (category) {
      case 'vouchers':
        return ['Gift Card', 'Service Voucher', 'Dining Voucher', 'BOGO Offer', 'Subscription'];
      case 'credit-cards':
        return ['Points', 'Cashback', 'Miles Transfer'];
      case 'travel':
        return ['Flight Voucher', 'Hotel Voucher', 'Upgrade Voucher', 'Lounge Access'];
      case 'subscriptions':
        return ['Streaming', 'Music', 'Software', 'Fitness'];
      default:
        return ['Other'];
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700">
          <Plus className="h-4 w-4 mr-2" />
          Post {category === 'credit-cards' ? 'Points' : category === 'travel' ? 'Miles' : 'Voucher'}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Post Your {category === 'credit-cards' ? 'Points' : category === 'travel' ? 'Miles' : 'Voucher'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Title</label>
              <Input
                placeholder="e.g., Amazon Gift Card"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium">Brand</label>
              <Input
                placeholder="e.g., Amazon, Netflix"
                value={formData.brand}
                onChange={(e) => setFormData(prev => ({ ...prev, brand: e.target.value }))}
                required
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Type</label>
            <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {getTypeOptions().map(option => (
                  <SelectItem key={option} value={option}>{option}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Original Price (₹)</label>
              <Input
                type="number"
                placeholder="1000"
                value={formData.originalPrice}
                onChange={(e) => setFormData(prev => ({ ...prev, originalPrice: e.target.value }))}
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium">Your Price (₹)</label>
              <Input
                type="number"
                placeholder="900"
                value={formData.salePrice}
                onChange={(e) => setFormData(prev => ({ ...prev, salePrice: e.target.value }))}
                required
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">Description</label>
            <Textarea
              placeholder="Describe your voucher/points in detail"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
            />
          </div>

          <div>
            <label className="text-sm font-medium">Validity/Terms</label>
            <Textarea
              placeholder="Valid till, terms & conditions"
              value={formData.terms}
              onChange={(e) => setFormData(prev => ({ ...prev, terms: e.target.value }))}
              rows={2}
            />
          </div>

          <div>
            <label className="text-sm font-medium">Upload Images</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
                id="image-upload"
              />
              <label htmlFor="image-upload" className="cursor-pointer flex flex-col items-center gap-2">
                <Upload className="h-8 w-8 text-gray-400" />
                <span className="text-sm text-gray-600">Click to upload images</span>
              </label>
            </div>
            {formData.images.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {formData.images.map((image, index) => (
                  <div key={index} className="relative">
                    <img src={image} alt={`Upload ${index + 1}`} className="w-16 h-16 object-cover rounded" />
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      className="absolute -top-2 -right-2 h-5 w-5 p-0"
                      onClick={() => removeImage(index)}
                    >
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-gradient-to-r from-blue-600 to-green-600">
              Post Now
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default PostVoucherModal;
