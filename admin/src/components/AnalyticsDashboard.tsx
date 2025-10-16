import { useState } from "react";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { DateRangePicker } from "./DateRangePicker";
import { AnalyticsMetricCard } from "./AnalyticsMetricCard";
import { RevenueTrendsChart } from "./RevenueTrendsChart";
import { SalesByProductChart } from "./SalesByProductChart";
import { PaymentMethodsChart } from "./PaymentMethodsChart";
import { UserGrowthChart } from "./UserGrowthChart";
import { LicenseHealthChart } from "./LicenseHealthChart";
import { ProductPerformanceTable } from "./ProductPerformanceTable";
import { UserMetricsTable } from "./UserMetricsTable";
import { AffiliatePerformanceTable } from "./AffiliatePerformanceTable";
import { GeographyAnalytics } from "./GeographyAnalytics";
import { LicenseExpiryCalendar } from "./LicenseExpiryCalendar";
import { TopPerformersWidget } from "./TopPerformersWidget";
import { LiveActivityFeed } from "./LiveActivityFeed";
import {
  DollarSign,
  ShoppingCart,
  Key,
  Users,
  TrendingUp,
  Download,
  FileText,
} from "lucide-react";
import { toast } from "sonner";

export function AnalyticsDashboard() {
  const [dateRange, setDateRange] = useState("30D");
  const [compareMode, setCompareMode] = useState(false);

  const handleExportPDF = () => {
    toast.success("Generating PDF report...");
  };

  const handleExportCSV = () => {
    toast.success("Exporting data to CSV...");
  };

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <span>Dashboard</span>
          <span>/</span>
          <span className="text-[#0E274D]">Analytics</span>
        </div>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <h1 className="text-[#0E274D]">Analytics & Insights</h1>
          <div className="flex flex-wrap items-center gap-3">
            <DateRangePicker value={dateRange} onChange={setDateRange} />
            <Button onClick={handleExportPDF} variant="outline">
              <FileText className="w-4 h-4 mr-2" />
              Export Report
            </Button>
            <Button onClick={handleExportCSV} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Export Data
            </Button>
          </div>
        </div>
      </div>

      {/* Compare Mode Toggle */}
      <div className="mb-6 flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200">
        <Switch
          id="compare-mode"
          checked={compareMode}
          onCheckedChange={setCompareMode}
        />
        <Label htmlFor="compare-mode" className="cursor-pointer">
          Compare Periods
        </Label>
        {compareMode && (
          <span className="text-sm text-gray-500">
            Comparing with previous period
          </span>
        )}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <AnalyticsMetricCard
          label="Total Revenue"
          value="$48,293"
          previousValue={compareMode ? "$42,150" : undefined}
          trend="+12.5%"
          trendDirection="up"
          icon={<DollarSign className="w-6 h-6" />}
          iconColor="#10b981"
          chartType="line"
          chartData={[2400, 2800, 3200, 2900, 3500, 4200, 4829]}
        />
        <AnalyticsMetricCard
          label="Orders"
          value="342"
          previousValue={compareMode ? "298" : undefined}
          trend="+14.8%"
          trendDirection="up"
          icon={<ShoppingCart className="w-6 h-6" />}
          iconColor="#3b82f6"
          subtext="187 Card, 155 Crypto"
          chartType="bar"
          chartData={[45, 52, 48, 61, 55, 70, 67]}
        />
        <AnalyticsMetricCard
          label="Active Licenses"
          value="1,247"
          previousValue={compareMode ? "1,198" : undefined}
          trend="+4.1%"
          trendDirection="up"
          icon={<Key className="w-6 h-6" />}
          iconColor="#8b5cf6"
          subtext="23 expiring this month"
          chartType="gauge"
          gaugeValue={82}
        />
        <AnalyticsMetricCard
          label="Total Users"
          value="3,842"
          previousValue={compareMode ? "3,715" : undefined}
          trend="+127 new"
          trendDirection="up"
          icon={<Users className="w-6 h-6" />}
          iconColor="#f59e0b"
          subtext="2,456 active users"
          chartType="area"
          chartData={[320, 380, 420, 480, 550, 620, 715]}
        />
        <AnalyticsMetricCard
          label="Conversion Rate"
          value="8.3%"
          previousValue={compareMode ? "7.8%" : undefined}
          trend="+0.5%"
          trendDirection="up"
          icon={<TrendingUp className="w-6 h-6" />}
          iconColor="#10b981"
          subtext="Visitors to buyers"
          chartType="progress"
          progressValue={83}
        />
        <AnalyticsMetricCard
          label="Avg Order Value"
          value="$141"
          previousValue={compareMode ? "$135" : undefined}
          trend="+$6"
          trendDirection="up"
          icon={<DollarSign className="w-6 h-6" />}
          iconColor="#3b82f6"
          subtext="Highest: $499"
          chartType="distribution"
          chartData={[12, 25, 42, 68, 45, 28, 15]}
        />
      </div>

      {/* Main Charts Section */}
      <div className="space-y-6 mb-8">
        {/* Full Width Revenue Chart */}
        <RevenueTrendsChart compareMode={compareMode} />

        {/* Two Half-Width Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <SalesByProductChart />
          <PaymentMethodsChart />
        </div>

        {/* Two Half-Width Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <UserGrowthChart compareMode={compareMode} />
          <LicenseHealthChart />
        </div>
      </div>

      {/* Detailed Tables Section */}
      <div className="mb-8">
        <Tabs defaultValue="products">
          <TabsList className="mb-6">
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="affiliates">Affiliates</TabsTrigger>
            <TabsTrigger value="geography">Geography</TabsTrigger>
          </TabsList>

          <TabsContent value="products">
            <ProductPerformanceTable />
          </TabsContent>

          <TabsContent value="users">
            <UserMetricsTable />
          </TabsContent>

          <TabsContent value="affiliates">
            <AffiliatePerformanceTable />
          </TabsContent>

          <TabsContent value="geography">
            <GeographyAnalytics />
          </TabsContent>
        </Tabs>
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <LicenseExpiryCalendar />
        <TopPerformersWidget />
        <LiveActivityFeed />
      </div>
    </div>
  );
}
