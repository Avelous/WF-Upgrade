import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Line, ComposedChart } from "recharts";

const data = [
  { month: "Apr", active: 920, expiringSoon: 45, expired: 35 },
  { month: "May", active: 985, expiringSoon: 52, expired: 28 },
  { month: "Jun", active: 1020, expiringSoon: 48, expired: 32 },
  { month: "Jul", active: 1095, expiringSoon: 55, expired: 25 },
  { month: "Aug", active: 1150, expiringSoon: 62, expired: 30 },
  { month: "Sep", active: 1210, expiringSoon: 58, expired: 27 },
  { month: "Oct", active: 1247, expiringSoon: 64, expired: 23 },
];

export function LicenseHealthChart() {
  const total = data[data.length - 1].active + data[data.length - 1].expiringSoon + data[data.length - 1].expired;
  const activePercentage = ((data[data.length - 1].active / total) * 100).toFixed(1);

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-[#0E274D]">License Health</h3>
          <p className="text-sm text-gray-600 mt-1">
            {activePercentage}% active licenses
          </p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart data={data}>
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
          <Bar
            dataKey="active"
            name="Active"
            stackId="a"
            fill="#10b981"
            radius={[0, 0, 0, 0]}
          />
          <Bar
            dataKey="expiringSoon"
            name="Expiring Soon"
            stackId="a"
            fill="#f59e0b"
            radius={[0, 0, 0, 0]}
          />
          <Bar
            dataKey="expired"
            name="Expired"
            stackId="a"
            fill="#ef4444"
            radius={[4, 4, 0, 0]}
          />
          <Line
            type="monotone"
            dataKey="active"
            stroke="#10b981"
            strokeWidth={2}
            dot={{ fill: "#10b981", r: 4 }}
          />
        </ComposedChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="text-center p-3 bg-[#10b981]/10 rounded-lg">
          <p className="text-2xl text-[#10b981]">{data[data.length - 1].active}</p>
          <p className="text-xs text-gray-600 mt-1">Active</p>
        </div>
        <div className="text-center p-3 bg-[#f59e0b]/10 rounded-lg">
          <p className="text-2xl text-[#f59e0b]">{data[data.length - 1].expiringSoon}</p>
          <p className="text-xs text-gray-600 mt-1">Expiring Soon</p>
        </div>
        <div className="text-center p-3 bg-[#ef4444]/10 rounded-lg">
          <p className="text-2xl text-[#ef4444]">{data[data.length - 1].expired}</p>
          <p className="text-xs text-gray-600 mt-1">Expired</p>
        </div>
      </div>
    </div>
  );
}
