import { useState } from "react";
import { Button } from "./ui/button";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  Area,
  AreaChart,
} from "recharts";

interface RevenueTrendsChartProps {
  compareMode: boolean;
}

const dailyData = [
  { date: "Oct 1", current: 1200, previous: 980, card: 720, crypto: 480 },
  { date: "Oct 2", current: 1450, previous: 1100, card: 870, crypto: 580 },
  { date: "Oct 3", current: 1380, previous: 1050, card: 828, crypto: 552 },
  { date: "Oct 4", current: 1620, previous: 1280, card: 972, crypto: 648 },
  { date: "Oct 5", current: 1890, previous: 1420, card: 1134, crypto: 756 },
  { date: "Oct 6", current: 1750, previous: 1350, card: 1050, crypto: 700 },
  { date: "Oct 7", current: 2100, previous: 1680, card: 1260, crypto: 840 },
];

const weeklyData = [
  { date: "Week 1", current: 8500, previous: 7200, card: 5100, crypto: 3400 },
  { date: "Week 2", current: 9200, previous: 7800, card: 5520, crypto: 3680 },
  { date: "Week 3", current: 10100, previous: 8400, card: 6060, crypto: 4040 },
  { date: "Week 4", current: 11300, previous: 9100, card: 6780, crypto: 4520 },
];

const monthlyData = [
  { date: "Jul", current: 35000, previous: 28000, card: 21000, crypto: 14000 },
  { date: "Aug", current: 38500, previous: 31000, card: 23100, crypto: 15400 },
  { date: "Sep", current: 41200, previous: 33500, card: 24720, crypto: 16480 },
  { date: "Oct", current: 48293, previous: 42150, card: 28976, crypto: 19317 },
];

export function RevenueTrendsChart({ compareMode }: RevenueTrendsChartProps) {
  const [timeframe, setTimeframe] = useState<"daily" | "weekly" | "monthly">("weekly");

  const dataMap = {
    daily: dailyData,
    weekly: weeklyData,
    monthly: monthlyData,
  };

  const data = dataMap[timeframe];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[#0E274D]">Revenue Trends</h3>
        <div className="flex gap-2">
          {(["daily", "weekly", "monthly"] as const).map((tf) => (
            <Button
              key={tf}
              onClick={() => setTimeframe(tf)}
              variant={timeframe === tf ? "default" : "outline"}
              size="sm"
              className={
                timeframe === tf
                  ? "bg-[#3b82f6] text-white"
                  : "text-gray-600"
              }
            >
              {tf.charAt(0).toUpperCase() + tf.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorCard" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorCrypto" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
          <YAxis stroke="#6b7280" fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
            }}
            formatter={(value: number) => `$${value.toLocaleString()}`}
          />
          <Legend />
          <Area
            type="monotone"
            dataKey="current"
            name="Total Revenue"
            stroke="#3b82f6"
            strokeWidth={3}
            fill="url(#colorCurrent)"
          />
          {compareMode && (
            <Line
              type="monotone"
              dataKey="previous"
              name="Previous Period"
              stroke="#9ca3af"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
            />
          )}
          <Line
            type="monotone"
            dataKey="card"
            name="Card Payments"
            stroke="#10b981"
            strokeWidth={2}
            dot={{ fill: "#10b981", r: 3 }}
          />
          <Line
            type="monotone"
            dataKey="crypto"
            name="Crypto Payments"
            stroke="#f59e0b"
            strokeWidth={2}
            strokeDasharray="3 3"
            dot={{ fill: "#f59e0b", r: 3 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
