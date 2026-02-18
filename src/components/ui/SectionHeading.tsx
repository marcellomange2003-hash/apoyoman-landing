import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  alignment?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  title,
  subtitle,
  alignment = "center",
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        alignment === "center" && "text-center"
      )}
    >
      <div
        className={cn(
          "accent-line mb-6",
          alignment === "center" && "mx-auto"
        )}
      />
      <h2
        className={cn(
          "font-display text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-balance",
          light ? "text-white" : "text-navy-900"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-4 text-lg md:text-xl max-w-3xl leading-relaxed",
            alignment === "center" && "mx-auto",
            light ? "text-steel-300" : "text-steel-500"
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
