import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const data = [
  { name: "Fusion Panther", count: 142, revenue: 42580, percentage: 38, color: "#8b5cf6" },
  { name: "Alpha Wolf", count: 98, revenue: 39102, percentage: 29, color: "#f59e0b" },
  { name: "Quantum Eagle", count: 72, revenue: 35928, percentage: 21, color: "#3b82f6" },
  { name: "Nova Tiger", count: 30, revenue: 5970, percentage: 12, color: "#10b981" },
];

export function SalesByProductChart() {
  const totalSales = data.reduce((sum, item) => sum + item.count, 0);
  const totalRevenue = data.reduce((sum, item) => sum + item.revenue, 0);

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <h3 className="text-[#0E274D] mb-6">Sales by Product</h3>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={110}
            paddingAngle={5}
            dataKey="count"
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
            formatter={(value: number, name: string, props: any) => [
              `${value} units ($${props.payload.revenue.toLocaleString()})`,
              props.payload.name,
            ]}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <p className="text-2xl text-[#0E274D]">{totalSales}</p>
        <p className="text-xs text-gray-500">Total Sales</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        {data.map((product, index) => (
          <div key={index} className="space-y-1">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: product.color }}
              />
              <span className="text-sm text-gray-600 truncate">{product.name}</span>
            </div>
            <div className="ml-5">
              <p className="text-sm text-[#0E274D]">
                {product.count} ({product.percentage}%)
              </p>
              <p className="text-xs text-gray-500">
                ${product.revenue.toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-gray-200">
        <div className="flex justify-between">
          <span className="text-sm text-gray-600">Total Revenue</span>
          <span className="text-sm text-[#0E274D]">
            ${totalRevenue.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
}
