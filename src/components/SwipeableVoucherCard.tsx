
import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, Star, Clock, Sparkles } from "lucide-react";

interface SwipeableVoucherCardProps {
  voucher: any;
  onEdit: (voucher: any) => void;
  onDelete: (id: number) => void;
}

const SwipeableVoucherCard = ({ voucher, onEdit, onDelete }: SwipeableVoucherCardProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [showActions, setShowActions] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const startX = useRef(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    startX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    const offset = startX.current - currentX;
    setDragOffset(Math.max(0, Math.min(120, offset)));
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    if (dragOffset > 60) {
      setShowActions(true);
      setDragOffset(120);
    } else {
      setShowActions(false);
      setDragOffset(0);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startX.current = e.clientX;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const offset = startX.current - e.clientX;
    setDragOffset(Math.max(0, Math.min(120, offset)));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    if (dragOffset > 60) {
      setShowActions(true);
      setDragOffset(120);
    } else {
      setShowActions(false);
      setDragOffset(0);
    }
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const offset = startX.current - e.clientX;
        setDragOffset(Math.max(0, Math.min(120, offset)));
      }
    };

    const handleGlobalMouseUp = () => {
      if (isDragging) {
        setIsDragging(false);
        if (dragOffset > 60) {
          setShowActions(true);
          setDragOffset(120);
        } else {
          setShowActions(false);
          setDragOffset(0);
        }
      }
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging, dragOffset]);

  return (
    <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 group">
      {/* Action buttons with gradient background */}
      <div className="absolute right-0 top-0 h-full flex items-center bg-gradient-to-l from-rose-500 via-pink-500 to-purple-500 z-10 rounded-r-2xl">
        <div className="flex items-center gap-3 pr-6 pl-4">
          <Button
            size="sm"
            variant="ghost"
            className="text-white hover:bg-white/20 hover:scale-110 transition-all duration-200 rounded-full p-2 backdrop-blur-sm"
            onClick={() => onEdit(voucher)}
          >
            <Edit className="h-5 w-5" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="text-white hover:bg-white/20 hover:scale-110 transition-all duration-200 rounded-full p-2 backdrop-blur-sm"
            onClick={() => onDelete(voucher.id)}
          >
            <Trash2 className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Main card with enhanced styling */}
      <Card
        ref={cardRef}
        className={`relative z-20 transition-all duration-300 ease-out ${
          isDragging ? 'cursor-grabbing scale-105' : 'cursor-grab hover:scale-[1.02]'
        } bg-gradient-to-br from-white via-blue-50/30 to-purple-50/50 border-0 shadow-xl hover:shadow-2xl backdrop-blur-sm`}
        style={{
          transform: `translateX(-${dragOffset}px)`,
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={isDragging ? handleMouseMove : undefined}
        onMouseUp={handleMouseUp}
      >
        <CardHeader className="pb-4 relative overflow-hidden">
          {/* Decorative gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-100/20 to-purple-100/20 opacity-50"></div>
          
          <div className="flex items-center justify-between relative z-10">
            <div className="flex items-center gap-4">
              <div className="text-3xl drop-shadow-lg transform hover:scale-110 transition-transform duration-200">
                📦
              </div>
              <div>
                <h3 className="font-bold text-xl bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
                  {voucher.title || voucher.brand}
                </h3>
                <p className="text-sm text-gray-600 font-medium">{voucher.type}</p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md hover:shadow-lg transition-all duration-200 border-0">
                <Sparkles className="h-3 w-3 mr-1" />
                Your Post
              </Badge>
              <Badge variant="outline" className="text-xs border-purple-200 text-purple-600 bg-purple-50/50 backdrop-blur-sm">
                <Clock className="h-3 w-3 mr-1" />
                {voucher.timeLeft}
              </Badge>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-5">
          {/* Price section with enhanced styling */}
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-100">
            <div>
              <p className="text-sm text-gray-500 line-through font-medium">
                ₹{voucher.originalPrice || voucher.value}
              </p>
              <p className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
                ₹{voucher.salePrice}
              </p>
            </div>
            <div className="text-right">
              <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white text-lg px-3 py-2 shadow-lg hover:shadow-xl transition-all duration-200">
                {voucher.discount}% OFF
              </Badge>
            </div>
          </div>
          
          {/* Description with improved styling */}
          {voucher.description && (
            <div className="bg-gradient-to-br from-gray-50 to-slate-50 p-4 rounded-xl border border-gray-100 shadow-inner">
              <p className="text-sm text-gray-700 leading-relaxed">{voucher.description}</p>
            </div>
          )}
          
          {/* Footer section */}
          <div className="flex items-center justify-between text-sm pt-2">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 px-2 py-1 bg-yellow-50 rounded-full border border-yellow-100">
                <Star className="h-4 w-4 text-yellow-500 fill-yellow-400" />
                <span className="text-yellow-700 font-medium">New listing</span>
              </div>
            </div>
            <p className="text-gray-500 font-medium bg-gray-50 px-3 py-1 rounded-full text-xs">
              ← Swipe to manage
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SwipeableVoucherCard;
