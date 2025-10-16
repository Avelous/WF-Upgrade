import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Badge } from "./ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Plus,
  Layout,
  Search,
  MoreVertical,
  Edit,
  Copy,
  Trash2,
  BarChart3,
} from "lucide-react";
import { CreateCampaignWizard } from "./CreateCampaignWizard";
import { CampaignAnalytics } from "./CampaignAnalytics";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./ui/pagination";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";

interface Campaign {
  id: string;
  name: string;
  subject: string;
  recipients: number;
  status: "draft" | "scheduled" | "sent";
  openRate?: number;
  clickRate?: number;
  dateCreated: string;
  dateSent?: string;
}

const mockCampaigns: Campaign[] = [
  {
    id: "1",
    name: "New Product Launch - Fusion Panther v2.1",
    subject: "Introducing Fusion Panther v2.1 - Enhanced Performance",
    recipients: 3842,
    status: "sent",
    openRate: 45.2,
    clickRate: 12.8,
    dateCreated: "Oct 10, 2025",
    dateSent: "Oct 12, 2025",
  },
  {
    id: "2",
    name: "Black Friday Sale 2025",
    subject: "🔥 40% OFF All Trading Bots - Limited Time!",
    recipients: 3842,
    status: "scheduled",
    dateCreated: "Oct 15, 2025",
    dateSent: "Nov 29, 2025 9:00 AM",
  },
  {
    id: "3",
    name: "System Maintenance Notice",
    subject: "Scheduled Maintenance - Oct 20, 2025",
    recipients: 1247,
    status: "sent",
    openRate: 68.5,
    clickRate: 8.2,
    dateCreated: "Oct 8, 2025",
    dateSent: "Oct 18, 2025",
  },
  {
    id: "4",
    name: "Affiliate Program Update",
    subject: "New commission rates and bonuses announced!",
    recipients: 287,
    status: "sent",
    openRate: 52.3,
    clickRate: 28.5,
    dateCreated: "Oct 5, 2025",
    dateSent: "Oct 7, 2025",
  },
  {
    id: "5",
    name: "Welcome Series - Part 1",
    subject: "Welcome to Wealthflow! Here's what to expect",
    recipients: 0,
    status: "draft",
    dateCreated: "Oct 14, 2025",
  },
];

