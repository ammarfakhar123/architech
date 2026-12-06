import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SubpageHero } from '../components/SubpageHero';
import { SectionDivider } from '../components/SectionDivider';
import { CountUpStat } from '../components/CountUpStat';
import { ScrollReveal } from '../components/ScrollReveal';
import { testimonials } from '../data/testimonials';
import { siteConfig } from '../config/siteConfig';

const studioPillars = [
  {
    num: '01',
    title: 'Design Integrity Across Scales',
    text: 'Every line drawn in our studio—from macro site massing to bespoke staircase joinery—serves spatial proportion, daylight, and human comfort.',
  },
  {
    num: '02',
    title: 'Contextual Climate Responsiveness',
    text: 'Deep overhangs, courtyard cross-ventilation, solar louvers, and thermal stone envelopes crafted specifically for Pakistan’s climate.',
  },
  {
    num: '03',
    title: 'Single-Point Accountability',
    text: 'Architectural design, interior curation, and construction supervision aligned under one studio ethos for seamless execution.',
  },
  {
    num: '04',
    title: 'Enduring Material Honesty',
    text: 'Natural travertine, hand-dressed limestone, bookmatched marble, walnut millwork, and architectural concrete chosen to age with grace.',
  },
];

const heritageStages = [
  {
    stage: 'Foundation',
    title: 'Architectural Consultancy Origins',
    summary:
      'Established 25 years ago with a singular commitment to bespoke residential and commercial design consultancy grounded in architectural clarity.',
  },
  {
    stage: 'Expansion',
    title: 'Integrated Interior Architecture',
    summary:
      'Expanded studio practice into holistic interior environments, uniting exterior building geometry with bespoke stonework, lighting, and millwork.',
  },
  {
    stage: 'Execution',
    title: 'Full Turnkey Construction',
    summary:
      'Integrated structural engineering and on-site construction management so complex architectural intentions are realized without compromise.',
  },
  {
    stage: 'Present',
    title: 'DHA Lahore Studio & Beyond',
    summary:
      'Serving discerning homeowners and commercial clients across DHA Lahore and Pakistan with a 4.8/5 Google rating across 24 verified reviews.',
  },
];

