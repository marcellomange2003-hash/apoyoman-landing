import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center hero-gradient relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern" />
      <Container className="relative z-10">
        <div className="text-center max-w-xl mx-auto">
          <div className="font-mono text-8xl md:text-9xl font-bold text-accent-400/20 mb-4">
            404
          </div>
          <h1 className="font-display text-3xl md:text-4xl text-white mb-4">
            Page Not Found
          </h1>
          <p className="text-steel-300 font-body text-lg mb-8">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved.
          </p>
          <Button href="/" variant="primary" size="lg">
            Return Home
          </Button>
        </div>
      </Container>
    </section>
  );
}