export function EmailCampaigns() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(mockCampaigns);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [viewMode, setViewMode] = useState<"list" | "analytics">("list");
  const [deleteCampaign, setDeleteCampaign] = useState<Campaign | null>(null);

  const filteredCampaigns = campaigns.filter((campaign) => {
    const matchesSearch =
      campaign.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      campaign.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab =
      activeTab === "all" || campaign.status === activeTab;
    return matchesSearch && matchesTab;
  });

  const handleNewCampaign = () => {
    setSelectedCampaign(null);
    setIsWizardOpen(true);
  };

  const handleViewTemplates = () => {
    toast.info("Opening template library...");
  };

  const handleEditCampaign = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setIsWizardOpen(true);
  };

  const handleDuplicateCampaign = (campaign: Campaign) => {
    const newCampaign: Campaign = {
      ...campaign,
      id: Date.now().toString(),
      name: `${campaign.name} (Copy)`,
      status: "draft",
      dateCreated: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      openRate: undefined,
      clickRate: undefined,
      dateSent: undefined,
    };
    setCampaigns((prev) => [newCampaign, ...prev]);
    toast.success("Campaign duplicated successfully");
  };

  const handleViewStats = (campaign: Campaign) => {
    setSelectedCampaign(campaign);
    setViewMode("analytics");
  };

  const handleDeleteCampaign = (campaign: Campaign) => {
    setDeleteCampaign(campaign);
  };

  const confirmDelete = () => {
    if (deleteCampaign) {
      setCampaigns((prev) => prev.filter((c) => c.id !== deleteCampaign.id));
      toast.success(`${deleteCampaign.name} has been deleted`);
      setDeleteCampaign(null);
    }
  };

  const getStatusBadgeClass = (status: string) => {
    switch (status) {
      case "sent":
        return "bg-[#10b981]/10 text-[#10b981]";
      case "scheduled":
        return "bg-[#f59e0b]/10 text-[#f59e0b]";
      case "draft":
        return "bg-gray-300 text-gray-600";
      default:
        return "";
    }
  };

  const getCampaignCount = (status: string) => {
    if (status === "all") return campaigns.length;
    return campaigns.filter((c) => c.status === status).length;
  };

  if (viewMode === "analytics" && selectedCampaign) {
    return (
      <CampaignAnalytics
        campaign={selectedCampaign}
        onBack={() => {
          setViewMode("list");
          setSelectedCampaign(null);
        }}
      />
    );
  }

  return (
    <div>
      {/* Page Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <span>Dashboard</span>
          <span>/</span>
          <span className="text-[#0E274D]">Email Campaigns</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <h1 className="text-[#0E274D]">Email Campaigns</h1>
          <div className="flex gap-3">
            <Button
              onClick={handleNewCampaign}
              className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
            >
              <Plus className="w-4 h-4 mr-2" />
              New Campaign
            </Button>
            <Button
              onClick={handleViewTemplates}
              variant="outline"
              className="text-[#0E274D]"
            >
              <Layout className="w-4 h-4 mr-2" />
              View Templates
            </Button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="search"
            placeholder="Search campaigns..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white"
          />
        </div>
      </div>

      {/* Campaigns List */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="all">
            All ({getCampaignCount("all")})
          </TabsTrigger>
          <TabsTrigger value="draft">
            Drafts ({getCampaignCount("draft")})
          </TabsTrigger>
          <TabsTrigger value="scheduled">
            Scheduled ({getCampaignCount("scheduled")})
          </TabsTrigger>
          <TabsTrigger value="sent">
            Sent ({getCampaignCount("sent")})
          </TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab}>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Campaign Name</TableHead>
                    <TableHead>Subject Line</TableHead>
                    <TableHead className="text-center">Recipients</TableHead>
                    <TableHead className="text-center">Status</TableHead>
                    <TableHead className="text-center">Open Rate</TableHead>
                    <TableHead className="text-center">Click Rate</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead className="w-12">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredCampaigns.map((campaign) => (
                    <TableRow key={campaign.id}>
                      <TableCell>
                        <p className="text-[#0E274D]">{campaign.name}</p>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm text-gray-600 max-w-md truncate">
                          {campaign.subject}
                        </p>
                      </TableCell>
                      <TableCell className="text-center">
                        {campaign.recipients > 0
                          ? campaign.recipients.toLocaleString()
                          : "-"}
                      </TableCell>
                      <TableCell className="text-center">
                        <Badge className={getStatusBadgeClass(campaign.status)}>
                          {campaign.status.charAt(0).toUpperCase() +
                            campaign.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-center">
                        {campaign.openRate
                          ? `${campaign.openRate}%`
                          : "-"}
                      </TableCell>
                      <TableCell className="text-center">
                        {campaign.clickRate
                          ? `${campaign.clickRate}%`
                          : "-"}
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm text-gray-600">
                            {campaign.status === "sent" && campaign.dateSent
                              ? `Sent: ${campaign.dateSent}`
                              : campaign.status === "scheduled" && campaign.dateSent
                              ? `Scheduled: ${campaign.dateSent}`
                              : `Created: ${campaign.dateCreated}`}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {campaign.status !== "sent" && (
                              <DropdownMenuItem
                                onClick={() => handleEditCampaign(campaign)}
                              >
                                <Edit className="w-4 h-4 mr-2" />
                                Edit
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem
                              onClick={() => handleDuplicateCampaign(campaign)}
                            >
                              <Copy className="w-4 h-4 mr-2" />
                              Duplicate
                            </DropdownMenuItem>
                            {campaign.status === "sent" && (
                              <DropdownMenuItem
                                onClick={() => handleViewStats(campaign)}
                              >
                                <BarChart3 className="w-4 h-4 mr-2" />
                                View Stats
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem
                              onClick={() => handleDeleteCampaign(campaign)}
                              className="text-[#ef4444]"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {/* Pagination */}
            <div className="p-4 border-t border-gray-200">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious href="#" />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#" isActive>
                      1
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#">2</PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationNext href="#" />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* Create Campaign Wizard */}
      <CreateCampaignWizard
        isOpen={isWizardOpen}
        onClose={() => setIsWizardOpen(false)}
        campaign={selectedCampaign}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog
        open={!!deleteCampaign}
        onOpenChange={() => setDeleteCampaign(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete "{deleteCampaign?.name}". This action
              cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-[#ef4444] hover:bg-[#ef4444]/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
