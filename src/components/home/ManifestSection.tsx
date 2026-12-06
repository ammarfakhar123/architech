import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { CountUpStat } from '../CountUpStat';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../../lib/gsapConfig';

const MANIFESTO_TEXT =
  'For the past 25 years, Mazhar Munir has been transforming architectural visions into extraordinary spaces. Combining creativity, precision, and sophisticated design, our firm delivers architectural, interior, and construction solutions that reflect individuality and timeless elegance.';

export function ManifestSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const words = MANIFESTO_TEXT.split(' ');
  const [litCount, setLitCount] = useState(prefersReducedMotion() ? words.length : 8);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (prefersReducedMotion()) {
      setLitCount(words.length);
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 78%',
        end: 'center 42%',
        scrub: true,
        onUpdate: (self) => {
          const next = Math.max(6, Math.min(words.length, Math.round(self.progress * words.length)));
          setLitCount(next);
        },
      });

      if (imageCardRef.current) {
        gsap.from(imageCardRef.current, {
          y: 48,
          opacity: 0,
          rotateY: -8,
          transformPerspective: 1200,
          duration: 1.0,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: imageCardRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      }

      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.1, yPercent: -5 },
          {
            scale: 1.0,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: imageCardRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      gsap.from('.manifest-kpi > div', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.manifest-kpi',
          start: 'top 88%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [words.length]);

  return (
    <section
      ref={sectionRef}
      id="about"
      data-nav-theme="paper"
      className="relative bg-[#F4F1EB] text-[#191B20] pt-20 md:pt-28 pb-12 md:pb-16"
    >
      <div className="mm-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Portrait Architectural Image with GSAP Parallax */}
          <div className="lg:col-span-5">
            <div
              ref={imageCardRef}
              className="relative rounded-[14px] overflow-hidden bg-[#EAE5DC] aspect-[4/5] shadow-[0_24px_60px_rgba(14,15,18,0.08)]"
            >
              <img
                ref={imageRef}
                src="/images/marble-staircase.jpg"
                alt="Sculptural cantilevered marble staircase — placeholder interior study"
                className="w-full h-full object-cover object-center will-change-transform"
                loading="lazy"
              />
              <div className="absolute bottom-4 left-4 right-4 rounded-[10px] bg-[#0E0F12]/70 backdrop-blur-md border border-white/10 px-4 py-2.5 flex items-center justify-between text-[10px] tracking-[0.16em] uppercase text-[#F4F1EB]/85">
                <span>Architectural Study · Interior Detail</span>
                <span className="text-[#F4F1EB]/55">Placeholder</span>
              </div>
            </div>
          </div>

          {/* Right Editorial Manifest + Experience & Trust KPI Strip */}
          <div className="lg:col-span-7 relative lg:pr-8">
            <div
              className="hidden xl:flex items-center gap-2 absolute -right-6 top-2 origin-top-right -rotate-90 text-[10px] font-semibold tracking-[0.22em] uppercase text-[#191B20]/40"
              aria-hidden="true"
            >
              <span className="text-[#B1111A]">✕</span>
              <span>Heritage</span>
            </div>

            <div className="mb-5 flex items-center gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B1111A]" />
              <h2 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#191B20]/65">
                A Legacy of Architectural Excellence
              </h2>
            </div>

            {/* Word-by-word GSAP Scroll-Illuminating Typography */}
            <p className="text-[25px] sm:text-[31px] xl:text-[38px] font-medium leading-[1.24] tracking-[-0.024em]">
              {words.map((word, i) => {
                const isLit = i < litCount;
                return (
                  <span
                    key={`${word}-${i}`}
                    className={`transition-colors duration-300 ${
                      isLit ? 'text-[#191B20]' : 'text-[#191B20]/20'
                    }`}
                  >
                    {word}{' '}
                  </span>
                );
              })}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[15px] text-[#5A5D66] max-w-xl leading-relaxed">
                Headquartered in DHA Lahore, our studio unites architecture, interior curation, and precision construction under one accountable consultancy.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#191B20] hover:text-[#B1111A] transition-colors"
              >
                <span>Our 25-Year Story</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Verified Experience & Trust Strip */}
            <div className="manifest-kpi mt-10 pt-8 border-t border-[#191B20]/12 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-[#191B20]/12">
              <CountUpStat
                end={siteConfig.experienceYears}
                label="Years of Experience"
                sublabel="Design & Construction Practice"
              />
              <CountUpStat
                end={4.8}
                decimals={1}
                suffix="/5"
                label="Google Rating"
                sublabel="Client Satisfaction Score"
                accent
              />
              <CountUpStat
                end={siteConfig.googleReviewsCount}
                label="Google Reviews"
                sublabel="Verified Client Testimonials"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
