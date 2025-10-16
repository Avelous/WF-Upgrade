import { Badge } from "./ui/badge";
import { ExternalLink } from "lucide-react";

interface Withdrawal {
  id: string;
  date: string;
  amount: number;
  status: "pending" | "disbursed" | "declined";
  proofUrl?: string;
}

interface WithdrawalHistoryProps {
  withdrawals: Withdrawal[];
}

export function WithdrawalHistory({ withdrawals }: WithdrawalHistoryProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "disbursed":
        return "bg-[#10b981] text-white";
      case "pending":
        return "bg-[#f59e0b] text-white";
      case "declined":
        return "bg-[#ef4444] text-white";
      default:
        return "bg-gray-400 text-white";
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <h3 className="text-[#0E274D] mb-4">Recent Withdrawals</h3>

      {withdrawals.length > 0 ? (
        <div className="space-y-3">
          {withdrawals.map((withdrawal) => (
            <div
              key={withdrawal.id}
              className="border border-gray-200 rounded-lg p-4 hover:border-[#3b82f6] transition-colors"
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-sm text-gray-500">{withdrawal.date}</p>
                  <p className="text-lg text-[#0E274D]">${withdrawal.amount.toFixed(2)}</p>
                </div>
                <Badge className={getStatusColor(withdrawal.status)}>
                  {withdrawal.status}
                </Badge>
              </div>
              {withdrawal.status === "disbursed" && withdrawal.proofUrl && (
                <a
                  href={withdrawal.proofUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-[#3b82f6] hover:underline flex items-center gap-1"
                >
                  View proof
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-500 text-center py-8">No withdrawal history yet</p>
      )}

      <a href="#" className="block text-center text-sm text-[#3b82f6] hover:underline mt-4">
        View All
      </a>
    </div>
  );
}
