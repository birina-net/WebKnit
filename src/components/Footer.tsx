export function Footer() {
  return (
    <footer className="bg-[#021517] py-12">
      <div className="mx-auto flex max-w-[1360px] flex-col gap-8 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-10">
        <div>
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-[#F4F7F7]"
          >
            Web Knit
          </a>
          <p className="mt-1.5 text-xs text-[#9DB5B9]">
            Independent Web Development Agency · Guwahati · Dubai · Remote
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs text-[#9DB5B9]">
          <a href="#work" className="transition-colors hover:text-[#F4F7F7]">
            Work
          </a>
          <a href="#capabilities" className="transition-colors hover:text-[#F4F7F7]">
            Capabilities
          </a>
          <a href="#contact" className="transition-colors hover:text-[#F4F7F7]">
            Contact
          </a>
          <a href="mailto:webknit.in@gmail.com" className="transition-colors hover:text-[#D4F56B]">
            webknit.in@gmail.com
          </a>
        </nav>

        <div className="text-xs text-[#9DB5B9]">
          © {new Date().getFullYear()} Web Knit Studio. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
