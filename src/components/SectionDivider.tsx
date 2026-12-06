import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

interface SectionDividerProps {
  label: string;
  meta?: string;
  theme?: 'paper' | 'dark';
}

export function SectionDivider({ label, meta, theme = 'paper' }: SectionDividerProps) {
  const isDark = theme === 'dark';
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.divider-line', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
      gsap.from('.divider-label', {
        opacity: 0,
        x: -14,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      className={`w-full py-10 md:py-12 ${
        isDark ? 'bg-[#0E0F12] text-[#F4F1EB]' : 'bg-[#F4F1EB] text-[#191B20]'
      }`}
      aria-hidden="true"
    >
      <div className="mm-container flex items-center gap-4">
        <span
          className={`divider-line h-px w-8 shrink-0 ${
            isDark ? 'bg-white/15' : 'bg-[#191B20]/15'
          }`}
        />
        <span className="divider-label inline-flex items-center gap-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase whitespace-nowrap">
          <svg
            width="9"
            height="9"
            viewBox="0 0 10 10"
            fill="none"
            className="text-[#B1111A] shrink-0"
          >
            <path
              d="M1 1L9 9M9 1L1 9"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span className={isDark ? 'text-[#F4F1EB]/75' : 'text-[#191B20]/75'}>{label}</span>
          {meta ? (
            <span className={isDark ? 'text-[#F4F1EB]/40' : 'text-[#191B20]/40'}>· {meta}</span>
          ) : null}
        </span>
        <span
          className={`divider-line h-px flex-1 ${isDark ? 'bg-white/12' : 'bg-[#191B20]/12'}`}
        />
        <svg
          width="8"
          height="8"
          viewBox="0 0 10 10"
          fill="none"
          className={`shrink-0 ${isDark ? 'text-white/25' : 'text-[#191B20]/25'}`}
        >
          <path d="M1 1L9 9M9 1L1 9" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </div>
    </div>
  );
}
