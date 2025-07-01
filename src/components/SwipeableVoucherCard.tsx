
import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, Star, Clock } from "lucide-react";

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
    <div className="relative overflow-hidden">
      {/* Action buttons (revealed on swipe) */}
      <div className="absolute right-0 top-0 h-full flex items-center bg-gradient-to-l from-red-500 to-orange-500 z-10">
        <div className="flex items-center gap-2 pr-4 pl-2">
          <Button
            size="sm"
            variant="ghost"
            className="text-white hover:bg-white/20"
            onClick={() => onEdit(voucher)}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="ghost"
            className="text-white hover:bg-white/20"
            onClick={() => onDelete(voucher.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Main card */}
      <Card
        ref={cardRef}
        className={`relative z-20 transition-transform duration-200 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'} bg-gradient-to-br from-blue-50 to-green-50 border-2 border-blue-200`}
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
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-2xl">📦</div>
              <div>
                <h3 className="font-semibold text-lg">{voucher.title || voucher.brand}</h3>
                <p className="text-sm text-gray-600">{voucher.type}</p>
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <Badge className="bg-blue-500">Your Post</Badge>
              <Badge variant="outline" className="text-xs">
                <Clock className="h-3 w-3 mr-1" />
                {voucher.timeLeft}
              </Badge>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 line-through">₹{voucher.originalPrice || voucher.value}</p>
                <p className="text-2xl font-bold text-green-600">₹{voucher.salePrice}</p>
              </div>
              <div className="text-right">
                <Badge className="bg-green-100 text-green-800 text-lg px-2 py-1">
                  {voucher.discount}% OFF
                </Badge>
              </div>
            </div>
            
            {voucher.description && (
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-xs text-gray-600">{voucher.description}</p>
              </div>
            )}
            
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 text-yellow-400" />
                <span className="text-gray-600">New listing</span>
              </div>
              <p className="text-gray-600">Swipe left to edit/delete</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SwipeableVoucherCard;
