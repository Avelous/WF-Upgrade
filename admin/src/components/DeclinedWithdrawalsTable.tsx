import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Search, RotateCcw, ChevronDown, ChevronRight } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";

interface Withdrawal {
  id: string;
  requestId: string;
  affiliateName: string;
  affiliateEmail: string;
  requestedAmount: number;
  declineReason?: string;
  declineMessage?: string;
  processedBy?: string;
  processedDate?: string;
  method: string;
  walletAddress?: string;
}

interface DeclinedWithdrawalsTableProps {
  withdrawals: Withdrawal[];
  onReconsider: (withdrawal: Withdrawal) => void;
}

export function DeclinedWithdrawalsTable({
  withdrawals,
  onReconsider,
}: DeclinedWithdrawalsTableProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [reasonFilter, setReasonFilter] = useState("all");
  const [expandedRows, setExpandedRows] = useState<string[]>([]);
  const [reconsiderWithdrawal, setReconsiderWithdrawal] = useState<Withdrawal | null>(
    null
  );

  const filteredWithdrawals = withdrawals.filter((w) => {
    const matchesSearch =
      w.affiliateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.affiliateEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.requestId.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesReason =
      reasonFilter === "all" || w.declineReason === reasonFilter;

    return matchesSearch && matchesReason;
  });

  const toggleRow = (id: string) => {
    setExpandedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  const handleReconsiderClick = (withdrawal: Withdrawal) => {
    setReconsiderWithdrawal(withdrawal);
  };

  const confirmReconsider = () => {
    if (reconsiderWithdrawal) {
      onReconsider(reconsiderWithdrawal);
      setReconsiderWithdrawal(null);
    }
  };

  const getReasonBadgeClass = (reason?: string) => {
    if (reason === "invalid-wallet") return "bg-[#f59e0b]/10 text-[#f59e0b]";
    if (reason === "insufficient-balance") return "bg-[#ef4444]/10 text-[#ef4444]";
    if (reason === "fraud") return "bg-[#ef4444]/10 text-[#ef4444]";
    return "bg-gray-100 text-gray-700";
  };

  const formatReason = (reason?: string) => {
    if (!reason) return "Other";
    return reason
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="search"
              placeholder="Search withdrawals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={reasonFilter} onValueChange={setReasonFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by reason" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Reasons</SelectItem>
              <SelectItem value="invalid-wallet">Invalid Wallet</SelectItem>
              <SelectItem value="insufficient-balance">Insufficient Balance</SelectItem>
              <SelectItem value="duplicate">Duplicate Request</SelectItem>
              <SelectItem value="fraud">Fraud Suspicion</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12"></TableHead>
                <TableHead>Request ID</TableHead>
                <TableHead>Affiliate</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead>Decline Reason</TableHead>
                <TableHead>Declined By</TableHead>
                <TableHead>Declined Date</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredWithdrawals.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-gray-500">
                    No declined withdrawals found
                  </TableCell>
                </TableRow>
              ) : (
                filteredWithdrawals.map((withdrawal) => (
                  <>
                    <TableRow key={withdrawal.id} className="hover:bg-gray-50">
                      <TableCell>
                        <Collapsible open={expandedRows.includes(withdrawal.id)}>
                          <CollapsibleTrigger asChild>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleRow(withdrawal.id)}
                              className="p-0 h-8 w-8"
                            >
                              {expandedRows.includes(withdrawal.id) ? (
                                <ChevronDown className="w-4 h-4" />
                              ) : (
                                <ChevronRight className="w-4 h-4" />
                              )}
                            </Button>
                          </CollapsibleTrigger>
                        </Collapsible>
                      </TableCell>
                      <TableCell className="text-[#3b82f6]">
                        {withdrawal.requestId}
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm">{withdrawal.affiliateName}</p>
                          <p className="text-xs text-gray-500">
                            {withdrawal.affiliateEmail}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        ${withdrawal.requestedAmount.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Badge className={getReasonBadgeClass(withdrawal.declineReason)}>
                          {formatReason(withdrawal.declineReason)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">
                        {withdrawal.processedBy}
                      </TableCell>
                      <TableCell className="text-sm text-gray-600">
                        {withdrawal.processedDate}
                      </TableCell>
                      <TableCell className="text-center">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleReconsiderClick(withdrawal)}
                          className="text-[#3b82f6]"
                        >
                          <RotateCcw className="w-4 h-4 mr-1" />
                          Reconsider
                        </Button>
                      </TableCell>
                    </TableRow>
                    <TableRow
                      className={expandedRows.includes(withdrawal.id) ? "" : "hidden"}
                    >
                      <TableCell colSpan={8} className="bg-gray-50">
                        <Collapsible open={expandedRows.includes(withdrawal.id)}>
                          <CollapsibleContent>
                            <div className="p-4 space-y-3">
                              {withdrawal.declineMessage && (
                                <div>
                                  <p className="text-sm text-gray-600 mb-1">
                                    Decline Message Sent
                                  </p>
                                  <p className="text-sm bg-white px-3 py-2 rounded border border-gray-200">
                                    {withdrawal.declineMessage}
                                  </p>
                                </div>
                              )}
                              {withdrawal.walletAddress && (
                                <div>
                                  <p className="text-sm text-gray-600 mb-1">
                                    Wallet Address
                                  </p>
                                  <code className="text-sm bg-white px-3 py-2 rounded border border-gray-200 font-mono">
                                    {withdrawal.walletAddress}
                                  </code>
                                </div>
                              )}
                              <div>
                                <p className="text-sm text-gray-600 mb-1">
                                  Payment Method
                                </p>
                                <Badge className="bg-gray-100 text-gray-700">
                                  {withdrawal.method}
                                </Badge>
                              </div>
                            </div>
                          </CollapsibleContent>
                        </Collapsible>
                      </TableCell>
                    </TableRow>
                  </>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Reconsider Modal */}
      <AlertDialog
        open={!!reconsiderWithdrawal}
        onOpenChange={() => setReconsiderWithdrawal(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reconsider Withdrawal Request</AlertDialogTitle>
            <AlertDialogDescription>
              Move this request back to pending for review?
            </AlertDialogDescription>
          </AlertDialogHeader>
          {reconsiderWithdrawal && (
            <div className="space-y-2 py-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Request ID:</span>
                <span className="text-sm">{reconsiderWithdrawal.requestId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Affiliate:</span>
                <span className="text-sm">{reconsiderWithdrawal.affiliateName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Amount:</span>
                <span className="text-sm">
                  ${reconsiderWithdrawal.requestedAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Previous Decline Reason:</span>
                <span className="text-sm">
                  {formatReason(reconsiderWithdrawal.declineReason)}
                </span>
              </div>
            </div>
          )}
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmReconsider}
              className="bg-[#3b82f6] hover:bg-[#3b82f6]/90"
            >
              Move to Pending
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
