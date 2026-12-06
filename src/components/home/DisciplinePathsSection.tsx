import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Layers } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../../lib/gsapConfig';

export function DisciplinePathsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bannerImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (bannerImgRef.current) {
        gsap.fromTo(
          bannerImgRef.current,
          { scale: 1.12, yPercent: -6 },
          {
            scale: 1.0,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      gsap.from('.discipline-card', {
        y: 50,
        opacity: 0,
        rotateX: 8,
        transformPerspective: 1100,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.discipline-cards-wrap',
          start: 'top 85%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleCardMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion() || window.innerWidth < 1024) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    gsap.to(card, {
      rotateY: nx * 4.5,
      rotateX: -ny * 4,
      transformPerspective: 1000,
      duration: 0.4,
      ease: 'power2.out',
    });
  };

  const handleCardLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion()) return;
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.5,
      ease: 'power3.out',
    });
  };

  return (
    <section
      ref={sectionRef}
      data-nav-theme="paper"
      className="bg-[#F4F1EB] text-[#191B20] pb-16 md:pb-24"
    >
      {/* Top Paper Header */}
      <div className="mm-container pb-10 md:pb-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="mm-eyebrow text-[#191B20]/55 mb-3">
              <span className="text-[#B1111A]">✕</span> Tailored Engagement
            </p>
            <h2 className="mm-heading-section text-[#191B20]">
              From Spatial Vision{' '}
              <span className="mm-italic-em font-normal">to Turnkey Keys</span>
            </h2>
          </div>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#5A5D66]">
            Engage Mazhar Munir for pure architectural &amp; interior design consultancy, or entrust our studio with complete turnkey execution from foundation to final furnishings.
          </p>
        </div>
      </div>

      {/* Full-bleed Interior Showcase + Overlapping 3D Frosted Limestone Cards */}
      <div className="relative">
        <div className="h-[340px] sm:h-[440px] lg:h-[520px] w-full overflow-hidden relative">
          <img
            ref={bannerImgRef}
            src="/images/double-height-interior.jpg"
            alt="Double-height luxury marble living space — placeholder architectural interior"
            className="w-full h-full object-cover object-center will-change-transform"
            loading="lazy"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, #F4F1EB 0%, rgba(244,241,235,0) 24%, rgba(244,241,235,0) 72%, #F4F1EB 100%)',
            }}
          />
        </div>

        <div className="discipline-cards-wrap mm-container relative z-10 -mt-28 sm:-mt-36">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <Link
              to="/architecture"
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              className="discipline-card mm-card-3d group block rounded-[16px] mm-glass-light p-7 sm:p-10 shadow-[0_24px_60px_rgba(14,15,18,0.08)]"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#191B20]/55">
                  ✕ 01 — Architecture &amp; Planning
                </span>
                <div className="w-12 h-12 rounded-full border border-[#191B20]/15 flex items-center justify-center text-[#191B20] group-hover:border-[#B1111A] group-hover:text-[#B1111A] transition-colors">
                  <Compass className="w-5 h-5 stroke-[1.5]" />
                </div>
              </div>

              <h3 className="text-[26px] sm:text-[32px] font-medium tracking-[-0.025em] text-[#191B20]">
                Bespoke Architectural Design
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#5A5D66]">
                Contemporary villas, classical mansions, and commercial landmarks sculpted around natural daylight, climate orientation, and lasting structural proportion.
              </p>

              <div className="mt-7 rounded-full border border-[#191B20]/15 px-5 py-3.5 flex items-center justify-between text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#191B20] group-hover:bg-[#191B20] group-hover:text-[#F4F1EB] transition-colors">
                <span>Explore Architecture</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>

            <Link
              to="/construction"
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              className="discipline-card mm-card-3d group block rounded-[16px] mm-glass-light p-7 sm:p-10 shadow-[0_24px_60px_rgba(14,15,18,0.08)] md:mt-8"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#191B20]/55">
                  ✕ 02 — Interiors &amp; Execution
                </span>
                <div className="w-12 h-12 rounded-full border border-[#191B20]/15 flex items-center justify-center text-[#191B20] group-hover:border-[#B1111A] group-hover:text-[#B1111A] transition-colors">
                  <Layers className="w-5 h-5 stroke-[1.5]" />
                </div>
              </div>

              <h3 className="text-[26px] sm:text-[32px] font-medium tracking-[-0.025em] text-[#191B20]">
                Interiors &amp; Turnkey Construction
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#5A5D66]">
                Coordinated marble stonework, bespoke walnut joinery, MEP engineering, and disciplined site construction delivered under single-point responsibility.
              </p>

              <div className="mt-7 rounded-full border border-[#191B20]/15 px-5 py-3.5 flex items-center justify-between text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#191B20] group-hover:bg-[#191B20] group-hover:text-[#F4F1EB] transition-colors">
                <span>Explore Construction &amp; Interiors</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
