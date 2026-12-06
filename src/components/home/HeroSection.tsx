import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowLeft, ArrowRight, Box } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { gsap, prefersReducedMotion } from '../../lib/gsapConfig';
import { Hero3DCanvas } from './Hero3DCanvas';

const HERO_SLIDES = [
  {
    id: 'residence',
    image: '/images/hero-residence.jpg',
    alt: 'Contemporary luxury residence twilight elevation — architectural concept visual',
    tag: 'Luxury Residences · DHA Lahore',
    title: 'The Fairways Courtyard',
    metric: '01 · Architecture & Turnkey',
    slug: '/projects/fairways-courtyard-residence',
  },
  {
    id: 'villa',
    image: '/images/modern-villa.jpg',
    alt: 'Modernist cantilevered pavilion villa — architectural concept visual',
    tag: 'Modern Villas · Contemporary',
    title: 'Cantilever Pavilion Villa',
    metric: '02 · Spatial Massing Study',
    slug: '/projects/cantilever-pavilion-villa',
  },
  {
    id: 'atrium',
    image: '/images/double-height-interior.jpg',
    alt: 'Double-height Calacatta marble interior atrium — architectural concept visual',
    tag: 'Interior Spaces · Bespoke',
    title: 'Calacatta Double-Height Atrium',
    metric: '03 · Interior Architecture',
    slug: '/projects/calacatta-double-height-atrium',
  },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // GSAP Entrance + ScrollTrigger 3D Depth Scrub
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (!reduced) {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

        tl.from('.hero-line', {
          y: 64,
          opacity: 0,
          rotateX: -18,
          transformOrigin: '50% 100%',
          duration: 1.05,
          stagger: 0.14,
        })
          .from(
            cardRef.current,
            {
              y: 42,
              opacity: 0,
              rotateX: 10,
              scale: 0.96,
              duration: 0.95,
            },
            '-=0.65'
          )
          .from(
            '.hero-hud',
            {
              y: 22,
              opacity: 0,
              duration: 0.75,
              stagger: 0.1,
            },
            '-=0.55'
          );

        if (bgLayerRef.current) {
          gsap.to(bgLayerRef.current, {
            yPercent: 14,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }

        if (stageRef.current) {
          gsap.to(stageRef.current, {
            y: -36,
            opacity: 0.35,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // GSAP Smooth 3D Cursor Parallax (60fps quickTo)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const cardRotX = cardRef.current
      ? gsap.quickTo(cardRef.current, 'rotateX', { duration: 0.65, ease: 'power3.out' })
      : null;
    const cardRotY = cardRef.current
      ? gsap.quickTo(cardRef.current, 'rotateY', { duration: 0.65, ease: 'power3.out' })
      : null;
    const headX = headlineRef.current
      ? gsap.quickTo(headlineRef.current, 'x', { duration: 0.8, ease: 'power3.out' })
      : null;
    const headY = headlineRef.current
      ? gsap.quickTo(headlineRef.current, 'y', { duration: 0.8, ease: 'power3.out' })
      : null;

    const onMouseMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      pointerRef.current = { x: nx, y: ny };

      if (window.innerWidth >= 1024) {
        cardRotY?.(nx * 5.5);
        cardRotX?.(-ny * 4.5);
        headX?.(nx * -12);
        headY?.(ny * -8);
      }
    };

    const onMouseLeave = () => {
      pointerRef.current = { x: 0, y: 0 };
      cardRotY?.(0);
      cardRotX?.(0);
      headX?.(0);
      headY?.(0);
    };

    section.addEventListener('mousemove', onMouseMove);
    section.addEventListener('mouseleave', onMouseLeave);
    return () => {
      section.removeEventListener('mousemove', onMouseMove);
      section.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  // Auto-advance 3D Hero Banner Carousel with GSAP Progress Bar
  useEffect(() => {
    if (isPaused || prefersReducedMotion()) return;

    const bar = progressBarRef.current;
    let tween: gsap.core.Tween | null = null;

    if (bar) {
      gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' });
      tween = gsap.to(bar, {
        scaleX: 1,
        duration: 6.5,
        ease: 'none',
        onComplete: () => {
          setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
        },
      });
    } else {
      const timer = window.setTimeout(() => {
        setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
      }, 6500);
      return () => window.clearTimeout(timer);
    }

    return () => {
      tween?.kill();
    };
  }, [activeSlide, isPaused]);

  const goToSlide = (nextIdx: number) => {
    setActiveSlide((nextIdx + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <section
      ref={sectionRef}
      id="top"
      data-nav-theme="dark"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative min-h-[100svh] bg-[#0E0F12] text-[#F4F1EB] flex items-end pt-28 pb-24 sm:pb-14 md:pb-16 overflow-hidden mm-perspective-stage"
    >
      {/* Multi-Slide Background Photography Carousel with Depth Scale */}
      <div ref={bgLayerRef} className="absolute inset-0 will-change-transform">
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeSlide;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isActive ? 'opacity-100 scale-[1.03]' : 'opacity-0 scale-[1.1]'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                className="w-full h-full object-cover object-center"
              />
            </div>
          );
        })}
      </div>

      {/* Real-Time Three.js 3D Architectural Pavilion Stage */}
      <Hero3DCanvas activeSlide={activeSlide} pointerRef={pointerRef} />

      {/* Atmospheric Dark Gradient Scrims */}
      <div
        className="absolute inset-0 z-[3] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(14,15,18,0.62) 0%, rgba(14,15,18,0.24) 42%, rgba(14,15,18,0.9) 100%)',
        }}
      />
      <div
        className="absolute inset-0 z-[3] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(14,15,18,0.78) 0%, rgba(14,15,18,0.32) 55%, rgba(14,15,18,0.14) 100%)',
        }}
      />

      {/* Interactive 3D Stage Content */}
      <div ref={stageRef} className="mm-container relative z-10 w-full mm-preserve-3d">
        {/* Top-Right Interactive 3D Banner Switcher HUD */}
        <div className="hero-hud mb-8 lg:mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0E0F12]/65 backdrop-blur-md px-4 py-2 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F4F1EB]/85">
            <Box className="w-3.5 h-3.5 text-[#D1343D]" />
            <span>Interactive 3D Architectural Stage</span>
          </div>

          <div className="flex items-center gap-3 rounded-full border border-white/15 bg-[#0E0F12]/65 backdrop-blur-md px-3.5 py-2">
            <Link
              to={currentSlide.slug}
              className="hidden sm:inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#F4F1EB]/85 hover:text-white pr-2 transition-colors"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#B1111A]" />
              <span>{currentSlide.title}</span>
            </Link>

            <div className="flex items-center gap-1.5">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Show 3D banner slide ${idx + 1}: ${s.title}`}
                  className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                    idx === activeSlide
                      ? 'w-7 bg-[#D1343D]'
                      : 'w-2 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1 pl-1">
              <button
                type="button"
                onClick={() => goToSlide(activeSlide - 1)}
                aria-label="Previous 3D banner slide"
                className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-[#F4F1EB]/80 hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => goToSlide(activeSlide + 1)}
                aria-label="Next 3D banner slide"
                className="w-7 h-7 rounded-full border border-white/15 flex items-center justify-center text-[#F4F1EB]/80 hover:bg-white/15 transition-colors cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Display Headline with 3D GSAP Reveal */}
        <div ref={headlineRef} className="relative z-20 mb-5 sm:mb-7 max-w-[1160px] mm-preserve-3d">
          <h1 className="mm-heading-hero text-[#F4F1EB] drop-shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
            <span className="hero-line block">
              Designing Timeless{' '}
              <span className="mm-italic-em font-light text-[#ECE6DC]">Spaces.</span>
            </span>
            <span className="hero-line block mt-1">
              Building Extraordinary{' '}
              <span className="mm-italic-em font-light text-[#ECE6DC]">Experiences.</span>
            </span>
          </h1>
        </div>

        {/* Bottom Row: 3D Tilting Glassmorphic Card + Coordinates & Slide Progress */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div
            ref={cardRef}
            className="mm-glass-card mm-card-3d relative z-10 max-w-[630px] rounded-[14px] p-6 sm:p-8 space-y-6 shadow-[0_30px_80px_rgba(0,0,0,0.48)]"
          >
            {/* Card Top Metadata Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F4F1EB]/60 border-b border-white/10 pb-3.5">
              <span className="inline-flex items-center gap-2 text-[#F4F1EB]/90">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B1111A]" />
                25 Years of Architectural Excellence
              </span>
              <span>{currentSlide.tag}</span>
            </div>

            <p className="text-[15.5px] sm:text-[17px] leading-[1.6] text-[#F4F1EB]/85 font-light">
              {siteConfig.description}
            </p>

            {/* Primary & Ghost CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link
                to="/projects"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-[10px] bg-[#F4F1EB] text-[#0E0F12] text-[10.5px] font-semibold tracking-[0.16em] uppercase hover:bg-[#D9D1C7] transition-colors duration-300"
              >
                <span>Explore Our Projects</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-[10px] border border-[#F4F1EB]/40 text-[#F4F1EB] text-[10.5px] font-semibold tracking-[0.16em] uppercase hover:bg-[#F4F1EB]/12 transition-colors duration-300"
              >
                <span>Discuss Your Project</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Subtle GSAP Slide Progress Bar */}
            <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
              <div
                ref={progressBarRef}
                className="h-full w-full bg-gradient-to-r from-[#B1111A] to-[#F4F1EB]"
              />
            </div>
          </div>

          {/* Bottom-Right Coordinates & Scroll Cue */}
          <div className="hero-hud hidden sm:flex items-center gap-4 text-[10px] font-medium tracking-[0.2em] uppercase text-[#F4F1EB]/60 pb-2 lg:pr-44">
            <span className="tabular-nums font-mono text-[#F4F1EB]/80">
              0{activeSlide + 1} / 0{HERO_SLIDES.length}
            </span>
            <span className="h-3 w-px bg-white/20" />
            <span className="tabular-nums">{siteConfig.coordinates}</span>
            <span className="h-3 w-px bg-white/20" />
            <a
              href="#about"
              className="inline-flex items-center gap-1.5 text-[#F4F1EB]/80 hover:text-white transition-colors"
            >
              <span>Scroll</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
