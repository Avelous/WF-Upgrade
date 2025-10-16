import { Button } from "./ui/button";
import { AdminMetricCard } from "./AdminMetricCard";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ArrowLeft, Send, Copy, Download } from "lucide-react";
import { toast } from "sonner";

interface Campaign {
  id: string;
  name: string;
  subject: string;
}

interface CampaignAnalyticsProps {
  campaign: Campaign;
  onBack: () => void;
}

const opensOverTime = [
  { time: "0h", opens: 0 },
  { time: "2h", opens: 320 },
  { time: "4h", opens: 680 },
  { time: "6h", opens: 1120 },
  { time: "8h", opens: 1450 },
  { time: "12h", opens: 1620 },
  { time: "24h", opens: 1738 },
];

const clicksOverTime = [
  { time: "0h", clicks: 0 },
  { time: "2h", clicks: 42 },
  { time: "4h", clicks: 98 },
  { time: "6h", clicks: 175 },
  { time: "8h", clicks: 285 },
  { time: "12h", clicks: 420 },
  { time: "24h", clicks: 492 },
];

const deviceBreakdown = [
  { name: "Desktop", value: 58, color: "#3b82f6" },
  { name: "Mobile", value: 35, color: "#8b5cf6" },
  { name: "Tablet", value: 7, color: "#10b981" },
];

const linkPerformance = [
  { url: "https://wealthflow.ai/products/fusion-panther", clicks: 245, uniqueClicks: 198, rate: "49.8%" },
  { url: "https://wealthflow.ai/checkout", clicks: 142, uniqueClicks: 125, rate: "31.5%" },
  { url: "https://wealthflow.ai/features", clicks: 68, uniqueClicks: 62, rate: "15.6%" },
  { url: "https://wealthflow.ai/support", clicks: 37, uniqueClicks: 35, rate: "8.8%" },
];

const topClicks = [
  { link: "View Product", clicks: 245 },
  { link: "Buy Now", clicks: 142 },
  { link: "Learn More", clicks: 68 },
  { link: "Get Support", clicks: 37 },
];

const emailClients = [
  { name: "Gmail", percentage: 45 },
  { name: "Outlook", percentage: 28 },
  { name: "Apple Mail", percentage: 18 },
  { name: "Yahoo Mail", percentage: 6 },
  { name: "Others", percentage: 3 },
];

const engagementList = [
  { email: "john@example.com", status: "Clicked", opens: 3, clicks: 2, device: "Desktop", location: "USA" },
  { email: "sarah@example.com", status: "Opened", opens: 2, clicks: 0, device: "Mobile", location: "UK" },
  { email: "mike@example.com", status: "Clicked", opens: 4, clicks: 3, device: "Desktop", location: "Canada" },
  { email: "lisa@example.com", status: "Opened", opens: 1, clicks: 0, device: "Tablet", location: "USA" },
  { email: "david@example.com", status: "Not Opened", opens: 0, clicks: 0, device: "-", location: "-" },
];

