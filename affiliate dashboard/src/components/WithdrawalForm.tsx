import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Checkbox } from "./ui/checkbox";
import { AlertCircle, Wallet } from "lucide-react";
import { toast } from "sonner";

interface WithdrawalFormProps {
  availableBalance: number;
  minimumWithdrawal: number;
  onSubmit: (data: { method: string; address: string; amount: number }) => void;
}

export function WithdrawalForm({
  availableBalance,
  minimumWithdrawal,
  onSubmit,
}: WithdrawalFormProps) {
  const [method, setMethod] = useState("usdt-trc20");
  const [address, setAddress] = useState("");
  const [amount, setAmount] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleMaxClick = () => {
    setAmount(availableBalance.toString());
  };

  const handlePaste = async () => {
    const text = await navigator.clipboard.readText();
    setAddress(text);
    toast.success("Address pasted!");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const withdrawAmount = parseFloat(amount);

    if (!address) {
      toast.error("Please enter your wallet address");
      return;
    }

    if (!withdrawAmount || withdrawAmount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    if (withdrawAmount < minimumWithdrawal) {
      toast.error(`Minimum withdrawal is $${minimumWithdrawal}`);
      return;
    }

    if (withdrawAmount > availableBalance) {
      toast.error("Insufficient balance");
      return;
    }

    if (!confirmed) {
      toast.error("Please confirm your wallet address");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      onSubmit({ method, address, amount: withdrawAmount });
      setIsSubmitting(false);
      setAddress("");
      setAmount("");
      setConfirmed(false);
      toast.success("Withdrawal request submitted successfully!");
    }, 1500);
  };

  const canWithdraw = availableBalance >= minimumWithdrawal;

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <h3 className="text-[#0E274D] mb-4">Request Withdrawal</h3>

      {/* Minimum notice */}
      <div className="bg-[#f59e0b]/10 border border-[#f59e0b] rounded-lg p-3 flex gap-2 mb-4">
        <AlertCircle className="w-5 h-5 text-[#f59e0b] flex-shrink-0 mt-0.5" />
        <p className="text-sm text-gray-700">
          Minimum withdrawal: <strong>${minimumWithdrawal}</strong>
        </p>
      </div>

      {/* Available Balance */}
      <div className="bg-[#EDF4F3] rounded-lg p-4 mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Wallet className="w-5 h-5 text-[#3b82f6]" />
          <span className="text-sm text-gray-600">Available Balance</span>
        </div>
        <div className="text-3xl text-[#3b82f6]">${availableBalance.toFixed(2)}</div>
      </div>

      {canWithdraw ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Withdrawal Method */}
          <div>
            <Label className="mb-3 block">Withdrawal Method</Label>
            <RadioGroup value={method} onValueChange={setMethod}>
              <div className="flex items-center space-x-2 border border-gray-200 rounded-lg p-3">
                <RadioGroupItem value="usdt-trc20" id="usdt" />
                <Label htmlFor="usdt" className="flex-1 cursor-pointer">
                  USDT (TRC20)
                </Label>
              </div>
              <div className="flex items-center space-x-2 border border-gray-200 rounded-lg p-3 opacity-50">
                <RadioGroupItem value="other" id="other" disabled />
                <Label htmlFor="other" className="flex-1">
                  More methods coming soon
                </Label>
              </div>
            </RadioGroup>
          </div>

          {/* Wallet Address */}
          <div>
            <Label htmlFor="address">Wallet Address (TRC20)</Label>
            <div className="flex gap-2 mt-1">
              <Input
                id="address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter your USDT TRC20 address"
                className="font-mono text-sm"
              />
              <Button
                type="button"
                onClick={handlePaste}
                variant="outline"
                className="flex-shrink-0"
              >
                Paste
              </Button>
            </div>
          </div>

          {/* Amount */}
          <div>
            <Label htmlFor="amount">Amount (USD)</Label>
            <div className="flex gap-2 mt-1">
              <Input
                id="amount"
                type="number"
                step="0.01"
                min={minimumWithdrawal}
                max={availableBalance}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
              />
              <Button
                type="button"
                onClick={handleMaxClick}
                variant="outline"
                className="flex-shrink-0"
              >
                Max
              </Button>
            </div>
          </div>

          {/* Confirmation */}
          <div className="flex items-start gap-2">
            <Checkbox
              id="confirm"
              checked={confirmed}
              onCheckedChange={(checked) => setConfirmed(checked as boolean)}
            />
            <Label htmlFor="confirm" className="cursor-pointer text-sm">
              I confirm that my wallet address is correct. Funds sent to wrong addresses cannot
              be recovered.
            </Label>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
          >
            {isSubmitting ? "Processing..." : "Request Withdrawal"}
          </Button>
        </form>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-600 mb-4">
            You need at least ${minimumWithdrawal} to request a withdrawal
          </p>
          <p className="text-sm text-gray-500">
            Current balance: ${availableBalance.toFixed(2)}
          </p>
        </div>
      )}
    </div>
  );
}
