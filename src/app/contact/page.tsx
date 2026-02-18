import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { ContactForm } from "@/components/contact/ContactForm";
import { company } from "@/lib/data/company";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach Apoyoman for oil and gas workforce solutions. Business development office in Houston, TX.",
};

export default function ContactPage() {
  return (
    <>
      {/* Hero banner */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 hero-gradient relative overflow-hidden">
        <div className="absolute inset-0 grid-pattern" />
        <Container className="relative z-10">
          <div className="max-w-3xl">
            <div className="accent-line mb-6" />
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white tracking-tight">
              Get in Touch
            </h1>
            <p className="mt-4 text-lg md:text-xl text-steel-300 font-body font-light leading-relaxed">
              Ready to discuss workforce solutions for your Venezuela
              operations? We&apos;re here to help.
            </p>
          </div>
        </Container>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-steel-50 to-transparent" />
      </section>

      {/* Contact Content */}
      <section className="py-16 md:py-24 bg-steel-50">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Left: Info */}
            <div className="lg:col-span-2">
              <AnimateOnScroll animation="reveal-left">
                <h2 className="font-display text-2xl md:text-3xl text-navy-900 mb-4">
                  Let&apos;s Start a Conversation
                </h2>
                <p className="text-steel-500 font-body leading-relaxed mb-8">
                  Whether you&apos;re exploring workforce options for a new
                  Venezuela venture or looking to partner with a proven
                  execution team, we&apos;d like to hear from you.
                </p>

                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent-50 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-5 h-5 text-accent-600"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                        <circle cx="12" cy="9" r="2.5" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-body font-semibold text-navy-800 text-sm">
                        Business Development Office
                      </p>
                      <p className="text-steel-500 font-body text-sm mt-0.5">
                        Houston, TX, United States
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent-50 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-5 h-5 text-accent-600"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="M22 4l-10 8L2 4" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-body font-semibold text-navy-800 text-sm">
                        Email
                      </p>
                      <a
                        href={`mailto:${company.email}`}
                        className="text-accent-600 hover:text-accent-500 font-body text-sm transition-colors"
                      >
                        {company.email}
                      </a>
                    </div>
                  </div>

                  {/* Languages */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-accent-50 flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-5 h-5 text-accent-600"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <ellipse cx="12" cy="12" rx="5" ry="10" />
                        <path d="M2 12h20" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-body font-semibold text-navy-800 text-sm">
                        Languages
                      </p>
                      <p className="text-steel-500 font-body text-sm mt-0.5">
                        English &middot; Spanish
                      </p>
                    </div>
                  </div>
                </div>

                {/* Note */}
                <div className="mt-8 p-4 bg-steel-100 rounded-lg border border-steel-200">
                  <p className="text-xs text-steel-500 font-body leading-relaxed">
                    Business development inquiries are handled from our Houston
                    office. Operational discussions regarding workforce
                    deployment in Venezuela will be coordinated with our
                    in-country team.
                  </p>
                </div>
              </AnimateOnScroll>
            </div>

            {/* Right: Form */}
            <div className="lg:col-span-3">
              <AnimateOnScroll delay={200}>
                <div className="bg-white rounded-xl border border-steel-200 p-6 md:p-8">
                  <h3 className="font-display text-xl text-navy-900 mb-6">
                    Send Us a Message
                  </h3>
                  <ContactForm />
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
