import { ReactNode } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "./ui/button";

interface AdminMetricCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  iconColor: string;
  comparison?: string;
  trend?: "up" | "down";
  subtext?: string;
  actionButton?: {
    label: string;
    onClick: () => void;
  };
  miniChart?: boolean;
}

export function AdminMetricCard({
  label,
  value,
  icon,
  iconColor,
  comparison,
  trend,
  subtext,
  actionButton,
  miniChart,
}: AdminMetricCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-12 h-12 rounded-lg flex items-center justify-center"
            style={{ backgroundColor: `${iconColor}20` }}
          >
            <div style={{ color: iconColor }}>{icon}</div>
          </div>
        </div>
        {comparison && (
          <div
            className={`flex items-center gap-1 text-sm px-2 py-1 rounded ${
              trend === "up"
                ? "bg-[#10b981]/10 text-[#10b981]"
                : "bg-[#ef4444]/10 text-[#ef4444]"
            }`}
          >
            {trend === "up" ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span>{comparison}</span>
          </div>
        )}
      </div>

      <div>
        <p className="text-gray-600 text-sm mb-1">{label}</p>
        <p className="text-[#0E274D] text-3xl mb-2">{value}</p>
        {subtext && <p className="text-sm text-gray-500">{subtext}</p>}
        {miniChart && (
          <div className="mt-3 h-12 bg-gradient-to-r from-[#3b82f6]/10 to-transparent rounded"></div>
        )}
        {actionButton && (
          <Button
            onClick={actionButton.onClick}
            size="sm"
            className="mt-3 bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
          >
            {actionButton.label}
          </Button>
        )}
      </div>
    </div>
  );
}
