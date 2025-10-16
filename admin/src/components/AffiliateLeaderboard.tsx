import { Trophy, Medal } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

interface Affiliate {
  rank: number;
  name: string;
  referrals: number;
  earnings: number;
}

const affiliates: Affiliate[] = [
  { rank: 1, name: "John Smith", referrals: 52, earnings: 5200 },
  { rank: 2, name: "Sarah Johnson", referrals: 48, earnings: 4800 },
  { rank: 3, name: "Mike Chen", referrals: 45, earnings: 4500 },
  { rank: 4, name: "Lisa Brown", referrals: 38, earnings: 3800 },
  { rank: 5, name: "David Wilson", referrals: 35, earnings: 3500 },
];

export function AffiliateLeaderboard() {
  const getMedalColor = (rank: number) => {
    if (rank === 1) return "#f59e0b";
    if (rank === 2) return "#9ca3af";
    if (rank === 3) return "#cd7f32";
    return "transparent";
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center gap-2 mb-6">
        <Trophy className="w-5 h-5 text-[#f59e0b]" />
        <h3 className="text-[#0E274D]">Top Affiliates This Month</h3>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-16">Rank</TableHead>
            <TableHead>Affiliate</TableHead>
            <TableHead className="text-right">Referrals</TableHead>
            <TableHead className="text-right">Earnings</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {affiliates.map((affiliate) => (
            <TableRow key={affiliate.rank}>
              <TableCell>
                <div className="flex items-center justify-center">
                  {affiliate.rank <= 3 ? (
                    <Medal
                      className="w-5 h-5"
                      style={{ color: getMedalColor(affiliate.rank) }}
                      fill={getMedalColor(affiliate.rank)}
                    />
                  ) : (
                    <span className="text-gray-500">{affiliate.rank}</span>
                  )}
                </div>
              </TableCell>
              <TableCell className="text-sm">{affiliate.name}</TableCell>
              <TableCell className="text-right text-sm">
                {affiliate.referrals}
              </TableCell>
              <TableCell className="text-right text-sm text-[#10b981]">
                ${affiliate.earnings.toLocaleString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
