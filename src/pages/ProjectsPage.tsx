import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SubpageHero } from '../components/SubpageHero';
import { PROJECT_CATEGORIES, projects, type ProjectCategory } from '../data/projects';

export function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialParam = searchParams.get('category');
  const validInitial = PROJECT_CATEGORIES.includes(
    initialParam as 'All' | ProjectCategory
  )
    ? (initialParam as 'All' | ProjectCategory)
    : 'All';

  const [activeCat, setActiveCat] = useState<'All' | ProjectCategory>(validInitial);

  useEffect(() => {
    const param = searchParams.get('category');
    if (param && PROJECT_CATEGORIES.includes(param as 'All' | ProjectCategory)) {
      setActiveCat(param as 'All' | ProjectCategory);
    } else if (!param) {
      setActiveCat('All');
    }
  }, [searchParams]);

  const handleSelect = (cat: 'All' | ProjectCategory) => {
    setActiveCat(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filtered =
    activeCat === 'All' ? projects : projects.filter((p) => p.category === activeCat);

  return (
    <>
      <PageMeta
        title="Projects | Mazhar Munir Architectural Design & Construction Firm"
        description="Explore conceptual portfolio studies across Luxury Residences, Modern Villas, Classical Architecture, Interior Spaces, and Commercial Projects."
      />

      <SubpageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Projects' }]}
        title="Portfolio &"
        italicWord="Studies"
        lead="Curated architectural and interior typology studies illustrating our design language across residential estates, modern villas, classical mansions, and commercial spaces."
        image="/images/hero-residence.jpg"
        stats={[
          { value: `0${projects.length}`, label: 'Concept Studies' },
          { value: '05', label: 'Categories' },
        ]}
      />

      <section data-nav-theme="paper" className="bg-[#F4F1EB] text-[#191B20] py-16 md:py-24">
        <div className="mm-container">
          {/* Transparent Placeholder Disclosure Banner */}
          <div className="mb-10 rounded-[12px] border border-[#191B20]/12 bg-[#EAE5DC]/80 px-5 py-4 flex items-start gap-3 text-[13.5px] text-[#5A5D66]">
            <Info className="w-4 h-4 text-[#B1111A] shrink-0 mt-0.5" />
            <p>
              <strong className="font-semibold text-[#191B20]">Architectural Placeholder Portfolio:</strong>{' '}
              The imagery and project entries below serve as architectural typology placeholders demonstrating spatial presentation and are not presented as completed Mazhar Munir builds until official company photographs are supplied.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Project Categories"
            className="flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-[#191B20]/12 pb-4 mb-12"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const active = activeCat === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleSelect(cat)}
                  className={`relative pb-1.5 text-[10.5px] font-semibold tracking-[0.18em] uppercase cursor-pointer inline-flex items-center gap-2 transition-colors ${
                    active ? 'text-[#191B20]' : 'text-[#191B20]/45 hover:text-[#191B20]'
                  }`}
                >
                  {active && <span className="text-[#B1111A] text-[9px]">✕</span>}
                  <span>{cat}</span>
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#191B20]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Responsive Editorial Project Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((project) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                data-cursor="view"
                className="group relative rounded-[14px] overflow-hidden bg-[#191B20] aspect-[4/5] block shadow-[0_20px_50px_rgba(14,15,18,0.08)]"
              >
                <img
                  src={project.heroImage}
                  alt={`${project.title} — ${project.category} concept placeholder`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  loading="lazy"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(14,15,18,0.35) 0%, rgba(14,15,18,0.05) 45%, rgba(14,15,18,0.82) 100%)',
                  }}
                />

                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#0E0F12]/60 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#F4F1EB]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B1111A]" />
                    {project.category}
                  </span>
                  <span className="rounded-full bg-[#0E0F12]/50 backdrop-blur-md px-2.5 py-1 text-[8.5px] tracking-[0.14em] uppercase text-[#F4F1EB]/75">
                    Placeholder
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4 rounded-[12px] mm-glass-dark p-5 text-[#F4F1EB] transition-transform duration-500 group-hover:-translate-y-1">
                  <p className="text-[9.5px] font-semibold tracking-[0.18em] uppercase text-[#F4F1EB]/60">
                    {project.location}
                  </p>
                  <h2 className="mt-1 text-[22px] font-medium leading-[1.2] tracking-[-0.02em]">
                    {project.title}
                  </h2>
                  <div className="mt-3.5 pt-3 border-t border-white/12 flex items-center justify-between text-[12px] text-[#F4F1EB]/75">
                    <span>{project.scaleLabel}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
