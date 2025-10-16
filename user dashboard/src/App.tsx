import { useState } from "react";
import { DashboardSidebar } from "./components/DashboardSidebar";
import { QuickStatsCard } from "./components/QuickStatsCard";
import { LicenseCard } from "./components/LicenseCard";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";
import { Skeleton } from "./components/ui/skeleton";
import { Toaster } from "./components/ui/sonner";
import {
  Bot,
  Calendar,
  AlertTriangle,
  Users,
  Search,
  MessageCircle,
  ShoppingBag,
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState("my-bots");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [isLoading, setIsLoading] = useState(false);

  // Mock user data
  const userName = "John Smith";
  const userBots = [
    {
      id: "1",
      name: "Fusion Panther Bot",
      version: "v2.5",
      status: "active" as const,
      licenseKey: "WFPN-X7K9-M2L4-Q8R3",
      expiryDate: "Dec 31, 2025",
      daysRemaining: 342,
      maxAccounts: 2,
      activationsUsed: 1,
      thumbnail: "",
      gradientFrom: "#3b82f6",
      gradientTo: "#8b5cf6",
    },
    {
      id: "2",
      name: "Quantum Striker Bot",
      version: "v3.1",
      status: "expiring" as const,
      licenseKey: "WFQS-B4N7-P9T2-K5M8",
      expiryDate: "Nov 15, 2025",
      daysRemaining: 28,
      maxAccounts: 2,
      activationsUsed: 2,
      thumbnail: "",
      gradientFrom: "#8b5cf6",
      gradientTo: "#ec4899",
    },
    {
      id: "3",
      name: "Alpha Wolf Bot",
      version: "v2.0",
      status: "active" as const,
      licenseKey: "WFAW-J6H3-D8F1-L9Q4",
      expiryDate: "Mar 20, 2026",
      daysRemaining: 450,
      maxAccounts: 2,
      activationsUsed: 0,
      thumbnail: "",
      gradientFrom: "#f59e0b",
      gradientTo: "#ef4444",
    },
  ];

  const activeAccounts = {
    "1": [
      {
        accountNumber: "123456789",
        activatedOn: "Jan 15, 2025",
        lastSeen: "2 hours ago",
      },
    ],
    "2": [
      {
        accountNumber: "987654321",
        activatedOn: "Dec 1, 2024",
        lastSeen: "1 day ago",
      },
      {
        accountNumber: "456789123",
        activatedOn: "Dec 15, 2024",
        lastSeen: "5 minutes ago",
      },
    ],
    "3": [],
  };

  // Calculate stats
  const activeLicenses = userBots.filter((bot) => bot.status === "active").length;
  const totalBots = userBots.length;
  const expiringSoon = userBots.filter((bot) => bot.status === "expiring").length;
  const totalActivations = userBots.reduce((sum, bot) => sum + bot.activationsUsed, 0);
  const maxActivations = userBots.reduce((sum, bot) => sum + bot.maxAccounts, 0);

  // Filter and sort bots
  const filteredBots = userBots
    .filter((bot) => {
      const matchesSearch = bot.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter =
        filterStatus === "all" ||
        bot.status === filterStatus ||
        (filterStatus === "expiring" && bot.status === "expiring");
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      if (sortOrder === "newest") return parseInt(b.id) - parseInt(a.id);
      if (sortOrder === "oldest") return parseInt(a.id) - parseInt(b.id);
      if (sortOrder === "az") return a.name.localeCompare(b.name);
      return 0;
    });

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
            <h1 className="text-[#0E274D] mb-2">Welcome back, {userName}!</h1>
            <p className="text-gray-600">Manage your AI trading bots and licenses</p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <QuickStatsCard
              label="Active Licenses"
              value={activeLicenses}
              icon={<Bot className="w-6 h-6" />}
              color="#10b981"
            />
            <QuickStatsCard
              label="Total Bots"
              value={totalBots}
              icon={<ShoppingBag className="w-6 h-6" />}
              color="#3b82f6"
            />
            <QuickStatsCard
              label="Expiring Soon"
              value={expiringSoon}
              icon={<AlertTriangle className="w-6 h-6" />}
              color="#f59e0b"
              warning={expiringSoon > 0}
            />
            <QuickStatsCard
              label="Account Activations"
              value={`${totalActivations}/${maxActivations}`}
              icon={<Users className="w-6 h-6" />}
              color="#8b5cf6"
            />
          </div>

          {/* My Bots Section */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
            <div className="mb-6">
              <h2 className="text-[#0E274D] mb-2">My Bots</h2>
              <p className="text-gray-600">Manage your bot licenses and downloads</p>
            </div>

            {/* Filter/Sort Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Search bots..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filter */}
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Licenses</SelectItem>
                  <SelectItem value="active">Active Only</SelectItem>
                  <SelectItem value="expiring">Expiring Soon</SelectItem>
                  <SelectItem value="expired">Expired</SelectItem>
                </SelectContent>
              </Select>

              {/* Sort */}
              <Select value={sortOrder} onValueChange={setSortOrder}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                  <SelectItem value="az">A-Z</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* License Cards */}
            {isLoading ? (
              // Loading Skeleton
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-white rounded-xl border border-gray-200 p-6">
                    <div className="flex items-start gap-4 mb-6">
                      <Skeleton className="w-16 h-16 rounded-xl" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-6 w-48" />
                        <Skeleton className="h-4 w-32" />
                      </div>
                      <Skeleton className="h-6 w-20" />
                    </div>
                    <div className="space-y-4">
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-10 w-full" />
                      <Skeleton className="h-10 w-full" />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredBots.length > 0 ? (
              <div className="space-y-6">
                {filteredBots.map((bot) => (
                  <LicenseCard
                    key={bot.id}
                    bot={bot}
                    activeAccounts={activeAccounts[bot.id as keyof typeof activeAccounts] || []}
                  />
                ))}
              </div>
            ) : userBots.length === 0 ? (
              // Empty State - No Bots
              <div className="flex flex-col items-center justify-center py-16">
                <div className="w-32 h-32 bg-[#EDF4F3] rounded-full flex items-center justify-center mb-6">
                  <Bot className="w-16 h-16 text-gray-400" />
                </div>
                <h3 className="text-[#0E274D] mb-2">You don't have any bots yet</h3>
                <p className="text-gray-600 mb-8 text-center max-w-md">
                  Browse our collection of AI trading bots and start automating your trading today.
                </p>
                <Button className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white">
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Browse Bots
                </Button>
              </div>
            ) : (
              // No Results from Filter
              <div className="flex flex-col items-center justify-center py-16">
                <div className="w-32 h-32 bg-[#EDF4F3] rounded-full flex items-center justify-center mb-6">
                  <Search className="w-16 h-16 text-gray-400" />
                </div>
                <h3 className="text-[#0E274D] mb-2">No bots found</h3>
                <p className="text-gray-600 mb-8 text-center max-w-md">
                  Try adjusting your search or filter criteria.
                </p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setFilterStatus("all");
                  }}
                  className="border-[#3b82f6] text-[#3b82f6]"
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Floating Action Button (Mobile) */}
      <button className="lg:hidden fixed bottom-6 right-6 w-14 h-14 bg-[#3b82f6] text-white rounded-full shadow-lg flex items-center justify-center hover:bg-[#3b82f6]/90 transition-all z-30">
        <MessageCircle className="w-6 h-6" />
      </button>
    </div>
  );
}
