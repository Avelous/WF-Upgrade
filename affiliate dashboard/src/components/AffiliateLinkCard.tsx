import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Copy, QrCode, Share2 } from "lucide-react";
import { toast } from "sonner";

interface AffiliateLinkCardProps {
  affiliateLink: string;
}

export function AffiliateLinkCard({ affiliateLink }: AffiliateLinkCardProps) {
  const [copied, setCopied] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(affiliateLink);
    setCopied(true);
    toast.success("Link copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = (platform: string) => {
    const encodedUrl = encodeURIComponent(affiliateLink);
    const text = encodeURIComponent("Check out these amazing AI trading bots!");
    
    const urls = {
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${text}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      whatsapp: `https://wa.me/?text=${text}%20${encodedUrl}`,
    };

    window.open(urls[platform as keyof typeof urls], "_blank", "width=600,height=400");
  };

  return (
    <>
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-[#0E274D] mb-4">Your Referral Link</h3>
        
        <div className="flex gap-2 mb-4">
          <Input
            value={affiliateLink}
            readOnly
            className="bg-[#EDF4F3] font-mono text-sm"
          />
          <Button
            onClick={handleCopy}
            className={`flex-shrink-0 ${
              copied ? "bg-[#10b981]" : "bg-[#3b82f6]"
            } hover:bg-[#3b82f6]/90 text-white transition-all`}
          >
            <Copy className="w-4 h-4 mr-2" />
            {copied ? "Copied!" : "Copy"}
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => setQrModalOpen(true)}
            variant="outline"
            size="sm"
            className="border-[#0E274D] text-[#0E274D]"
          >
            <QrCode className="w-4 h-4 mr-2" />
            QR Code
          </Button>

          <Button
            onClick={() => handleShare("facebook")}
            variant="outline"
            size="sm"
            className="border-[#3b82f6] text-[#3b82f6]"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Facebook
          </Button>

          <Button
            onClick={() => handleShare("twitter")}
            variant="outline"
            size="sm"
            className="border-[#3b82f6] text-[#3b82f6]"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Twitter
          </Button>

          <Button
            onClick={() => handleShare("linkedin")}
            variant="outline"
            size="sm"
            className="border-[#3b82f6] text-[#3b82f6]"
          >
            <Share2 className="w-4 h-4 mr-2" />
            LinkedIn
          </Button>

          <Button
            onClick={() => handleShare("whatsapp")}
            variant="outline"
            size="sm"
            className="border-[#10b981] text-[#10b981]"
          >
            <Share2 className="w-4 h-4 mr-2" />
            WhatsApp
          </Button>
        </div>
      </div>

      {/* QR Code Modal */}
      <Dialog open={qrModalOpen} onOpenChange={setQrModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>QR Code - Share Your Link</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center py-6">
            <div className="w-64 h-64 bg-white border-2 border-gray-200 rounded-lg flex items-center justify-center mb-4">
              {/* Placeholder for QR code */}
              <div className="text-center">
                <QrCode className="w-32 h-32 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500">QR Code Placeholder</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 text-center mb-4">
              Scan this QR code to access your referral link
            </p>
            <Button
              onClick={() => {
                toast.success("QR code downloaded!");
                setQrModalOpen(false);
              }}
              className="bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white"
            >
              Download QR Code
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
