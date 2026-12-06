import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Compass, Layers, Hammer, Home, Building2, Ruler, ArrowUpRight } from 'lucide-react';
import { services } from '../../data/services';
import { gsap, prefersReducedMotion } from '../../lib/gsapConfig';

const iconMap: Record<string, typeof Compass> = {
  'architectural-design': Compass,
  'interior-design': Layers,
  construction: Hammer,
  'residential-design': Home,
  'commercial-architecture': Building2,
  'design-consultancy': Ruler,
};

export function ServicesStackSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (bgImgRef.current) {
        gsap.fromTo(
          bgImgRef.current,
          { yPercent: -8, scale: 1.08 },
          {
            yPercent: 8,
            scale: 1.0,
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

      gsap.utils.toArray<HTMLElement>('.service-stack-card').forEach((card, i) => {
        gsap.from(card, {
          y: 44,
          opacity: 0,
          rotateX: 8,
          transformPerspective: 1100,
          duration: 0.85,
          delay: (i % 2) * 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 88%',
            once: true,
          },
        });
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
      rotateY: nx * 4,
      rotateX: -ny * 3.5,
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
      id="services"
      data-nav-theme="dark"
      className="relative bg-[#0E0F12] text-[#F4F1EB] py-20 md:py-28 overflow-x-clip"
    >
      {/* Full-bleed Architectural Twilight Backdrop with GSAP Parallax */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          ref={bgImgRef}
          src="/images/landscape-courtyard.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-35 will-change-transform"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,15,18,0.9) 0%, rgba(14,15,18,0.68) 48%, rgba(14,15,18,0.95) 100%)',
          }}
        />
      </div>

      <div className="mm-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Right Sticky Display Column */}
          <div className="lg:col-span-5 lg:order-2 lg:sticky lg:top-32 space-y-6">
            <div className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F4F1EB]/60">
              <span className="text-[#B1111A]">✕</span>
              <span>Practice Disciplines</span>
            </div>

            <h2 className="mm-heading-section text-[#F4F1EB]">
              Six Disciplines,{' '}
              <span className="mm-italic-em font-light text-[#E4DCD0]">
                One Singular Standard.
              </span>
            </h2>

            <p className="text-[15.5px] leading-[1.65] text-[#F4F1EB]/75 max-w-md font-light">
              From initial architectural feasibility and bespoke interiors to turnkey structural construction, every phase is governed by a unified creative and engineering vision.
            </p>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/architecture"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#F4F1EB] text-[#0E0F12] text-[10.5px] font-semibold tracking-[0.16em] uppercase hover:bg-[#D9D1C7] transition-colors"
              >
                <span>Architecture Practice</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] border border-white/25 text-[#F4F1EB] text-[10.5px] font-semibold tracking-[0.16em] uppercase hover:bg-white/10 transition-colors"
              >
                <span>Consultancy Inquiry</span>
              </Link>
            </div>
          </div>

          {/* Left Staggered 3D Frosted Glass Service Cards */}
          <div className="lg:col-span-7 lg:order-1 space-y-6">
            {services.map((service, idx) => {
              const Icon = iconMap[service.id] || Compass;
              return (
                <Link
                  key={service.id}
                  to={service.route}
                  onMouseMove={handleCardMove}
                  onMouseLeave={handleCardLeave}
                  className={`service-stack-card mm-card-3d group block mm-glass-card rounded-[16px] p-7 sm:p-9 transition-colors duration-500 hover:border-white/30 hover:bg-white/[0.06] ${
                    idx % 2 === 1 ? 'lg:ml-12' : 'lg:mr-10'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="w-12 h-12 rounded-[10px] border border-white/15 bg-white/[0.04] flex items-center justify-center text-[#F4F1EB]/85 group-hover:border-[#B1111A] group-hover:text-white transition-colors">
                      <Icon className="w-5 h-5 stroke-[1.5]" />
                    </div>
                    <span className="text-[22px] font-light tracking-tight text-[#F4F1EB]/35 tabular-nums group-hover:text-[#D1343D] transition-colors">
                      {service.number}
                    </span>
                  </div>

                  <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#D1343D] mb-2">
                    {service.subtitle}
                  </p>
                  <h3 className="text-[24px] sm:text-[28px] font-medium tracking-[-0.02em] text-[#F4F1EB] flex items-center justify-between gap-3">
                    <span>{service.title}</span>
                    <ArrowUpRight className="w-5 h-5 text-[#F4F1EB]/45 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-[1.65] text-[#F4F1EB]/70">
                    {service.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                    {service.deliverables.map((d) => (
                      <span
                        key={d}
                        className="text-[10px] tracking-[0.12em] uppercase text-[#F4F1EB]/55 px-3 py-1 rounded-full border border-white/10"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
