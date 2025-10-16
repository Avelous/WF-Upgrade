import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Button } from "./ui/button";

const metrics = [
  {
    period: "This Week",
    newUsers: 127,
    activeUsers: 2456,
    churnRate: 2.3,
    ltv: 385,
    retention: 94.2,
  },
  {
    period: "Last Week",
    newUsers: 108,
    activeUsers: 2389,
    churnRate: 2.8,
    ltv: 372,
    retention: 93.5,
  },
  {
    period: "This Month",
    newUsers: 892,
    activeUsers: 2456,
    churnRate: 2.5,
    ltv: 391,
    retention: 94.5,
  },
  {
    period: "Last Month",
    newUsers: 715,
    activeUsers: 2298,
    churnRate: 3.2,
    ltv: 365,
    retention: 92.8,
  },
];

export function UserMetricsTable() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200 flex items-center justify-between">
        <div>
          <h3 className="text-[#0E274D]">User Metrics</h3>
          <p className="text-sm text-gray-600 mt-1">
            User acquisition and retention analysis
          </p>
        </div>
        <Button variant="outline" size="sm">
          Cohort Analysis
        </Button>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Period</TableHead>
              <TableHead className="text-right">New Users</TableHead>
              <TableHead className="text-right">Active Users</TableHead>
              <TableHead className="text-right">Churn Rate</TableHead>
              <TableHead className="text-right">LTV</TableHead>
              <TableHead className="text-right">Retention Rate</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {metrics.map((metric, index) => (
              <TableRow key={index}>
                <TableCell className="text-[#0E274D]">
                  {metric.period}
                </TableCell>
                <TableCell className="text-right">
                  <span className="text-[#10b981]">
                    +{metric.newUsers}
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  {metric.activeUsers.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  <span
                    className={
                      metric.churnRate < 2.5
                        ? "text-[#10b981]"
                        : metric.churnRate < 3
                        ? "text-[#f59e0b]"
                        : "text-[#ef4444]"
                    }
                  >
                    {metric.churnRate}%
                  </span>
                </TableCell>
                <TableCell className="text-right">
                  ${metric.ltv}
                </TableCell>
                <TableCell className="text-right">
                  <span className="text-[#10b981]">
                    {metric.retention}%
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
