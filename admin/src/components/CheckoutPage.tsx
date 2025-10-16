import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Checkbox } from "./ui/checkbox";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";
import {
  CreditCard,
  Bitcoin,
  Check,
  ChevronDown,
  X,
  Lock,
  Shield,
  AlertTriangle,
  Loader2,
} from "lucide-react";
import { Footer } from "./Footer";
import { Navigation } from "./Navigation";

interface CartItem {
  id: string;
  name: string;
  price: number;
  thumbnail: string;
}

interface CheckoutPageProps {
  items: CartItem[];
  onSuccess: (orderNumber: string) => void;
  onBack: () => void;
}

export function CheckoutPage({ items, onSuccess, onBack }: CheckoutPageProps) {
  const [email, setEmail] = useState("");
  const [createAccount, setCreateAccount] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discount: number;
  } | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<"card" | "crypto">("card");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [riskAccepted, setRiskAccepted] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [couponOpen, setCouponOpen] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const discount = appliedCoupon ? appliedCoupon.discount : 0;
  const processingFee =
    paymentMethod === "card"
      ? (subtotal - discount) * 0.15
      : (subtotal - discount) * 0.02;
  const total = subtotal - discount + processingFee;

  const handleApplyCoupon = () => {
    // Mock coupon validation
    if (couponCode.toUpperCase() === "SAVE20") {
      setAppliedCoupon({ code: "SAVE20", discount: subtotal * 0.2 });
      setCouponCode("");
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
  };

  const handleCheckout = async () => {
    if (!termsAccepted || !riskAccepted) {
      alert("Please accept the terms and conditions");
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      const orderNumber = `WF${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
      setIsProcessing(false);
      onSuccess(orderNumber);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#EDF4F3]">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="text-[#0E274D] hover:text-[#3b82f6] mb-6 flex items-center gap-2"
        >
          ← Back to Cart
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT COLUMN - FORM */}
          <div className="lg:col-span-2 space-y-6">
            {/* Step Indicator */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-[#3b82f6]">Step 1 of 2</span>
                <span className="text-sm text-gray-500">Payment Details</span>
              </div>
              <Progress value={50} className="h-2" />
            </div>

            {/* Email Section */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-[#0E274D] mb-4">Contact Information</h3>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <Checkbox
                    id="create-account"
                    checked={createAccount}
                    onCheckedChange={(checked) => setCreateAccount(checked as boolean)}
                  />
                  <Label htmlFor="create-account" className="cursor-pointer">
                    Create an account for faster checkout
                  </Label>
                </div>

                <a href="#" className="text-sm text-[#3b82f6] hover:underline">
                  Already have an account? Login
                </a>
              </div>
            </div>

            {/* Coupon Code Section */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <Collapsible open={couponOpen} onOpenChange={setCouponOpen}>
                <CollapsibleTrigger className="w-full">
                  <div className="flex items-center justify-between">
                    <h3 className="text-[#0E274D]">Have a coupon code?</h3>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-500 transition-transform ${
                        couponOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-4">
                  {!appliedCoupon ? (
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter coupon code"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                      />
                      <Button
                        onClick={handleApplyCoupon}
                        variant="outline"
                        className="border-[#3b82f6] text-[#3b82f6]"
                      >
                        Apply
                      </Button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between bg-[#10b981]/10 border border-[#10b981] rounded-lg p-4">
                      <div className="flex items-center gap-2">
                        <Badge className="bg-[#10b981] text-white">
                          {appliedCoupon.code}
                        </Badge>
                        <span className="text-[#10b981]">
                          -${appliedCoupon.discount.toFixed(2)}
                        </span>
                      </div>
                      <button
                        onClick={handleRemoveCoupon}
                        className="text-gray-500 hover:text-red-500"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  )}
                  <p className="text-sm text-gray-500 mt-2">Try code: SAVE20</p>
                </CollapsibleContent>
              </Collapsible>
            </div>

            {/* Payment Method Selection */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-[#0E274D] mb-4">Select Payment Method</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Card Payment */}
                <button
                  onClick={() => setPaymentMethod("card")}
                  className={`relative border-2 rounded-xl p-6 text-left transition-all ${
                    paymentMethod === "card"
                      ? "border-[#3b82f6] bg-[#3b82f6]/5"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {paymentMethod === "card" && (
                    <div className="absolute top-4 right-4 w-6 h-6 bg-[#3b82f6] rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <CreditCard className="w-8 h-8 text-[#3b82f6] mb-3" />
                  <h4 className="text-[#0E274D] mb-1">Credit/Debit Card</h4>
                  <p className="text-sm text-gray-500 mb-2">Stripe</p>
                  <Badge variant="outline" className="text-xs">
                    +15% processing fee
                  </Badge>
                </button>

                {/* Crypto Payment */}
                <button
                  onClick={() => setPaymentMethod("crypto")}
                  className={`relative border-2 rounded-xl p-6 text-left transition-all ${
                    paymentMethod === "crypto"
                      ? "border-[#8b5cf6] bg-[#8b5cf6]/5"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {paymentMethod === "crypto" && (
                    <div className="absolute top-4 right-4 w-6 h-6 bg-[#8b5cf6] rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <Bitcoin className="w-8 h-8 text-[#8b5cf6] mb-3" />
                  <h4 className="text-[#0E274D] mb-1">Cryptocurrency</h4>
                  <p className="text-sm text-gray-500 mb-2">NOWPayments</p>
                  <Badge variant="outline" className="text-xs border-[#8b5cf6] text-[#8b5cf6]">
                    +2% processing fee
                  </Badge>
                </button>
              </div>
            </div>

            {/* Terms & Conditions */}
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-[#0E274D] mb-4">Terms & Conditions</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="terms"
                    checked={termsAccepted}
                    onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
                  />
                  <Label htmlFor="terms" className="cursor-pointer">
                    I understand this is a digital license (non-refundable after delivery)
                  </Label>
                </div>

                <div className="flex items-start gap-3">
                  <Checkbox
                    id="risk"
                    checked={riskAccepted}
                    onCheckedChange={(checked) => setRiskAccepted(checked as boolean)}
                  />
                  <Label htmlFor="risk" className="cursor-pointer">
                    I acknowledge the trading risks
                  </Label>
                </div>

                {/* Warning Box */}
                <div className="bg-[#f59e0b]/10 border border-[#f59e0b] rounded-lg p-4 flex gap-3">
                  <AlertTriangle className="w-5 h-5 text-[#f59e0b] flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-[#0E274D] mb-1">Important Notice</h4>
                    <p className="text-sm text-gray-700">
                      Trading involves risk. Past performance does not guarantee future
                      results. Only invest what you can afford to lose.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - ORDER SUMMARY */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
              <h3 className="text-[#0E274D] mb-6">Order Summary</h3>

              {/* Order Items */}
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#8b5cf6] to-[#3b82f6] rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.thumbnail}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-[#0E274D] text-sm mb-1">{item.name}</h4>
                      <p className="text-[#3b82f6]">${item.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pricing Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>

                {appliedCoupon && (
                  <div className="flex justify-between text-[#10b981]">
                    <span>Coupon discount</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}

                <div className="flex justify-between text-gray-700">
                  <span>Processing fee ({paymentMethod === "card" ? "15%" : "2%"})</span>
                  <span>+${processingFee.toFixed(2)}</span>
                </div>

                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between">
                    <span className="text-[#0E274D]">Total</span>
                    <span className="text-2xl text-[#0E274D]">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <Button
                onClick={handleCheckout}
                disabled={isProcessing || !termsAccepted || !riskAccepted}
                size="lg"
                className="w-full bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white mb-4"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>Complete Purchase - ${total.toFixed(2)}</>
                )}
              </Button>

              {/* Security Badges */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Shield className="w-4 h-4 text-[#10b981]" />
                  <span>Secure Checkout</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Lock className="w-4 h-4 text-[#10b981]" />
                  <span>256-bit Encryption</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Check className="w-4 h-4 text-[#10b981]" />
                  <span>30-Day Money-Back Guarantee</span>
                </div>
              </div>

              {/* Trust Signals */}
              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Lock className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">Your data is secure</span>
                </div>
                <div className="flex items-center justify-center gap-3 text-xs text-gray-400">
                  <span>VISA</span>
                  <span>•</span>
                  <span>MASTERCARD</span>
                  <span>•</span>
                  <span>BITCOIN</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
