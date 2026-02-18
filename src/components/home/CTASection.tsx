import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export function CTASection() {
  return (
    <section className="relative py-20 md:py-28 bg-navy-900 overflow-hidden">
      {/* Atmospheric background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-400/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-accent-400/3 rounded-full blur-3xl" />
      </div>

      <Container className="relative z-10">
        <AnimateOnScroll>
          <div className="text-center max-w-3xl mx-auto">
            <div className="accent-line mx-auto mb-6" />
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl text-white tracking-tight">
              Ready to Discuss Your Workforce Needs?
            </h2>
            <p className="mt-4 text-lg md:text-xl text-steel-300 font-body font-light leading-relaxed">
              Let us bring decades of oil and gas staffing expertise to your
              next Venezuela operation.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" variant="primary" size="lg">
                Get in Touch
              </Button>
              <Button href="/services" variant="outline" size="lg">
                Explore Services
              </Button>
            </div>
          </div>
        </AnimateOnScroll>
      </Container>
    </section>
  );
}
