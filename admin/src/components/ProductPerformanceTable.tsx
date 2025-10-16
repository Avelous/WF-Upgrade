import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { TrendingUp, TrendingDown } from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";

const products = [
  {
    name: "Fusion Panther",
    unitsSold: 142,
    revenue: 42580,
    avgPrice: 299,
    refundRate: 2.1,
    trend: "up",
    sparkline: [35, 38, 42, 40, 45, 48, 52],
  },
  {
    name: "Alpha Wolf",
    unitsSold: 98,
    revenue: 39102,
    avgPrice: 399,
    refundRate: 1.5,
    trend: "up",
    sparkline: [28, 30, 32, 35, 38, 40, 42],
  },
  {
    name: "Quantum Eagle",
    unitsSold: 72,
    revenue: 35928,
    avgPrice: 499,
    refundRate: 1.8,
    trend: "up",
    sparkline: [22, 24, 26, 28, 30, 32, 35],
  },
  {
    name: "Nova Tiger",
    unitsSold: 30,
    revenue: 5970,
    avgPrice: 199,
    refundRate: 3.2,
    trend: "down",
    sparkline: [18, 20, 19, 17, 15, 14, 12],
  },
];

export function ProductPerformanceTable() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <h3 className="text-[#0E274D]">Product Performance</h3>
        <p className="text-sm text-gray-600 mt-1">
          Detailed breakdown of product sales and metrics
        </p>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Product Name</TableHead>
              <TableHead className="text-right">Units Sold</TableHead>
              <TableHead className="text-right">Revenue</TableHead>
              <TableHead className="text-right">Avg. Price</TableHead>
              <TableHead className="text-right">Refund Rate</TableHead>
              <TableHead className="text-center">Trend</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product, index) => (
              <TableRow key={index}>
                <TableCell className="text-[#0E274D]">
                  {product.name}
                </TableCell>
                <TableCell className="text-right">{product.unitsSold}</TableCell>
                <TableCell className="text-right">
                  ${product.revenue.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">${product.avgPrice}</TableCell>
                <TableCell className="text-right">
                  <span
                    className={
                      product.refundRate < 2
                        ? "text-[#10b981]"
                        : product.refundRate < 3
                        ? "text-[#f59e0b]"
                        : "text-[#ef4444]"
                    }
                  >
                    {product.refundRate}%
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-center gap-2">
                    {product.trend === "up" ? (
                      <TrendingUp className="w-4 h-4 text-[#10b981]" />
                    ) : (
                      <TrendingDown className="w-4 h-4 text-[#ef4444]" />
                    )}
                    <ResponsiveContainer width={60} height={20}>
                      <LineChart
                        data={product.sparkline.map((value) => ({ value }))}
                      >
                        <Line
                          type="monotone"
                          dataKey="value"
                          stroke={
                            product.trend === "up" ? "#10b981" : "#ef4444"
                          }
                          strokeWidth={2}
                          dot={false}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
