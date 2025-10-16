import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Globe } from "lucide-react";

const countries = [
  {
    country: "United States",
    flag: "🇺🇸",
    users: 1824,
    revenue: 28456,
    avgOrderValue: 156,
    topProduct: "Fusion Panther",
  },
  {
    country: "United Kingdom",
    flag: "🇬🇧",
    users: 892,
    revenue: 12385,
    avgOrderValue: 139,
    topProduct: "Alpha Wolf",
  },
  {
    country: "Canada",
    flag: "🇨🇦",
    users: 654,
    revenue: 9872,
    avgOrderValue: 151,
    topProduct: "Quantum Eagle",
  },
  {
    country: "Australia",
    flag: "🇦🇺",
    users: 428,
    revenue: 6245,
    avgOrderValue: 146,
    topProduct: "Fusion Panther",
  },
  {
    country: "Germany",
    flag: "🇩🇪",
    users: 312,
    revenue: 4128,
    avgOrderValue: 132,
    topProduct: "Alpha Wolf",
  },
];

export function GeographyAnalytics() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <Globe className="w-5 h-5 text-[#3b82f6]" />
          <h3 className="text-[#0E274D]">Geographic Distribution</h3>
        </div>

        {/* World Map Placeholder */}
        <div className="bg-[#EDF4F3] rounded-lg p-8 mb-6 text-center">
          <Globe className="w-16 h-16 text-[#3b82f6] mx-auto mb-2" />
          <p className="text-sm text-gray-600">
            Interactive world map visualization
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Click regions for detailed insights
          </p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Country</TableHead>
              <TableHead className="text-right">Users</TableHead>
              <TableHead className="text-right">Revenue</TableHead>
              <TableHead className="text-right">Avg. Order Value</TableHead>
              <TableHead>Top Product</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {countries.map((country, index) => (
              <TableRow key={index}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{country.flag}</span>
                    <span className="text-[#0E274D]">{country.country}</span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  {country.users.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  ${country.revenue.toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  ${country.avgOrderValue}
                </TableCell>
                <TableCell className="text-sm text-gray-600">
                  {country.topProduct}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
