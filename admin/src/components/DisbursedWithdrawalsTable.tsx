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
import { Search, Download, Eye, ChevronDown, ChevronRight, FileText } from "lucide-react";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";

interface Withdrawal {
  id: string;
  requestId: string;
  affiliateName: string;
  affiliateEmail: string;
  requestedAmount: number;
  disbursedAmount?: number;
  method: string;
  processedBy?: string;
  processedDate?: string;
  paymentProof?: string;
  adminNotes?: string;
  walletAddress?: string;
}

interface DisbursedWithdrawalsTableProps {
  withdrawals: Withdrawal[];
}

export function DisbursedWithdrawalsTable({
  withdrawals,
}: DisbursedWithdrawalsTableProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedRows, setExpandedRows] = useState<string[]>([]);

  const filteredWithdrawals = withdrawals.filter(
    (w) =>
      w.affiliateName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.affiliateEmail.toLowerCase().includes(searchQuery.toLowerCase()) ||
      w.requestId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleRow = (id: string) => {
    setExpandedRows((prev) =>
      prev.includes(id) ? prev.filter((rowId) => rowId !== id) : [...prev, id]
    );
  };

  const handleExport = () => {
    // CSV export logic
    const csv = [
      [
        "Request ID",
        "Affiliate Name",
        "Email",
        "Requested Amount",
        "Disbursed Amount",
        "Method",
        "Processed By",
        "Processed Date",
      ],
      ...filteredWithdrawals.map((w) => [
        w.requestId,
        w.affiliateName,
        w.affiliateEmail,
        w.requestedAmount,
        w.disbursedAmount,
        w.method,
        w.processedBy,
        w.processedDate,
      ]),
    ]
      .map((row) => row.join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "disbursed-withdrawals.csv";
    a.click();
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-4 border-b border-gray-200 flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="search"
            placeholder="Search withdrawals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button onClick={handleExport} variant="outline" className="ml-4">
          <Download className="w-4 h-4 mr-2" />
          Export to CSV
        </Button>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-12"></TableHead>
              <TableHead>Request ID</TableHead>
              <TableHead>Affiliate</TableHead>
              <TableHead className="text-right">Requested</TableHead>
              <TableHead className="text-right">Disbursed</TableHead>
              <TableHead>Method</TableHead>
              <TableHead>Processed By</TableHead>
              <TableHead>Processed Date</TableHead>
              <TableHead className="text-center">Proof</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredWithdrawals.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-8 text-gray-500">
                  No disbursed withdrawals found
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
                    <TableCell className="text-right text-[#10b981]">
                      ${withdrawal.disbursedAmount?.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-gray-100 text-gray-700">
                        {withdrawal.method}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm">{withdrawal.processedBy}</TableCell>
                    <TableCell className="text-sm text-gray-600">
                      {withdrawal.processedDate}
                    </TableCell>
                    <TableCell className="text-center">
                      {withdrawal.paymentProof ? (
                        <Button variant="ghost" size="sm">
                          <FileText className="w-4 h-4 mr-1" />
                          View
                        </Button>
                      ) : (
                        <span className="text-gray-400 text-sm">-</span>
                      )}
                    </TableCell>
                  </TableRow>
                  <TableRow className={expandedRows.includes(withdrawal.id) ? "" : "hidden"}>
                    <TableCell colSpan={9} className="bg-gray-50">
                      <Collapsible open={expandedRows.includes(withdrawal.id)}>
                        <CollapsibleContent>
                          <div className="p-4 space-y-3">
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
                            {withdrawal.adminNotes && (
                              <div>
                                <p className="text-sm text-gray-600 mb-1">Admin Notes</p>
                                <p className="text-sm bg-white px-3 py-2 rounded border border-gray-200">
                                  {withdrawal.adminNotes}
                                </p>
                              </div>
                            )}
                            {withdrawal.paymentProof && (
                              <div>
                                <p className="text-sm text-gray-600 mb-1">
                                  Payment Proof
                                </p>
                                <Button variant="outline" size="sm">
                                  <Eye className="w-4 h-4 mr-2" />
                                  View {withdrawal.paymentProof}
                                </Button>
                              </div>
                            )}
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
  );
}
