import { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Button } from "./ui/button";

const data7D = [
  { date: "Mon", card: 2400, crypto: 1200 },
  { date: "Tue", card: 3200, crypto: 1800 },
  { date: "Wed", card: 2800, crypto: 1400 },
  { date: "Thu", card: 3800, crypto: 2200 },
  { date: "Fri", card: 4200, crypto: 2600 },
  { date: "Sat", card: 3600, crypto: 2000 },
  { date: "Sun", card: 4000, crypto: 2400 },
];

const data30D = [
  { date: "Week 1", card: 12000, crypto: 6000 },
  { date: "Week 2", card: 15000, crypto: 7500 },
  { date: "Week 3", card: 13500, crypto: 6800 },
  { date: "Week 4", card: 18000, crypto: 9000 },
];

const data90D = [
  { date: "Month 1", card: 45000, crypto: 22000 },
  { date: "Month 2", card: 52000, crypto: 28000 },
  { date: "Month 3", card: 58000, crypto: 32000 },
];

const data1Y = [
  { date: "Q1", card: 120000, crypto: 60000 },
  { date: "Q2", card: 145000, crypto: 75000 },
  { date: "Q3", card: 168000, crypto: 88000 },
  { date: "Q4", card: 195000, crypto: 102000 },
];

export function RevenueChart() {
  const [timeRange, setTimeRange] = useState<"7D" | "30D" | "90D" | "1Y">("30D");

  const dataMap = {
    "7D": data7D,
    "30D": data30D,
    "90D": data90D,
    "1Y": data1Y,
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[#0E274D]">Revenue Over Time</h3>
        <div className="flex gap-2">
          {(["7D", "30D", "90D", "1Y"] as const).map((range) => (
            <Button
              key={range}
              onClick={() => setTimeRange(range)}
              variant={timeRange === range ? "default" : "outline"}
              size="sm"
              className={
                timeRange === range
                  ? "bg-[#3b82f6] text-white"
                  : "text-gray-600 hover:text-[#0E274D]"
              }
            >
              {range}
            </Button>
          ))}
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={dataMap[timeRange]}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="date" stroke="#6b7280" fontSize={12} />
          <YAxis stroke="#6b7280" fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="card"
            name="Card Payments"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ fill: "#3b82f6", r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="crypto"
            name="Crypto Payments"
            stroke="#10b981"
            strokeWidth={2}
            dot={{ fill: "#10b981", r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
