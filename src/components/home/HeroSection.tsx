import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { StatCard } from "@/components/ui/StatCard";
import { Badge } from "@/components/ui/Badge";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center hero-gradient overflow-hidden">
      {/* Grid pattern overlay */}
      <div className="absolute inset-0 grid-pattern" />

      {/* Decorative accent line - architectural */}
      <div className="absolute left-0 top-1/4 w-1 h-32 bg-gradient-to-b from-accent-400/60 to-transparent hidden lg:block" />
      <div className="absolute right-0 bottom-1/3 w-1 h-24 bg-gradient-to-t from-accent-400/40 to-transparent hidden lg:block" />

      <Container className="relative z-10 pt-28 pb-20 md:pt-32 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content */}
          <div>
            <Badge text="Trusted Since 1989" variant="accent" />

            <h1 className="mt-6 font-display text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.1] tracking-tight">
              Proven Workforce Execution for Venezuela Oil Operations
            </h1>

            <p className="mt-6 text-lg md:text-xl text-steel-300 font-body font-light leading-relaxed max-w-xl">
              Born during Venezuela&apos;s Apertura Petrolera, Apoyoman has
              deployed and managed thousands of workers across the
              country&apos;s largest international oil joint ventures.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button href="/experience" variant="primary" size="lg">
                View Our Experience
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Contact Us
              </Button>
            </div>
          </div>

          {/* Right: Stats */}
          <div className="lg:pl-8">
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-8 lg:gap-10">
              <StatCard value="20+" label="Years of Experience" delay={0} />
              <StatCard value="1,000+" label="Workers Deployed at Peak" delay={150} />
              <StatCard value="5+" label="Major IOC Clients" delay={300} />
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-steel-50 to-transparent" />
    </section>
  );
}
