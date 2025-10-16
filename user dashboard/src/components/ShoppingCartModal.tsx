import { X, ShoppingCart, Trash2, ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "./ui/sheet";
import { Badge } from "./ui/badge";

interface CartItem {
  id: string;
  name: string;
  price: number;
  thumbnail: string;
  version: string;
}

interface ShoppingCartModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
  onContinueShopping: () => void;
}

export function ShoppingCartModal({
  isOpen,
  onClose,
  items,
  onRemoveItem,
  onCheckout,
  onContinueShopping,
}: ShoppingCartModalProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col p-0">
        {/* Header */}
        <SheetHeader className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <ShoppingCart className="w-6 h-6 text-[#0E274D]" />
              <SheetTitle className="text-[#0E274D]">Your Cart</SheetTitle>
              {items.length > 0 && (
                <Badge className="bg-[#3b82f6] text-white">{items.length}</Badge>
              )}
            </div>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </SheetHeader>

        {/* Cart Items - Scrollable */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            // Empty State
            <div className="flex flex-col items-center justify-center h-full py-12">
              <div className="w-24 h-24 bg-[#EDF4F3] rounded-full flex items-center justify-center mb-4">
                <ShoppingCart className="w-12 h-12 text-gray-400" />
              </div>
              <h3 className="text-[#0E274D] mb-2">Your cart is empty</h3>
              <p className="text-gray-500 mb-6 text-center">
                Start adding some amazing trading bots!
              </p>
              <Button
                onClick={onContinueShopping}
                className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
              >
                Browse Bots
              </Button>
            </div>
          ) : (
            // Cart Items List
            <div className="space-y-4">
              {items.map((item, index) => (
                <div key={item.id}>
                  <div className="flex gap-4">
                    {/* Thumbnail */}
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-gradient-to-br from-[#8b5cf6] to-[#3b82f6] rounded-lg overflow-hidden">
                        <img
                          src={item.thumbnail}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[#0E274D] mb-1">{item.name}</h4>
                      <p className="text-sm text-gray-500 mb-2">{item.version}</p>
                      <p className="text-lg text-[#3b82f6]">${item.price}</p>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Divider */}
                  {index < items.length - 1 && (
                    <div className="border-b border-gray-200 mt-4" />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer - Sticky Bottom */}
        {items.length > 0 && (
          <div className="border-t border-gray-200 px-6 py-4 bg-white">
            {/* Subtotal */}
            <div className="mb-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-gray-700">Subtotal</span>
                <span className="text-2xl text-[#0E274D]">${subtotal}</span>
              </div>
              <p className="text-sm text-gray-500">Taxes calculated at checkout</p>
            </div>

            {/* Buttons */}
            <div className="space-y-3">
              <Button
                onClick={onCheckout}
                size="lg"
                className="w-full bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
              >
                Checkout
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button
                onClick={onContinueShopping}
                variant="outline"
                size="lg"
                className="w-full border-[#0E274D] text-[#0E274D]"
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
