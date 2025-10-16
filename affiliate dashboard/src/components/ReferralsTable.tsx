import { useState } from "react";
import { Badge } from "./ui/badge";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Search, Download, Check, X } from "lucide-react";
import { toast } from "sonner";

interface Referral {
  id: string;
  email: string;
  signupDate: string;
  status: "valid" | "invalid";
  isSubscriber: boolean;
  commission: number;
}

interface ReferralsTableProps {
  referrals: Referral[];
}

export function ReferralsTable({ referrals }: ReferralsTableProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const maskEmail = (email: string) => {
    const [username, domain] = email.split("@");
    if (username.length <= 2) return `${username}@${domain}`;
    return `${username.slice(0, 2)}***@${domain}`;
  };

  const filteredReferrals = referrals.filter((ref) => {
    const matchesSearch = ref.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filterStatus === "all" ||
      (filterStatus === "valid" && ref.status === "valid") ||
      (filterStatus === "subscribers" && ref.isSubscriber) ||
      (filterStatus === "inactive" && ref.status === "invalid");
    return matchesSearch && matchesFilter;
  });

  const totalPages = Math.ceil(filteredReferrals.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedReferrals = filteredReferrals.slice(startIndex, startIndex + itemsPerPage);

  const handleExport = () => {
    toast.success("CSV exported successfully!");
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[#0E274D]">Your Referrals</h3>
        <Button
          onClick={handleExport}
          variant="outline"
          size="sm"
          className="border-[#0E274D] text-[#0E274D]"
        >
          <Download className="w-4 h-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search by email..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger>
            <SelectValue placeholder="Filter referrals" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Referrals</SelectItem>
            <SelectItem value="valid">Valid Only</SelectItem>
            <SelectItem value="subscribers">Subscribers Only</SelectItem>
            <SelectItem value="inactive">Inactive</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Email</TableHead>
              <TableHead>Signup Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Subscriber</TableHead>
              <TableHead className="text-right">Commission</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedReferrals.length > 0 ? (
              paginatedReferrals.map((referral) => (
                <TableRow key={referral.id}>
                  <TableCell className="font-mono text-sm">
                    {maskEmail(referral.email)}
                  </TableCell>
                  <TableCell>{referral.signupDate}</TableCell>
                  <TableCell>
                    <Badge
                      className={
                        referral.status === "valid"
                          ? "bg-[#10b981] text-white"
                          : "bg-gray-400 text-white"
                      }
                    >
                      {referral.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {referral.isSubscriber ? (
                      <Check className="w-5 h-5 text-[#10b981]" />
                    ) : (
                      <X className="w-5 h-5 text-gray-400" />
                    )}
                  </TableCell>
                  <TableCell className="text-right text-[#10b981]">
                    ${referral.commission}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                  No referrals found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4">
          <p className="text-sm text-gray-600">
            Showing {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredReferrals.length)}{" "}
            of {filteredReferrals.length}
          </p>
          <div className="flex gap-2">
            <Button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              variant="outline"
              size="sm"
            >
              Previous
            </Button>
            <Button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              variant="outline"
              size="sm"
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
