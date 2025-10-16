import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { Trophy, Medal } from "lucide-react";

const affiliates = [
  {
    rank: 1,
    name: "John Smith",
    referrals: 52,
    conversionRate: 18.5,
    revenue: 15568,
    commission: 1557,
  },
  {
    rank: 2,
    name: "Sarah Johnson",
    referrals: 48,
    conversionRate: 16.2,
    revenue: 14256,
    commission: 1426,
  },
  {
    rank: 3,
    name: "Mike Chen",
    referrals: 45,
    conversionRate: 15.8,
    revenue: 13455,
    commission: 1346,
  },
  {
    rank: 4,
    name: "Lisa Brown",
    referrals: 38,
    conversionRate: 14.2,
    revenue: 11362,
    commission: 1136,
  },
  {
    rank: 5,
    name: "David Wilson",
    referrals: 35,
    conversionRate: 13.5,
    revenue: 10465,
    commission: 1047,
  },
];

export function AffiliatePerformanceTable() {
  const getMedalColor = (rank: number) => {
    if (rank === 1) return "#f59e0b";
    if (rank === 2) return "#9ca3af";
    if (rank === 3) return "#cd7f32";
    return "transparent";
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200 flex items-center gap-2">
        <Trophy className="w-5 h-5 text-[#f59e0b]" />
        <div>
          <h3 className="text-[#0E274D]">Affiliate Performance</h3>
          <p className="text-sm text-gray-600 mt-1">
            Top performing affiliates this month
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-16 text-center">Rank</TableHead>
              <TableHead>Affiliate Name</TableHead>
              <TableHead className="text-right">Referrals</TableHead>
              <TableHead className="text-right">Conversion Rate</TableHead>
              <TableHead className="text-right">Revenue Generated</TableHead>
              <TableHead className="text-right">Commission Paid</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {affiliates.map((affiliate) => (
              <TableRow key={affiliate.rank}>
                <TableCell className="text-center">
                  {affiliate.rank <= 3 ? (
                    <Medal
                      className="w-5 h-5 mx-auto"
                      style={{ color: getMedalColor(affiliate.rank) }}
                      fill={getMedalColor(affiliate.rank)}
                    />
                  ) : (
                    <span className="text-gray-500">{affiliate.rank}</span>
                  )}
                </TableCell>
                <TableCell className="text-[#0E274D]">
                  {affiliate.name}
                  {affiliate.rank === 1 && (
                    <Badge className="ml-2 bg-[#f59e0b]/10 text-[#f59e0b]">
                      Top Performer
                    </Badge>
                  )}
                </TableCell>
                <TableCell className="text-right">{affiliate.referrals}</TableCell>
                <TableCell className="text-right">
                  <span className="text-[#10b981]">
                    {affiliate.conversionRate}%
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  ${affiliate.revenue.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  ${affiliate.commission.toLocaleString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
