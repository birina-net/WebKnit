import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS: { label: string; href: string; external?: boolean }[] = [
  { label: 'Home', href: 'https://webknit.in/', external: true },
  { label: 'Work', href: '#work' },
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Contact', href: '#contact' },
];

interface NavbarProps {
  onStartProject: () => void;
}

export function Navbar({ onStartProject }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleCtaClick = () => {
    setMobileOpen(false);
    onStartProject();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#20454C] bg-[#021517]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-8 px-6 py-4 lg:px-10">
        {/* Zone 1: Brand Logo & Wordmark */}
        <a
          href="https://webknit.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight text-[#F4F7F7] transition-opacity duration-150 hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4F56B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#021517]"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#F4F7F7] p-1 shrink-0">
            <img
              src="/assets/aistudio/web_knit_W_transparent_150b6660.png"
              alt="Web Knit logo"
              className="h-full w-full object-contain"
            />
          </span>
          <span>Web Knit</span>
        </a>

        {/* Zone 2: Concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              className="text-sm font-medium text-[#9DB5B9] transition-colors duration-150 hover:text-[#F4F7F7] hover:underline hover:underline-offset-8 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4F56B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#021517]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onStartProject}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#D4F56B] px-4 py-2 text-sm font-semibold text-[#021517] transition-transform duration-150 hover:bg-[#E1FA8A] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4F56B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#021517]"
          >
            Start a Project
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#20454C] text-[#F4F7F7] transition-colors hover:border-[#9DB5B9] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4F56B]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#20454C] bg-[#021517] px-6 py-5 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                onClick={handleLinkClick}
                className="py-2 text-base font-medium text-[#F4F7F7] border-b border-[#20454C]/50 last:border-b-0"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleCtaClick}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#D4F56B] px-4 py-2.5 text-sm font-semibold text-[#021517]"
            >
              Start a Project
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