export function CampaignAnalytics({ campaign, onBack }: CampaignAnalyticsProps) {
  const handleResendToNonOpeners = () => {
    toast.info("Preparing to resend to non-openers...");
  };

  const handleCloneCampaign = () => {
    toast.success("Campaign cloned successfully");
  };

  const handleExportReport = () => {
    toast.success("Exporting report...");
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <Button variant="ghost" onClick={onBack} className="mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Campaigns
        </Button>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-[#0E274D] mb-1">{campaign.name}</h1>
            <p className="text-gray-600 text-sm">Sent on October 12, 2025 at 9:00 AM</p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={handleResendToNonOpeners}
              variant="outline"
              className="text-[#3b82f6]"
            >
              <Send className="w-4 h-4 mr-2" />
              Resend to Non-Openers
            </Button>
            <Button
              onClick={handleCloneCampaign}
              variant="outline"
              className="text-[#0E274D]"
            >
              <Copy className="w-4 h-4 mr-2" />
              Clone Campaign
            </Button>
            <Button
              onClick={handleExportReport}
              variant="outline"
              className="text-[#0E274D]"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <AdminMetricCard
          label="Total Sent"
          value="3,842"
          icon={<Send className="w-6 h-6" />}
          iconColor="#3b82f6"
        />
        <AdminMetricCard
          label="Delivered"
          value="3,825"
          icon={<Send className="w-6 h-6" />}
          iconColor="#10b981"
          subtext="99.6%"
        />
        <AdminMetricCard
          label="Opened"
          value="1,738"
          icon={<Send className="w-6 h-6" />}
          iconColor="#8b5cf6"
          subtext="45.2%"
        />
        <AdminMetricCard
          label="Clicked"
          value="492"
          icon={<Send className="w-6 h-6" />}
          iconColor="#f59e0b"
          subtext="12.8%"
        />
        <AdminMetricCard
          label="Unsubscribed"
          value="12"
          icon={<Send className="w-6 h-6" />}
          iconColor="#ef4444"
          subtext="0.3%"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Opens Over Time */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-[#0E274D] mb-6">Opens Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={opensOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="opens"
                name="Opens"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: "#3b82f6", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Clicks Over Time */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-[#0E274D] mb-6">Clicks Over Time</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={clicksOverTime}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="time" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="clicks"
                name="Clicks"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ fill: "#10b981", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Device Breakdown */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-[#0E274D] mb-6">Device Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={deviceBreakdown}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {deviceBreakdown.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Top Clicked Links */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-[#0E274D] mb-6">Top Clicked Links</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topClicks} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" fontSize={12} />
              <YAxis dataKey="link" type="category" stroke="#6b7280" fontSize={12} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="clicks" fill="#3b82f6" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Link Performance Table */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
        <h3 className="text-[#0E274D] mb-6">Link Performance</h3>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>URL</TableHead>
                <TableHead className="text-center">Total Clicks</TableHead>
                <TableHead className="text-center">Unique Clicks</TableHead>
                <TableHead className="text-center">Click Rate</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {linkPerformance.map((link, index) => (
                <TableRow key={index}>
                  <TableCell className="text-sm text-[#3b82f6] max-w-md truncate">
                    {link.url}
                  </TableCell>
                  <TableCell className="text-center">{link.clicks}</TableCell>
                  <TableCell className="text-center">{link.uniqueClicks}</TableCell>
                  <TableCell className="text-center">{link.rate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Email Client Breakdown */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 mb-8">
        <h3 className="text-[#0E274D] mb-6">Email Client Breakdown</h3>
        <div className="space-y-4">
          {emailClients.map((client) => (
            <div key={client.name}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">{client.name}</span>
                <span className="text-sm text-gray-600">{client.percentage}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-[#3b82f6] h-2 rounded-full"
                  style={{ width: `${client.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Engagement List */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-[#0E274D]">Engagement Details</h3>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export List
          </Button>
        </div>

        <Tabs defaultValue="all">
          <TabsList className="mb-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="opened">Opened</TabsTrigger>
            <TabsTrigger value="clicked">Clicked</TabsTrigger>
            <TabsTrigger value="not-opened">Not Opened</TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Email</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                    <TableHead className="text-center">Opens</TableHead>
                    <TableHead className="text-center">Clicks</TableHead>
                    <TableHead>Device</TableHead>
                    <TableHead>Location</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {engagementList.map((user, index) => (
                    <TableRow key={index}>
                      <TableCell className="text-sm">{user.email}</TableCell>
                      <TableCell className="text-center">
                        <span
                          className={`text-sm ${
                            user.status === "Clicked"
                              ? "text-[#10b981]"
                              : user.status === "Opened"
                              ? "text-[#3b82f6]"
                              : "text-gray-400"
                          }`}
                        >
                          {user.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-center text-sm">{user.opens}</TableCell>
                      <TableCell className="text-center text-sm">{user.clicks}</TableCell>
                      <TableCell className="text-sm">{user.device}</TableCell>
                      <TableCell className="text-sm">{user.location}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