export function AboutPage() {
  const [stageIdx, setStageIdx] = useState(0);

  return (
    <>
      <PageMeta
        title="About Us | Mazhar Munir Architectural Design & Construction Firm"
        description="Discover Mazhar Munir's 25-year legacy in architecture, interior design, and construction consultancy in DHA Lahore, Pakistan."
      />

      <SubpageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'About Us' }]}
        title="25 Years of Architectural"
        italicWord="Excellence"
        lead={siteConfig.description}
        image="/images/classical-mansion.jpg"
        stats={[
          { value: '25', label: 'Years Experience' },
          { value: '4.8/5', label: 'Google Rating' },
        ]}
      />

      {/* Editorial Narrative & Verified Metrics on Paper */}
      <section data-nav-theme="paper" className="bg-[#F4F1EB] text-[#191B20] py-20 md:py-28">
        <div className="mm-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="mm-eyebrow text-[#191B20]/55">
                <span className="text-[#B1111A]">✕</span> Who We Are
              </p>
              <h2 className="mm-heading-section text-[#191B20]">
                A Legacy of{' '}
                <span className="mm-italic-em font-normal">Architectural Excellence</span>
              </h2>
              <p className="text-[16px] leading-[1.7] text-[#5A5D66]">
                For the past 25 years, Mazhar Munir has been transforming architectural visions into extraordinary spaces. Combining creativity, precision, and sophisticated design, our firm delivers architectural, interior, and construction solutions that reflect individuality and timeless elegance.
              </p>
              <p className="text-[16px] leading-[1.7] text-[#5A5D66]">
                Operating from Fairways Commercial in Sector M, DHA Lahore, our studio collaborates closely with private homeowners, families, and commercial patrons who value quiet refinement over fleeting trends.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[14px] overflow-hidden aspect-[4/3] bg-[#EAE5DC]">
                <img
                  src="/images/bespoke-studio-detail.jpg"
                  alt="Architectural materiality study — placeholder interior visual"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Verified Trust Strip */}
          <div className="mt-16 pt-10 border-t border-[#191B20]/12 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-[#191B20]/12">
            <CountUpStat
              end={25}
              label="Years of Experience"
              sublabel="Architectural & Construction Consultancy"
            />
            <CountUpStat
              end={4.8}
              decimals={1}
              suffix="/5"
              label="Google Rating"
              sublabel="Verified Client Rating"
              accent
            />
            <CountUpStat
              end={24}
              label="Google Reviews"
              sublabel="Published Client Feedback"
            />
          </div>
        </div>
      </section>

      <SectionDivider label="Studio Evolution" meta="25 Years" theme="dark" />

      {/* Interactive Practice Evolution + Studio Pillars on Obsidian */}
      <section data-nav-theme="dark" className="bg-[#0E0F12] text-[#F4F1EB] pb-20 md:pb-28">
        <div className="mm-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="mm-eyebrow text-[#F4F1EB]/55">
                <span className="text-[#B1111A]">✕</span> Practice Evolution
              </p>
              <h2 className="mm-heading-section text-[#F4F1EB]">
                Four Pillars of{' '}
                <span className="mm-italic-em font-light text-[#E4DCD0]">Our Craft</span>
              </h2>
              <p className="text-[15px] text-[#F4F1EB]/70 leading-relaxed">
                Explore how our multidisciplinary approach integrates conceptual architecture, interior curation, and precision construction.
              </p>

              {/* Stage Selector Buttons */}
              <div className="pt-2 flex flex-wrap gap-2.5">
                {heritageStages.map((s, idx) => (
                  <button
                    key={s.stage}
                    type="button"
                    onClick={() => setStageIdx(idx)}
                    className={`px-4 py-2 rounded-full text-[10.5px] font-semibold tracking-[0.16em] uppercase border transition-colors cursor-pointer ${
                      stageIdx === idx
                        ? 'bg-[#F4F1EB] text-[#0E0F12] border-[#F4F1EB]'
                        : 'border-white/15 text-[#F4F1EB]/65 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    0{idx + 1} · {s.stage}
                  </button>
                ))}
              </div>

              <div className="mm-glass-card rounded-[14px] p-7 space-y-3">
                <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#D1343D]">
                  Stage 0{stageIdx + 1} — {heritageStages[stageIdx].stage}
                </p>
                <h3 className="text-[22px] font-medium text-[#F4F1EB]">
                  {heritageStages[stageIdx].title}
                </h3>
                <p className="text-[14.5px] leading-relaxed text-[#F4F1EB]/75">
                  {heritageStages[stageIdx].summary}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {studioPillars.map((pillar, idx) => (
                <ScrollReveal key={pillar.num} delay={idx * 0.06}>
                  <div className="mm-glass-card rounded-[14px] p-7 h-full flex flex-col justify-between">
                    <span className="text-[11px] font-mono tracking-widest text-[#D1343D]">
                      {pillar.num}
                    </span>
                    <div className="mt-8">
                      <h3 className="text-[20px] font-medium text-[#F4F1EB]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#F4F1EB]/70">
                        {pillar.text}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" data-nav-theme="paper" className="bg-[#F4F1EB] text-[#191B20] py-20 md:py-24">
        <div className="mm-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="mm-eyebrow text-[#191B20]/55 mb-2">
                <span className="text-[#B1111A]">✕</span> Verified Client Reviews
              </p>
              <h2 className="mm-heading-section text-[#191B20]">
                Reputation Built on{' '}
                <span className="mm-italic-em font-normal">Trust</span>
              </h2>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-[10px] bg-[#191B20] text-[#F4F1EB] text-[10.5px] font-semibold tracking-[0.16em] uppercase hover:bg-[#B1111A] transition-colors self-start"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.author}
                className="rounded-[14px] border border-[#191B20]/12 bg-[#EAE5DC]/65 p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#B1111A] mb-4">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="font-editorial text-[24px] leading-snug text-[#191B20]">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#191B20]/10">
                  <p className="font-semibold text-[14px]">{t.author}</p>
                  <p className="text-[10.5px] uppercase tracking-[0.16em] text-[#5A5D66]">
                    {t.source} · 5 Stars
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
