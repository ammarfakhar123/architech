import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SubpageHero } from '../components/SubpageHero';
import { SectionDivider } from '../components/SectionDivider';
import { ScrollReveal } from '../components/ScrollReveal';
import { projects } from '../data/projects';

const materialPillars = [
  {
    num: '01',
    title: 'Double-Height Living Volumes',
    desc: 'Grand vertical spatial sequences uniting reception rooms, mezzanine galleries, and daylight-filled courtyards.',
  },
  {
    num: '02',
    title: 'Bookmatched Stone & Marble',
    desc: 'Calacatta, Statuario, and silver travertine slabs selected and vein-matched for fireplace hearths, foyers, and bath suites.',
  },
  {
    num: '03',
    title: 'Sculptural Staircases & Millwork',
    desc: 'Cantilevered stone treads, ultra-clear glass balustrades, fluted American walnut paneling, and concealed bronze hardware.',
  },
  {
    num: '04',
    title: 'Architectural Lighting Curation',
    desc: 'Layered ambient cove washes, warm 2700K architectural spots, and bespoke sculptural chandeliers tailored to every room.',
  },
];

export function InteriorDesignPage() {
  const interiorProjects = projects.filter(
    (p) => p.category === 'Interior Spaces' || p.category === 'Luxury Residences'
  );

  return (
    <>
      <PageMeta
        title="Interior Design | Mazhar Munir Architectural Design & Construction Firm"
        description="Luxury residential and commercial interior architecture—double-height living spaces, marble stonework, and bespoke joinery in Lahore."
      />

      <SubpageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Interior Design' }]}
        title="Interior"
        italicWord="Architecture"
        lead="Sophisticated interiors composed through tactile marble, warm walnut millwork, disciplined lighting, and effortless spatial flow."
        image="/images/double-height-interior.jpg"
        stats={[
          { value: '360°', label: 'Bespoke Curation' },
          { value: '25', label: 'Years Craft' },
        ]}
      />

      <section data-nav-theme="paper" className="bg-[#F4F1EB] text-[#191B20] py-20 md:py-28">
        <div className="mm-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-[14px] overflow-hidden aspect-[4/5] bg-[#EAE5DC]">
                <img
                  src="/images/marble-staircase.jpg"
                  alt="Floating white marble staircase — placeholder interior study"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-8">
              <div>
                <p className="mm-eyebrow text-[#191B20]/55 mb-3">
                  <span className="text-[#B1111A]">✕</span> Interior Craftsmanship
                </p>
                <h2 className="mm-heading-section text-[#191B20]">
                  Spaces Defined by{' '}
                  <span className="mm-italic-em font-normal">Light &amp; Materiality</span>
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.7] text-[#5A5D66]">
                  We treat interior design as an extension of architecture itself—resolving structural ceiling coffers, stone junctions, acoustic timber panels, and bespoke cabinetry long before soft furnishings arrive.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {materialPillars.map((m, idx) => (
                  <ScrollReveal key={m.num} delay={idx * 0.05}>
                    <div className="rounded-[14px] border border-[#191B20]/12 bg-[#EAE5DC]/55 p-6 h-full">
                      <span className="text-[10.5px] font-mono tracking-widest text-[#B1111A]">
                        {m.num}
                      </span>
                      <h3 className="mt-3 text-[19px] font-medium text-[#191B20]">
                        {m.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#5A5D66]">
                        {m.desc}
                      </p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider label="Interior Studies" meta="Curated Concept Portfolio" theme="dark" />

      <section data-nav-theme="dark" className="bg-[#0E0F12] text-[#F4F1EB] pb-20 md:pb-28">
        <div className="mm-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <h2 className="mm-heading-section text-[#F4F1EB]">
              Explore Interior{' '}
              <span className="mm-italic-em font-light text-[#E4DCD0]">Studies</span>
            </h2>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[10px] bg-[#F4F1EB] text-[#0E0F12] text-[10.5px] font-semibold tracking-[0.16em] uppercase hover:bg-[#D9D1C7] transition-colors self-start"
            >
              <span>Discuss Your Interior</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {interiorProjects.map((p) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className="group rounded-[14px] overflow-hidden border border-white/12 bg-[#16181E] flex flex-col"
              >
                <div className="aspect-[16/11] overflow-hidden">
                  <img
                    src={p.heroImage}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[10px] tracking-[0.18em] uppercase text-[#D1343D]">
                    {p.category} · Placeholder
                  </p>
                  <h3 className="mt-1.5 text-[21px] font-medium text-[#F4F1EB]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[14px] text-[#F4F1EB]/65 line-clamp-2">
                    {p.summary}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
