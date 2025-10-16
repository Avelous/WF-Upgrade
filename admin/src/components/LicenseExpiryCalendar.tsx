import { Calendar } from "lucide-react";
import { Button } from "./ui/button";

const expiryData = [
  { date: "Oct 20", count: 8 },
  { date: "Oct 23", count: 12 },
  { date: "Oct 27", count: 15 },
  { date: "Nov 3", count: 18 },
  { date: "Nov 10", count: 22 },
  { date: "Nov 15", count: 14 },
  { date: "Nov 22", count: 10 },
  { date: "Nov 28", count: 16 },
];

export function LicenseExpiryCalendar() {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-[#f59e0b]" />
          <h3 className="text-[#0E274D]">Upcoming Expirations</h3>
        </div>
        <Button variant="link" className="text-[#3b82f6] p-0 h-auto">
          View All
        </Button>
      </div>

      <p className="text-sm text-gray-600 mb-4">Next 90 days</p>

      {/* Calendar Heatmap Visualization */}
      <div className="grid grid-cols-7 gap-2 mb-4">
        {Array.from({ length: 28 }).map((_, i) => {
          const intensity = Math.random();
          return (
            <div
              key={i}
              className="aspect-square rounded cursor-pointer hover:opacity-80 transition-opacity"
              style={{
                backgroundColor:
                  intensity > 0.7
                    ? "#ef4444"
                    : intensity > 0.4
                    ? "#f59e0b"
                    : intensity > 0.2
                    ? "#fbbf24"
                    : "#EDF4F3",
              }}
              title={`${Math.floor(intensity * 30)} expirations`}
            />
          );
        })}
      </div>

      <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
        <span>Less</span>
        <div className="flex gap-1">
          <div className="w-4 h-4 rounded bg-[#EDF4F3]" />
          <div className="w-4 h-4 rounded bg-[#fbbf24]" />
          <div className="w-4 h-4 rounded bg-[#f59e0b]" />
          <div className="w-4 h-4 rounded bg-[#ef4444]" />
        </div>
        <span>More</span>
      </div>

      {/* Upcoming Dates List */}
      <div className="space-y-2">
        {expiryData.slice(0, 5).map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-2 bg-[#EDF4F3] rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <span className="text-sm text-[#0E274D]">{item.date}</span>
            <span
              className="text-sm px-2 py-1 rounded"
              style={{
                backgroundColor:
                  item.count > 15
                    ? "#ef444420"
                    : item.count > 10
                    ? "#f59e0b20"
                    : "#fbbf2420",
                color:
                  item.count > 15
                    ? "#ef4444"
                    : item.count > 10
                    ? "#f59e0b"
                    : "#fbbf24",
              }}
            >
              {item.count} licenses
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
