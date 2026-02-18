import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export const metadata: Metadata = {
  title: "About Apoyoman",
  description:
    "Founded in 1989 during Venezuela's Apertura Petrolera, Apoyoman brings decades of oil & gas workforce expertise to international clients.",
};

const timeline = [
  {
    year: "1989",
    title: "Foundation",
    description:
      "Dovler Mangelli founds APOYOMAN ETT, C.A. in Venezuela to serve the emerging wave of international oil joint ventures during the Apertura Petrolera — the country's historic opening of its petroleum sector to foreign investment.",
  },
  {
    year: "1992",
    title: "Government Contracts",
    description:
      "Apoyoman secures workforce management contracts with OTAC (Oficina Técnica de Administración Cambiaria), providing staffing at all organizational levels for Venezuela's foreign exchange control administration.",
  },
  {
    year: "1996–2000",
    title: "Major IOC Partnerships",
    description:
      "The company expands rapidly, securing workforce contracts with Petrozuata (PDVSA/ConocoPhillips), Ameriven (ConocoPhillips/ChevronTexaco/PDVSA), and Sincor (TotalEnergies/PDVSA/Statoil) — the largest international oil joint ventures in Venezuela's history.",
  },
  {
    year: "2000–2007",
    title: "Peak Operations",
    description:
      "Apoyoman reaches peak operational scale, simultaneously managing over 1,000 workers across multiple Orinoco Belt mega-projects, PDVSA subsidiaries, and government contracts. Operations span Zulia, Falcón, Carabobo, Anzoátegui, and Monagas states.",
  },
  {
    year: "2007–2010",
    title: "Industry Transition",
    description:
      "Following the nationalization of international oil joint ventures, Apoyoman transitions its operations while maintaining service continuity for remaining PDVSA subsidiary contracts through 2010.",
  },
  {
    year: "Present",
    title: "Rebuilding & Expansion",
    description:
      "Under the leadership of Marcello Mangelli, Apoyoman is rebuilding its operational infrastructure and expanding its international business development presence from Houston, TX — positioning for renewed engagement as the Venezuelan energy sector evolves.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero banner */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <Container className="relative z-10">
          <div className="max-w-3xl">
            <div className="accent-line mb-6" />
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-tight">
              About Apoyoman
            </h1>
            <p className="mt-4 text-lg md:text-xl text-steel-300 font-body font-light leading-relaxed">
              A heritage of workforce excellence forged during Venezuela&apos;s
              most transformative era in oil and gas.
            </p>
          </div>
        </Container>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-steel-50 to-transparent" />
      </section>

      {/* Heritage Timeline */}
      <section className="py-16 md:py-24 bg-steel-50">
        <Container>
          <AnimateOnScroll>
            <div className="max-w-3xl mx-auto mb-12 md:mb-16 text-center">
              <div className="accent-line mx-auto mb-6" />
              <h2 className="font-display text-3xl md:text-4xl text-navy-900">
                Our Heritage
              </h2>
              <p className="mt-4 text-lg text-steel-500 font-body leading-relaxed">
                Over two decades of building, scaling, and managing workforces
                for some of the most demanding energy projects on the continent.
              </p>
            </div>
          </AnimateOnScroll>

          {/* Timeline */}
          <div className="relative max-w-4xl mx-auto">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-steel-200 md:-translate-x-px" />

            <div className="space-y-8 md:space-y-12">
              {timeline.map((item, i) => (
                <AnimateOnScroll key={i} delay={i * 100}>
                  <div
                    className={`relative flex flex-col md:flex-row ${
                      i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                  >
                    {/* Dot */}
                    <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-accent-400 border-4 border-steel-50 -translate-x-1.5 md:-translate-x-1.5 mt-2 z-10" />

                    {/* Content */}
                    <div
                      className={`ml-12 md:ml-0 md:w-1/2 ${
                        i % 2 === 0 ? "md:pr-12" : "md:pl-12"
                      }`}
                    >
                      <div className="bg-white rounded-xl border border-steel-200 p-5 md:p-6">
                        <div className="font-mono text-sm text-accent-600 font-semibold mb-1">
                          {item.year}
                        </div>
                        <h3 className="font-display text-lg md:text-xl text-navy-900 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-steel-500 font-body text-sm leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </AnimateOnScroll>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Leadership */}
      <section className="py-16 md:py-24 bg-white">
        <Container>
          <AnimateOnScroll>
            <div className="max-w-3xl mx-auto mb-12 md:mb-16 text-center">
              <div className="accent-line mx-auto mb-6" />
              <h2 className="font-display text-3xl md:text-4xl text-navy-900">
                Leadership
              </h2>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
            <AnimateOnScroll delay={0}>
              <Card className="h-full">
                <div className="w-16 h-16 rounded-xl bg-navy-100 flex items-center justify-center mb-5">
                  <span className="font-display text-2xl text-navy-700">
                    DM
                  </span>
                </div>
                <h3 className="font-display text-xl md:text-2xl text-navy-900">
                  Dovler Mangelli
                </h3>
                <p className="text-accent-600 font-body font-medium text-sm mb-3">
                  Founder
                </p>
                <p className="text-steel-500 font-body leading-relaxed text-sm">
                  Established Apoyoman in 1989 to serve the emerging
                  international oil joint ventures in Venezuela. Built the
                  company from the ground up through the Apertura Petrolera era,
                  developing deep expertise in Venezuelan labor markets, oil
                  sector workforce management, and multi-national operational
                  compliance across the country&apos;s major producing regions.
                </p>
              </Card>
            </AnimateOnScroll>

            <AnimateOnScroll delay={150}>
              <Card className="h-full">
                <div className="w-16 h-16 rounded-xl bg-navy-100 flex items-center justify-center mb-5">
                  <span className="font-display text-2xl text-navy-700">
                    MM
                  </span>
                </div>
                <h3 className="font-display text-xl md:text-2xl text-navy-900">
                  Marcello Mangelli
                </h3>
                <p className="text-accent-600 font-body font-medium text-sm mb-3">
                  Business Development
                </p>
                <p className="text-steel-500 font-body leading-relaxed text-sm">
                  Leading Apoyoman&apos;s international expansion and
                  infrastructure rebuild from Houston, TX. Focused on
                  reconnecting with international oil company partners and
                  positioning the company for new energy sector opportunities as
                  conditions in Venezuela evolve.
                </p>
              </Card>
            </AnimateOnScroll>
          </div>
        </Container>
      </section>

      {/* Dual Presence */}
      <section className="py-16 md:py-24 bg-steel-50">
        <Container>
          <AnimateOnScroll>
            <div className="max-w-3xl mx-auto mb-12 md:mb-16 text-center">
              <div className="accent-line mx-auto mb-6" />
              <h2 className="font-display text-3xl md:text-4xl text-navy-900">
                Dual Presence
              </h2>
              <p className="mt-4 text-lg text-steel-500 font-body">
                Strategic positioning across two markets.
              </p>
            </div>
          </AnimateOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
            <AnimateOnScroll delay={0}>
              <Card className="h-full border-t-4 border-t-accent-400">
                <div className="flex items-center gap-3 mb-4">
                  <svg
                    className="w-6 h-6 text-accent-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M3 21h18M3 7v14M21 7v14M6 21V10h4v11M14 21V10h4v11M10 7l2-4 2 4" />
                  </svg>
                  <h3 className="font-display text-xl text-navy-900">
                    Houston, TX
                  </h3>
                </div>
                <p className="text-accent-600 font-body font-medium text-sm mb-3">
                  Business Development
                </p>
                <ul className="space-y-2">
                  {[
                    "Client relationship management",
                    "Proposal development and scoping",
                    "International compliance coordination",
                    "Industry networking and market intelligence",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="text-steel-500 font-body text-sm flex items-start gap-2"
                    >
                      <span className="text-accent-400 mt-1">&#8226;</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </AnimateOnScroll>

            <AnimateOnScroll delay={150}>
              <Card className="h-full border-t-4 border-t-navy-400">
                <div className="flex items-center gap-3 mb-4">
                  <svg
                    className="w-6 h-6 text-navy-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" />
                    <path d="M12 22V12M12 12L2 7M12 12l10-5" />
                  </svg>
                  <h3 className="font-display text-xl text-navy-900">
                    Venezuela
                  </h3>
                </div>
                <p className="text-navy-500 font-body font-medium text-sm mb-3">
                  Operational Execution
                </p>
                <ul className="space-y-2">
                  {[
                    "Workforce recruitment and deployment",
                    "Payroll processing and tax compliance",
                    "Field operations and logistics",
                    "Regulatory compliance (LOPCYMAT, IVSS, INCES)",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="text-steel-500 font-body text-sm flex items-start gap-2"
                    >
                      <span className="text-navy-400 mt-1">&#8226;</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </AnimateOnScroll>
          </div>
        </Container>
      </section>

      {/* Current Status */}
      <section className="py-16 md:py-20 bg-white">
        <Container>
          <AnimateOnScroll>
            <div className="max-w-3xl mx-auto text-center">
              <div className="accent-line mx-auto mb-6" />
              <h2 className="font-display text-3xl md:text-4xl text-navy-900 mb-4">
                Looking Forward
              </h2>
              <p className="text-steel-500 font-body text-lg leading-relaxed">
                Apoyoman is currently rebuilding its operational infrastructure
                following a period of industry disruption in Venezuela. We are
                leveraging our deep institutional knowledge, client
                relationships, and on-the-ground expertise to position for
                renewed engagement as the Venezuelan energy sector evolves and
                international investment conditions improve.
              </p>
              <div className="mt-8">
                <a
                  href="/contact"
                  className="inline-flex items-center text-accent-600 font-body font-semibold hover:text-accent-500 transition-colors"
                >
                  Connect with us to learn more
                  <svg
                    className="w-5 h-5 ml-2"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </AnimateOnScroll>
        </Container>
      </section>
    </>
  );
}
