import { useState, useEffect } from "react";
import { Dialog, DialogContent } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Checkbox } from "./ui/checkbox";
import { ScrollArea } from "./ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Check,
  Upload,
  FileText,
  Mail,
  Sparkles,
  Users,
  Send,
  ArrowLeft,
  ArrowRight,
  Smartphone,
  Monitor,
  Tablet,
  Smile,
  Link as LinkIcon,
  Image as ImageIcon,
  Type,
  Minus,
  Calendar,
  Clock,
} from "lucide-react";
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
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

interface Campaign {
  id: string;
  name: string;
  subject: string;
  status: "draft" | "scheduled" | "sent";
}

interface CreateCampaignWizardProps {
  isOpen: boolean;
  onClose: () => void;
  campaign: Campaign | null;
}

const templates = [
  { id: "product", name: "New Product Announcement", icon: Sparkles },
  { id: "promo", name: "Promotional Offer", icon: Mail },
  { id: "update", name: "System Update", icon: FileText },
  { id: "newsletter", name: "General Newsletter", icon: Mail },
  { id: "blank", name: "Blank Template", icon: FileText },
  { id: "custom", name: "Upload Custom", icon: Upload },
];

const audiences = [
  { id: "all-users", label: "All Users", count: 3842 },
  { id: "active-licenses", label: "Users with Active Licenses", count: 1247 },
  { id: "no-purchases", label: "Users with No Purchases", count: 2595 },
  { id: "affiliates", label: "All Affiliates", count: 287 },
  { id: "special-affiliates", label: "Top Affiliates Only", count: 25 },
  { id: "custom", label: "Custom List", count: 0 },
];

