import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { CaseStudyCard } from "@/components/experience/CaseStudyCard";
import { caseStudies } from "@/lib/data/case-studies";

export const metadata: Metadata = {
  title: "Experience & Case Studies",
  description:
    "Detailed case studies from 20+ years of workforce management across Venezuela's major oil projects including Petrozuata, Ameriven, Sincor, and more.",
};

export default function ExperiencePage() {
  return (
    <>
      {/* Hero banner */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <Container className="relative z-10">
          <div className="max-w-3xl">
            <div className="accent-line mb-6" />
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-tight">
              Our Experience
            </h1>
            <p className="mt-4 text-lg md:text-xl text-steel-300 font-body font-light leading-relaxed">
              From the earliest days of Venezuela&apos;s Apertura Petrolera
              through two decades of continuous operations, Apoyoman has been
              the workforce execution partner for the country&apos;s most
              significant international oil projects.
            </p>
          </div>
        </Container>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-steel-50 to-transparent" />
      </section>

      {/* Timeline overview */}
      <section className="py-12 bg-steel-50">
        <Container>
          <AnimateOnScroll>
            <div className="flex flex-wrap justify-center gap-6 md:gap-12">
              {[
                { year: "1989", event: "Company Founded" },
                { year: "1996", event: "Petrozuata Begins" },
                { year: "2000", event: "Sincor / Ameriven" },
                { year: "2007", event: "Peak Operations" },
                { year: "2010", event: "Transition Period" },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="font-mono text-2xl md:text-3xl font-bold text-accent-500">
                    {item.year}
                  </div>
                  <div className="text-xs text-steel-500 font-body uppercase tracking-wider mt-1">
                    {item.event}
                  </div>
                </div>
              ))}
            </div>
          </AnimateOnScroll>
        </Container>
      </section>

      {/* Case Studies */}
      <section className="py-16 md:py-24 bg-steel-50">
        <Container>
          <div className="space-y-8 md:space-y-12">
            {caseStudies.map((study, i) => (
              <CaseStudyCard key={study.id} study={study} index={i} />
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-navy-900 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <Container className="relative z-10">
          <AnimateOnScroll>
            <div className="text-center">
              <h2 className="font-display text-3xl md:text-4xl text-white">
                Interested in Working with Us?
              </h2>
              <p className="mt-3 text-steel-300 font-body text-lg">
                Let&apos;s discuss how our experience can support your
                Venezuela operations.
              </p>
              <div className="mt-8">
                <Button href="/contact" variant="primary" size="lg">
                  Get in Touch
                </Button>
              </div>
            </div>
          </AnimateOnScroll>
        </Container>
      </section>
    </>
  );
}
