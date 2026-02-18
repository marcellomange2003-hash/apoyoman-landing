import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className, hover = true }: CardProps) {
  return (
    <div
      className={cn(
        "bg-white rounded-xl border border-steel-200 p-6 md:p-8",
        hover &&
          "transition-all duration-300 hover:shadow-xl hover:shadow-navy-900/5 hover:border-accent-400/30 hover:-translate-y-1",
        className
      )}
    >
      {children}
    </div>
  );
}
