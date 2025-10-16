import { Download, FileImage, Mail, MessageSquare, Video, Star } from "lucide-react";
import { toast } from "sonner";

export function PromotionalResources() {
  const resources = [
    {
      icon: <FileImage className="w-5 h-5" />,
      title: "Banner Images",
      description: "1200x628px",
      color: "#3b82f6",
    },
    {
      icon: <Mail className="w-5 h-5" />,
      title: "Email Templates",
      description: "Ready to send",
      color: "#8b5cf6",
    },
    {
      icon: <MessageSquare className="w-5 h-5" />,
      title: "Social Media Copy",
      description: "Pre-written posts",
      color: "#10b981",
    },
    {
      icon: <Video className="w-5 h-5" />,
      title: "Product Videos",
      description: "MP4 format",
      color: "#f59e0b",
    },
    {
      icon: <Star className="w-5 h-5" />,
      title: "Success Stories",
      description: "Testimonials",
      color: "#ef4444",
    },
  ];

  const handleDownload = (title: string) => {
    toast.success(`Downloading ${title}...`);
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
      <h3 className="text-[#0E274D] mb-4">Marketing Resources</h3>
      <div className="space-y-2">
        {resources.map((resource, index) => (
          <button
            key={index}
            onClick={() => handleDownload(resource.title)}
            className="w-full flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:border-[#3b82f6] hover:bg-[#3b82f6]/5 transition-all group"
          >
            <div
              className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: `${resource.color}20` }}
            >
              <div style={{ color: resource.color }}>{resource.icon}</div>
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm text-[#0E274D]">{resource.title}</p>
              <p className="text-xs text-gray-500">{resource.description}</p>
            </div>
            <Download className="w-4 h-4 text-gray-400 group-hover:text-[#3b82f6] transition-colors" />
          </button>
        ))}
      </div>
    </div>
  );
}
