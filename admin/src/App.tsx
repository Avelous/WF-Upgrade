import { useState } from "react";
import { AdminSidebar } from "./components/AdminSidebar";
import { AdminTopBar } from "./components/AdminTopBar";
import { AdminMetricCard } from "./components/AdminMetricCard";
import { RevenueChart } from "./components/RevenueChart";
import { ProductSalesChart } from "./components/ProductSalesChart";
import { RecentOrdersTable } from "./components/RecentOrdersTable";
import { QuickActionCard } from "./components/QuickActionCard";
import { AffiliateLeaderboard } from "./components/AffiliateLeaderboard";
import { ProductsManagement } from "./components/ProductsManagement";
import { EmailCampaigns } from "./components/EmailCampaigns";
import { WithdrawalsManagement } from "./components/WithdrawalsManagement";
import { AnalyticsDashboard } from "./components/AnalyticsDashboard";
import { Button } from "./components/ui/button";
import { Toaster } from "./components/ui/sonner";
import {
  DollarSign,
  Key,
  Users,
  TrendingUp,
  Clock,
  HelpCircle,
  Plus,
  Mail,
} from "lucide-react";
import { toast } from "sonner";

export default function App() {
  const [activeMenu, setActiveMenu] = useState("dashboard");

  const getBreadcrumb = () => {
    if (activeMenu === "dashboard") return "Dashboard";
    if (activeMenu === "products") return "Dashboard > Products";
    if (activeMenu === "email") return "Dashboard > Email Campaigns";
    if (activeMenu === "withdrawals") return "Dashboard > Withdrawals";
    if (activeMenu === "analytics") return "Dashboard > Analytics";
    return activeMenu.charAt(0).toUpperCase() + activeMenu.slice(1);
  };

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const handleAddProduct = () => {
    toast.success("Add Product feature coming soon!");
  };

  const handleSendEmail = () => {
    toast.success("Email Campaign feature coming soon!");
  };

  return (
    <div className="min-h-screen bg-[#F5F5F5]">
      <Toaster />

      {/* Admin Sidebar */}
      <AdminSidebar activeMenu={activeMenu} onMenuChange={setActiveMenu} />

      {/* Main Content Area */}
      <div className="lg:ml-64 min-h-screen">
        {/* Top Bar */}
        <AdminTopBar breadcrumb={getBreadcrumb()} />

        {/* Main Content */}
        <main className="p-6">
          {activeMenu === "dashboard" && (
            <>
              {/* Header */}
              <div className="mb-8">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h1 className="text-[#0E274D] mb-1">Welcome back, Admin</h1>
                    <p className="text-gray-600 text-sm">{currentDate}</p>
                  </div>
                  <div className="flex gap-3">
                    <Button
                      onClick={handleAddProduct}
                      className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Product
                    </Button>
                    <Button
                      onClick={handleSendEmail}
                      variant="outline"
                      className="text-[#3b82f6] border-[#3b82f6]"
                    >
                      <Mail className="w-4 h-4 mr-2" />
                      Send Email
                    </Button>
                  </div>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                <AdminMetricCard
                  label="Total Revenue"
                  value="$48,293"
                  icon={<DollarSign className="w-6 h-6" />}
                  iconColor="#10b981"
                  comparison="+12.5%"
                  trend="up"
                  miniChart
                />
                <AdminMetricCard
                  label="Active Licenses"
                  value="1,247"
                  icon={<Key className="w-6 h-6" />}
                  iconColor="#3b82f6"
                  subtext="23 expiring this month"
                />
                <AdminMetricCard
                  label="Total Users"
                  value="3,842"
                  icon={<Users className="w-6 h-6" />}
                  iconColor="#8b5cf6"
                  subtext="+127 new this week"
                />
                <AdminMetricCard
                  label="Active Affiliates"
                  value="287"
                  icon={<TrendingUp className="w-6 h-6" />}
                  iconColor="#10b981"
                  subtext="12.5% conversion rate"
                />
                <AdminMetricCard
                  label="Pending Withdrawals"
                  value="$2,450"
                  icon={<Clock className="w-6 h-6" />}
                  iconColor="#f59e0b"
                  actionButton={{
                    label: "Review",
                    onClick: () => toast.info("Opening withdrawal review..."),
                  }}
                />
                <AdminMetricCard
                  label="Support Tickets"
                  value="14"
                  icon={<HelpCircle className="w-6 h-6" />}
                  iconColor="#ef4444"
                  actionButton={{
                    label: "View",
                    onClick: () => toast.info("Opening support tickets..."),
                  }}
                />
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <RevenueChart />
                <ProductSalesChart />
              </div>

              {/* Recent Orders Table */}
              <div className="mb-8">
                <RecentOrdersTable />
              </div>

              {/* Quick Actions Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <QuickActionCard
                  title="Pending Withdrawals"
                  count={5}
                  items={[
                    {
                      label: "John Smith",
                      subtext: "PayPal",
                      amount: "$500",
                    },
                    {
                      label: "Sarah Johnson",
                      subtext: "Bank Transfer",
                      amount: "$750",
                    },
                    {
                      label: "Mike Chen",
                      subtext: "Crypto",
                      amount: "$1,200",
                    },
                  ]}
                  actionLabel="Review All"
                  onAction={() => toast.info("Opening withdrawal reviews...")}
                  color="#f59e0b"
                />
                <QuickActionCard
                  title="Expiring Licenses"
                  count={23}
                  items={[
                    {
                      label: "Fusion Panther - user1@example.com",
                      subtext: "Expires in 3 days",
                    },
                    {
                      label: "Alpha Wolf - user2@example.com",
                      subtext: "Expires in 5 days",
                    },
                    {
                      label: "Quantum Eagle - user3@example.com",
                      subtext: "Expires in 7 days",
                    },
                  ]}
                  actionLabel="Manage"
                  onAction={() => toast.info("Opening license management...")}
                />
                <QuickActionCard
                  title="New Support Requests"
                  count={8}
                  items={[
                    {
                      label: "License activation issue",
                      subtext: "2 hours ago",
                    },
                    {
                      label: "Payment not reflecting",
                      subtext: "4 hours ago",
                    },
                    {
                      label: "Download link expired",
                      subtext: "6 hours ago",
                    },
                  ]}
                  actionLabel="View All"
                  onAction={() => toast.info("Opening support requests...")}
                />
              </div>

              {/* Affiliate Leaderboard */}
              <div>
                <AffiliateLeaderboard />
              </div>
            </>
          )}

          {activeMenu === "products" && <ProductsManagement />}

          {activeMenu === "email" && <EmailCampaigns />}

          {activeMenu === "withdrawals" && <WithdrawalsManagement />}

          {activeMenu === "analytics" && <AnalyticsDashboard />}

          {activeMenu !== "dashboard" && 
           activeMenu !== "products" && 
           activeMenu !== "email" && 
           activeMenu !== "withdrawals" && 
           activeMenu !== "analytics" && (
            <div className="text-center py-12">
              <h2 className="text-[#0E274D] mb-2">
                {activeMenu.charAt(0).toUpperCase() + activeMenu.slice(1)} Page
              </h2>
              <p className="text-gray-600">This page is under construction</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
