import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Copy,
  ExternalLink,
  Upload,
  CheckCircle2,
  XCircle,
  User,
  FileText,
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

interface Withdrawal {
  id: string;
  requestId: string;
  affiliateName: string;
  affiliateEmail: string;
  affiliateId: string;
  totalEarned: number;
  previousWithdrawals: number;
  currentBalance: number;
  requestedAmount: number;
  method: "USDT" | "Wise" | "PayPal";
  walletAddress?: string;
  notes?: string;
  requestedDate: string;
}

interface WithdrawalRequestCardProps {
  withdrawal: Withdrawal;
  onApprove: (withdrawal: Withdrawal, disbursedAmount: number, proof: File | null, notes: string) => void;
  onDecline: (withdrawal: Withdrawal, reason: string, message: string) => void;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
}

export function WithdrawalRequestCard({
  withdrawal,
  onApprove,
  onDecline,
  isSelected,
  onToggleSelect,
}: WithdrawalRequestCardProps) {
  const [disbursedAmount, setDisbursedAmount] = useState(withdrawal.requestedAmount.toString());
  const [paymentProof, setPaymentProof] = useState<File | null>(null);
  const [adminNotes, setAdminNotes] = useState("");
  const [declineReason, setDeclineReason] = useState("");
  const [declineMessage, setDeclineMessage] = useState("");
  const [notifyAffiliate, setNotifyAffiliate] = useState(true);
  const [showApproveConfirm, setShowApproveConfirm] = useState(false);
  const [showDeclineConfirm, setShowDeclineConfirm] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(withdrawal.affiliateEmail);
    toast.success("Email copied to clipboard");
  };

  const handleCopyWallet = () => {
    if (withdrawal.walletAddress) {
      navigator.clipboard.writeText(withdrawal.walletAddress);
      toast.success("Wallet address copied");
    }
  };

  const handleVerifyAddress = () => {
    if (withdrawal.walletAddress) {
      window.open(`https://tronscan.org/#/address/${withdrawal.walletAddress}`, "_blank");
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPaymentProof(file);
      toast.success("Payment proof uploaded");
    }
  };

  const handleApproveClick = () => {
    if (!disbursedAmount || parseFloat(disbursedAmount) <= 0) {
      toast.error("Please enter a valid disbursed amount");
      return;
    }
    setShowApproveConfirm(true);
  };

  const confirmApprove = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onApprove(withdrawal, parseFloat(disbursedAmount), paymentProof, adminNotes);
      setIsProcessing(false);
      setShowApproveConfirm(false);
    }, 1000);
  };

  const handleDeclineClick = () => {
    if (!declineReason) {
      toast.error("Please select a decline reason");
      return;
    }
    if (!declineMessage.trim()) {
      toast.error("Please enter a message for the affiliate");
      return;
    }
    setShowDeclineConfirm(true);
  };

  const confirmDecline = () => {
    setIsProcessing(true);
    setTimeout(() => {
      onDecline(withdrawal, declineReason, declineMessage);
      setIsProcessing(false);
      setShowDeclineConfirm(false);
    }, 1000);
  };

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase();
  };

  const getMethodIcon = () => {
    if (withdrawal.method === "USDT") {
      return (
        <Badge className="bg-[#10b981]/10 text-[#10b981]">
          <span className="mr-1">₮</span> USDT (TRC20)
        </Badge>
      );
    } else if (withdrawal.method === "Wise") {
      return <Badge className="bg-[#3b82f6]/10 text-[#3b82f6]">Wise Transfer</Badge>;
    } else {
      return <Badge className="bg-[#8b5cf6]/10 text-[#8b5cf6]">PayPal</Badge>;
    }
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm border-2 border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
        {/* Card Header */}
        <div className="bg-[#f59e0b]/10 border-b-2 border-[#f59e0b] px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Checkbox
              checked={isSelected}
              onCheckedChange={() => onToggleSelect(withdrawal.id)}
            />
            <span className="text-[#0E274D]">Request {withdrawal.requestId}</span>
          </div>
          <span className="text-sm text-gray-600">{withdrawal.requestedDate}</span>
        </div>

        {/* Card Body */}
        <div className="grid grid-cols-1 lg:grid-cols-[60%_40%] gap-6 p-6">
          {/* Left Column */}
          <div className="space-y-6">
            {/* Affiliate Information */}
            <div>
              <h4 className="text-[#0E274D] mb-3">Affiliate Information</h4>
              <div className="flex items-start gap-4 p-4 bg-[#EDF4F3] rounded-lg">
                <Avatar className="h-12 w-12 bg-[#3b82f6]">
                  <AvatarFallback className="bg-[#3b82f6] text-white">
                    {getInitials(withdrawal.affiliateName)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-[#0E274D] mb-1">{withdrawal.affiliateName}</p>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm text-gray-600">{withdrawal.affiliateEmail}</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0"
                      onClick={handleCopyEmail}
                    >
                      <Copy className="w-3 h-3" />
                    </Button>
                  </div>
                  <p className="text-sm text-gray-500 mb-2">
                    Affiliate ID: {withdrawal.affiliateId}
                  </p>
                  <Button
                    variant="link"
                    className="h-auto p-0 text-[#3b82f6] text-sm"
                  >
                    <User className="w-3 h-3 mr-1" />
                    View Profile
                  </Button>
                </div>
              </div>
            </div>

            {/* Earnings Summary */}
            <div>
              <h4 className="text-[#0E274D] mb-3">Earnings Summary</h4>
              <div className="grid grid-cols-3 gap-4">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Total Earned</p>
                  <p className="text-lg text-[#0E274D]">
                    ${withdrawal.totalEarned.toLocaleString()}
                  </p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Previous Withdrawals</p>
                  <p className="text-lg text-[#0E274D]">
                    ${withdrawal.previousWithdrawals.toLocaleString()}
                  </p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Current Balance</p>
                  <p className="text-lg text-[#10b981]">
                    ${withdrawal.currentBalance.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Withdrawal Details */}
            <div>
              <h4 className="text-[#0E274D] mb-3">Withdrawal Details</h4>
              <div className="space-y-3">
                <div className="p-4 bg-[#3b82f6]/5 border-l-4 border-[#3b82f6] rounded">
                  <p className="text-sm text-gray-600 mb-1">Requested Amount</p>
                  <p className="text-3xl text-[#0E274D]">
                    ${withdrawal.requestedAmount.toLocaleString()}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-2">Withdrawal Method</p>
                  {getMethodIcon()}
                </div>

                {withdrawal.walletAddress && (
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Wallet Address</p>
                    <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                      <code className="flex-1 text-sm font-mono truncate">
                        {withdrawal.walletAddress}
                      </code>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={handleCopyWallet}
                      >
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleVerifyAddress}
                      >
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Verify
                      </Button>
                    </div>
                  </div>
                )}

                {withdrawal.notes && (
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Additional Notes</p>
                    <div className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-700">{withdrawal.notes}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Action Panel */}
          <div className="space-y-6">
            {/* Approve Section */}
            <div className="border-2 border-[#10b981] rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 className="w-5 h-5 text-[#10b981]" />
                <h4 className="text-[#0E274D]">Approve & Disburse</h4>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="disbursedAmount">Disbursed Amount</Label>
                  <Input
                    id="disbursedAmount"
                    type="number"
                    value={disbursedAmount}
                    onChange={(e) => setDisbursedAmount(e.target.value)}
                    placeholder="Enter amount"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Adjust if fees applied
                  </p>
                </div>

                <div>
                  <Label htmlFor="paymentProof">Upload Payment Proof</Label>
                  <div className="mt-2">
                    <label
                      htmlFor="paymentProof"
                      className="border-2 border-dashed border-gray-300 rounded-lg p-4 flex flex-col items-center cursor-pointer hover:border-[#3b82f6] transition-colors"
                    >
                      <Upload className="w-6 h-6 text-gray-400 mb-2" />
                      <p className="text-sm text-gray-600">
                        {paymentProof ? paymentProof.name : "Click to upload"}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        .jpg, .png, .pdf
                      </p>
                    </label>
                    <input
                      id="paymentProof"
                      type="file"
                      accept=".jpg,.jpeg,.png,.pdf"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="adminNotes">Admin Notes (optional)</Label>
                  <Textarea
                    id="adminNotes"
                    value={adminNotes}
                    onChange={(e) => setAdminNotes(e.target.value)}
                    placeholder="Internal notes..."
                    className="min-h-[80px]"
                  />
                </div>

                <Button
                  onClick={handleApproveClick}
                  disabled={isProcessing}
                  className="w-full bg-[#10b981] hover:bg-[#10b981]/90 text-white"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Confirm Disbursement
                </Button>
              </div>
            </div>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-3 text-sm text-gray-500">OR</span>
              </div>
            </div>

            {/* Decline Section */}
            <div className="border-2 border-[#ef4444] rounded-lg p-4">
              <div className="flex items-center gap-2 mb-4">
                <XCircle className="w-5 h-5 text-[#ef4444]" />
                <h4 className="text-[#0E274D]">Decline Request</h4>
              </div>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="declineReason">Reason for Decline</Label>
                  <Select value={declineReason} onValueChange={setDeclineReason}>
                    <SelectTrigger id="declineReason">
                      <SelectValue placeholder="Select a reason" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="invalid-wallet">
                        Invalid wallet address
                      </SelectItem>
                      <SelectItem value="insufficient-balance">
                        Insufficient balance
                      </SelectItem>
                      <SelectItem value="duplicate">Duplicate request</SelectItem>
                      <SelectItem value="fraud">Fraud suspicion</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="declineMessage">Message to Affiliate</Label>
                  <Textarea
                    id="declineMessage"
                    value={declineMessage}
                    onChange={(e) => setDeclineMessage(e.target.value)}
                    placeholder="This will be sent to the affiliate..."
                    className="min-h-[80px]"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="notifyAffiliate"
                    checked={notifyAffiliate}
                    onCheckedChange={(checked) => setNotifyAffiliate(!!checked)}
                  />
                  <Label htmlFor="notifyAffiliate">Notify affiliate via email</Label>
                </div>

                <Button
                  onClick={handleDeclineClick}
                  disabled={isProcessing}
                  variant="outline"
                  className="w-full border-[#ef4444] text-[#ef4444] hover:bg-[#ef4444]/10"
                >
                  <XCircle className="w-4 h-4 mr-2" />
                  Decline Request
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Card Footer */}
        <div className="bg-gray-50 px-6 py-3 border-t border-gray-200 flex items-center justify-between">
          <Button variant="link" className="text-gray-600 p-0">
            Skip for Now
          </Button>
          <p className="text-sm text-gray-500">
            Request placed: {withdrawal.requestedDate}
          </p>
        </div>
      </div>

      {/* Approve Confirmation Modal */}
      <AlertDialog open={showApproveConfirm} onOpenChange={setShowApproveConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Disbursement</AlertDialogTitle>
            <AlertDialogDescription>
              Please review the withdrawal details before confirming:
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-3 py-4">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Affiliate:</span>
              <span className="text-sm">{withdrawal.affiliateName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Amount:</span>
              <span className="text-sm">${disbursedAmount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Method:</span>
              <span className="text-sm">{withdrawal.method}</span>
            </div>
            {withdrawal.walletAddress && (
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Wallet:</span>
                <code className="text-xs font-mono">{withdrawal.walletAddress}</code>
              </div>
            )}
            {paymentProof && (
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Proof:</span>
                <span className="text-sm">{paymentProof.name}</span>
              </div>
            )}
            <div className="bg-[#f59e0b]/10 border border-[#f59e0b] rounded p-3 mt-4">
              <p className="text-sm text-[#0E274D]">
                ⚠️ This action will update the affiliate's balance
              </p>
            </div>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isProcessing}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmApprove}
              disabled={isProcessing}
              className="bg-[#10b981] hover:bg-[#10b981]/90"
            >
              {isProcessing ? "Processing..." : "Confirm Disbursement"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Decline Confirmation Modal */}
      <AlertDialog open={showDeclineConfirm} onOpenChange={setShowDeclineConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm Decline</AlertDialogTitle>
            <AlertDialogDescription>
              You are about to decline this withdrawal request.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-3 py-4">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Affiliate:</span>
              <span className="text-sm">{withdrawal.affiliateName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Amount:</span>
              <span className="text-sm">${withdrawal.requestedAmount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Reason:</span>
              <span className="text-sm">{declineReason}</span>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-2">Message to affiliate:</p>
              <div className="bg-gray-50 rounded p-3">
                <p className="text-sm">{declineMessage}</p>
              </div>
            </div>
            {notifyAffiliate && (
              <div className="bg-[#3b82f6]/10 border border-[#3b82f6] rounded p-3 mt-4">
                <p className="text-sm text-[#0E274D]">
                  ℹ️ The affiliate will be notified via email
                </p>
              </div>
            )}
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isProcessing}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDecline}
              disabled={isProcessing}
              className="bg-[#ef4444] hover:bg-[#ef4444]/90"
            >
              {isProcessing ? "Processing..." : "Confirm Decline"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
