import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Line, LineChart } from "recharts";

interface UserGrowthChartProps {
  compareMode: boolean;
}

const data = [
  { month: "Apr", newUsers: 280, cumulative: 2850, previous: 245 },
  { month: "May", newUsers: 320, cumulative: 3170, previous: 285 },
  { month: "Jun", newUsers: 385, cumulative: 3555, previous: 310 },
  { month: "Jul", newUsers: 410, cumulative: 3965, previous: 365 },
  { month: "Aug", newUsers: 465, cumulative: 4430, previous: 392 },
  { month: "Sep", newUsers: 520, cumulative: 4950, previous: 445 },
  { month: "Oct", newUsers: 892, cumulative: 5842, previous: 715 },
];

export function UserGrowthChart({ compareMode }: UserGrowthChartProps) {
  const growthRate = ((892 - 715) / 715 * 100).toFixed(1);

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-[#0E274D]">User Acquisition</h3>
          <p className="text-sm text-[#10b981] mt-1">
            +{growthRate}% growth rate this month
          </p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
          <YAxis stroke="#6b7280" fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
            }}
          />
          <Legend />
          <Area
            type="monotone"
            dataKey="newUsers"
            name="New Users"
            stroke="#3b82f6"
            strokeWidth={2}
            fill="url(#colorNew)"
          />
          <Line
            type="monotone"
            dataKey="cumulative"
            name="Cumulative Total"
            stroke="#10b981"
            strokeWidth={2}
            dot={{ fill: "#10b981", r: 3 }}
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
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
