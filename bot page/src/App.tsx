import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { ProductCard } from "./components/ProductCard";
import { FeatureCard } from "./components/FeatureCard";
import { PersonaCard } from "./components/PersonaCard";
import { StatCard } from "./components/StatCard";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./components/ui/accordion";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "./components/ui/breadcrumb";
import {
  Star,
  Shield,
  TrendingUp,
  Activity,
  Target,
  Settings,
  CheckCircle2,
  Lock,
  RefreshCw,
  Users,
  Briefcase,
  Award,
  BarChart3,
  Zap,
  Clock,
  FileText,
  Download,
  Video,
  Play,
  Sparkles,
  Bot,
  ShoppingCart,
} from "lucide-react";
import { useState } from "react";

export default function App() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const images = [
    "https://images.unsplash.com/photo-1601132359864-c974e79890ac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMHJvYm90JTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NjA1MTg4ODR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1640451859877-1374a1155215?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHRyYWRpbmclMjBkYXNoYm9hcmR8ZW58MXx8fHwxNzYwNjE0MDQ2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaW5nJTIwY2hhcnQlMjBncmFwaHxlbnwxfHx8fDE3NjA2MTQwNTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnZlc3RtZW50JTIwZ3Jvd3RofGVufDF8fHx8MTc2MDYxNDA1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  ];

  const features = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Advanced Risk Management",
      description: "Dynamic stop-loss and take-profit levels that adapt to market volatility.",
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: "Auto Compounding",
      description: "Automatically reinvests profits to maximize growth potential over time.",
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: "Multi-Timeframe Analysis",
      description: "Analyzes multiple timeframes simultaneously for better entry points.",
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "News Filter",
      description: "Pauses trading during high-impact news events to protect your capital.",
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Smart Entry Logic",
      description: "AI-powered entry system that identifies high-probability setups.",
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "Customizable Settings",
      description: "Fully adjustable parameters to match your risk tolerance and style.",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Real-Time Monitoring",
      description: "Dashboard with live trade tracking and performance analytics.",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Low Latency Execution",
      description: "Lightning-fast order execution for optimal trade entries and exits.",
    },
  ];

  const relatedBots = [
    {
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
    },
    {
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
    },
    {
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
    },
  ];

  // Handle scroll for sticky bar
  if (typeof window !== "undefined") {
    window.addEventListener("scroll", () => {
      setShowStickyBar(window.scrollY > 600);
    });
  }

  return (
    <div className="min-h-screen bg-[#EDF4F3]">
      <Navigation />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/products">Products</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Fusion Panther</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left: Image Gallery */}
            <div>
              <div className="bg-gradient-to-br from-[#8b5cf6] to-[#3b82f6] rounded-2xl p-8 mb-4">
                <img
                  src={images[selectedImage]}
                  alt="Fusion Panther Bot"
                  className="w-full h-96 object-cover rounded-xl"
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? "border-[#8b5cf6] scale-105"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <img src={img} alt={`Preview ${index + 1}`} className="w-full h-20 object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Product Info */}
            <div>
              <Badge className="mb-4 bg-[#8b5cf6]/10 text-[#8b5cf6] hover:bg-[#8b5cf6]/20">
                Best Seller
              </Badge>
              <h1 className="text-[#0E274D] mb-2">Fusion Panther Bot</h1>
              <p className="text-gray-600 text-lg mb-4">Steady Growth & Smart Compounding</p>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`w-5 h-5 ${
                        star <= 4 ? "text-[#f59e0b] fill-[#f59e0b]" : "text-gray-300"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[#0E274D]">4.8/5</span>
                <span className="text-gray-500">(247 reviews)</span>
              </div>

              {/* Price */}
              <div className="bg-[#EDF4F3] rounded-xl p-6 mb-6">
                <div className="flex items-baseline gap-4 mb-2">
                  <span className="text-5xl text-[#3b82f6]">$500</span>
                  <span className="text-2xl text-gray-400 line-through">$800</span>
                  <Badge className="bg-[#10b981] text-white hover:bg-[#10b981]/90">
                    Save $300
                  </Badge>
                </div>
                <p className="text-gray-600 text-sm">One-time payment. No recurring fees.</p>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Clock className="w-4 h-4 text-[#8b5cf6]" />
                  <span>1-Year License</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="w-4 h-4 text-[#8b5cf6]" />
                  <span>2 MT5 Accounts</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <RefreshCw className="w-4 h-4 text-[#8b5cf6]" />
                  <span>Lifetime Updates</span>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-6">
                <Button size="lg" className="flex-1 bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="flex-1 border-[#0E274D] text-[#0E274D]"
                >
                  Learn More
                </Button>
              </div>

              {/* Security Icons */}
              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#10b981]" />
                  <span>Secure Payment</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#10b981]" />
                  <span>30-Day Guarantee</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="bg-white py-12 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="features">Features</TabsTrigger>
              <TabsTrigger value="included">What's Included</TabsTrigger>
              <TabsTrigger value="setup">Setup Guide</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              <div className="prose max-w-none">
                <p className="text-gray-700">
                  The <strong>Fusion Panther Bot</strong> is our flagship AI-powered trading
                  solution designed for traders who value steady, consistent growth over
                  high-risk speculation. Built on years of backtesting and real-world performance
                  data, this bot combines advanced risk management with intelligent compounding
                  strategies to help you grow your portfolio methodically.
                </p>
                <p className="text-gray-700">
                  Unlike aggressive trading bots that chase quick wins, Fusion Panther focuses on
                  sustainable growth through careful position sizing, dynamic stop-loss
                  management, and multi-timeframe analysis. The bot is particularly effective in
                  trending markets and has built-in safeguards to protect your capital during
                  periods of high volatility or major news events.
                </p>
                <p className="text-gray-700">
                  Whether you're managing a personal portfolio, working toward prop firm
                  challenges, or building long-term wealth, Fusion Panther provides the perfect
                  balance of performance and safety. The bot works 24/7, allowing you to capture
                  opportunities around the clock without the stress of manual trading.
                </p>
              </div>
              <div>
                <h3 className="text-[#0E274D] mb-4">Ideal For:</h3>
                <div className="flex flex-wrap gap-3">
                  <Badge className="bg-[#8b5cf6]/10 text-[#8b5cf6] hover:bg-[#8b5cf6]/20">
                    Portfolio Managers
                  </Badge>
                  <Badge className="bg-[#8b5cf6]/10 text-[#8b5cf6] hover:bg-[#8b5cf6]/20">
                    Long-term Traders
                  </Badge>
                  <Badge className="bg-[#8b5cf6]/10 text-[#8b5cf6] hover:bg-[#8b5cf6]/20">
                    Conservative Investors
                  </Badge>
                  <Badge className="bg-[#8b5cf6]/10 text-[#8b5cf6] hover:bg-[#8b5cf6]/20">
                    Prop Firm Candidates
                  </Badge>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="features">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature, index) => (
                  <FeatureCard key={index} {...feature} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="included">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Bot EA file (.ex4 format)",
                  "3 Performance Set Files (Conservative, Moderate, Aggressive)",
                  "Installation Video Guide (15 minutes)",
                  "Comprehensive PDF Documentation (50+ pages)",
                  "VPS Setup Guide & Recommendations",
                  "Lifetime Support Access via Discord",
                  "1-Year License (renewable)",
                  "Free Updates & Improvements",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3 bg-[#EDF4F3] rounded-lg p-4">
                    <CheckCircle2 className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
                    <span className="text-[#0E274D]">{item}</span>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="setup">
              <div className="space-y-6">
                {[
                  {
                    number: 1,
                    title: "Download & Extract",
                    description:
                      "Download the bot files from your account dashboard and extract the .ex4 file.",
                    icon: <Download className="w-6 h-6" />,
                  },
                  {
                    number: 2,
                    title: "Install in MT5",
                    description:
                      "Copy the .ex4 file to your MT5 Experts folder and restart the platform.",
                    icon: <FileText className="w-6 h-6" />,
                  },
                  {
                    number: 3,
                    title: "Configure Settings",
                    description:
                      "Load your preferred set file (Conservative, Moderate, or Aggressive).",
                    icon: <Settings className="w-6 h-6" />,
                  },
                  {
                    number: 4,
                    title: "Activate License",
                    description:
                      "Enter your license key and activate the bot for your account number.",
                    icon: <Lock className="w-6 h-6" />,
                  },
                  {
                    number: 5,
                    title: "Start Trading",
                    description:
                      "Enable auto-trading and watch Fusion Panther work 24/7 on your behalf.",
                    icon: <Zap className="w-6 h-6" />,
                  },
                ].map((step) => (
                  <div key={step.number} className="flex gap-4 bg-white border border-gray-200 rounded-xl p-6">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#8b5cf6] to-[#3b82f6] rounded-full flex items-center justify-center text-white">
                        {step.number}
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="text-[#8b5cf6]">{step.icon}</div>
                        <h4 className="text-[#0E274D]">{step.title}</h4>
                      </div>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Performance Section */}
      <section className="bg-[#EDF4F3] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-[#0E274D] mb-4">Performance Metrics</h2>
            <p className="text-gray-600">Verified results from live trading accounts</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              label="Monthly Return"
              value="12-25%"
              icon={<TrendingUp className="w-6 h-6" />}
              color="#10b981"
            />
            <StatCard
              label="Win Rate"
              value="68%"
              icon={<Target className="w-6 h-6" />}
              color="#8b5cf6"
            />
            <StatCard
              label="Max Drawdown"
              value="15%"
              icon={<Activity className="w-6 h-6" />}
              color="#f59e0b"
            />
            <StatCard
              label="Active Since"
              value="2023"
              icon={<Clock className="w-6 h-6" />}
              color="#3b82f6"
            />
          </div>

          {/* Chart Placeholder */}
          <div className="bg-white rounded-xl p-8 shadow-sm">
            <h3 className="text-[#0E274D] mb-6">Growth Over Time</h3>
            <div className="h-64 bg-gradient-to-br from-[#EDF4F3] to-white rounded-lg flex items-center justify-center border border-gray-200">
              <div className="text-center">
                <BarChart3 className="w-16 h-16 text-[#8b5cf6] mx-auto mb-4" />
                <p className="text-gray-500">Performance chart visualization</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who Is This For */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-[#0E274D] mb-4">Perfect For These Traders</h2>
            <p className="text-gray-600">Find out if Fusion Panther is right for you</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <PersonaCard
              icon={<Shield className="w-8 h-8" />}
              title="Conservative Investors"
              description="Looking for steady, reliable returns without excessive risk. Perfect for retirement accounts or long-term wealth building."
              iconBg="linear-gradient(135deg, #10b981, #3b82f6)"
            />
            <PersonaCard
              icon={<Briefcase className="w-8 h-8" />}
              title="Portfolio Managers"
              description="Managing multiple accounts and need a proven system for consistent growth. Ideal for scaling strategies."
              iconBg="linear-gradient(135deg, #8b5cf6, #ec4899)"
            />
            <PersonaCard
              icon={<Award className="w-8 h-8" />}
              title="Prop Firm Traders"
              description="Working toward passing prop firm challenges with strict drawdown rules and profit targets."
              iconBg="linear-gradient(135deg, #f59e0b, #ef4444)"
            />
          </div>
        </div>
      </section>

      {/* Video Demo */}
      <section className="bg-[#EDF4F3] py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-[#0E274D] mb-4">See Fusion Panther in Action</h2>
            <p className="text-gray-600">Watch how easy it is to set up and start trading</p>
          </div>

          <div className="relative bg-white rounded-2xl overflow-hidden shadow-xl">
            <div className="relative group cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaW5nJTIwY2hhcnQlMjBncmFwaHxlbnwxfHx8fDE3NjA2MTQwNTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Video Demo"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                <div className="text-center">
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform mx-auto mb-4">
                    <Play className="w-8 h-8 text-[#8b5cf6] ml-1" fill="currentColor" />
                  </div>
                  <Badge className="bg-white/90 text-[#0E274D]">
                    <Video className="w-4 h-4 mr-2" />
                    15:30 Duration
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-[#0E274D] mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600">Everything you need to know about Fusion Panther</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {[
              {
                question: "What broker should I use with Fusion Panther?",
                answer:
                  "Fusion Panther works with any MT5-compatible broker. We recommend brokers with low spreads and fast execution like IC Markets, Pepperstone, or FTMO for prop firm trading.",
              },
              {
                question: "Can I use this on a demo account first?",
                answer:
                  "Absolutely! We highly recommend testing on a demo account first to familiarize yourself with the bot's behavior and settings before going live.",
              },
              {
                question: "How much capital do I need?",
                answer:
                  "We recommend a minimum of $1,000 for optimal performance. The bot can work with smaller accounts, but position sizing will be limited which may affect profitability.",
              },
              {
                question: "Does it work with prop firm rules?",
                answer:
                  "Yes! Fusion Panther is designed to comply with most prop firm rules including daily drawdown limits and news trading restrictions. The Conservative set file is specifically optimized for prop challenges.",
              },
              {
                question: "What pairs does it trade?",
                answer:
                  "The default setup trades EUR/USD, GBP/USD, and USD/JPY. You can customize this to trade any major or minor forex pairs supported by your broker.",
              },
              {
                question: "Do I need a VPS?",
                answer:
                  "A VPS is highly recommended for 24/7 trading without interruptions. We include a VPS setup guide and recommendations with your purchase.",
              },
              {
                question: "How often should I monitor the bot?",
                answer:
                  "While the bot runs autonomously, we recommend checking it daily to monitor performance and ensure everything is running smoothly. Weekly reviews are sufficient for most users.",
              },
              {
                question: "What's your refund policy?",
                answer:
                  "We offer a 30-day money-back guarantee. If you're not satisfied with the bot's performance or experience any technical issues, contact our support team for a full refund.",
              },
            ].map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-[#EDF4F3] rounded-xl px-6 border-none"
              >
                <AccordionTrigger className="text-[#0E274D] hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-gray-600">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Related Products */}
      <section className="bg-[#EDF4F3] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-[#0E274D] mb-4">You Might Also Like</h2>
            <p className="text-gray-600">Explore other trading bots in our collection</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedBots.map((bot, index) => (
              <ProductCard key={index} {...bot} />
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Bottom Bar (Mobile) */}
      {showStickyBar && (
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-40 lg:hidden">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <div>
              <div className="text-2xl text-[#3b82f6]">$500</div>
              <div className="text-xs text-gray-500">One-time payment</div>
            </div>
            <Button className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Add to Cart
            </Button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
