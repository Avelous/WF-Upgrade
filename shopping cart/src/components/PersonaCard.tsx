interface PersonaCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  iconBg: string;
}

export function PersonaCard({ icon, title, description, iconBg }: PersonaCardProps) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto"
        style={{ background: iconBg }}
      >
        <div className="text-white">{icon}</div>
      </div>
      <h4 className="text-[#0E274D] text-center mb-3">{title}</h4>
      <p className="text-gray-600 text-center text-sm">{description}</p>
    </div>
  );
}
