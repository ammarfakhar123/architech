import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Check } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SubpageHero } from '../components/SubpageHero';
import { SectionDivider } from '../components/SectionDivider';
import { ScrollReveal } from '../components/ScrollReveal';
import { projects } from '../data/projects';

const architecturalDisciplines = [
  {
    title: 'Luxury Residential Design',
    desc: 'Custom 1-Kanal, 2-Kanal, and multi-kanal estates tailored around natural light, courtyard privacy, and serene family living.',
    points: ['Site & Solar Orientation', 'Custom Spatial Zoning', 'Courtyard & Water Axis'],
    image: '/images/hero-residence.jpg',
  },
  {
    title: 'Modern Villas & Contemporary Forms',
    desc: 'Sculptural cantilevered concrete slabs, expansive corner glazing, and warm travertine volumes designed for quiet modern living.',
    points: ['Cantilevered Roof Planes', 'Thermal Glazing Integration', 'Minimalist Elevation Detailing'],
    image: '/images/modern-villa.jpg',
  },
  {
    title: 'Classical Architecture',
    desc: 'Commanding neo-classical limestone elevations uniting strict proportional symmetry with modern structural engineering beneath.',
    points: ['Hand-Dressed Stone Facades', 'Fluted Portico Proportions', 'Formal Arrival Courtyards'],
    image: '/images/classical-mansion.jpg',
  },
  {
    title: 'Commercial Architecture',
    desc: 'Corporate headquarters, boutique retail pavilions, and commercial complexes crafted for urban presence and operational clarity.',
    points: ['Facade Curtain-Wall Engineering', 'Solar Shading Fin Systems', 'Flexible Structural Grids'],
    image: '/images/commercial-architecture.jpg',
  },
];

export function ArchitecturePage() {
  const architecturalProjects = projects.filter(
    (p) => p.category !== 'Interior Spaces'
  );

  return (
    <>
      <PageMeta
        title="Architecture | Mazhar Munir Architectural Design & Construction Firm"
        description="Residential design, modern villas, classical architecture, and commercial architectural consultancy in Lahore and across Pakistan."
      />

      <SubpageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Architecture' }]}
        title="Architectural"
        italicWord="Design"
        lead="Sculpting light, mass, and proportion into timeless residential and commercial landmarks rooted in site context and structural clarity."
        image="/images/modern-villa.jpg"
        stats={[
          { value: '25', label: 'Years Practice' },
          { value: '04', label: 'Core Typologies' },
        ]}
      />

      <section data-nav-theme="paper" className="bg-[#F4F1EB] text-[#191B20] py-20 md:py-28">
        <div className="mm-container space-y-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="mm-eyebrow text-[#191B20]/55 mb-3">
                <span className="text-[#B1111A]">✕</span> Architectural Scope
              </p>
              <h2 className="mm-heading-section text-[#191B20]">
                Four Expressions of{' '}
                <span className="mm-italic-em font-normal">Built Form</span>
              </h2>
            </div>
            <p className="max-w-md text-[15px] text-[#5A5D66]">
              From initial feasibility and authority submission drawings to detailed facade engineering and site supervision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {architecturalDisciplines.map((item, idx) => (
              <ScrollReveal key={item.title} delay={idx * 0.05}>
                <div className="rounded-[16px] overflow-hidden border border-[#191B20]/10 bg-[#EAE5DC]/55 h-full flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden relative">
                    <img
                      src={item.image}
                      alt={`${item.title} — architectural concept placeholder`}
                      className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-[#0E0F12]/65 backdrop-blur-md px-3 py-1 text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#F4F1EB]">
                      0{idx + 1} · Concept Visual
                    </span>
                  </div>
                  <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                    <div>
                      <h3 className="text-[24px] font-medium tracking-[-0.02em] text-[#191B20]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#5A5D66]">
                        {item.desc}
                      </p>
                    </div>
                    <ul className="space-y-2 pt-4 border-t border-[#191B20]/10">
                      {item.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-center gap-2.5 text-[13px] text-[#191B20]/80"
                        >
                          <Check className="w-3.5 h-3.5 text-[#B1111A]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <SectionDivider label="Architectural Studies" meta="Placeholder Portfolio" theme="dark" />

      <section data-nav-theme="dark" className="bg-[#0E0F12] text-[#F4F1EB] pb-20 md:pb-28">
        <div className="mm-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="mm-heading-section text-[#F4F1EB]">
                Related Architectural{' '}
                <span className="mm-italic-em font-light text-[#E4DCD0]">Studies</span>
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-[10px] bg-[#F4F1EB] text-[#0E0F12] text-[10.5px] font-semibold tracking-[0.16em] uppercase hover:bg-[#D9D1C7] transition-colors self-start"
            >
              <Compass className="w-4 h-4" />
              <span>Consult Our Architects</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {architecturalProjects.map((p) => (
              <Link
                key={p.slug}
                to={`/projects/${p.slug}`}
                className="group rounded-[14px] overflow-hidden border border-white/12 bg-[#16181E] flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={p.heroImage}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-[9.5px] tracking-[0.18em] uppercase text-[#D1343D]">
                      {p.category}
                    </p>
                    <h3 className="mt-1.5 text-[18px] font-medium text-[#F4F1EB]">
                      {p.title}
                    </h3>
                  </div>
                  <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#F4F1EB]/60">
                    <span>{p.scaleLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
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
