import { Badge } from "@/components/ui/Badge";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { CaseStudy } from "@/types";

interface CaseStudyCardProps {
  study: CaseStudy;
  index: number;
}

export function CaseStudyCard({ study, index }: CaseStudyCardProps) {
  const isEven = index % 2 === 0;

  return (
    <AnimateOnScroll animation={isEven ? "reveal" : "reveal-left"}>
      <div className="bg-white rounded-xl border border-steel-200 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-5">
          {/* Sidebar */}
          <div
            className={`lg:col-span-2 p-6 md:p-8 bg-gradient-to-br from-navy-800 to-navy-950 relative ${
              !isEven ? "lg:order-2" : ""
            }`}
          >
            <div className="absolute inset-0 grid-pattern opacity-40" />
            <div className="relative z-10">
              <Badge text={study.timeline} variant="accent" />
              <h3 className="mt-4 font-display text-2xl md:text-3xl text-white">
                {study.projectName}
              </h3>
              <p className="mt-2 text-steel-300 font-body text-sm">
                {study.client}
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <p className="text-xs text-steel-400 uppercase tracking-widest font-body mb-1">
                    Partners
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {study.partners.map((partner) => (
                      <span
                        key={partner}
                        className="text-sm text-white font-body font-medium"
                      >
                        {partner}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs text-steel-400 uppercase tracking-widest font-body mb-1">
                    Location
                  </p>
                  <p className="text-sm text-steel-200 font-body">
                    {study.location}
                  </p>
                </div>

                <div className="flex gap-8">
                  <div>
                    <p className="text-xs text-steel-400 uppercase tracking-widest font-body mb-1">
                      Workers
                    </p>
                    <p className="font-mono text-2xl text-accent-400 font-bold">
                      {study.workerCount}
                    </p>
                  </div>
                  {study.capacity && (
                    <div>
                      <p className="text-xs text-steel-400 uppercase tracking-widest font-body mb-1">
                        Capacity
                      </p>
                      <p className="font-mono text-lg text-accent-400 font-semibold">
                        {study.capacity}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div
            className={`lg:col-span-3 p-6 md:p-8 ${
              !isEven ? "lg:order-1" : ""
            }`}
          >
            <h4 className="font-display text-xl text-navy-900 mb-3">
              Project Scope
            </h4>
            <p className="text-steel-500 font-body leading-relaxed mb-6">
              {study.scope}
            </p>

            <h4 className="font-display text-xl text-navy-900 mb-3">
              Key Deliverables
            </h4>
            <ul className="space-y-3">
              {study.keyDeliverables.map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <svg
                    className="w-5 h-5 text-accent-500 mt-0.5 flex-shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-steel-600 font-body text-sm leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </AnimateOnScroll>
  );
}
