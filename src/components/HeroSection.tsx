import { useEffect, useState } from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_IMAGE, HERO_METRICS } from '../data/agencyData';
import { WeaveCanvas } from './WeaveCanvas';

interface HeroSectionProps {
  onExploreWork: () => void;
}

interface PricingState {
  headlinePrice: string;
  ctaPrice: string;
}

interface PricingApiResponse extends Partial<PricingState> {
  country?: string;
  source?: 'header' | 'ip' | 'none';
}

const DEFAULT_PRICING: PricingState = {
  headlinePrice: '$399',
  ctaPrice: '$399',
};

function getPricingForCountry(countryCode: string): PricingState {
  switch (countryCode.trim().toUpperCase()) {
    case 'IN':
      return { headlinePrice: '₹6999/-', ctaPrice: '₹6999/-' };
    case 'AE':
      return { headlinePrice: 'AED899', ctaPrice: 'AED899' };
    case 'CA':
      return { headlinePrice: '$499', ctaPrice: '$499' };
    case 'US':
    default:
      return DEFAULT_PRICING;
  }
}

const MARQUEE_ITEMS = [
  'SEO/AEO Optimised Websites',
  'Interactive Systems',
  'Headless Commerce',
  'Design Systems',
  'WebGL & Motion Architecture',
  'Sub-Second Performance',
];

export function HeroSection({ onExploreWork }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const [pricing, setPricing] = useState<PricingState>(DEFAULT_PRICING);

  useEffect(() => {
    let active = true;

    async function loadRegionalPricing() {
      let serverData: PricingApiResponse | null = null;

      try {
        const res = await fetch('/api/pricing', { cache: 'no-store' });
        if (res.ok) {
          serverData = (await res.json()) as PricingApiResponse;
        }
      } catch {
        // Ignore and try browser geolocation fallback
      }

      if (
        active &&
        serverData?.source === 'header' &&
        typeof serverData.headlinePrice === 'string' &&
        typeof serverData.ctaPrice === 'string'
      ) {
        setPricing({
          headlinePrice: serverData.headlinePrice,
          ctaPrice: serverData.ctaPrice,
        });
        return;
      }

      // Direct browser IP lookup ensures accuracy behind preview/local proxies
      try {
        const geoRes = await fetch('https://api.country.is/', {
          cache: 'no-store',
          signal: AbortSignal.timeout(3000),
        });
        if (geoRes.ok) {
          const geoData = (await geoRes.json()) as { country?: unknown };
          if (active && typeof geoData.country === 'string' && /^[A-Z]{2}$/i.test(geoData.country)) {
            setPricing(getPricingForCountry(geoData.country));
            return;
          }
        }
      } catch {
        // Fall back to server IP detection or USD default
      }

      if (
        active &&
        serverData &&
        typeof serverData.headlinePrice === 'string' &&
        typeof serverData.ctaPrice === 'string'
      ) {
        setPricing({
          headlinePrice: serverData.headlinePrice,
          ctaPrice: serverData.ctaPrice,
        });
      }
    }

    loadRegionalPricing();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="top" className="relative overflow-hidden border-b border-[#20454C] bg-[#021517]">
      <WeaveCanvas />

      <div className="relative z-10 mx-auto max-w-[1360px] px-6 pt-12 pb-12 lg:px-10 lg:pt-20 lg:pb-16">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          {/* Left Typographic Anchor */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium tracking-wide text-[#9DB5B9]">
                <span>Creative Web Engineering</span>
                <span aria-hidden="true">·</span>
                <span>Guwahati and Dubai</span>
                <span aria-hidden="true">·</span>
                <span>Independent Studio</span>
              </div>

              <h1
                className="font-display font-semibold tracking-tight text-[#F4F7F7] leading-[1.04]"
                style={{
                  fontSize: 'clamp(2.5rem, 4.3vw, 4.1rem)',
                  textWrap: 'balance',
                }}
              >
                We knit your website for a fraction of what others charge...
              </h1>

              <p className="mt-6 max-w-xl font-display text-lg font-medium leading-snug text-[#F4F7F7] sm:text-xl">
                Get a responsive website for just{' '}
                <span className="font-semibold text-[#D4F56B] tabular-nums">
                  {pricing.headlinePrice}
                </span>{' '}
                including domain, hosting and one professional email ID.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-6">
              <a
                href="https://cal.com/webknit-call/15min?overlayCalendar=true"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-3 rounded-lg bg-[#DDF979] px-7 py-3.5 font-display text-base font-bold tracking-tight text-[#010B0C] shadow-[0_0_28px_rgba(221,249,121,0.3)] transition-all duration-150 hover:bg-[#ECFF9E] hover:shadow-[0_0_36px_rgba(221,249,121,0.45)] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DDF979] focus-visible:ring-offset-2 focus-visible:ring-offset-[#021517]"
              >
                <span>Click to Get Your website at {pricing.ctaPrice}</span>
                <ArrowRight className="h-5 w-5 stroke-[2.5]" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#F4F7F7] underline-offset-8 transition-colors duration-150 hover:text-[#D4F56B] hover:underline whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4F56B]"
              >
                <span>Our Line of Work: The Portfolio</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Media Carrier */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-xl border border-[#20454C] bg-[#071F22] lg:min-h-[440px]">
              {!imageError ? (
                <img
                  src={HERO_IMAGE}
                  alt="Web Knit development team collaborating on laptops and workstations inside the studio"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col justify-between bg-gradient-to-br from-[#071F22] via-[#0C2A2E] to-[#021517] p-8">
                  <span className="font-mono text-xs text-[#9DB5B9]">Studio Flagship Reel</span>
                  <div>
                    <p className="font-display text-2xl font-semibold text-[#F4F7F7]">
                      Web Knit Engineering Atelier
                    </p>
                    <p className="mt-2 text-sm text-[#9DB5B9]">
                      Custom shaders, edge commerce, and sub-second interactive interfaces.
                    </p>
                  </div>
                </div>
              )}

              {/* Measured contrast scrim for crisp caption legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#021517]/90 via-[#021517]/20 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-xs font-medium text-[#9DB5B9]">Featured Studio Environment</p>
                  <p className="mt-0.5 font-display text-base font-medium text-[#F4F7F7]">
                    Interactive Grids, WebGL &amp; Edge Frontends
                  </p>
                </div>
                <span className="font-mono text-xs text-[#D4F56B] tabular-nums whitespace-nowrap shrink-0">
                  27 launches in 2026
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip */}
        <div className="mt-12 grid grid-cols-1 border-t border-[#20454C] pt-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:divide-x lg:divide-[#20454C]">
          {HERO_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-4 sm:py-3 ${idx === 0 ? 'lg:pr-6' : 'lg:px-6'} ${
                idx === HERO_METRICS.length - 1 ? 'lg:pr-0' : ''
              }`}
            >
              <div className="font-mono text-3xl font-medium tracking-tight text-[#F4F7F7] tabular-nums">
                {metric.value}
              </div>
              <div className="mt-1.5 text-sm font-semibold text-[#F4F7F7]">{metric.label}</div>
              <div className="mt-1 text-xs leading-relaxed text-[#9DB5B9]">{metric.detail}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Divider */}
      <div className="border-t border-[#20454C] bg-[#041A1D] py-3 overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-8 text-xs font-medium tracking-wide text-[#9DB5B9]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((label, i) => (
            <span key={`${label}-${i}`} className="flex items-center gap-8 whitespace-nowrap">
              <span>{label}</span>
              <span aria-hidden="true" className="text-[#20454C]">
                /
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
