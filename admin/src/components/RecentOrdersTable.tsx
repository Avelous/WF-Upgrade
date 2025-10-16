import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

interface Order {
  id: string;
  user: string;
  product: string;
  amount: number;
  paymentMethod: "Card" | "Crypto";
  status: "success" | "pending" | "failed";
  date: string;
}

const orders: Order[] = [
  {
    id: "#ORD-1234",
    user: "john@example.com",
    product: "Fusion Panther",
    amount: 299,
    paymentMethod: "Card",
    status: "success",
    date: "Oct 16, 2025",
  },
  {
    id: "#ORD-1233",
    user: "sarah@example.com",
    product: "Alpha Wolf",
    amount: 399,
    paymentMethod: "Crypto",
    status: "success",
    date: "Oct 16, 2025",
  },
  {
    id: "#ORD-1232",
    user: "mike@example.com",
    product: "Quantum Eagle",
    amount: 499,
    paymentMethod: "Card",
    status: "pending",
    date: "Oct 15, 2025",
  },
  {
    id: "#ORD-1231",
    user: "lisa@example.com",
    product: "Nova Tiger",
    amount: 199,
    paymentMethod: "Crypto",
    status: "success",
    date: "Oct 15, 2025",
  },
  {
    id: "#ORD-1230",
    user: "david@example.com",
    product: "Fusion Panther",
    amount: 299,
    paymentMethod: "Card",
    status: "failed",
    date: "Oct 14, 2025",
  },
];

export function RecentOrdersTable() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[#0E274D]">Recent Orders</h3>
        <Button variant="outline" size="sm" className="text-[#3b82f6]">
          View All
        </Button>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>User</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Payment</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <TableRow
                key={order.id}
                className="cursor-pointer hover:bg-gray-50"
              >
                <TableCell className="text-[#3b82f6]">{order.id}</TableCell>
                <TableCell className="text-sm text-gray-600">{order.user}</TableCell>
                <TableCell className="text-sm">{order.product}</TableCell>
                <TableCell className="text-sm">${order.amount}</TableCell>
                <TableCell className="text-sm">{order.paymentMethod}</TableCell>
                <TableCell>
                  <Badge
                    className={
                      order.status === "success"
                        ? "bg-[#10b981]/10 text-[#10b981]"
                        : order.status === "pending"
                        ? "bg-[#f59e0b]/10 text-[#f59e0b]"
                        : "bg-[#ef4444]/10 text-[#ef4444]"
                    }
                  >
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-gray-600">{order.date}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
