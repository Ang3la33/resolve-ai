interface StatCardProps {
    title: string;
    value: number;
    color: string;
  }
  
  function StatCard({ title, value, color }: StatCardProps) {
    return (
      <div className="bg-[#1A293B] border border-white/5 rounded-xl p-6">
  
        <h3 className="text-sm font-medium text-[#94A3B8]">
          {title}
        </h3>
  
        <p className={`mt-3 text-4xl font-bold ${color}`}>
          {value}
        </p>
  
      </div>
    );
  }
  
  export default StatCard;