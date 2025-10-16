import { Play } from "lucide-react";

interface VideoTestimonialProps {
  thumbnailUrl: string;
  userName: string;
  quote: string;
}

export function VideoTestimonial({ thumbnailUrl, userName, quote }: VideoTestimonialProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="relative group cursor-pointer">
        <img
          src={thumbnailUrl}
          alt={userName}
          className="w-full h-48 object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <Play className="w-6 h-6 text-[#3b82f6] ml-1" fill="currentColor" />
          </div>
        </div>
      </div>
      <div className="p-6">
        <p className="text-[#0E274D] mb-2">{userName}</p>
        <p className="text-gray-600 italic">"{quote}"</p>
      </div>
    </div>
  );
}
