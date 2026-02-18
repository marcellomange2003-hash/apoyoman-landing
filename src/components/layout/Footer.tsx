import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { navLinks } from "@/lib/data/navigation";
import { company } from "@/lib/data/company";

export function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-navy-800/50">
      <Container className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-lg bg-accent-400 flex items-center justify-center font-display text-navy-950 text-lg font-bold">
                A
              </div>
              <span className="font-body text-lg text-white tracking-[0.2em] font-semibold">
                APOYOMAN
              </span>
            </Link>
            <p className="text-sm text-steel-400 font-body leading-relaxed max-w-xs">
              {company.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-body font-semibold text-steel-300 uppercase tracking-widest mb-4">
              Navigation
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-steel-400 hover:text-accent-400 transition-colors text-sm font-body"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-body font-semibold text-steel-300 uppercase tracking-widest mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-steel-400 font-body">
              <li>Business Development</li>
              <li>Houston, TX</li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="hover:text-accent-400 transition-colors"
                >
                  {company.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-body font-semibold text-steel-300 uppercase tracking-widest mb-4">
              Services
            </h3>
            <ul className="space-y-3 text-sm text-steel-400 font-body">
              <li>Recruitment & Deployment</li>
              <li>Payroll & Compliance</li>
              <li>Logistics & Field Support</li>
              <li>Expatriate Services</li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 pt-8 border-t border-navy-800/50">
          <p className="text-xs text-steel-500 font-body leading-relaxed max-w-4xl">
            {company.disclaimer}
          </p>
        </div>

        {/* Copyright */}
        <div className="mt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-xs text-steel-600 font-body">
            &copy; {new Date().getFullYear()} {company.legalName}. All rights
            reserved.
          </p>
          <div className="flex gap-6 text-xs text-steel-600 font-body">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
