import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { featuredCaseStudies } from "@/lib/data/case-studies";

export function CaseStudyPreview() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <Container>
        <SectionHeading
          title="Proven Experience Across Major Projects"
          subtitle="A portfolio of workforce execution for Venezuela's largest international oil joint ventures."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {featuredCaseStudies.map((study, i) => (
            <AnimateOnScroll key={study.id} delay={i * 150}>
              <Link
                href="/experience"
                className="group block h-full"
              >
                <div className="h-full rounded-xl border border-steel-200 overflow-hidden transition-all duration-300 group-hover:shadow-xl group-hover:shadow-navy-900/5 group-hover:border-accent-400/30 group-hover:-translate-y-1">
                  {/* Color header */}
                  <div className="h-48 bg-gradient-to-br from-navy-800 to-navy-950 relative overflow-hidden">
                    <div className="absolute inset-0 grid-pattern opacity-50" />
                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-400 to-accent-500" />
                    <div className="relative z-10 p-6 flex flex-col justify-end h-full">
                      <p className="text-accent-400 font-mono text-sm mb-1">
                        {study.timeline}
                      </p>
                      <h3 className="font-display text-2xl text-white">
                        {study.projectName}
                      </h3>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 bg-white">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {study.partners.map((partner) => (
                        <Badge key={partner} text={partner} variant="steel" />
                      ))}
                    </div>
                    <p className="text-sm text-steel-500 font-body leading-relaxed line-clamp-3">
                      {study.scope}
                    </p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-mono text-accent-600 font-semibold text-sm">
                        {study.workerCount} workers
                      </span>
                      <span className="text-sm text-accent-500 font-medium group-hover:translate-x-1 transition-transform duration-200">
                        Learn more &rarr;
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </AnimateOnScroll>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button href="/experience" variant="secondary" size="md">
            View All Case Studies
          </Button>
        </div>
      </Container>
    </section>
  );
}
