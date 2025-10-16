import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const data = [
  {
    method: "Credit/Debit Cards",
    transactions: 187,
    revenue: 28976,
    percentage: 54.7,
  },
  {
    method: "Cryptocurrency",
    transactions: 155,
    revenue: 19317,
    percentage: 45.3,
  },
];

export function PaymentMethodsChart() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <h3 className="text-[#0E274D] mb-6">Payment Methods</h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis type="number" stroke="#6b7280" fontSize={12} />
          <YAxis dataKey="method" type="category" stroke="#6b7280" fontSize={12} width={150} />
          <Tooltip
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #e5e7eb",
              borderRadius: "8px",
            }}
            formatter={(value: number, name: string) => {
              if (name === "transactions") return [`${value} transactions`, "Count"];
              if (name === "revenue") return [`$${value.toLocaleString()}`, "Revenue"];
              return [value, name];
            }}
          />
          <Legend />
          <Bar
            dataKey="transactions"
            name="Transactions"
            fill="#3b82f6"
            radius={[0, 8, 8, 0]}
            barSize={30}
          />
          <Bar
            dataKey="revenue"
            name="Revenue ($)"
            fill="#10b981"
            radius={[0, 8, 8, 0]}
            barSize={30}
          />
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-6 space-y-3">
        {data.map((method, index) => (
          <div key={index} className="space-y-1">
            <div className="flex justify-between items-center">
              <span className="text-sm">{method.method}</span>
              <span className="text-sm text-[#0E274D]">{method.percentage}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="h-2 rounded-full transition-all"
                style={{
                  width: `${method.percentage}%`,
                  backgroundColor: index === 0 ? "#3b82f6" : "#10b981",
                }}
              />
            </div>
            <div className="flex justify-between text-xs text-gray-500">
              <span>{method.transactions} transactions</span>
              <span>${method.revenue.toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
