import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

const props = [
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="4" y="8" width="24" height="20" rx="2" />
        <path d="M4 14h24" />
        <path d="M12 4v4M20 4v4" />
        <path d="M10 20l4 4 8-8" />
      </svg>
    ),
    title: "Operational Track Record",
    description:
      "Over two decades managing large-scale workforce programs for Petrozuata, Ameriven, Sincor, and PDVSA subsidiaries across Venezuela's oil belt.",
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M16 4v4M16 24v4M28 16h-4M8 16H4" />
        <circle cx="16" cy="16" r="8" />
        <path d="M12 16l2.5 2.5L20 13" />
      </svg>
    ),
    title: "Regulatory Expertise",
    description:
      "Deep knowledge of Venezuelan labor law (LOT/LOTTT), LOPCYMAT safety compliance, IVSS social security, and collective bargaining administration.",
  },
  {
    icon: (
      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="16" cy="16" r="12" />
        <ellipse cx="16" cy="16" rx="6" ry="12" />
        <path d="M4 16h24" />
        <path d="M6 10h20M6 22h20" />
      </svg>
    ),
    title: "International Client Experience",
    description:
      "Proven partnerships with ConocoPhillips, TotalEnergies, Statoil/Equinor, and ChevronTexaco — managing multi-national HSE and operational standards.",
  },
];

export function ValueProps() {
  return (
    <section className="py-20 md:py-28 bg-steel-50">
      <Container>
        <SectionHeading
          title="Why Apoyoman"
          subtitle="Decades of operational capability in one of the world's most demanding energy markets."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {props.map((prop, i) => (
            <AnimateOnScroll key={i} delay={i * 150}>
              <Card className="h-full">
                <div className="text-accent-500 mb-5">{prop.icon}</div>
                <h3 className="font-display text-xl md:text-2xl text-navy-900 mb-3">
                  {prop.title}
                </h3>
                <p className="text-steel-500 font-body leading-relaxed">
                  {prop.description}
                </p>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
