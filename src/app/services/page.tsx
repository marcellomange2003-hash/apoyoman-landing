import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { ServiceCard } from "@/components/services/ServiceCard";
import { services } from "@/lib/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Comprehensive workforce solutions for the oil and gas sector: recruitment, payroll compliance, logistics, and expatriate services coordination.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Hero banner */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <Container className="relative z-10">
          <div className="max-w-3xl">
            <div className="accent-line mb-6" />
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-tight">
              Our Services
            </h1>
            <p className="mt-4 text-lg md:text-xl text-steel-300 font-body font-light leading-relaxed">
              Comprehensive workforce solutions built on decades of operational
              experience in Venezuela&apos;s oil and gas sector.
            </p>
          </div>
        </Container>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-steel-50 to-transparent" />
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-steel-50">
        <Container>
          <SectionHeading
            title="What We Deliver"
            subtitle="End-to-end workforce management for international oil operations in Venezuela."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>

          {/* Disclosure */}
          <AnimateOnScroll>
            <div className="mt-12 md:mt-16 bg-accent-50 border-l-4 border-accent-400 rounded-r-lg p-6 md:p-8">
              <div className="flex items-start gap-4">
                <svg
                  className="w-6 h-6 text-accent-600 flex-shrink-0 mt-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 16v-4M12 8h.01" />
                </svg>
                <div>
                  <h4 className="font-body font-semibold text-navy-900 mb-1">
                    Operational Disclosure
                  </h4>
                  <p className="text-steel-600 font-body text-sm leading-relaxed">
                    All operational services — including recruitment, payroll
                    processing, and field logistics — are executed through
                    Venezuela-based entities in full compliance with local
                    labor regulations. Apoyoman&apos;s Houston, TX office
                    coordinates international business development, client
                    relationships, and proposal management.
                  </p>
                </div>
              </div>
            </div>
          </AnimateOnScroll>
        </Container>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-navy-900 relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <Container className="relative z-10">
          <AnimateOnScroll>
            <div className="text-center">
              <h2 className="font-display text-3xl md:text-4xl text-white">
                Need Workforce Solutions for Venezuela?
              </h2>
              <p className="mt-3 text-steel-300 font-body text-lg">
                We&apos;re ready to scope your requirements and deliver a
                tailored workforce plan.
              </p>
              <div className="mt-8">
                <Button href="/contact" variant="primary" size="lg">
                  Start the Conversation
                </Button>
              </div>
            </div>
          </AnimateOnScroll>
        </Container>
      </section>
    </>
  );
}
