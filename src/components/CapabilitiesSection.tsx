import { ArrowRight } from 'lucide-react';
import { CAPABILITIES } from '../data/agencyData';

interface CapabilitiesSectionProps {
  onStartProject: () => void;
}

export function CapabilitiesSection({ onStartProject }: CapabilitiesSectionProps) {
  return (
    <section id="capabilities" className="border-b border-[#20454C] bg-[#041A1D] py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Architectural Thesis */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-xs font-medium tracking-wide text-[#9DB5B9]">
                Studio Capabilities
              </p>
              <h2
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F7F7] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Senior Web (Front &amp; Backend) Developers, Content Editors and Graphic Designers.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#9DB5B9]">
                We do not hand off static mockups between disconnected departments. The designers
                shaping typography and motion work directly in forward deployment and hence we are
                able to bring faster results.
              </p>

              <div className="mt-8 border-t border-[#20454C] pt-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="font-mono text-2xl font-medium text-[#F4F7F7] tabular-nums">
                      0.45s
                    </div>
                    <div className="mt-1 text-xs text-[#9DB5B9]">
                      Target Largest Contentful Paint across flagship launches
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl font-medium text-[#F4F7F7] tabular-nums">
                      100%
                    </div>
                    <div className="mt-1 text-xs text-[#9DB5B9]">
                      Direct access to principal GitHub backend on completion as a turnkey.
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={onStartProject}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#20454C] bg-[#071F22] px-5 py-2.5 text-sm font-semibold text-[#F4F7F7] transition-colors duration-150 hover:border-[#D4F56B] hover:text-[#D4F56B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4F56B]"
                >
                  <span>Discuss Architecture &amp; Scope</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Numbered Editorial List */}
          <div className="divide-y divide-[#20454C] border-y border-[#20454C] lg:col-span-7">
            {CAPABILITIES.map((capability) => (
              <div key={capability.number} className="py-8 first:pt-6 last:pb-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-6">
                  <span className="font-mono text-sm font-medium text-[#D4F56B] tabular-nums shrink-0">
                    {capability.number}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#F4F7F7] sm:text-2xl">
                      {capability.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#9DB5B9] sm:text-base">
                      {capability.summary}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#F4F7F7]">
                      {capability.outcomes.map((outcome, idx) => (
                        <span key={outcome} className="flex items-center gap-3">
                          <span>{outcome}</span>
                          {idx < capability.outcomes.length - 1 && (
                            <span aria-hidden="true" className="text-[#20454C]">
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
