import { useState } from "react";
import { DashboardSidebar } from "./components/DashboardSidebar";
import { AffiliateStatsCard } from "./components/AffiliateStatsCard";
import { AffiliateLinkCard } from "./components/AffiliateLinkCard";
import { ReferralsTable } from "./components/ReferralsTable";
import { WithdrawalForm } from "./components/WithdrawalForm";
import { WithdrawalHistory } from "./components/WithdrawalHistory";
import { PromotionalResources } from "./components/PromotionalResources";
import { Badge } from "./components/ui/badge";
import { Button } from "./components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Toaster } from "./components/ui/sonner";
import {
  DollarSign,
  Users,
  Wallet,
  Clock,
  Target,
  Copy,
  TrendingUp,
  BarChart3,
} from "lucide-react";
import { toast } from "sonner";

export default function App() {
  const [activeTab, setActiveTab] = useState("affiliate");

  // Mock affiliate data
  const affiliateData = {
    totalEarnings: 3450,
    earningsTrend: "+23%",
    validReferrals: 34,
    activeSubscribers: 28,
    withdrawableBalance: 1250,
    pendingWithdrawals: 500,
    conversionRate: 12.5,
    affiliateLink: "https://wealthflow.ai/ref/JOHN2025",
    couponCode: "JOHN10",
    couponUsage: 15,
    clickThroughRate: 8.2,
    averageCommission: 101.47,
    bestMonth: "December 2024",
  };

  const referrals = [
    {
      id: "1",
      email: "user1@example.com",
      signupDate: "Jan 15, 2025",
      status: "valid" as const,
      isSubscriber: true,
      commission: 100,
    },
    {
      id: "2",
      email: "user2@example.com",
      signupDate: "Jan 14, 2025",
      status: "valid" as const,
      isSubscriber: true,
      commission: 100,
    },
    {
      id: "3",
      email: "user3@example.com",
      signupDate: "Jan 12, 2025",
      status: "valid" as const,
      isSubscriber: false,
      commission: 0,
    },
    {
      id: "4",
      email: "user4@example.com",
      signupDate: "Jan 10, 2025",
      status: "invalid" as const,
      isSubscriber: false,
      commission: 0,
    },
    {
      id: "5",
      email: "user5@example.com",
      signupDate: "Jan 8, 2025",
      status: "valid" as const,
      isSubscriber: true,
      commission: 100,
    },
  ];

  const withdrawals = [
    {
      id: "1",
      date: "Jan 10, 2025",
      amount: 500,
      status: "pending" as const,
    },
    {
      id: "2",
      date: "Dec 28, 2024",
      amount: 1000,
      status: "disbursed" as const,
      proofUrl: "#",
    },
    {
      id: "3",
      date: "Dec 15, 2024",
      amount: 750,
      status: "disbursed" as const,
      proofUrl: "#",
    },
  ];

  const handleWithdrawal = (data: { method: string; address: string; amount: number }) => {
    console.log("Withdrawal request:", data);
    // Handle withdrawal logic here
  };

  const handleCopyCoupon = () => {
    navigator.clipboard.writeText(affiliateData.couponCode);
    toast.success("Coupon code copied!");
  };

  return (
    <div className="min-h-screen bg-[#EDF4F3] flex">
      <Toaster />

      {/* Sidebar */}
      <DashboardSidebar activeTab={activeTab} onTabChange={setActiveTab} isAffiliate={true} />

      {/* Main Content */}
      <main className="flex-1 lg:ml-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Dashboard Header */}
          <div className="mb-8">
            <h1 className="text-[#0E274D] mb-2">Affiliate Dashboard</h1>
            <p className="text-gray-600 flex items-center gap-2">
              <span className="text-[#10b981]">💰</span>
              Earn <strong>$100 per referral</strong> + recurring bonuses
            </p>
          </div>

          {/* Top Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
            <AffiliateStatsCard
              label="Total Earnings"
              value={`$${affiliateData.totalEarnings.toLocaleString()}`}
              icon={<DollarSign className="w-6 h-6" />}
              color="#10b981"
              trend={`${affiliateData.earningsTrend} this month`}
            />
            <AffiliateStatsCard
              label="Valid Referrals"
              value={affiliateData.validReferrals}
              icon={<Users className="w-6 h-6" />}
              color="#3b82f6"
              subtext={`${affiliateData.activeSubscribers} active subscribers`}
            />
            <AffiliateStatsCard
              label="Withdrawable Balance"
              value={`$${affiliateData.withdrawableBalance}`}
              icon={<Wallet className="w-6 h-6" />}
              color="#3b82f6"
              actionButton={{
                label: "Withdraw",
                onClick: () => {
                  document.getElementById("withdrawal-form")?.scrollIntoView({ behavior: "smooth" });
                },
              }}
            />
            <AffiliateStatsCard
              label="Pending Withdrawals"
              value={`$${affiliateData.pendingWithdrawals}`}
              icon={<Clock className="w-6 h-6" />}
              color="#f59e0b"
              subtext="Processing..."
            />
            <AffiliateStatsCard
              label="Conversion Rate"
              value={`${affiliateData.conversionRate}%`}
              icon={<Target className="w-6 h-6" />}
              color="#8b5cf6"
            />
          </div>

          {/* Main Content - Two Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column (70%) */}
            <div className="lg:col-span-2 space-y-8">
              {/* Affiliate Link */}
              <AffiliateLinkCard affiliateLink={affiliateData.affiliateLink} />

              {/* Special Coupon */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <div className="flex items-center gap-2 mb-4">
                  <Badge className="bg-[#8b5cf6] text-white">Special Affiliate</Badge>
                </div>
                <h3 className="text-[#0E274D] mb-4">Your Exclusive Coupon</h3>
                <div className="bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] rounded-lg p-6 mb-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/80 text-sm mb-1">Coupon Code</p>
                      <p className="text-white text-3xl font-mono">{affiliateData.couponCode}</p>
                      <p className="text-white/90 text-sm mt-2">10% off for your customers</p>
                    </div>
                    <Button
                      onClick={handleCopyCoupon}
                      className="bg-white text-[#8b5cf6] hover:bg-white/90"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      Copy
                    </Button>
                  </div>
                </div>
                <p className="text-sm text-gray-600">
                  Usage: <strong>{affiliateData.couponUsage} times</strong>
                </p>
              </div>

              {/* Referrals Table */}
              <ReferralsTable referrals={referrals} />

              {/* Earnings Breakdown */}
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                <h3 className="text-[#0E274D] mb-6">Earnings Breakdown</h3>
                <Tabs defaultValue="overview">
                  <TabsList className="mb-6">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="monthly">Monthly</TabsTrigger>
                    <TabsTrigger value="alltime">All Time</TabsTrigger>
                  </TabsList>
                  <TabsContent value="overview">
                    <div className="h-64 bg-gradient-to-br from-[#EDF4F3] to-white rounded-lg flex items-center justify-center border border-gray-200">
                      <div className="text-center">
                        <TrendingUp className="w-16 h-16 text-[#10b981] mx-auto mb-2" />
                        <p className="text-gray-600">Earnings chart visualization</p>
                        <p className="text-sm text-gray-500 mt-2">
                          Line graph showing referral commissions over time
                        </p>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-[#3b82f6] rounded-full"></div>
                        <span className="text-sm text-gray-600">Referral Commissions</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 bg-[#10b981] rounded-full"></div>
                        <span className="text-sm text-gray-600">Subscription Bonuses</span>
                      </div>
                    </div>
                  </TabsContent>
                  <TabsContent value="monthly">
                    <div className="h-64 bg-[#EDF4F3] rounded-lg flex items-center justify-center">
                      <p className="text-gray-500">Monthly earnings chart</p>
                    </div>
                  </TabsContent>
                  <TabsContent value="alltime">
                    <div className="h-64 bg-[#EDF4F3] rounded-lg flex items-center justify-center">
                      <p className="text-gray-500">All-time earnings chart</p>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>

            {/* Right Column (30%) */}
            <div className="space-y-8">
              {/* Withdrawal Form */}
              <div id="withdrawal-form">
                <WithdrawalForm
                  availableBalance={affiliateData.withdrawableBalance}
                  minimumWithdrawal={100}
                  onSubmit={handleWithdrawal}
                />
              </div>

              {/* Withdrawal History */}
              <WithdrawalHistory withdrawals={withdrawals} />

              {/* Promotional Resources */}
              <PromotionalResources />
            </div>
          </div>

          {/* Performance Insights */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mt-8">
            <h3 className="text-[#0E274D] mb-6">Your Performance</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#3b82f6]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Target className="w-8 h-8 text-[#3b82f6]" />
                </div>
                <div className="text-2xl text-[#0E274D] mb-1">
                  {affiliateData.clickThroughRate}%
                </div>
                <div className="text-sm text-gray-600">Click-through Rate</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#10b981]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <DollarSign className="w-8 h-8 text-[#10b981]" />
                </div>
                <div className="text-2xl text-[#0E274D] mb-1">
                  ${affiliateData.averageCommission}
                </div>
                <div className="text-sm text-gray-600">Average Commission</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#8b5cf6]/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <TrendingUp className="w-8 h-8 text-[#8b5cf6]" />
                </div>
                <div className="text-2xl text-[#0E274D] mb-1">{affiliateData.bestMonth}</div>
                <div className="text-sm text-gray-600">Best Performing Month</div>
              </div>
              <div className="text-center">
                <div className="w-32 h-32 bg-[#EDF4F3] rounded-full flex items-center justify-center mx-auto mb-3">
                  <BarChart3 className="w-16 h-16 text-[#3b82f6]" />
                </div>
                <div className="text-sm text-gray-600">Referral Sources</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Sticky Withdraw Button */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-30">
        <Button
          onClick={() => {
            document.getElementById("withdrawal-form")?.scrollIntoView({ behavior: "smooth" });
          }}
          className="w-full bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
        >
          <Wallet className="w-5 h-5 mr-2" />
          Request Withdrawal
        </Button>
      </div>
    </div>
  );
}
