import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { PROJECT_CATEGORIES, projects, type ProjectCategory } from '../../data/projects';
import { gsap, prefersReducedMotion } from '../../lib/gsapConfig';

export function ProjectsRailSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const dragState = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });

  const [activeCat, setActiveCat] = useState<'All' | ProjectCategory>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [hovered, setHovered] = useState(false);

  const filtered =
    activeCat === 'All' ? projects : projects.filter((p) => p.category === activeCat);

  // GSAP Staggered 3D Entrance on category change & scroll into view
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.project-carousel-card',
        { opacity: 0, y: 36, rotateY: 8, scale: 0.96, transformPerspective: 1200 },
        {
          opacity: 1,
          y: 0,
          rotateY: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [activeCat]);

  // Smooth Auto-Play Carousel cycling
  useEffect(() => {
    if (!autoPlay || hovered || filtered.length <= 1 || prefersReducedMotion()) return;

    const timer = window.setInterval(() => {
      const el = railRef.current;
      if (!el) return;
      const cardWidth = Math.min(410, el.clientWidth * 0.82) + 20;
      setActiveIndex((prev) => {
        const next = (prev + 1) % filtered.length;
        el.scrollTo({ left: next * cardWidth, behavior: 'smooth' });
        return next;
      });
    }, 4500);

    return () => window.clearInterval(timer);
  }, [autoPlay, hovered, filtered.length]);

  const handleSelectCat = (cat: 'All' | ProjectCategory) => {
    setActiveCat(cat);
    setActiveIndex(0);
    if (railRef.current) {
      railRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const scrollToIndex = (nextIdx: number) => {
    const el = railRef.current;
    if (!el || filtered.length === 0) return;
    const clamped = Math.max(0, Math.min(filtered.length - 1, nextIdx));
    const cardWidth = Math.min(410, el.clientWidth * 0.82) + 20;
    setActiveIndex(clamped);
    el.scrollTo({ left: clamped * cardWidth, behavior: 'smooth' });
  };

  const scrollByCard = (dir: -1 | 1) => {
    const nextIdx = (activeIndex + dir + filtered.length) % filtered.length;
    scrollToIndex(nextIdx);
  };

  const handleScroll = () => {
    const el = railRef.current;
    if (!el || filtered.length === 0) return;
    const cardWidth = Math.min(410, el.clientWidth * 0.82) + 20;
    const idx = Math.min(
      filtered.length - 1,
      Math.max(0, Math.round(el.scrollLeft / cardWidth))
    );
    setActiveIndex(idx);
  };

  // Drag-to-scroll handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = railRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = railRef.current;
    if (!el || !dragState.current.isDown) return;
    const x = e.pageX - el.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.35;
    if (Math.abs(walk) > 6) {
      dragState.current.moved = true;
    }
    el.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const endDrag = () => {
    dragState.current.isDown = false;
  };

  // GSAP 3D Hover Tilt per card
  const handleCardMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion() || window.innerWidth < 1024) return;
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    gsap.to(card, {
      rotateY: nx * 6,
      rotateX: -ny * 5,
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
      duration: 0.55,
      ease: 'power3.out',
    });
  };

  const progressPercent =
    filtered.length > 0 ? ((activeIndex + 1) / filtered.length) * 100 : 100;

  return (
    <section
      ref={sectionRef}
      id="projects"
      data-nav-theme="paper"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        endDrag();
      }}
      className="bg-[#F4F1EB] text-[#191B20] pb-16 md:pb-24 overflow-hidden"
    >
      <div className="mm-container">
        {/* Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <h2 className="mm-heading-rail text-[#191B20]">
            Curated <span className="mm-italic-em font-normal">Portfolio</span>
          </h2>
          <p className="max-w-md text-[14.5px] leading-relaxed text-[#5A5D66]">
            Architectural &amp; interior typology studies across five core disciplines. Drag, swipe, or cycle through our interactive 3D project carousel.
          </p>
        </div>

        {/* Filter Tab Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by architectural category"
          className="flex flex-wrap items-center gap-x-7 gap-y-3 border-b border-[#191B20]/10 pb-4 mb-9"
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const isActive = activeCat === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleSelectCat(cat)}
                className={`relative pb-1.5 text-[10.5px] font-semibold tracking-[0.18em] uppercase transition-colors cursor-pointer inline-flex items-center gap-2 ${
                  isActive
                    ? 'text-[#191B20]'
                    : 'text-[#191B20]/45 hover:text-[#191B20]/80'
                }`}
              >
                {isActive && <span className="text-[#B1111A] text-[9px]">✕</span>}
                <span>{cat}</span>
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#191B20]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Draggable 3D Carousel Rail */}
      <div
        ref={railRef}
        data-cursor="drag"
        onScroll={handleScroll}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={endDrag}
        className="mm-rail-scroll flex gap-5 overflow-x-auto snap-x snap-mandatory px-5 sm:px-8 lg:px-16 scroll-pl-5 sm:scroll-pl-8 lg:scroll-pl-16 cursor-grab active:cursor-grabbing py-2"
      >
        {filtered.map((project) => (
          <Link
            key={project.slug}
            to={`/projects/${project.slug}`}
            data-cursor="view"
            onClick={(e) => {
              if (dragState.current.moved) {
                e.preventDefault();
                dragState.current.moved = false;
              }
            }}
            onMouseMove={handleCardMove}
            onMouseLeave={handleCardLeave}
            draggable={false}
            className="project-carousel-card mm-card-3d group relative snap-start shrink-0 w-[82vw] sm:w-[370px] lg:w-[410px] h-[480px] sm:h-[520px] rounded-[14px] overflow-hidden bg-[#191B20] block select-none shadow-[0_20px_50px_rgba(14,15,18,0.12)]"
          >
            <img
              src={project.heroImage}
              alt={`${project.title} — ${project.category} architectural concept placeholder`}
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
              loading="lazy"
              draggable={false}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'linear-gradient(180deg, rgba(14,15,18,0.35) 0%, rgba(14,15,18,0.05) 42%, rgba(14,15,18,0.78) 100%)',
              }}
            />

            {/* Top Frosted Category + Placeholder Status Pill */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0E0F12]/55 backdrop-blur-md border border-white/15 px-3.5 py-1.5 text-[9.5px] font-semibold tracking-[0.16em] uppercase text-[#F4F1EB]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B1111A]" />
                <span>{project.category}</span>
              </span>
              <span className="rounded-full bg-[#0E0F12]/45 backdrop-blur-md border border-white/10 px-2.5 py-1 text-[8.5px] tracking-[0.14em] uppercase text-[#F4F1EB]/75">
                Concept Study
              </span>
            </div>

            {/* Bottom Glassmorphic Info Box */}
            <div className="absolute bottom-3.5 left-3.5 right-3.5 rounded-[12px] mm-glass-dark p-5 text-[#F4F1EB] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1">
              <p className="text-[9.5px] font-semibold tracking-[0.18em] uppercase text-[#F4F1EB]/60">
                {project.location}
              </p>
              <h3 className="mt-1.5 text-[21px] sm:text-[23px] font-medium leading-[1.2] tracking-[-0.02em] text-[#F4F1EB]">
                {project.title}
              </h3>
              <div className="mt-4 pt-3 border-t border-white/12 flex items-center justify-between text-[12px] text-[#F4F1EB]/75">
                <span>{project.scaleLabel}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom Progress Bar + Dots + Counter + Arrows + Auto-Play Toggle */}
      <div className="mm-container mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
        <div className="flex-1 min-w-[140px] h-[2px] bg-[#191B20]/12 overflow-hidden rounded-full">
          <div
            className="h-full bg-[#191B20] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Slide Indicator Dots */}
        <div className="hidden md:flex items-center gap-1.5">
          {filtered.map((p, idx) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => scrollToIndex(idx)}
              aria-label={`Jump to project ${idx + 1}: ${p.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? 'w-6 bg-[#B1111A]'
                  : 'w-1.5 bg-[#191B20]/25 hover:bg-[#191B20]/55'
              }`}
            />
          ))}
        </div>

        <span className="text-[11px] font-mono tracking-[0.14em] text-[#191B20]/65 tabular-nums shrink-0">
          {String(activeIndex + 1).padStart(2, '0')} /{' '}
          {String(filtered.length).padStart(2, '0')}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setAutoPlay((v) => !v)}
            aria-label={autoPlay ? 'Pause carousel auto-play' : 'Start carousel auto-play'}
            className="w-10 h-10 rounded-full border border-[#191B20]/20 flex items-center justify-center text-[#191B20] hover:bg-[#191B20] hover:text-[#F4F1EB] transition-colors cursor-pointer"
          >
            {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous project"
            className="w-10 h-10 rounded-full border border-[#191B20]/20 flex items-center justify-center text-[#191B20] hover:bg-[#191B20] hover:text-[#F4F1EB] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next project"
            className="w-10 h-10 rounded-full border border-[#191B20]/20 flex items-center justify-center text-[#191B20] hover:bg-[#191B20] hover:text-[#F4F1EB] transition-colors cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <Link
          to="/projects"
          className="hidden sm:inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#191B20] hover:text-[#B1111A] transition-colors shrink-0"
        >
          <span>All Projects</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}
