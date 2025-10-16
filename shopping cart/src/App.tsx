import { useState } from "react";
import { Navigation } from "./components/Navigation";
import { ProductCard } from "./components/ProductCard";
import { ShoppingCartModal } from "./components/ShoppingCartModal";
import { CheckoutPage } from "./components/CheckoutPage";
import { SuccessPage } from "./components/SuccessPage";
import { Button } from "./components/ui/button";
import { ShoppingCart, Sparkles, Bot, Target, Shield } from "lucide-react";

interface CartItem {
  id: string;
  name: string;
  price: number;
  thumbnail: string;
  version: string;
}

type ViewMode = "home" | "checkout" | "success";

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>("home");
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderNumber, setOrderNumber] = useState("");

  const availableBots = [
    {
      id: "fusion-panther",
      name: "Fusion Panther",
      tagline: "Steady Growth & Compounding",
      features: [
        "Conservative risk management",
        "Daily profit targets 1-3%",
        "Works on all major exchanges",
        "24/7 automated trading",
      ],
      price: 299,
      originalPrice: 499,
      gradientFrom: "#3b82f6",
      gradientTo: "#8b5cf6",
      icon: <Sparkles className="w-8 h-8 text-white" />,
      thumbnail:
        "https://images.unsplash.com/photo-1601132359864-c974e79890ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMHJvYm90JTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjA1MTg4ODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      version: "v2.5 Professional",
    },
    {
      id: "quantum-striker",
      name: "Quantum Striker",
      tagline: "High-Frequency Scalping",
      features: [
        "Advanced AI algorithms",
        "Millisecond execution speed",
        "Multiple currency pairs",
        "Real-time market analysis",
      ],
      price: 399,
      originalPrice: 599,
      gradientFrom: "#8b5cf6",
      gradientTo: "#ec4899",
      icon: <Bot className="w-8 h-8 text-white" />,
      thumbnail:
        "https://images.unsplash.com/photo-1640451859877-1374a1155215?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHRyYWRpbmclMjBkYXNoYm9hcmR8ZW58MXx8fHwxNzYwNjE0MDQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      version: "v3.1 Elite",
    },
    {
      id: "alpha-wolf",
      name: "Alpha Wolf",
      tagline: "Aggressive Growth Strategy",
      features: [
        "High-risk, high-reward",
        "Trend-following system",
        "Stop-loss protection",
        "Weekly performance reports",
      ],
      price: 349,
      originalPrice: 549,
      gradientFrom: "#f59e0b",
      gradientTo: "#ef4444",
      icon: <Target className="w-8 h-8 text-white" />,
      thumbnail:
        "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaW5nJTIwY2hhcnQlMjBncmFwaHxlbnwxfHx8fDE3NjA2MTQwNTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      version: "v2.0 Pro",
    },
    {
      id: "stealth-viper",
      name: "Stealth Viper",
      tagline: "Smart Risk Management",
      features: [
        "Dynamic position sizing",
        "Market volatility detection",
        "Adaptive trading strategy",
        "Prop firm compatible",
      ],
      price: 449,
      originalPrice: 699,
      gradientFrom: "#10b981",
      gradientTo: "#3b82f6",
      icon: <Shield className="w-8 h-8 text-white" />,
      thumbnail:
        "https://images.unsplash.com/photo-1579621970795-87facc2f976d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnZlc3RtZW50JTIwZ3Jvd3RofGVufDF8fHx8MTc2MDYwNjY0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      version: "v1.8 Advanced",
    },
  ];

  const handleAddToCart = (botId: string) => {
    const bot = availableBots.find((b) => b.id === botId);
    if (!bot) return;

    // Check if already in cart
    if (cartItems.some((item) => item.id === botId)) {
      setCartOpen(true);
      return;
    }

    const cartItem: CartItem = {
      id: bot.id,
      name: bot.name,
      price: bot.price,
      thumbnail: bot.thumbnail,
      version: bot.version,
    };

    setCartItems([...cartItems, cartItem]);
    setCartOpen(true);
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const handleCheckout = () => {
    setCartOpen(false);
    setViewMode("checkout");
  };

  const handleCheckoutSuccess = (orderNum: string) => {
    setOrderNumber(orderNum);
    setViewMode("success");
    setCartItems([]);
  };

  const handleBackToHome = () => {
    setViewMode("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Calculate total for success page
  const orderTotal = cartItems.reduce((sum, item) => sum + item.price, 0);

  if (viewMode === "checkout") {
    return (
      <CheckoutPage
        items={cartItems}
        onSuccess={handleCheckoutSuccess}
        onBack={() => {
          setViewMode("home");
          setCartOpen(true);
        }}
      />
    );
  }

  if (viewMode === "success") {
    return (
      <SuccessPage
        orderNumber={orderNumber}
        items={cartItems}
        total={orderTotal}
        email="customer@example.com"
        onGoToBots={handleBackToHome}
        onBackToHome={handleBackToHome}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation with Cart Button */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] rounded-lg flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
              </div>
              <span className="text-[#0E274D]">Wealthflow</span>
            </div>

            <button
              onClick={() => setCartOpen(true)}
              className="relative p-2 text-[#0E274D] hover:text-[#3b82f6] transition-colors"
            >
              <ShoppingCart className="w-6 h-6" />
              {cartItems.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#ef4444] text-white text-xs rounded-full flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#EDF4F3] to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-[#0E274D] mb-6">
            AI-Powered Trading Bots
          </h1>
          <p className="text-gray-600 mb-8 text-lg max-w-2xl mx-auto">
            Professional trading bots that work 24/7. Choose your strategy, add to cart, and
            start trading.
          </p>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-[#0E274D] mb-4">Available Trading Bots</h2>
            <p className="text-gray-600">
              Select your bot and add it to cart to begin checkout
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {availableBots.map((bot) => (
              <div key={bot.id}>
                <ProductCard {...bot} />
                <Button
                  onClick={() => handleAddToCart(bot.id)}
                  className="w-full mt-4 bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
                  disabled={cartItems.some((item) => item.id === bot.id)}
                >
                  {cartItems.some((item) => item.id === bot.id) ? (
                    "Already in Cart"
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Add to Cart
                    </>
                  )}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo Section */}
      <section className="py-20 bg-[#EDF4F3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-[#0E274D] mb-4">Try Our Shopping Experience</h2>
          <p className="text-gray-600 mb-8">
            Add bots to your cart, apply coupon code "SAVE20" at checkout, and see our complete
            purchase flow in action.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => {
                // Add first bot to cart for demo
                if (cartItems.length === 0) {
                  handleAddToCart(availableBots[0].id);
                } else {
                  setCartOpen(true);
                }
              }}
              size="lg"
              className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              {cartItems.length === 0 ? "Quick Demo - Add Bot" : "View Cart"}
            </Button>
          </div>
        </div>
      </section>

      {/* Shopping Cart Modal */}
      <ShoppingCartModal
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={handleCheckout}
        onContinueShopping={() => setCartOpen(false)}
      />
    </div>
  );
}
