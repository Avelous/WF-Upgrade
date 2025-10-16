import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const data = [
  { name: "Fusion Panther", value: 35, color: "#3b82f6" },
  { name: "Alpha Wolf", value: 28, color: "#8b5cf6" },
  { name: "Quantum Eagle", value: 22, color: "#10b981" },
  { name: "Nova Tiger", value: 15, color: "#f59e0b" },
];

export function ProductSalesChart() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <h3 className="text-[#0E274D] mb-6">Product Sales Breakdown</h3>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-2 gap-4 mt-6">
        {data.map((product, index) => (
          <div key={index} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: product.color }}
            ></div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-600 truncate">{product.name}</p>
              <p className="text-sm text-[#0E274D]">{product.value}%</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
