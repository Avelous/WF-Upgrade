interface BenefitCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  iconColor: string;
}

export function BenefitCard({ icon, title, description, iconColor }: BenefitCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div
        className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
        style={{ backgroundColor: `${iconColor}20` }}
      >
        <div style={{ color: iconColor }}>{icon}</div>
      </div>
      <h3 className="text-[#0E274D] mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}
