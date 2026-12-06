import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

interface SubpageHeroProps {
  breadcrumb: { label: string; to?: string }[];
  title: string;
  italicWord?: string;
  lead: string;
  image: string;
  stats?: { value: string; label: string }[];
}

export function SubpageHero({
  breadcrumb,
  title,
  italicWord,
  lead,
  image,
  stats,
}: SubpageHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.subhero-reveal', {
        y: 34,
        opacity: 0,
        rotateX: -10,
        transformPerspective: 1100,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 12,
          scale: 1.1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [title]);

  return (
    <section
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative min-h-[68vh] md:min-h-[76vh] bg-[#0E0F12] text-[#F4F1EB] flex items-end pt-28 pb-14 md:pb-20 overflow-hidden mm-perspective-stage"
    >
      <img
        ref={bgRef}
        src={image}
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center opacity-55 scale-[1.02] will-change-transform"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(14,15,18,0.72) 0%, rgba(14,15,18,0.42) 45%, rgba(14,15,18,0.92) 100%)',
        }}
      />

      <div className="mm-container relative z-10">
        <nav
          aria-label="Breadcrumb"
          className="subhero-reveal mb-6 flex flex-wrap items-center gap-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F4F1EB]/55"
        >
          {breadcrumb.map((item, idx) => (
            <span key={item.label} className="inline-flex items-center gap-2.5">
              {idx > 0 && <span className="text-white/25">/</span>}
              {item.to ? (
                <Link to={item.to} className="hover:text-white transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-[#F4F1EB]/90">{item.label}</span>
              )}
            </span>
          ))}
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="subhero-reveal lg:col-span-8">
            <h1 className="mm-heading-hero text-[#F4F1EB]">
              {title}{' '}
              {italicWord ? (
                <span className="mm-italic-em font-light text-[#E5DDD2]">{italicWord}</span>
              ) : null}
            </h1>
            <p className="mt-6 max-w-2xl text-[16.5px] md:text-[18px] leading-[1.6] text-[#F4F1EB]/80 font-light">
              {lead}
            </p>
          </div>

          {stats && stats.length > 0 && (
            <div className="subhero-reveal lg:col-span-4 flex items-center lg:justify-end gap-8 md:gap-10">
              {stats.map((s, idx) => (
                <div
                  key={s.label}
                  className={idx > 0 ? 'pl-8 border-l border-white/15' : ''}
                >
                  <p className="text-[34px] md:text-[44px] font-light leading-none tabular-nums text-[#F4F1EB]">
                    {s.value}
                  </p>
                  <p className="mt-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F4F1EB]/55">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
