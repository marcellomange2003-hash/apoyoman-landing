interface StatCardProps {
  value: string;
  label: string;
  delay?: number;
}

export function StatCard({ value, label, delay = 0 }: StatCardProps) {
  return (
    <div
      className="text-center md:text-left"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="font-mono text-4xl md:text-5xl lg:text-6xl font-bold text-accent-400 tabular-nums tracking-tight">
        {value}
      </div>
      <div className="mt-2 text-sm md:text-base text-steel-300 font-body uppercase tracking-widest">
        {label}
      </div>
    </div>
  );
}
