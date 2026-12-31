import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number;
  color: string;
  icon: LucideIcon;
}

function StatCard({
  title,
  value,
  color,
  icon: Icon,
}: StatCardProps) {
  return (
    <div className="bg-[#1A293B] border border-white/5 rounded-xl p-6">

      <div className="flex items-center justify-between gap-3">

        <h3 className="text-sm font-medium text-[#94A3B8]">
          {title}
        </h3>

        <div className={`bg-white/5 rounded-lg p-3 ${color}`}>
          <Icon size={22} aria-hidden="true" />
        </div>

      </div>

      <p className={`mt-3 text-4xl font-bold ${color}`}>
        {value}
      </p>

    </div>
  );
}

export default StatCard;