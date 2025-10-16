import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Search } from "lucide-react";
import { WithdrawalRequestCard } from "./WithdrawalRequestCard";
import { DisbursedWithdrawalsTable } from "./DisbursedWithdrawalsTable";
import { DeclinedWithdrawalsTable } from "./DeclinedWithdrawalsTable";
import { toast } from "sonner";

interface Withdrawal {
  id: string;
  requestId: string;
  affiliateName: string;
  affiliateEmail: string;
  affiliateId: string;
  avatar?: string;
  totalEarned: number;
  previousWithdrawals: number;
  currentBalance: number;
  requestedAmount: number;
  method: "USDT" | "Wise" | "PayPal";
  walletAddress?: string;
  notes?: string;
  requestedDate: string;
  status: "pending" | "disbursed" | "declined";
  processedBy?: string;
  processedDate?: string;
  disbursedAmount?: number;
  declineReason?: string;
  declineMessage?: string;
  paymentProof?: string;
  adminNotes?: string;
}

const mockWithdrawals: Withdrawal[] = [
  {
    id: "1",
    requestId: "WD-00124",
    affiliateName: "John Smith",
    affiliateEmail: "john.smith@example.com",
    affiliateId: "AFF-1234",
    totalEarned: 5200,
    previousWithdrawals: 4500,
    currentBalance: 700,
    requestedAmount: 500,
    method: "USDT",
    walletAddress: "TXnRkGFpJd3M7x8vLq2nB9wY5eHcS4tK8p",
    notes: "Please process ASAP, need for bill payments",
    requestedDate: "2025-10-15 10:30 AM",
    status: "pending",
  },
  {
    id: "2",
    requestId: "WD-00123",
    affiliateName: "Sarah Johnson",
    affiliateEmail: "sarah.j@example.com",
    affiliateId: "AFF-5678",
    totalEarned: 4800,
    previousWithdrawals: 3800,
    currentBalance: 1000,
    requestedAmount: 750,
    method: "Wise",
    notes: "Regular withdrawal",
    requestedDate: "2025-10-14 2:15 PM",
    status: "pending",
  },
  {
    id: "3",
    requestId: "WD-00122",
    affiliateName: "Mike Chen",
    affiliateEmail: "mike.chen@example.com",
    affiliateId: "AFF-9012",
    totalEarned: 3500,
    previousWithdrawals: 2300,
    currentBalance: 1200,
    requestedAmount: 1200,
    method: "USDT",
    walletAddress: "TYhJ8kL3pN5qR7sT9vW2xZ4bC6dE8fG0h",
    requestedDate: "2025-10-13 9:45 AM",
    status: "pending",
  },
  {
    id: "4",
    requestId: "WD-00121",
    affiliateName: "Lisa Brown",
    affiliateEmail: "lisa.brown@example.com",
    affiliateId: "AFF-3456",
    totalEarned: 2800,
    previousWithdrawals: 2300,
    currentBalance: 500,
    requestedAmount: 400,
    method: "PayPal",
    requestedDate: "2025-10-12 4:20 PM",
    status: "disbursed",
    processedBy: "Admin User",
    processedDate: "2025-10-13 11:00 AM",
    disbursedAmount: 400,
    paymentProof: "proof-123.pdf",
    adminNotes: "Processed successfully via PayPal",
  },
  {
    id: "5",
    requestId: "WD-00120",
    affiliateName: "David Wilson",
    affiliateEmail: "david.w@example.com",
    affiliateId: "AFF-7890",
    totalEarned: 1500,
    previousWithdrawals: 1200,
    currentBalance: 300,
    requestedAmount: 500,
    method: "USDT",
    walletAddress: "Invalid wallet format",
    requestedDate: "2025-10-11 1:30 PM",
    status: "declined",
    processedBy: "Admin User",
    processedDate: "2025-10-11 3:00 PM",
    declineReason: "Invalid wallet address",
    declineMessage: "The wallet address provided is not valid. Please submit a new request with a valid TRC20 wallet address.",
  },
  {
    id: "6",
    requestId: "WD-00119",
    affiliateName: "Emma Davis",
    affiliateEmail: "emma.davis@example.com",
    affiliateId: "AFF-2345",
    totalEarned: 1800,
    previousWithdrawals: 1500,
    currentBalance: 300,
    requestedAmount: 250,
    method: "Wise",
    requestedDate: "2025-10-10 11:15 AM",
    status: "pending",
  },
  {
    id: "7",
    requestId: "WD-00118",
    affiliateName: "James Martinez",
    affiliateEmail: "james.m@example.com",
    affiliateId: "AFF-6789",
    totalEarned: 6500,
    previousWithdrawals: 5800,
    currentBalance: 700,
    requestedAmount: 650,
    method: "USDT",
    walletAddress: "TZaBcDeFgHiJkLmNoPqRsTuVwXyZ1234",
    requestedDate: "2025-10-09 3:45 PM",
    status: "disbursed",
    processedBy: "Admin User",
    processedDate: "2025-10-10 9:30 AM",
    disbursedAmount: 650,
    paymentProof: "proof-118.pdf",
  },
];

