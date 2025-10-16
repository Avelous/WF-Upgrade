import { LucideIcon } from "lucide-react";
import { Button } from "./ui/button";

interface AffiliateStatsCardProps {
  label: string;
  value: string | number;
  icon: React.ReactElement<LucideIcon>;
  color: string;
  trend?: string;
  subtext?: string;
  actionButton?: {
    label: string;
    onClick: () => void;
  };
}

export function AffiliateStatsCard({
  label,
  value,
  icon,
  color,
  trend,
  subtext,
  actionButton,
}: AffiliateStatsCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-12 h-12 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${color}20` }}
        >
          <div style={{ color }}>{icon}</div>
        </div>
        {trend && (
          <span className="text-xs text-[#10b981] bg-[#10b981]/10 px-2 py-1 rounded">
            {trend}
          </span>
        )}
      </div>
      <div className="text-3xl text-[#0E274D] mb-1">{value}</div>
      <div className="text-sm text-gray-600 mb-2">{label}</div>
      {subtext && <p className="text-xs text-gray-500">{subtext}</p>}
      {actionButton && (
        <Button
          onClick={actionButton.onClick}
          size="sm"
          className="mt-3 w-full bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
        >
          {actionButton.label}
        </Button>
      )}
    </div>
  );
}
