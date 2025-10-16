import { ReactNode } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface QuickActionItem {
  label: string;
  subtext?: string;
  amount?: string;
}

interface QuickActionCardProps {
  title: string;
  count: number;
  items: QuickActionItem[];
  actionLabel: string;
  onAction: () => void;
  color?: string;
}

export function QuickActionCard({
  title,
  count,
  items,
  actionLabel,
  onAction,
  color = "#3b82f6",
}: QuickActionCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-[#0E274D]">{title}</h4>
        <Badge className="bg-[#ef4444] text-white">{count}</Badge>
      </div>

      <div className="space-y-3 mb-4">
        {items.map((item, index) => (
          <div
            key={index}
            className="p-3 bg-[#EDF4F3] rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-sm text-[#0E274D] truncate">{item.label}</p>
                {item.subtext && (
                  <p className="text-xs text-gray-500 mt-1">{item.subtext}</p>
                )}
              </div>
              {item.amount && (
                <p className="text-sm ml-2" style={{ color }}>
                  {item.amount}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      <Button
        onClick={onAction}
        className="w-full bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
      >
        {actionLabel}
      </Button>
    </div>
  );
}
