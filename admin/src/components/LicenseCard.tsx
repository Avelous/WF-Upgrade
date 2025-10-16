import { useState } from "react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./ui/collapsible";
import {
  Copy,
  Download,
  ChevronDown,
  Calendar,
  Key,
  Users,
  Play,
  FileText,
  Link as LinkIcon,
  MessageCircle,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { toast } from "sonner";

interface LicenseCardProps {
  bot: {
    id: string;
    name: string;
    version: string;
    status: "active" | "expiring" | "expired";
    licenseKey: string;
    expiryDate: string;
    daysRemaining: number;
    maxAccounts: number;
    activationsUsed: number;
    thumbnail: string;
    gradientFrom: string;
    gradientTo: string;
  };
  activeAccounts: Array<{
    accountNumber: string;
    activatedOn: string;
    lastSeen: string;
  }>;
}

export function LicenseCard({ bot, activeAccounts }: LicenseCardProps) {
  const [accountsExpanded, setAccountsExpanded] = useState(false);
  const [resourcesExpanded, setResourcesExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(bot.licenseKey);
    setCopied(true);
    toast.success("License key copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return { bg: "bg-[#10b981]", text: "text-[#10b981]" };
      case "expiring":
        return { bg: "bg-[#f59e0b]", text: "text-[#f59e0b]" };
      case "expired":
        return { bg: "bg-[#ef4444]", text: "text-[#ef4444]" };
      default:
        return { bg: "bg-gray-500", text: "text-gray-500" };
    }
  };

  const statusColor = getStatusColor(bot.status);
  const activationPercentage = (bot.activationsUsed / bot.maxAccounts) * 100;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-all">
      {/* Card Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-start gap-4">
          {/* Bot Icon */}
          <div
            className="w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{
              background: `linear-gradient(135deg, ${bot.gradientFrom}, ${bot.gradientTo})`,
            }}
          >
            <svg
              className="w-8 h-8 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
              />
            </svg>
          </div>

          {/* Bot Name & Version */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-[#0E274D]">{bot.name}</h3>
              <Badge variant="outline" className="text-xs">
                {bot.version}
              </Badge>
            </div>
          </div>

          {/* Status Badge */}
          <Badge className={`${statusColor.bg} text-white`}>
            {bot.status === "active" && "Active"}
            {bot.status === "expiring" && "Expires Soon"}
            {bot.status === "expired" && "Expired"}
          </Badge>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 space-y-6">
        {/* License Info Section */}
        <div className="space-y-4">
          {/* License Key */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Key className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600">License Key</span>
            </div>
            <div className="flex items-center gap-2">
              <code className="flex-1 bg-[#EDF4F3] px-3 py-2 rounded-lg text-sm text-[#0E274D] font-mono">
                {bot.licenseKey}
              </code>
              <Button
                onClick={handleCopy}
                variant="outline"
                size="sm"
                className="flex-shrink-0"
              >
                {copied ? (
                  <>Copied!</>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Expiry Date */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-gray-500" />
              <span className="text-sm text-gray-600">Expiry Date</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#0E274D]">{bot.expiryDate}</span>
              <span className={`text-sm ${statusColor.text}`}>
                {bot.daysRemaining > 0 ? `${bot.daysRemaining} days remaining` : "Expired"}
              </span>
            </div>
          </div>

          {/* Activations */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">Activations Used</span>
              </div>
              <span className="text-sm text-[#0E274D]">
                {bot.activationsUsed}/{bot.maxAccounts}
              </span>
            </div>
            <Progress value={activationPercentage} className="h-2" />
          </div>
        </div>

        {/* Download Section */}
        <div>
          <h4 className="text-[#0E274D] mb-3 flex items-center gap-2">
            <Download className="w-5 h-5" />
            Downloads
          </h4>
          <div className="flex flex-wrap gap-2">
            <Button className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white">
              <Download className="w-4 h-4 mr-2" />
              Bot EA File
            </Button>
            <Button variant="outline" className="border-[#0E274D] text-[#0E274D]">
              <Download className="w-4 h-4 mr-2" />
              Default Set File
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="border-[#0E274D] text-[#0E274D]">
                  Additional Sets
                  <ChevronDown className="w-4 h-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <Download className="w-4 h-4 mr-2" />
                  Aggressive Set
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Download className="w-4 h-4 mr-2" />
                  Conservative Set
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Download className="w-4 h-4 mr-2" />
                  Custom Set 1
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Active Accounts Section */}
        <Collapsible open={accountsExpanded} onOpenChange={setAccountsExpanded}>
          <CollapsibleTrigger className="w-full">
            <div className="flex items-center justify-between p-3 bg-[#EDF4F3] rounded-lg hover:bg-gray-100 transition-colors">
              <h4 className="text-[#0E274D] flex items-center gap-2">
                Active MT5 Accounts ({activeAccounts.length})
              </h4>
              <ChevronDown
                className={`w-5 h-5 text-gray-500 transition-transform ${
                  accountsExpanded ? "rotate-180" : ""
                }`}
              />
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-3">
            {activeAccounts.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-2 text-left text-gray-600">MT5 Account</th>
                      <th className="px-4 py-2 text-left text-gray-600">Activated On</th>
                      <th className="px-4 py-2 text-left text-gray-600">Last Seen</th>
                      <th className="px-4 py-2 text-left text-gray-600">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activeAccounts.map((account, index) => (
                      <tr key={index} className="border-t border-gray-200">
                        <td className="px-4 py-3 text-[#0E274D]">{account.accountNumber}</td>
                        <td className="px-4 py-3 text-gray-600">{account.activatedOn}</td>
                        <td className="px-4 py-3 text-gray-600">{account.lastSeen}</td>
                        <td className="px-4 py-3">
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-[#ef4444] text-[#ef4444] hover:bg-[#ef4444]/10"
                          >
                            Deactivate
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500 text-center py-4">No active accounts</p>
            )}
          </CollapsibleContent>
        </Collapsible>

        {/* Resources Section */}
        <Collapsible open={resourcesExpanded} onOpenChange={setResourcesExpanded}>
          <CollapsibleTrigger className="w-full">
            <div className="flex items-center justify-between p-3 bg-[#EDF4F3] rounded-lg hover:bg-gray-100 transition-colors">
              <h4 className="text-[#0E274D]">Setup Resources</h4>
              <ChevronDown
                className={`w-5 h-5 text-gray-500 transition-transform ${
                  resourcesExpanded ? "rotate-180" : ""
                }`}
              />
            </div>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-3">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                { icon: <Play className="w-5 h-5" />, label: "Installation Video", color: "#3b82f6" },
                { icon: <FileText className="w-5 h-5" />, label: "User Manual", color: "#8b5cf6" },
                { icon: <LinkIcon className="w-5 h-5" />, label: "Broker List", color: "#10b981" },
                { icon: <LinkIcon className="w-5 h-5" />, label: "VPS Providers", color: "#f59e0b" },
                { icon: <MessageCircle className="w-5 h-5" />, label: "Support Contact", color: "#ef4444" },
                { icon: <Users className="w-5 h-5" />, label: "Community", color: "#8b5cf6" },
              ].map((resource, index) => (
                <button
                  key={index}
                  className="flex flex-col items-center gap-2 p-4 border border-gray-200 rounded-lg hover:border-[#3b82f6] hover:bg-[#3b82f6]/5 transition-all"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${resource.color}20` }}
                  >
                    <div style={{ color: resource.color }}>{resource.icon}</div>
                  </div>
                  <span className="text-xs text-gray-700 text-center">{resource.label}</span>
                </button>
              ))}
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>

      {/* Card Footer */}
      <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
        <a href="#" className="text-sm text-[#3b82f6] hover:underline">
          Need Help?
        </a>
        {bot.status === "expiring" && (
          <Button variant="outline" className="border-[#f59e0b] text-[#f59e0b]">
            Renew License
          </Button>
        )}
        {bot.status === "expired" && (
          <Button className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white">
            Renew License
          </Button>
        )}
      </div>
    </div>
  );
}
