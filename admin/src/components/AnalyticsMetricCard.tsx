import { ReactNode } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  ResponsiveContainer,
} from "recharts";

interface AnalyticsMetricCardProps {
  label: string;
  value: string | number;
  previousValue?: string | number;
  trend?: string;
  trendDirection?: "up" | "down";
  icon: ReactNode;
  iconColor: string;
  subtext?: string;
  chartType?: "line" | "bar" | "area" | "gauge" | "progress" | "distribution";
  chartData?: number[];
  gaugeValue?: number;
  progressValue?: number;
}

export function AnalyticsMetricCard({
  label,
  value,
  previousValue,
  trend,
  trendDirection,
  icon,
  iconColor,
  subtext,
  chartType = "line",
  chartData = [],
  gaugeValue = 0,
  progressValue = 0,
}: AnalyticsMetricCardProps) {
  const data = chartData.map((value, index) => ({ value, index }));

  const renderMiniChart = () => {
    if (chartType === "line") {
      return (
        <ResponsiveContainer width="100%" height={40}>
          <LineChart data={data}>
            <Line
              type="monotone"
              dataKey="value"
              stroke={iconColor}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      );
    }

    if (chartType === "bar") {
      return (
        <ResponsiveContainer width="100%" height={40}>
          <BarChart data={data}>
            <Bar dataKey="value" fill={iconColor} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      );
    }

    if (chartType === "area") {
      return (
        <ResponsiveContainer width="100%" height={40}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id={`gradient-${label}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={iconColor} stopOpacity={0.3} />
                <stop offset="95%" stopColor={iconColor} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="value"
              stroke={iconColor}
              strokeWidth={2}
              fill={`url(#gradient-${label})`}
            />
          </AreaChart>
        </ResponsiveContainer>
      );
    }

    if (chartType === "gauge") {
      return (
        <div className="relative w-full h-10">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="h-2 rounded-full transition-all"
                style={{
                  width: `${gaugeValue}%`,
                  backgroundColor: iconColor,
                }}
              />
            </div>
          </div>
          <div className="absolute right-0 -top-1 text-xs" style={{ color: iconColor }}>
            {gaugeValue}%
          </div>
        </div>
      );
    }

    if (chartType === "progress") {
      return (
        <div className="w-full">
          <div className="flex justify-between mb-1">
            <span className="text-xs text-gray-500">Progress</span>
            <span className="text-xs" style={{ color: iconColor }}>
              {progressValue}/100
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="h-2 rounded-full transition-all"
              style={{
                width: `${progressValue}%`,
                backgroundColor: iconColor,
              }}
            />
          </div>
        </div>
      );
    }

    if (chartType === "distribution") {
      return (
        <ResponsiveContainer width="100%" height={40}>
          <BarChart data={data}>
            <Bar
              dataKey="value"
              fill={iconColor}
              opacity={0.6}
              radius={[2, 2, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      );
    }

    return null;
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-12 h-12 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${iconColor}20` }}
        >
          <div style={{ color: iconColor }}>{icon}</div>
        </div>
        {trend && (
          <div
            className={`flex items-center gap-1 text-sm px-2 py-1 rounded ${
              trendDirection === "up"
                ? "bg-[#10b981]/10 text-[#10b981]"
                : "bg-[#ef4444]/10 text-[#ef4444]"
            }`}
          >
            {trendDirection === "up" ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span>{trend}</span>
          </div>
        )}
      </div>

      <div className="mb-3">
        <p className="text-gray-600 text-sm mb-1">{label}</p>
        <div className="flex items-baseline gap-3">
          <p className="text-[#0E274D] text-3xl">{value}</p>
          {previousValue && (
            <p className="text-sm text-gray-400">vs {previousValue}</p>
          )}
        </div>
        {subtext && <p className="text-sm text-gray-500 mt-1">{subtext}</p>}
      </div>

      <div className="mt-4">{renderMiniChart()}</div>

      <p className="text-xs text-gray-400 mt-2">Last 30 days</p>
    </div>
  );
}
