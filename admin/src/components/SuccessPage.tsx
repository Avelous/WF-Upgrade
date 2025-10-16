import { Button } from "./ui/button";
import { CheckCircle2, Mail, Download, Gauge, FileText } from "lucide-react";
import { Footer } from "./Footer";
import { Navigation } from "./Navigation";
import { useEffect, useState } from "react";

interface SuccessPageProps {
  orderNumber: string;
  items: Array<{ name: string; price: number }>;
  total: number;
  email: string;
  onGoToBots: () => void;
  onBackToHome: () => void;
}

export function SuccessPage({
  orderNumber,
  items,
  total,
  email,
  onGoToBots,
  onBackToHome,
}: SuccessPageProps) {
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    setShowConfetti(true);
    const timer = setTimeout(() => setShowConfetti(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const currentDate = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-[#EDF4F3]">
      <Navigation />

      {/* Confetti Effect */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          <div className="confetti-container">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="confetti"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  backgroundColor: [
                    "#3b82f6",
                    "#8b5cf6",
                    "#10b981",
                    "#f59e0b",
                    "#ef4444",
                  ][Math.floor(Math.random() * 5)],
                }}
              />
            ))}
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
          {/* Success Icon */}
          <div className="inline-flex items-center justify-center w-24 h-24 bg-[#10b981]/10 rounded-full mb-6 animate-bounce">
            <CheckCircle2 className="w-12 h-12 text-[#10b981]" />
          </div>

          {/* Message */}
          <h1 className="text-[#0E274D] mb-4">Order Successful! 🎉</h1>
          <p className="text-gray-600 text-lg mb-8">Thank you for your purchase</p>

          {/* Order Details Card */}
          <div className="bg-[#EDF4F3] rounded-xl p-6 mb-8 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">Order Number</p>
                <p className="text-[#0E274D]">#{orderNumber}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Purchase Date</p>
                <p className="text-[#0E274D]">{currentDate}</p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 mb-4">
              <p className="text-sm text-gray-500 mb-3">Items Purchased</p>
              <ul className="space-y-2">
                {items.map((item, index) => (
                  <li key={index} className="flex justify-between text-[#0E274D]">
                    <span>{item.name}</span>
                    <span>${item.price}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="flex justify-between">
                <span className="text-[#0E274D]">Total Paid</span>
                <span className="text-2xl text-[#0E274D]">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Next Steps Section */}
          <div className="mb-8">
            <h2 className="text-[#0E274D] mb-6 text-left">Next Steps</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  number: 1,
                  icon: <Mail className="w-6 h-6" />,
                  title: "Check your email",
                  description: "License keys sent to your inbox",
                  color: "#3b82f6",
                },
                {
                  number: 2,
                  icon: <Gauge className="w-6 h-6" />,
                  title: "Access dashboard",
                  description: "View your bots and settings",
                  color: "#8b5cf6",
                },
                {
                  number: 3,
                  icon: <Download className="w-6 h-6" />,
                  title: "Download & install",
                  description: "Follow our setup guide",
                  color: "#10b981",
                },
              ].map((step) => (
                <div
                  key={step.number}
                  className="bg-white border-2 border-gray-200 rounded-xl p-6 text-left hover:border-[#3b82f6] transition-all"
                >
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${step.color}20` }}
                  >
                    <div style={{ color: step.color }}>{step.icon}</div>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-white text-sm"
                      style={{ backgroundColor: step.color }}
                    >
                      {step.number}
                    </div>
                    <h4 className="text-[#0E274D]">{step.title}</h4>
                  </div>
                  <p className="text-sm text-gray-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button
              onClick={onGoToBots}
              size="lg"
              className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
            >
              <Gauge className="w-5 h-5 mr-2" />
              Go to My Bots
            </Button>
            <Button
              onClick={onBackToHome}
              variant="outline"
              size="lg"
              className="border-[#0E274D] text-[#0E274D]"
            >
              Back to Home
            </Button>
          </div>

          {/* Email Confirmation */}
          <div className="flex items-center justify-center gap-2 text-gray-600 bg-[#10b981]/10 border border-[#10b981] rounded-lg p-4">
            <Mail className="w-5 h-5 text-[#10b981]" />
            <span>We've sent a confirmation to: <strong>{email || "your@email.com"}</strong></span>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-sm text-gray-500">
            <p className="mb-2">Need help? Contact our support team 24/7</p>
            <div className="flex items-center justify-center gap-4">
              <a href="#" className="text-[#3b82f6] hover:underline flex items-center gap-1">
                <FileText className="w-4 h-4" />
                View Documentation
              </a>
              <span>•</span>
              <a href="#" className="text-[#3b82f6] hover:underline">
                Support Center
              </a>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      <style>{`
        @keyframes confetti-fall {
          to {
            transform: translateY(100vh) rotate(360deg);
          }
        }

        .confetti {
          position: absolute;
          width: 10px;
          height: 10px;
          top: -10px;
          animation: confetti-fall 3s linear forwards;
        }
      `}</style>
    </div>
  );
}
