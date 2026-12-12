import { useMemo, useState } from 'react';
import { LayoutGrid, List } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  ProjectCategory,
} from '../data/agencyData';

function VellumInteractiveSpecimen() {
  const [weight, setWeight] = useState<'500' | '600' | '700'>('600');
  const [tracking, setTracking] = useState<'-0.03em' | '0.01em'>('-0.03em');

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex h-full min-h-[250px] flex-col justify-between bg-[#061D20] p-6"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#20454C] pb-3">
        <span className="font-mono text-xs text-[#9DB5B9]">Optical Specimen Preview</span>
        <div className="flex items-center gap-1 rounded-md border border-[#20454C] bg-[#021517] p-0.5">
          <button
            type="button"
            onClick={() => setWeight('500')}
            className={`rounded px-2 py-0.5 font-mono text-[11px] transition-colors ${
              weight === '500' ? 'bg-[#D4F56B] text-[#021517]' : 'text-[#9DB5B9] hover:text-[#F4F7F7]'
            }`}
          >
            500
          </button>
          <button
            type="button"
            onClick={() => setWeight('700')}
            className={`rounded px-2 py-0.5 font-mono text-[11px] transition-colors ${
              weight === '700' ? 'bg-[#D4F56B] text-[#021517]' : 'text-[#9DB5B9] hover:text-[#F4F7F7]'
            }`}
          >
            700
          </button>
          <button
            type="button"
            onClick={() => setTracking((prev) => (prev === '-0.03em' ? '0.01em' : '-0.03em'))}
            className="rounded px-2 py-0.5 font-mono text-[11px] text-[#9DB5B9] transition-colors hover:text-[#F4F7F7]"
          >
            Track
          </button>
        </div>
      </div>

      <div className="my-5">
        <p
          className="font-display text-3xl leading-[1.08] text-[#F4F7F7] transition-all duration-150 sm:text-4xl"
          style={{ fontWeight: Number(weight) || 600, letterSpacing: tracking }}
        >
          Typography calibrated for long-form digital monographs.
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-[#20454C] pt-3 font-mono text-xs text-[#9DB5B9] tabular-nums">
        <span>12 Scripts · RTL/LTR</span>
        <span className="text-[#D4F56B]">CLS 0.000</span>
      </div>
    </div>
  );
}

function HelixTopologyVisual() {
  const [activeRegion, setActiveRegion] = useState<'EU' | 'NA' | 'APAC'>('EU');

  const regionStats = {
    EU: { pop: 'FRA-01 · ZRH-02', latency: '11 ms', load: '42%' },
    NA: { pop: 'YYZ-04 · IAD-01', latency: '14 ms', load: '58%' },
    APAC: { pop: 'NRT-02 · SIN-03', latency: '18 ms', load: '37%' },
  };

  const active = regionStats[activeRegion];

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="flex h-full min-h-[250px] flex-col justify-between bg-[#061D20] p-6"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#20454C] pb-3">
        <span className="font-mono text-xs text-[#9DB5B9]">Edge Failover Simulator</span>
        <div className="flex items-center gap-1 rounded-md border border-[#20454C] bg-[#021517] p-0.5">
          {(['EU', 'NA', 'APAC'] as const).map((region) => (
            <button
              key={region}
              type="button"
              onClick={() => setActiveRegion(region)}
              className={`rounded px-2 py-0.5 font-mono text-[11px] transition-colors ${
                activeRegion === region
                  ? 'bg-[#D4F56B] text-[#021517]'
                  : 'text-[#9DB5B9] hover:text-[#F4F7F7]'
              }`}
            >
              {region}
            </button>
          ))}
        </div>
      </div>

      <div className="my-4 flex items-center justify-center">
        <svg viewBox="0 0 320 110" className="h-28 w-full" aria-label="Distributed edge routing nodes diagram">
          <line x1="36" y1="55" x2="160" y2="24" stroke="#20454C" strokeWidth="1.5" />
          <line x1="36" y1="55" x2="160" y2="86" stroke="#20454C" strokeWidth="1.5" />
          <line
            x1="160"
            y1="24"
            x2="284"
            y2="55"
            stroke={activeRegion === 'EU' ? '#D4F56B' : '#20454C'}
            strokeWidth="1.75"
          />
          <line
            x1="160"
            y1="86"
            x2="284"
            y2="55"
            stroke={activeRegion !== 'EU' ? '#D4F56B' : '#20454C'}
            strokeWidth="1.75"
          />
          <circle cx="36" cy="55" r="7" fill="#021517" stroke="#9DB5B9" strokeWidth="2" />
          <circle
            cx="160"
            cy="24"
            r="8"
            fill={activeRegion === 'EU' ? '#D4F56B' : '#071F22'}
            stroke="#D4F56B"
            strokeWidth="2"
          />
          <circle
            cx="160"
            cy="86"
            r="8"
            fill={activeRegion !== 'EU' ? '#D4F56B' : '#071F22'}
            stroke="#20454C"
            strokeWidth="2"
          />
          <circle cx="284" cy="55" r="7" fill="#021517" stroke="#F4F7F7" strokeWidth="2" />
          <text x="160" y="10" textAnchor="middle" fill="#9DB5B9" fontSize="9" fontFamily="JetBrains Mono">
            PRIMARY MESH
          </text>
          <text x="160" y="105" textAnchor="middle" fill="#9DB5B9" fontSize="9" fontFamily="JetBrains Mono">
            FAILOVER ROUTE
          </text>
        </svg>
      </div>

      <div className="flex items-center justify-between border-t border-[#20454C] pt-3 font-mono text-xs text-[#9DB5B9] tabular-nums">
        <span>{active.pop}</span>
        <span className="text-[#D4F56B]">
          {active.latency} · {active.load} load
        </span>
      </div>
    </div>
  );
}

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All Work');
  const [viewMode, setViewMode] = useState<'gallery' | 'index'>('gallery');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All Work') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((project) =>
      (project.categories ?? [project.category]).includes(selectedCategory),
    );
  }, [selectedCategory]);

  const markImageFailed = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="work" className="border-b border-[#20454C] bg-[#021517] py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Section Header + Controls */}
        <div className="flex flex-col gap-6 border-b border-[#20454C] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#9DB5B9]">
              THE PORTFOLIO: 2017 - 2026
            </p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F7F7] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Websites we built...
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end">
            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-[#20454C] bg-[#071F22] p-1"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4F56B] ${
                      isActive
                        ? 'bg-[#D4F56B] text-[#021517]'
                        : 'text-[#9DB5B9] hover:text-[#F4F7F7]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Gallery / Table View Switch */}
            <div className="flex items-center gap-1 rounded-lg border border-[#20454C] bg-[#071F22] p-1">
              <button
                type="button"
                aria-label="Gallery view"
                aria-pressed={viewMode === 'gallery'}
                onClick={() => setViewMode('gallery')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'gallery'
                    ? 'bg-[#0C2A2E] text-[#F4F7F7]'
                    : 'text-[#9DB5B9] hover:text-[#F4F7F7]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Gallery</span>
              </button>
              <button
                type="button"
                aria-label="Index table view"
                aria-pressed={viewMode === 'index'}
                onClick={() => setViewMode('index')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'index'
                    ? 'bg-[#0C2A2E] text-[#F4F7F7]'
                    : 'text-[#9DB5B9] hover:text-[#F4F7F7]'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Index</span>
              </button>
            </div>
          </div>
        </div>

        {/* Gallery Bento View */}
        {viewMode === 'gallery' ? (
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {filteredProjects.map((project) => {
              const spanClass =
                project.featured && selectedCategory === 'All Work'
                  ? 'lg:col-span-2'
                  : 'lg:col-span-1';

              return (
                <article
                  key={project.id}
                  className={`${spanClass} group flex flex-col overflow-hidden rounded-xl border border-[#20454C] bg-[#071F22] transition-colors duration-150 hover:border-[#497B85]`}
                >
                  {/* Visual Media Frame */}
                  <div
                    className={`relative overflow-hidden border-b border-[#20454C] bg-[#041A1D] ${
                      project.featured && selectedCategory === 'All Work'
                        ? 'aspect-[16/9]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    {project.image && !failedImages[project.id] ? (
                      project.url ? (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${project.title}`}
                          className="block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4F56B]"
                        >
                          <img
                            src={project.image}
                            alt={project.imageAlt || project.title}
                            referrerPolicy="no-referrer"
                            onError={() => markImageFailed(project.id)}
                            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#021517]/70 via-transparent to-transparent"
                          />
                        </a>
                      ) : (
                        <>
                          <img
                            src={project.image}
                            alt={project.imageAlt || project.title}
                            referrerPolicy="no-referrer"
                            onError={() => markImageFailed(project.id)}
                            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#021517]/70 via-transparent to-transparent"
                          />
                        </>
                      )
                    ) : project.visualVariant === 'vellum' ? (
                      <VellumInteractiveSpecimen />
                    ) : project.visualVariant === 'helix' ? (
                      <HelixTopologyVisual />
                    ) : (
                      <div className="flex h-full flex-col justify-between p-6">
                        <span className="font-mono text-xs text-[#9DB5B9]">{project.index}</span>
                        <p className="font-display text-2xl font-semibold text-[#F4F7F7]">
                          {project.client}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      {/* Clean Unboxed Metadata */}
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#9DB5B9]">
                        <span className="font-mono tabular-nums">{project.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.client}</span>
                        <span aria-hidden="true">·</span>
                        <span>{(project.categories ?? [project.category]).join(' · ')}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{project.year}</span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#F4F7F7] sm:text-2xl">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#9DB5B9]">
                        {project.summary}
                      </p>
                    </div>

                    {/* Quantified Proof Row + Stack */}
                    <div className="mt-6 border-t border-[#20454C] pt-4">
                      <div className="grid grid-cols-3 gap-3">
                        {project.metrics.map((m) => (
                          <div key={m.label}>
                            <div className="font-mono text-base font-medium text-[#F4F7F7] tabular-nums sm:text-lg">
                              {m.value}
                            </div>
                            <div className="mt-0.5 text-[11px] leading-snug text-[#9DB5B9]">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 border-t border-[#20454C]/60 pt-4">
                        <div className="truncate text-xs text-[#9DB5B9]">
                          {project.stack.join(' · ')}
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Index Table View */
          <div className="mt-8 overflow-x-auto rounded-xl border border-[#20454C] bg-[#071F22]">
            <table className="w-full min-w-[760px] text-left border-collapse">
              <thead>
                <tr className="border-b border-[#20454C] text-xs font-medium text-[#9DB5B9]">
                  <th className="px-5 py-4 font-mono">No.</th>
                  <th className="px-5 py-4">Client &amp; Project</th>
                  <th className="px-5 py-4">Discipline</th>
                  <th className="px-5 py-4">Primary Outcome</th>
                  <th className="px-5 py-4 font-mono">Year</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#20454C]/70 text-sm">
                {filteredProjects.map((project) => (
                  <tr
                    key={project.id}
                    className="transition-colors hover:bg-[#0C2A2E]"
                  >
                    <td className="px-5 py-4 font-mono text-xs text-[#9DB5B9] tabular-nums">
                      {project.index}
                    </td>
                    <td className="px-5 py-4">
                      <div className="font-display font-semibold text-[#F4F7F7]">
                        {project.title}
                      </div>
                      <div className="mt-0.5 text-xs text-[#9DB5B9]">
                        {project.client} · {project.stack.slice(0, 3).join(' · ')}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs text-[#9DB5B9] whitespace-nowrap">
                      {(project.categories ?? [project.category]).join(' · ')}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-[#D4F56B] tabular-nums whitespace-nowrap">
                      {project.metrics[0].value} {project.metrics[0].label}
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-[#9DB5B9] tabular-nums">
                      {project.year}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
