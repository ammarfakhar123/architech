import { useEffect, useRef, useState } from 'react';
import { processSteps } from '../../data/process';
import { gsap, prefersReducedMotion } from '../../lib/gsapConfig';

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const blueprintBoxRef = useRef<HTMLDivElement>(null);
  const activeDetailRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const nodePositions = [
    { cx: 210, cy: 112 },
    { cx: 282, cy: 158 },
    { cx: 300, cy: 218 },
    { cx: 196, cy: 274 },
    { cx: 132, cy: 232 },
  ];

  // GSAP ScrollTrigger blueprint line-draw & accordion entrance
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const shapes = section.querySelectorAll<SVGGeometryElement>('.blueprint-draw');
      shapes.forEach((shape) => {
        const len = shape.getTotalLength ? shape.getTotalLength() : 400;
        gsap.set(shape, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.to('.blueprint-draw', {
        strokeDashoffset: 0,
        duration: 1.4,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: blueprintBoxRef.current,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.process-step-row', {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.process-accordion',
          start: 'top 84%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // GSAP transition when active step changes
  useEffect(() => {
    if (prefersReducedMotion() || !activeDetailRef.current) return;
    gsap.fromTo(
      activeDetailRef.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' }
    );
  }, [activeIdx]);

  const handleBlueprintMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion() || window.innerWidth < 1024) return;
    const box = e.currentTarget;
    const rect = box.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    gsap.to(box, {
      rotateY: nx * 7,
      rotateX: -ny * 7,
      transformPerspective: 1000,
      duration: 0.45,
      ease: 'power2.out',
    });
  };

  const handleBlueprintLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion()) return;
    gsap.to(e.currentTarget, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: 'power3.out',
    });
  };

  return (
    <section
      ref={sectionRef}
      id="process"
      data-nav-theme="dark"
      className="bg-[#0E0F12] text-[#F4F1EB] py-20 md:py-28 mm-perspective-stage"
    >
      <div className="mm-container">
        <h2 className="mm-heading-section text-[#F4F1EB] mb-12 md:mb-16">
          Five Steps <span className="mm-italic-em font-light text-[#E4DCD0]">to Reality</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Left Interactive 3D Isometric Architectural Blueprint */}
          <div className="lg:col-span-5">
            <div
              ref={blueprintBoxRef}
              onMouseMove={handleBlueprintMove}
              onMouseLeave={handleBlueprintLeave}
              className="mm-card-3d relative aspect-square max-w-[460px] mx-auto rounded-[16px] border border-white/10 bg-[#12141A] p-6 flex items-center justify-center overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
            >
              {/* Architectural Corner Registration Marks */}
              <span className="absolute top-4 left-4 w-4 h-4 border-t border-l border-white/30" />
              <span className="absolute top-4 right-4 w-4 h-4 border-t border-r border-white/30" />
              <span className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-white/30" />
              <span className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-white/30" />

              <svg
                viewBox="0 0 420 380"
                className="w-full h-full"
                aria-hidden="true"
              >
                {/* Base Isometric Plot Grid */}
                <polygon
                  points="210,48 368,144 210,240 52,144"
                  fill="none"
                  stroke="rgba(244,241,235,0.22)"
                  strokeWidth="1.2"
                  className="blueprint-draw"
                />
                <polygon
                  points="210,82 330,155 210,228 90,155"
                  fill="none"
                  stroke="rgba(244,241,235,0.14)"
                  strokeDasharray="5 5"
                  strokeWidth="1"
                />
                {/* Elevated Architectural Volume */}
                <polygon
                  points="210,126 350,210 210,296 70,210"
                  fill="rgba(255,255,255,0.02)"
                  stroke="rgba(244,241,235,0.34)"
                  strokeWidth="1.3"
                  className="blueprint-draw"
                />
                <line
                  x1="210"
                  y1="48"
                  x2="210"
                  y2="296"
                  stroke="rgba(244,241,235,0.12)"
                  strokeDasharray="4 4"
                />
                <line
                  x1="70"
                  y1="210"
                  x2="350"
                  y2="210"
                  stroke="rgba(244,241,235,0.1)"
                  strokeDasharray="4 4"
                />

                {/* 5 Interactive Step Nodes */}
                {nodePositions.map((pos, i) => {
                  const active = i === activeIdx;
                  return (
                    <g
                      key={i}
                      onClick={() => setActiveIdx(i)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={pos.cx}
                        cy={pos.cy}
                        r={active ? 22 : 14}
                        fill={active ? 'rgba(177,17,26,0.24)' : 'rgba(255,255,255,0.03)'}
                        stroke={active ? '#D1343D' : 'rgba(244,241,235,0.3)'}
                        strokeWidth={active ? '1.8' : '1'}
                        className="transition-all duration-500"
                      />
                      <circle
                        cx={pos.cx}
                        cy={pos.cy}
                        r={active ? 5.5 : 3.2}
                        fill={active ? '#F4F1EB' : 'rgba(244,241,235,0.55)'}
                        className="transition-all duration-500"
                      />
                    </g>
                  );
                })}
              </svg>

              <div className="absolute bottom-5 left-6 right-6 flex items-center justify-between text-[10px] font-mono tracking-[0.18em] uppercase text-[#F4F1EB]/55">
                <span>{processSteps[activeIdx].metric}</span>
                <span>0{activeIdx + 1} / 05</span>
              </div>
            </div>
          </div>

          {/* Right Interactive 5-Step Accordion */}
          <div className="process-accordion lg:col-span-7 divide-y divide-white/12 border-y border-white/12">
            {processSteps.map((step, idx) => {
              const isOpen = idx === activeIdx;
              return (
                <div key={step.number} className="process-step-row py-5 sm:py-6">
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex items-start sm:items-center gap-5 sm:gap-7 cursor-pointer group"
                  >
                    <span
                      className={`text-[11px] font-mono tracking-widest pt-1 sm:pt-0 transition-colors ${
                        isOpen ? 'text-[#D1343D]' : 'text-[#F4F1EB]/35 group-hover:text-[#F4F1EB]/65'
                      }`}
                    >
                      {step.number}
                    </span>

                    <span
                      className={`text-[21px] sm:text-[26px] font-normal tracking-[-0.02em] transition-colors ${
                        isOpen ? 'text-[#F4F1EB]' : 'text-[#F4F1EB]/55 group-hover:text-[#F4F1EB]/90'
                      }`}
                    >
                      {step.title}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      ref={activeDetailRef}
                      className="pl-9 sm:pl-12 pt-3.5 pr-4 space-y-2.5"
                    >
                      <p className="text-[15px] leading-[1.65] text-[#F4F1EB]/78 max-w-2xl">
                        {step.summary}
                      </p>
                      <p className="text-[10.5px] font-semibold tracking-[0.18em] uppercase text-[#D1343D]">
                        {step.detail}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
