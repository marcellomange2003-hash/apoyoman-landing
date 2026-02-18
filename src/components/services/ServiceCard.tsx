import { Card } from "@/components/ui/Card";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { Service } from "@/types";

const iconMap: Record<string, React.ReactNode> = {
  recruitment: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="20" cy="14" r="6" />
      <path d="M8 34c0-6.627 5.373-12 12-12s12 5.373 12 12" />
      <path d="M28 10l4 4-4 4" />
      <path d="M32 14H26" />
    </svg>
  ),
  compliance: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="6" y="6" width="28" height="28" rx="4" />
      <path d="M6 16h28" />
      <path d="M14 6v10" />
      <path d="M15 24l3 3 7-7" />
    </svg>
  ),
  logistics: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="4" y="18" width="20" height="14" rx="2" />
      <path d="M24 24h8l4 4v4h-12" />
      <circle cx="12" cy="34" r="3" />
      <circle cx="30" cy="34" r="3" />
      <path d="M15 34h12" />
      <path d="M4 34h5" />
    </svg>
  ),
  expatriate: (
    <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="20" cy="20" r="14" />
      <ellipse cx="20" cy="20" rx="7" ry="14" />
      <path d="M6 20h28" />
      <path d="M8 12h24" />
      <path d="M8 28h24" />
    </svg>
  ),
};

interface ServiceCardProps {
  service: Service;
  index: number;
}

export function ServiceCard({ service, index }: ServiceCardProps) {
  return (
    <AnimateOnScroll delay={index * 150}>
      <Card className="h-full">
        <div className="text-accent-500 mb-5">
          {iconMap[service.icon]}
        </div>
        <h3 className="font-display text-xl md:text-2xl text-navy-900 mb-3">
          {service.title}
        </h3>
        <p className="text-steel-500 font-body leading-relaxed mb-5">
          {service.description}
        </p>
        <ul className="space-y-2.5">
          {service.details.map((detail, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <svg
                className="w-4 h-4 text-accent-500 mt-0.5 flex-shrink-0"
                viewBox="0 0 16 16"
                fill="currentColor"
              >
                <path d="M8 1.5a6.5 6.5 0 100 13 6.5 6.5 0 000-13zM0 8a8 8 0 1116 0A8 8 0 010 8z" />
                <path d="M11.78 5.22a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06 0L4.22 8.28a.75.75 0 011.06-1.06l1.72 1.72 3.72-3.72a.75.75 0 011.06 0z" />
              </svg>
              <span className="text-sm text-steel-600 font-body">
                {detail}
              </span>
            </li>
          ))}
        </ul>
      </Card>
    </AnimateOnScroll>
  );
}
