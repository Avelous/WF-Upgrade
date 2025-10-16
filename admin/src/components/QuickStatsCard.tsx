import { LucideIcon } from "lucide-react";

interface QuickStatsCardProps {
  label: string;
  value: string | number;
  icon: React.ReactElement<LucideIcon>;
  color: string;
  warning?: boolean;
}

export function QuickStatsCard({ label, value, icon, color, warning = false }: QuickStatsCardProps) {
  return (
    <div className={`bg-white rounded-xl p-6 shadow-sm border-2 ${warning ? 'border-[#f59e0b]' : 'border-transparent'}`}>
      <div className="flex items-center justify-between mb-4">
        <div
          className="w-12 h-12 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${color}20` }}
        >
          <div style={{ color }}>{icon}</div>
        </div>
      </div>
      <div className="text-3xl text-[#0E274D] mb-1">{value}</div>
      <div className="text-gray-600 text-sm">{label}</div>
    </div>
  );
}
