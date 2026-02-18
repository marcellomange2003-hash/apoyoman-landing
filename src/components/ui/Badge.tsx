import { cn } from "@/lib/utils";

interface BadgeProps {
  text: string;
  variant?: "accent" | "navy" | "steel";
}

const variants = {
  accent: "bg-accent-50 text-accent-700 border-accent-200",
  navy: "bg-navy-50 text-navy-700 border-navy-200",
  steel: "bg-steel-50 text-steel-600 border-steel-200",
};

export function Badge({ text, variant = "accent" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-sm font-medium font-body border",
        variants[variant]
      )}
    >
      {text}
    </span>
  );
}