export function WithdrawalsManagement() {
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>(mockWithdrawals);
  const [searchQuery, setSearchQuery] = useState("");
  const [amountFilter, setAmountFilter] = useState("all");
  const [methodFilter, setMethodFilter] = useState("all");
  const [sortBy, setSortBy] = useState("oldest");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState("pending");

  const pendingWithdrawals = withdrawals.filter((w) => w.status === "pending");
  const disbursedWithdrawals = withdrawals.filter((w) => w.status === "disbursed");
  const declinedWithdrawals = withdrawals.filter((w) => w.status === "declined");

  const filteredWithdrawals = pendingWithdrawals.filter((withdrawal) => {
    const matchesSearch =
      withdrawal.affiliateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      withdrawal.affiliateEmail.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesAmount =
      amountFilter === "all" ||
      (amountFilter === "0-100" && withdrawal.requestedAmount <= 100) ||
      (amountFilter === "100-500" &&
        withdrawal.requestedAmount > 100 &&
        withdrawal.requestedAmount <= 500) ||
      (amountFilter === "500+" && withdrawal.requestedAmount > 500);

    const matchesMethod =
      methodFilter === "all" || withdrawal.method === methodFilter;

    return matchesSearch && matchesAmount && matchesMethod;
  });

  // Sort withdrawals
  const sortedWithdrawals = [...filteredWithdrawals].sort((a, b) => {
    if (sortBy === "oldest") {
      return new Date(a.requestedDate).getTime() - new Date(b.requestedDate).getTime();
    } else if (sortBy === "highest") {
      return b.requestedAmount - a.requestedAmount;
    } else {
      return new Date(b.requestedDate).getTime() - new Date(a.requestedDate).getTime();
    }
  });

  const handleApprove = (withdrawal: Withdrawal, disbursedAmount: number, proof: File | null, notes: string) => {
    setWithdrawals((prev) =>
      prev.map((w) =>
        w.id === withdrawal.id
          ? {
              ...w,
              status: "disbursed" as const,
              disbursedAmount,
              processedBy: "Admin User",
              processedDate: new Date().toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "numeric",
                minute: "numeric",
              }),
              paymentProof: proof?.name,
              adminNotes: notes,
            }
          : w
      )
    );
    toast.success(`Withdrawal ${withdrawal.requestId} approved and disbursed`);
  };

  const handleDecline = (withdrawal: Withdrawal, reason: string, message: string) => {
    setWithdrawals((prev) =>
      prev.map((w) =>
        w.id === withdrawal.id
          ? {
              ...w,
              status: "declined" as const,
              declineReason: reason,
              declineMessage: message,
              processedBy: "Admin User",
              processedDate: new Date().toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "numeric",
                minute: "numeric",
              }),
            }
          : w
      )
    );
    toast.success(`Withdrawal ${withdrawal.requestId} declined`);
  };

  const handleReconsider = (withdrawal: Withdrawal) => {
    setWithdrawals((prev) =>
      prev.map((w) =>
        w.id === withdrawal.id
          ? {
              ...w,
              status: "pending" as const,
              declineReason: undefined,
              declineMessage: undefined,
              processedBy: undefined,
              processedDate: undefined,
            }
          : w
      )
    );
    toast.info(`Withdrawal ${withdrawal.requestId} moved back to pending`);
  };

  const toggleSelection = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleBulkApprove = () => {
    toast.info("Bulk approval feature coming soon");
    setSelectedIds([]);
  };

  const handleExportSelected = () => {
    toast.success("Exporting selected withdrawals...");
  };

  const totalPending = pendingWithdrawals.reduce(
    (sum, w) => sum + w.requestedAmount,
    0
  );

  const processedToday = disbursedWithdrawals
    .filter((w) => {
      const today = new Date().toDateString();
      const processedDate = w.processedDate
        ? new Date(w.processedDate).toDateString()
        : "";
      return processedDate === today;
    })
    .reduce((sum, w) => sum + (w.disbursedAmount || 0), 0);

  const thisMonth = new Date().getMonth();
  const totalThisMonth = disbursedWithdrawals
    .filter((w) => {
      const processedMonth = w.processedDate
        ? new Date(w.processedDate).getMonth()
        : -1;
      return processedMonth === thisMonth;
    })
    .reduce((sum, w) => sum + (w.disbursedAmount || 0), 0);

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <span>Dashboard</span>
          <span>/</span>
          <span className="text-[#0E274D]">Withdrawals</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
          <h1 className="text-[#0E274D]">Withdrawal Requests</h1>
        </div>

        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Pending</p>
                <p className="text-2xl text-[#0E274D]">${totalPending.toLocaleString()}</p>
              </div>
              <Badge className="bg-[#f59e0b]/10 text-[#f59e0b]">
                {pendingWithdrawals.length}
              </Badge>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Processed Today</p>
            <p className="text-2xl text-[#0E274D]">${processedToday.toLocaleString()}</p>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-200">
            <p className="text-sm text-gray-600 mb-1">Total This Month</p>
            <p className="text-2xl text-[#0E274D]">${totalThisMonth.toLocaleString()}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="pending">
            Pending
            {pendingWithdrawals.length > 0 && (
              <Badge className="ml-2 bg-[#f59e0b] text-white">
                {pendingWithdrawals.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="disbursed">Disbursed</TabsTrigger>
          <TabsTrigger value="declined">Declined</TabsTrigger>
          <TabsTrigger value="all">All</TabsTrigger>
        </TabsList>

        {/* Pending Tab */}
        <TabsContent value="pending">
          {/* Filter Bar */}
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  type="search"
                  placeholder="Search by name or email"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-[#EDF4F3]"
                />
              </div>
              <Select value={amountFilter} onValueChange={setAmountFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by amount" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Amounts</SelectItem>
                  <SelectItem value="0-100">$0 - $100</SelectItem>
                  <SelectItem value="100-500">$100 - $500</SelectItem>
                  <SelectItem value="500+">$500+</SelectItem>
                </SelectContent>
              </Select>
              <Select value={methodFilter} onValueChange={setMethodFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Methods</SelectItem>
                  <SelectItem value="USDT">USDT</SelectItem>
                  <SelectItem value="Wise">Wise</SelectItem>
                  <SelectItem value="PayPal">PayPal</SelectItem>
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                  <SelectItem value="highest">Highest Amount</SelectItem>
                  <SelectItem value="newest">Newest First</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Bulk Actions */}
          {selectedIds.length > 0 && (
            <div className="bg-[#3b82f6] text-white rounded-xl p-4 mb-6 flex items-center justify-between">
              <span>{selectedIds.length} requests selected</span>
              <div className="flex gap-2">
                <Button
                  onClick={handleBulkApprove}
                  variant="secondary"
                  size="sm"
                  className="bg-white/20 hover:bg-white/30 text-white"
                >
                  Approve All
                </Button>
                <Button
                  onClick={handleExportSelected}
                  variant="secondary"
                  size="sm"
                  className="bg-white/20 hover:bg-white/30 text-white"
                >
                  Export Selected
                </Button>
                <Button
                  onClick={() => setSelectedIds([])}
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/10"
                >
                  Deselect All
                </Button>
              </div>
            </div>
          )}

          {/* Withdrawal Cards */}
          <div className="space-y-6">
            {sortedWithdrawals.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center border border-gray-200">
                <p className="text-gray-500">No pending withdrawal requests</p>
              </div>
            ) : (
              sortedWithdrawals.map((withdrawal) => (
                <WithdrawalRequestCard
                  key={withdrawal.id}
                  withdrawal={withdrawal}
                  onApprove={handleApprove}
                  onDecline={handleDecline}
                  isSelected={selectedIds.includes(withdrawal.id)}
                  onToggleSelect={toggleSelection}
                />
              ))
            )}
          </div>
        </TabsContent>

        {/* Disbursed Tab */}
        <TabsContent value="disbursed">
          <DisbursedWithdrawalsTable withdrawals={disbursedWithdrawals} />
        </TabsContent>

        {/* Declined Tab */}
        <TabsContent value="declined">
          <DeclinedWithdrawalsTable
            withdrawals={declinedWithdrawals}
            onReconsider={handleReconsider}
          />
        </TabsContent>

        {/* All Tab */}
        <TabsContent value="all">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <p className="text-gray-500 text-center">
              Showing all {withdrawals.length} withdrawal requests
            </p>
            {/* You can add a combined table view here */}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
