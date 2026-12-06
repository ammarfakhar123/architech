import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Layers, Hammer, FileCheck2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SubpageHero } from '../components/SubpageHero';
import { SectionDivider } from '../components/SectionDivider';
import { ScrollReveal } from '../components/ScrollReveal';

const constructionPhases = [
  {
    icon: ShieldCheck,
    num: '01',
    title: 'Geotechnical & Structural Grey Structure',
    desc: 'Soil verification, steel reinforcement audits, waterproofed basements, and laser-leveled RCC pours adhering to strict engineering tolerances.',
  },
  {
    icon: Layers,
    num: '02',
    title: 'MEP, HVAC & Smart Home Backbone',
    desc: 'Concealed plumbing pressure testing, VRF climate systems, acoustic conduits, and intelligent lighting infrastructure routed before plaster.',
  },
  {
    icon: Hammer,
    num: '03',
    title: 'Architectural Cladding & Stonework',
    desc: 'Precision-anchored travertine facades, thermal glazing installation, mitered stone corners, and bespoke exterior louver fabrication.',
  },
  {
    icon: FileCheck2,
    num: '04',
    title: 'Turnkey Finishing & Handover QA',
    desc: 'In-house site engineers oversee carpentry, polish, stone sealing, and multi-point commissioning prior to handing over the keys.',
  },
];

export function ConstructionPage() {
  return (
    <>
      <PageMeta
        title="Construction | Mazhar Munir Architectural Design & Construction Firm"
        description="Turnkey residential and commercial construction execution, structural engineering, and luxury finishing in DHA Lahore and across Pakistan."
      />

      <SubpageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Construction' }]}
        title="Precision"
        italicWord="Construction"
        lead="Bridging architectural intent and physical permanence through disciplined site engineering, transparent scheduling, and uncompromising craft."
        image="/images/landscape-courtyard.jpg"
        stats={[
          { value: '100%', label: 'Design-Build Sync' },
          { value: '25', label: 'Years Experience' },
        ]}
      />

      <section data-nav-theme="paper" className="bg-[#F4F1EB] text-[#191B20] py-20 md:py-28">
        <div className="mm-container">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
            <div>
              <p className="mm-eyebrow text-[#191B20]/55 mb-3">
                <span className="text-[#B1111A]">✕</span> Execution Standards
              </p>
              <h2 className="mm-heading-section text-[#191B20]">
                Built With the Same Rigor{' '}
                <span className="mm-italic-em font-normal">As Drawn</span>
              </h2>
            </div>
            <p className="max-w-md text-[15px] text-[#5A5D66]">
              When design and construction are managed by separate entities, architectural details often erode on site. Mazhar Munir preserves design integrity at every stage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {constructionPhases.map((phase, idx) => {
              const Icon = phase.icon;
              return (
                <ScrollReveal key={phase.num} delay={idx * 0.06}>
                  <div className="rounded-[16px] border border-[#191B20]/12 bg-[#EAE5DC]/60 p-8 h-full flex flex-col justify-between">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-[10px] bg-[#191B20] text-[#F4F1EB] flex items-center justify-center">
                        <Icon className="w-5 h-5 stroke-[1.6]" />
                      </div>
                      <span className="text-[12px] font-mono text-[#B1111A]">
                        Phase {phase.num}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-[23px] font-medium text-[#191B20]">
                        {phase.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-[#5A5D66]">
                        {phase.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <SectionDivider label="Turnkey Engagement" meta="Start Building" theme="dark" />

      <section data-nav-theme="dark" className="bg-[#0E0F12] text-[#F4F1EB] pb-24">
        <div className="mm-container">
          <div className="mm-glass-card rounded-[16px] p-8 sm:p-12 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <p className="mm-eyebrow text-[#D1343D]">Turnkey &amp; Grey Structure</p>
              <h2 className="mm-heading-section text-[#F4F1EB]">
                Planning a Build in{' '}
                <span className="mm-italic-em font-light text-[#E4DCD0]">Lahore?</span>
              </h2>
              <p className="text-[15.5px] text-[#F4F1EB]/75 max-w-2xl">
                Schedule a technical consultation at our Fairways Commercial studio in DHA Lahore to review plot requirements, structural specifications, and turnkey timelines.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-[10px] bg-[#F4F1EB] text-[#0E0F12] text-[11px] font-semibold tracking-[0.18em] uppercase hover:bg-[#D9D1C7] transition-colors"
              >
                <span>Request Construction Brief</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
