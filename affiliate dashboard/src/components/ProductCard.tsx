import { Check } from "lucide-react";
import { Button } from "./ui/button";

interface ProductCardProps {
  name: string;
  tagline: string;
  features: string[];
  price: number;
  originalPrice: number;
  gradientFrom: string;
  gradientTo: string;
  icon: React.ReactNode;
}

export function ProductCard({
  name,
  tagline,
  features,
  price,
  originalPrice,
  gradientFrom,
  gradientTo,
  icon,
}: ProductCardProps) {
  return (
    <div
      className="relative bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-opacity-100"
      style={{
        borderImage: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo}) 1`,
      }}
    >
      <div
        className="w-16 h-16 rounded-xl flex items-center justify-center mb-4"
        style={{
          background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
        }}
      >
        {icon}
      </div>

      <h3 className="text-[#0E274D] mb-2">{name}</h3>
      <p className="text-gray-600 mb-4">{tagline}</p>

      <ul className="space-y-2 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2">
            <Check className="w-5 h-5 text-[#10b981] flex-shrink-0 mt-0.5" />
            <span className="text-sm text-gray-700">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mb-4">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl text-[#0E274D]">${price}</span>
          <span className="text-gray-400 line-through">${originalPrice}</span>
        </div>
      </div>

      <Button className="w-full bg-[#3b82f6] hover:bg-[#3b82f6]/90 text-white">
        Add to Cart
      </Button>
    </div>
  );
}
