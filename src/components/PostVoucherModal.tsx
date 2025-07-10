
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Upload, Plus, X, Save, Loader2, Check, AlertCircle, Star, Image as ImageIcon, Calendar, MapPin, Tag } from "lucide-react";
import { useCreateVoucher, useVoucherTemplates, useVoucherTypesByCategory, usePopularBrands, usePopularTags, useSaveVoucherDraft, useVoucherDrafts } from "@/hooks/useSubscriptions";
import { useToast } from "@/hooks/use-toast";
import type { NewVoucher, VoucherCategory, VoucherType } from "@/demo/vouchers";

interface PostVoucherModalProps {
  category: VoucherCategory;
  onVoucherPosted?: (voucher: any) => void;
  onDraftSaved?: (draft: any) => void;
  triggerText?: string;
  size?: "sm" | "lg" | "default" | "icon";
  variant?: "default" | "outline" | "ghost";
}

const PostVoucherModal = ({ 
  category, 
  onVoucherPosted, 
  onDraftSaved,
  triggerText,
  size = "default",
  variant = "default"
}: PostVoucherModalProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("form");
  const [formData, setFormData] = useState<Partial<NewVoucher>>({
    category,
    title: "",
    description: "",
    originalPrice: 0,
    salePrice: 0,
    type: undefined,
    brand: "",
    validity: "",
    terms: "",
    images: [],
    isNegotiable: false,
    quantity: 1,
    tags: [],
    condition: "new",
    deliveryMethod: "digital"
  });
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [imagePreviewUrls, setImagePreviewUrls] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [isAutoSaving, setIsAutoSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  const { toast } = useToast();
  
  // API Hooks
  const { createVoucher, loading: createLoading, error: createError } = useCreateVoucher();
  const { templates, loading: templatesLoading } = useVoucherTemplates(category);
  const { types, loading: typesLoading } = useVoucherTypesByCategory(category);
  const { brands, loading: brandsLoading } = usePopularBrands();
  const { tags: popularTags, loading: tagsLoading } = usePopularTags();
  const { saveDraft, loading: saveDraftLoading } = useSaveVoucherDraft();
  const { drafts, loading: draftsLoading } = useVoucherDrafts();

  // Auto-save effect
  useEffect(() => {
    if (!formData.title && !formData.description) return;

    const autoSaveTimer = setTimeout(async () => {
      if (Object.keys(formData).some(key => formData[key as keyof typeof formData])) {
        setIsAutoSaving(true);
        try {
          await saveDraft(formData);
          setLastSaved(new Date());
          onDraftSaved?.(formData);
        } catch (error) {
          console.error('Auto-save failed:', error);
        } finally {
          setIsAutoSaving(false);
        }
      }
    }, 2000);

    return () => clearTimeout(autoSaveTimer);
  }, [formData, saveDraft, onDraftSaved]);

  // Form validation
  const validateForm = (): boolean => {
    const errors: Record<string, string> = {};

    if (!formData.title?.trim()) {
      errors.title = "Title is required";
    }
    if (!formData.brand?.trim()) {
      errors.brand = "Brand is required";
    }
    if (!formData.type) {
      errors.type = "Type is required";
    }
    if (!formData.originalPrice || formData.originalPrice <= 0) {
      errors.originalPrice = "Original price must be greater than 0";
    }
    if (!formData.salePrice || formData.salePrice <= 0) {
      errors.salePrice = "Sale price must be greater than 0";
    }
    if (formData.salePrice && formData.originalPrice && formData.salePrice >= formData.originalPrice) {
      errors.salePrice = "Sale price must be less than original price";
    }
    if (!formData.validity?.trim()) {
      errors.validity = "Validity information is required";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (files.length + selectedImages.length > 5) {
      toast({
        title: "Too many images",
        description: "You can upload maximum 5 images",
        variant: "destructive"
      });
      return;
    }

    setUploadProgress(0);
    
    // Simulate upload progress
    const progressTimer = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressTimer);
          return 100;
        }
        return prev + 10;
      });
    }, 100);

    const newImages = files.filter(file => {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        toast({
          title: "File too large",
          description: `${file.name} is larger than 5MB`,
          variant: "destructive"
        });
        return false;
      }
      return true;
    });

    setSelectedImages(prev => [...prev, ...newImages]);
    
    // Create preview URLs
    const newPreviewUrls = newImages.map(file => URL.createObjectURL(file));
    setImagePreviewUrls(prev => [...prev, ...newPreviewUrls]);
    
         setFormData(prev => ({ 
       ...prev, 
       images: newImages 
     }));
  };

  // Remove image
  const removeImage = (index: number) => {
    const newImages = selectedImages.filter((_, i) => i !== index);
    const newPreviewUrls = imagePreviewUrls.filter((_, i) => i !== index);
    
    // Revoke URL to prevent memory leaks
    if (imagePreviewUrls[index]) {
      URL.revokeObjectURL(imagePreviewUrls[index]);
    }
    
    setSelectedImages(newImages);
    setImagePreviewUrls(newPreviewUrls);
    setFormData(prev => ({ ...prev, images: newImages }));
  };

  // Handle tag management
  const addTag = () => {
    if (tagInput.trim() && !formData.tags?.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...(prev.tags || []), tagInput.trim().toLowerCase()]
      }));
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags?.filter(tag => tag !== tagToRemove) || []
    }));
  };

  const addPopularTag = (tag: string) => {
    if (!formData.tags?.includes(tag)) {
      setFormData(prev => ({
        ...prev,
        tags: [...(prev.tags || []), tag]
      }));
    }
  };

  // Load template
  const loadTemplate = (template: any) => {
    setFormData(prev => ({
      ...prev,
      ...template.template,
      category // Ensure category remains the same
    }));
    setActiveTab("form");
    toast({
      title: "Template loaded",
      description: `${template.name} template has been applied`,
    });
  };

  // Load draft
  const loadDraft = (draft: any) => {
    setFormData(prev => ({
      ...prev,
      ...draft.voucherData,
      category // Ensure category remains the same
    }));
    setActiveTab("form");
    toast({
      title: "Draft loaded",
      description: "Your draft has been restored",
    });
  };

  // Calculate discount
  const calculateDiscount = () => {
    if (formData.originalPrice && formData.salePrice) {
      return ((formData.originalPrice - formData.salePrice) / formData.originalPrice * 100).toFixed(1);
    }
    return "0";
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: "Validation failed",
        description: "Please fix the errors before submitting",
        variant: "destructive"
      });
      return;
    }

    try {
      const voucherData: NewVoucher = {
        title: formData.title!,
        description: formData.description || "",
        originalPrice: formData.originalPrice!,
        salePrice: formData.salePrice!,
        type: formData.type!,
        brand: formData.brand!,
        category: formData.category!,
        validity: formData.validity!,
        terms: formData.terms || "",
        images: selectedImages,
        isNegotiable: formData.isNegotiable || false,
        quantity: formData.quantity || 1,
        tags: formData.tags || [],
        condition: formData.condition || "new",
        deliveryMethod: formData.deliveryMethod || "digital",
        expiryDate: formData.expiryDate
      };

      const result = await createVoucher(voucherData);
      
      if (result) {
        toast({
          title: "Voucher posted successfully!",
          description: "Your voucher is now live and available to buyers",
        });
        
        onVoucherPosted?.(result);
        setIsOpen(false);
        
        // Reset form
        setFormData({
          category,
          title: "",
          description: "",
          originalPrice: 0,
          salePrice: 0,
          type: undefined,
          brand: "",
          validity: "",
          terms: "",
          images: [],
          isNegotiable: false,
          quantity: 1,
          tags: [],
          condition: "new",
          deliveryMethod: "digital"
        });
        setSelectedImages([]);
        setImagePreviewUrls([]);
        setValidationErrors({});
      }
    } catch (error) {
      toast({
        title: "Failed to post voucher",
        description: "Please try again",
        variant: "destructive"
      });
    }
  };

  // Button text helper
  const getButtonText = () => {
    if (triggerText) return triggerText;
    
    switch (category) {
      case 'credit-cards': return 'Post Points';
      case 'travel': return 'Post Miles';
      default: return 'Post Voucher';
    }
  };

  // Dialog title helper
  const getDialogTitle = () => {
    switch (category) {
      case 'credit-cards': return 'Post Your Points';
      case 'travel': return 'Post Your Miles';
      default: return 'Post Your Voucher';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button 
          className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
          size={size}
          variant={variant}
        >
          <Plus className="h-4 w-4 mr-2" />
          {getButtonText()}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {getDialogTitle()}
            {isAutoSaving && (
              <div className="flex items-center gap-1 text-sm text-gray-500">
                <Loader2 className="h-3 w-3 animate-spin" />
                Saving...
              </div>
            )}
            {lastSaved && !isAutoSaving && (
              <div className="flex items-center gap-1 text-sm text-green-600">
                <Check className="h-3 w-3" />
                Saved {lastSaved.toLocaleTimeString()}
              </div>
            )}
          </DialogTitle>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="drafts">Drafts</TabsTrigger>
            <TabsTrigger value="form">New Voucher</TabsTrigger>
          </TabsList>

          {/* Templates Tab */}
          <TabsContent value="templates" className="space-y-4">
            <div className="text-sm text-gray-600 mb-4">
              Use a template to quickly create your voucher with pre-filled information
            </div>
            {templatesLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[...Array(4)].map((_, i) => (
                  <Skeleton key={i} className="h-32" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {templates.map((template) => (
                  <Card key={template.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{template.name}</CardTitle>
                        {template.isPopular && (
                          <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
                            <Star className="h-3 w-3 mr-1" />
                            Popular
                          </Badge>
                        )}
                      </div>
                      <CardDescription>{template.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="text-sm text-gray-600 mb-3">
                        Used {template.usageCount} times
                      </div>
                      <Button 
                        onClick={() => loadTemplate(template)} 
                        size="sm" 
                        className="w-full"
                      >
                        Use Template
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Drafts Tab */}
          <TabsContent value="drafts" className="space-y-4">
            <div className="text-sm text-gray-600 mb-4">
              Continue working on your saved drafts
            </div>
            {draftsLoading ? (
              <div className="space-y-4">
                {[...Array(3)].map((_, i) => (
                  <Skeleton key={i} className="h-20" />
                ))}
              </div>
            ) : drafts.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Save className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No drafts saved yet</p>
                <p className="text-sm">Start creating a voucher to auto-save drafts</p>
              </div>
            ) : (
              <div className="space-y-4">
                {drafts.map((draft) => (
                  <Card key={draft.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium">
                            {draft.voucherData.title || "Untitled Draft"}
                          </h4>
                          <p className="text-sm text-gray-600">
                            {draft.voucherData.brand && `${draft.voucherData.brand} • `}
                            Last saved: {new Date(draft.lastSaved).toLocaleString()}
                          </p>
                        </div>
                        <Button 
                          onClick={() => loadDraft(draft)} 
                          size="sm"
                        >
                          Load Draft
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Form Tab */}
          <TabsContent value="form" className="space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Error Alert */}
              {createError && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{createError}</AlertDescription>
                </Alert>
              )}

              {/* Basic Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Basic Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="title">Title *</Label>
                      <Input
                        id="title"
                        placeholder="e.g., Amazon Gift Card - ₹5000"
                        value={formData.title || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                        className={validationErrors.title ? "border-red-500" : ""}
                      />
                      {validationErrors.title && (
                        <p className="text-sm text-red-500 mt-1">{validationErrors.title}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="brand">Brand *</Label>
                      {brandsLoading ? (
                        <Skeleton className="h-10" />
                      ) : (
                        <Select 
                          value={formData.brand || ""} 
                          onValueChange={(value) => setFormData(prev => ({ ...prev, brand: value }))}
                        >
                          <SelectTrigger className={validationErrors.brand ? "border-red-500" : ""}>
                            <SelectValue placeholder="Select or type brand" />
                          </SelectTrigger>
                          <SelectContent>
                            {brands.map(brand => (
                              <SelectItem key={brand} value={brand}>{brand}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      )}
                      {validationErrors.brand && (
                        <p className="text-sm text-red-500 mt-1">{validationErrors.brand}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="type">Type *</Label>
                    {typesLoading ? (
                      <Skeleton className="h-10" />
                    ) : (
                      <Select 
                        value={formData.type || ""} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, type: value as VoucherType }))}
                      >
                        <SelectTrigger className={validationErrors.type ? "border-red-500" : ""}>
                          <SelectValue placeholder="Select voucher type" />
                        </SelectTrigger>
                        <SelectContent>
                          {types.map(type => (
                            <SelectItem key={type} value={type}>
                              {type.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                    {validationErrors.type && (
                      <p className="text-sm text-red-500 mt-1">{validationErrors.type}</p>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your voucher in detail..."
                      value={formData.description || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Pricing */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Pricing</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="originalPrice">Original Price (₹) *</Label>
                      <Input
                        id="originalPrice"
                        type="number"
                        placeholder="1000"
                        value={formData.originalPrice || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, originalPrice: parseFloat(e.target.value) || 0 }))}
                        className={validationErrors.originalPrice ? "border-red-500" : ""}
                      />
                      {validationErrors.originalPrice && (
                        <p className="text-sm text-red-500 mt-1">{validationErrors.originalPrice}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="salePrice">Your Price (₹) *</Label>
                      <Input
                        id="salePrice"
                        type="number"
                        placeholder="900"
                        value={formData.salePrice || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, salePrice: parseFloat(e.target.value) || 0 }))}
                        className={validationErrors.salePrice ? "border-red-500" : ""}
                      />
                      {validationErrors.salePrice && (
                        <p className="text-sm text-red-500 mt-1">{validationErrors.salePrice}</p>
                      )}
                    </div>
                    <div>
                      <Label>Discount</Label>
                      <div className="h-10 flex items-center">
                        <Badge variant="secondary" className="text-lg font-semibold">
                          {calculateDiscount()}% OFF
                        </Badge>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="negotiable"
                      checked={formData.isNegotiable || false}
                      onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isNegotiable: checked as boolean }))}
                    />
                    <Label htmlFor="negotiable">Price is negotiable</Label>
                  </div>
                </CardContent>
              </Card>

              {/* Additional Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Additional Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="validity">Validity/Expiry *</Label>
                      <Input
                        id="validity"
                        placeholder="Valid till December 2025"
                        value={formData.validity || ""}
                        onChange={(e) => setFormData(prev => ({ ...prev, validity: e.target.value }))}
                        className={validationErrors.validity ? "border-red-500" : ""}
                      />
                      {validationErrors.validity && (
                        <p className="text-sm text-red-500 mt-1">{validationErrors.validity}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="quantity">Quantity</Label>
                      <Input
                        id="quantity"
                        type="number"
                        min="1"
                        value={formData.quantity || 1}
                        onChange={(e) => setFormData(prev => ({ ...prev, quantity: parseInt(e.target.value) || 1 }))}
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="terms">Terms & Conditions</Label>
                    <Textarea
                      id="terms"
                      placeholder="Add any terms, conditions, or important notes..."
                      value={formData.terms || ""}
                      onChange={(e) => setFormData(prev => ({ ...prev, terms: e.target.value }))}
                      rows={2}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="condition">Condition</Label>
                      <Select 
                        value={formData.condition || "new"} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, condition: value as any }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="new">New</SelectItem>
                          <SelectItem value="like-new">Like New</SelectItem>
                          <SelectItem value="good">Good</SelectItem>
                          <SelectItem value="fair">Fair</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="delivery">Delivery Method</Label>
                      <Select 
                        value={formData.deliveryMethod || "digital"} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, deliveryMethod: value as any }))}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="digital">Digital Delivery</SelectItem>
                          <SelectItem value="physical">Physical Delivery</SelectItem>
                          <SelectItem value="pickup">Local Pickup</SelectItem>
                          <SelectItem value="both">Both Options</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tags */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Tag className="h-5 w-5" />
                    Tags
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Add a tag..."
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                    />
                    <Button type="button" onClick={addTag} size="sm">Add</Button>
                  </div>

                  {formData.tags && formData.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {formData.tags.map((tag, index) => (
                        <Badge key={index} variant="secondary" className="px-2 py-1">
                          {tag}
                          <X 
                            className="h-3 w-3 ml-2 cursor-pointer" 
                            onClick={() => removeTag(tag)}
                          />
                        </Badge>
                      ))}
                    </div>
                  )}

                  {!tagsLoading && popularTags.length > 0 && (
                    <div>
                      <Label className="text-sm font-medium">Popular tags:</Label>
                      <div className="flex flex-wrap gap-2 mt-2">
                        {popularTags.slice(0, 10).map((tag) => (
                          <Badge 
                            key={tag} 
                            variant="outline" 
                            className="cursor-pointer hover:bg-gray-100"
                            onClick={() => addPopularTag(tag)}
                          >
                            + {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Images */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center gap-2">
                    <ImageIcon className="h-5 w-5" />
                    Images
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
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
                      <span className="text-sm text-gray-600">Click to upload images (max 5, 5MB each)</span>
                    </label>
                  </div>

                  {uploadProgress > 0 && uploadProgress < 100 && (
                    <Progress value={uploadProgress} className="w-full" />
                  )}

                  {imagePreviewUrls.length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                      {imagePreviewUrls.map((url, index) => (
                        <div key={index} className="relative group">
                          <img 
                            src={url} 
                            alt={`Preview ${index + 1}`} 
                            className="w-full h-24 object-cover rounded border"
                          />
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            className="absolute -top-2 -right-2 h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
                            onClick={() => removeImage(index)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                          {index === 0 && (
                            <Badge className="absolute bottom-1 left-1 text-xs">Primary</Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Form Actions */}
              <div className="flex justify-end gap-3 pt-4">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsOpen(false)}
                  disabled={createLoading || saveDraftLoading}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="bg-gradient-to-r from-blue-600 to-green-600"
                  disabled={createLoading || saveDraftLoading}
                >
                  {createLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Posting...
                    </>
                  ) : (
                    'Post Voucher'
                  )}
                </Button>
              </div>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
};

export default PostVoucherModal;