export function CreateCampaignWizard({
  isOpen,
  onClose,
  campaign,
}: CreateCampaignWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [showSendConfirm, setShowSendConfirm] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    template: "",
    audience: "all-users",
    customEmails: "",
    subject: "",
    preheader: "",
    emailBody: "",
    campaignName: "",
    sendOption: "now",
    scheduleDate: "",
    scheduleTime: "",
    trackOpens: true,
    trackClicks: true,
    trackUnsubscribes: true,
  });

  const [devicePreview, setDevicePreview] = useState<"desktop" | "mobile" | "tablet">("desktop");
  const [checklistItems, setChecklistItems] = useState({
    subject: false,
    unsubscribe: false,
    testEmail: false,
    recipients: false,
    links: false,
  });

  useEffect(() => {
    if (campaign) {
      setFormData((prev) => ({
        ...prev,
        campaignName: campaign.name,
        subject: campaign.subject,
      }));
    } else {
      // Reset for new campaign
      setCurrentStep(1);
      setFormData({
        template: "",
        audience: "all-users",
        customEmails: "",
        subject: "",
        preheader: "",
        emailBody: "",
        campaignName: "",
        sendOption: "now",
        scheduleDate: "",
        scheduleTime: "",
        trackOpens: true,
        trackClicks: true,
        trackUnsubscribes: true,
      });
    }
  }, [campaign, isOpen]);

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleSaveDraft = () => {
    toast.success("Campaign saved as draft");
    onClose();
  };

  const handleSendNow = () => {
    setShowSendConfirm(true);
  };

  const confirmSend = () => {
    const selectedAudience = audiences.find((a) => a.id === formData.audience);
    toast.success(`Campaign sent to ${selectedAudience?.count.toLocaleString()} recipients!`);
    setShowSendConfirm(false);
    onClose();
  };

  const getStepStatus = (step: number) => {
    if (step < currentStep) return "complete";
    if (step === currentStep) return "active";
    return "inactive";
  };

  const selectedAudience = audiences.find((a) => a.id === formData.audience);
  const recipientCount = selectedAudience?.count || 0;

  const audienceBreakdown = [
    { name: "Active Users", value: 65, color: "#3b82f6" },
    { name: "Inactive Users", value: 25, color: "#8b5cf6" },
    { name: "New Users", value: 10, color: "#10b981" },
  ];

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-6xl h-[90vh] p-0">
          {/* Progress Stepper */}
          <div className="border-b border-gray-200 px-6 py-4">
            <div className="flex items-center justify-between">
              {[
                { num: 1, label: "Template" },
                { num: 2, label: "Recipients" },
                { num: 3, label: "Content" },
                { num: 4, label: "Review & Send" },
              ].map((step, index) => (
                <div key={step.num} className="flex items-center flex-1">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                        getStepStatus(step.num) === "complete"
                          ? "bg-[#3b82f6] text-white"
                          : getStepStatus(step.num) === "active"
                          ? "bg-[#3b82f6] text-white"
                          : "bg-gray-200 text-gray-500"
                      }`}
                    >
                      {getStepStatus(step.num) === "complete" ? (
                        <Check className="w-5 h-5" />
                      ) : (
                        step.num
                      )}
                    </div>
                    <span
                      className={`text-sm ${
                        getStepStatus(step.num) !== "inactive"
                          ? "text-[#0E274D]"
                          : "text-gray-400"
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                  {index < 3 && (
                    <div
                      className={`flex-1 h-0.5 mx-4 ${
                        getStepStatus(step.num) === "complete"
                          ? "bg-[#3b82f6]"
                          : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          <ScrollArea className="flex-1">
            {/* Step 1: Template Selection */}
            {currentStep === 1 && (
              <div className="p-8">
                <h2 className="text-[#0E274D] mb-2">Choose a Template</h2>
                <p className="text-gray-600 mb-8">
                  Select a pre-designed template or start from scratch
                </p>

                <div className="grid grid-cols-3 gap-6">
                  {templates.map((template) => {
                    const Icon = template.icon;
                    return (
                      <button
                        key={template.id}
                        onClick={() => setFormData((prev) => ({ ...prev, template: template.id }))}
                        className={`border-2 rounded-xl p-6 text-center hover:border-[#3b82f6] transition-all ${
                          formData.template === template.id
                            ? "border-[#3b82f6] bg-[#3b82f6]/5"
                            : "border-gray-200"
                        }`}
                      >
                        <div className="w-16 h-16 bg-[#EDF4F3] rounded-lg flex items-center justify-center mx-auto mb-4">
                          <Icon className="w-8 h-8 text-[#3b82f6]" />
                        </div>
                        <h4 className="text-[#0E274D] mb-2">{template.name}</h4>
                        <Button
                          size="sm"
                          className={
                            formData.template === template.id
                              ? "bg-[#3b82f6] text-white"
                              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                          }
                        >
                          {formData.template === template.id ? "Selected" : "Use Template"}
                        </Button>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 2: Recipients Selection */}
            {currentStep === 2 && (
              <div className="p-8">
                <h2 className="text-[#0E274D] mb-2">Select Recipients</h2>
                <p className="text-gray-600 mb-8">
                  Choose your target audience for this campaign
                </p>

                <div className="grid grid-cols-2 gap-8">
                  {/* Left Panel: Audience Options */}
                  <div>
                    <h3 className="text-[#0E274D] mb-4">Audience Options</h3>
                    <RadioGroup
                      value={formData.audience}
                      onValueChange={(value) =>
                        setFormData((prev) => ({ ...prev, audience: value }))
                      }
                      className="space-y-3"
                    >
                      {audiences.map((audience) => (
                        <div
                          key={audience.id}
                          className="flex items-center space-x-3 p-4 border border-gray-200 rounded-lg hover:bg-[#EDF4F3] transition-colors"
                        >
                          <RadioGroupItem value={audience.id} id={audience.id} />
                          <Label htmlFor={audience.id} className="flex-1 cursor-pointer">
                            <div className="flex items-center justify-between">
                              <span>{audience.label}</span>
                              {audience.count > 0 && (
                                <span className="text-sm text-gray-500">
                                  {audience.count.toLocaleString()} recipients
                                </span>
                              )}
                            </div>
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>

                    {formData.audience === "custom" && (
                      <div className="mt-4 space-y-3">
                        <div>
                          <Label>Upload CSV</Label>
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center cursor-pointer hover:border-[#3b82f6] transition-colors">
                            <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                            <p className="text-sm text-gray-600">
                              Upload CSV with email addresses
                            </p>
                          </div>
                        </div>
                        <div>
                          <Label>Or paste email list</Label>
                          <Textarea
                            placeholder="user1@example.com&#10;user2@example.com&#10;user3@example.com"
                            value={formData.customEmails}
                            onChange={(e) =>
                              setFormData((prev) => ({ ...prev, customEmails: e.target.value }))
                            }
                            className="min-h-[120px]"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Right Panel: Summary */}
                  <div>
                    <h3 className="text-[#0E274D] mb-4">Audience Summary</h3>
                    <div className="bg-[#EDF4F3] rounded-lg p-6 mb-4">
                      <div className="text-center mb-4">
                        <p className="text-gray-600 text-sm mb-1">Total Recipients</p>
                        <p className="text-[#0E274D] text-3xl">
                          {recipientCount.toLocaleString()}
                        </p>
                      </div>

                      <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                          <Pie
                            data={audienceBreakdown}
                            cx="50%"
                            cy="50%"
                            innerRadius={50}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                          >
                            {audienceBreakdown.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>

                      <div className="space-y-2 mt-4">
                        {audienceBreakdown.map((item) => (
                          <div key={item.name} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: item.color }}
                              />
                              <span className="text-sm">{item.name}</span>
                            </div>
                            <span className="text-sm">{item.value}%</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border border-gray-200 rounded-lg p-4">
                      <Label className="text-sm mb-2 block">Send Test Email</Label>
                      <div className="flex gap-2">
                        <Input placeholder="your-email@example.com" />
                        <Button variant="outline">Send Test</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Content Editor */}
            {currentStep === 3 && (
              <div className="grid grid-cols-[60%_40%] h-[calc(90vh-180px)]">
                {/* Left: Email Builder */}
                <div className="border-r border-gray-200 p-6 overflow-y-auto">
                  <h2 className="text-[#0E274D] mb-6">Create Content</h2>

                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject Line</Label>
                      <div className="flex gap-2">
                        <Input
                          id="subject"
                          value={formData.subject}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, subject: e.target.value }))
                          }
                          placeholder="Enter email subject..."
                          maxLength={60}
                        />
                        <Button variant="outline" size="icon">
                          <Smile className="w-4 h-4" />
                        </Button>
                      </div>
                      <p className="text-xs text-gray-500 text-right">
                        {formData.subject.length}/60
                      </p>
                      <p className="text-xs text-gray-500">
                        Use personalization: {"{{name}}"}, {"{{email}}"}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="preheader">Preheader Text</Label>
                      <Input
                        id="preheader"
                        value={formData.preheader}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, preheader: e.target.value }))
                        }
                        placeholder="Preview text in inbox..."
                        maxLength={100}
                      />
                      <p className="text-xs text-gray-500 text-right">
                        {formData.preheader.length}/100
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label>Email Body</Label>
                      <div className="border border-gray-200 rounded-lg">
                        <div className="flex flex-wrap gap-1 p-2 border-b border-gray-200 bg-gray-50">
                          <Button variant="ghost" size="sm">
                            <Type className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <ImageIcon className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <LinkIcon className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Minus className="w-4 h-4" />
                          </Button>
                        </div>
                        <Textarea
                          value={formData.emailBody}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, emailBody: e.target.value }))
                          }
                          placeholder="Write your email content here..."
                          className="min-h-[300px] border-0"
                        />
                      </div>
                    </div>

                    <div className="bg-gray-100 rounded-lg p-4">
                      <p className="text-sm mb-2">Footer (Auto-generated)</p>
                      <p className="text-xs text-gray-600">
                        Wealthflow AI Trading Platform<br />
                        © 2025 All rights reserved<br />
                        <a href="#" className="text-[#3b82f6]">Unsubscribe</a> | <a href="#" className="text-[#3b82f6]">View in browser</a>
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right: Live Preview */}
                <div className="bg-gray-50 p-6 overflow-y-auto">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-[#0E274D]">Preview</h3>
                    <div className="flex gap-1">
                      <Button
                        variant={devicePreview === "desktop" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setDevicePreview("desktop")}
                        className={devicePreview === "desktop" ? "bg-[#3b82f6]" : ""}
                      >
                        <Monitor className="w-4 h-4" />
                      </Button>
                      <Button
                        variant={devicePreview === "tablet" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setDevicePreview("tablet")}
                        className={devicePreview === "tablet" ? "bg-[#3b82f6]" : ""}
                      >
                        <Tablet className="w-4 h-4" />
                      </Button>
                      <Button
                        variant={devicePreview === "mobile" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setDevicePreview("mobile")}
                        className={devicePreview === "mobile" ? "bg-[#3b82f6]" : ""}
                      >
                        <Smartphone className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div
                    className={`bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden ${
                      devicePreview === "mobile"
                        ? "max-w-[320px] mx-auto"
                        : devicePreview === "tablet"
                        ? "max-w-[500px] mx-auto"
                        : ""
                    }`}
                  >
                    <div className="bg-gray-100 p-3 border-b border-gray-200">
                      <p className="text-xs text-gray-500 mb-1">From: Wealthflow Admin</p>
                      <p className="text-sm mb-1">
                        {formData.subject || "Your subject line here..."}
                      </p>
                      <p className="text-xs text-gray-500">
                        {formData.preheader || "Preview text..."}
                      </p>
                    </div>
                    <div className="p-6">
                      <div className="prose prose-sm max-w-none">
                        {formData.emailBody ? (
                          <div className="whitespace-pre-wrap">{formData.emailBody}</div>
                        ) : (
                          <p className="text-gray-400">Your email content will appear here...</p>
                        )}
                      </div>
                      <div className="mt-8 pt-4 border-t border-gray-200 text-xs text-gray-500">
                        <p>Wealthflow AI Trading Platform</p>
                        <p>© 2025 All rights reserved</p>
                        <p className="mt-2">
                          <a href="#" className="text-[#3b82f6]">Unsubscribe</a> | <a href="#" className="text-[#3b82f6]">View in browser</a>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 bg-white rounded-lg p-4 border border-gray-200">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm">Spam Score</span>
                      <span className="text-sm text-[#10b981]">8/10</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className="bg-[#10b981] h-2 rounded-full" style={{ width: "80%" }} />
                    </div>
                    <p className="text-xs text-gray-600 mt-2">
                      ✓ Good deliverability score
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Review & Send */}
            {currentStep === 4 && (
              <div className="p-8">
                <h2 className="text-[#0E274D] mb-6">Review & Send</h2>

                <div className="space-y-6">
                  {/* Campaign Details */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-[#0E274D] mb-4">Campaign Details</h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="campaignName">Campaign Name</Label>
                        <Input
                          id="campaignName"
                          value={formData.campaignName}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, campaignName: e.target.value }))
                          }
                          placeholder="Enter campaign name..."
                        />
                      </div>
                      <div>
                        <Label>Subject</Label>
                        <p className="text-sm text-gray-600">{formData.subject}</p>
                      </div>
                      <div>
                        <Label>Preheader</Label>
                        <p className="text-sm text-gray-600">{formData.preheader}</p>
                      </div>
                    </div>
                  </div>

                  {/* Recipients Summary */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-[#0E274D] mb-4">Recipients Summary</h3>
                    <p className="text-2xl text-[#0E274D] mb-2">
                      {recipientCount.toLocaleString()} recipients
                    </p>
                    <p className="text-sm text-gray-600">
                      {selectedAudience?.label}
                    </p>
                  </div>

                  {/* Scheduling */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-[#0E274D] mb-4">Scheduling</h3>
                    <RadioGroup
                      value={formData.sendOption}
                      onValueChange={(value) =>
                        setFormData((prev) => ({ ...prev, sendOption: value }))
                      }
                    >
                      <div className="flex items-center space-x-2 mb-3">
                        <RadioGroupItem value="now" id="now" />
                        <Label htmlFor="now">Send Now</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="later" id="later" />
                        <Label htmlFor="later">Schedule for Later</Label>
                      </div>
                    </RadioGroup>

                    {formData.sendOption === "later" && (
                      <div className="mt-4 grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="scheduleDate">Date</Label>
                          <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <Input
                              id="scheduleDate"
                              type="date"
                              value={formData.scheduleDate}
                              onChange={(e) =>
                                setFormData((prev) => ({ ...prev, scheduleDate: e.target.value }))
                              }
                              className="pl-10"
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="scheduleTime">Time</Label>
                          <div className="relative">
                            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <Input
                              id="scheduleTime"
                              type="time"
                              value={formData.scheduleTime}
                              onChange={(e) =>
                                setFormData((prev) => ({ ...prev, scheduleTime: e.target.value }))
                              }
                              className="pl-10"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Tracking */}
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h3 className="text-[#0E274D] mb-4">Tracking & Analytics</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="trackOpens"
                          checked={formData.trackOpens}
                          onCheckedChange={(checked) =>
                            setFormData((prev) => ({ ...prev, trackOpens: !!checked }))
                          }
                        />
                        <Label htmlFor="trackOpens">Track opens</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="trackClicks"
                          checked={formData.trackClicks}
                          onCheckedChange={(checked) =>
                            setFormData((prev) => ({ ...prev, trackClicks: !!checked }))
                          }
                        />
                        <Label htmlFor="trackClicks">Track clicks</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="trackUnsubscribes"
                          checked={formData.trackUnsubscribes}
                          onCheckedChange={(checked) =>
                            setFormData((prev) => ({ ...prev, trackUnsubscribes: !!checked }))
                          }
                        />
                        <Label htmlFor="trackUnsubscribes">Track unsubscribes</Label>
                      </div>
                    </div>
                  </div>

                  {/* Confirmation Checklist */}
                  <div className="bg-[#EDF4F3] rounded-lg p-6">
                    <h4 className="text-[#0E274D] mb-4">Pre-send Checklist</h4>
                    <div className="space-y-3">
                      {Object.entries({
                        subject: "Subject line is compelling",
                        unsubscribe: "Unsubscribe link is included",
                        testEmail: "Test email sent and reviewed",
                        recipients: "Recipients list is correct",
                        links: "All links are working",
                      }).map(([key, label]) => (
                        <div key={key} className="flex items-center space-x-2">
                          <Checkbox
                            id={key}
                            checked={checklistItems[key as keyof typeof checklistItems]}
                            onCheckedChange={(checked) =>
                              setChecklistItems((prev) => ({ ...prev, [key]: !!checked }))
                            }
                          />
                          <Label htmlFor={key}>{label}</Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </ScrollArea>

          {/* Footer Actions */}
          <div className="border-t border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <Button variant="outline" onClick={handleSaveDraft}>
                Save as Draft
              </Button>
              <div className="flex gap-3">
                {currentStep > 1 && (
                  <Button variant="outline" onClick={handleBack}>
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back
                  </Button>
                )}
                {currentStep < 4 ? (
                  <Button
                    onClick={handleNext}
                    className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
                  >
                    Next
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSendNow}
                    className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    {formData.sendOption === "now" ? "Send Now" : "Schedule Campaign"}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Send Confirmation Dialog */}
      <AlertDialog open={showSendConfirm} onOpenChange={setShowSendConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              You're about to send this campaign to{" "}
              <strong>{recipientCount.toLocaleString()} recipients</strong>.
              {formData.sendOption === "now" && " This action cannot be undone."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmSend}
              className="bg-[#3b82f6] hover:bg-[#3b82f6]/90"
            >
              Confirm {formData.sendOption === "now" ? "Send" : "Schedule"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
