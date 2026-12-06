import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

type CursorMode = 'default' | 'pointer' | 'view' | 'drag';

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [overPaper, setOverPaper] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!finePointer || prefersReducedMotion()) return;

    setEnabled(true);
    document.body.classList.add('mm-custom-cursor-active');

    return () => {
      document.body.classList.remove('mm-custom-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    gsap.set([dot, ring], { xPercent: -50, yPercent: -50 });

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.14, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.14, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.42, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.42, ease: 'power3.out' });

    const resolveContext = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setMode('default');
        return;
      }

      // Hide custom cursor smoothly over embedded iframes (Google Maps)
      if (target.closest('iframe')) {
        setVisible(false);
        return;
      }

      const paperSection = target.closest('[data-nav-theme]');
      const theme = paperSection?.getAttribute('data-nav-theme');
      setOverPaper(theme === 'paper');

      const cursorHintEl = target.closest('[data-cursor]');
      const hint = cursorHintEl?.getAttribute('data-cursor');
      if (hint === 'view') {
        setMode('view');
        return;
      }
      if (hint === 'drag') {
        setMode('drag');
        return;
      }

      if (target.closest('a, button, input, select, textarea, [role="tab"], [role="button"]')) {
        setMode('pointer');
        return;
      }

      setMode('default');
    };

    const onMouseMove = (e: MouseEvent) => {
      setVisible(true);
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      resolveContext(e.target);
    };

    const onMouseDown = () => {
      gsap.to(ring, { scale: 0.78, duration: 0.18, ease: 'power2.out' });
      gsap.to(dot, { scale: 1.6, duration: 0.18, ease: 'power2.out' });
    };

    const onMouseUp = () => {
      const targetScale = mode === 'view' || mode === 'drag' ? 1.85 : mode === 'pointer' ? 1.35 : 1;
      gsap.to(ring, { scale: targetScale, duration: 0.32, ease: 'elastic.out(1, 0.5)' });
      gsap.to(dot, { scale: 1, duration: 0.24, ease: 'power2.out' });
    };

    const onMouseLeave = () => {
      setVisible(false);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.documentElement.addEventListener('mouseleave', onMouseLeave);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.documentElement.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [enabled, mode]);

  // Animate ring & label transitions when cursor mode changes
  useEffect(() => {
    if (!enabled) return;
    const ring = ringRef.current;
    const dot = dotRef.current;
    const label = labelRef.current;
    if (!ring || !dot) return;

    if (mode === 'view' || mode === 'drag') {
      gsap.to(ring, { scale: 1.85, duration: 0.35, ease: 'power3.out' });
      gsap.to(dot, { opacity: 0, scale: 0.4, duration: 0.2 });
      if (label) {
        gsap.to(label, { opacity: 1, scale: 1, duration: 0.25, ease: 'power2.out' });
      }
    } else if (mode === 'pointer') {
      gsap.to(ring, { scale: 1.35, duration: 0.3, ease: 'power3.out' });
      gsap.to(dot, { opacity: 1, scale: 0.85, duration: 0.2 });
      if (label) {
        gsap.to(label, { opacity: 0, scale: 0.6, duration: 0.15 });
      }
    } else {
      gsap.to(ring, { scale: 1, duration: 0.3, ease: 'power3.out' });
      gsap.to(dot, { opacity: 1, scale: 1, duration: 0.2 });
      if (label) {
        gsap.to(label, { opacity: 0, scale: 0.6, duration: 0.15 });
      }
    }
  }, [enabled, mode]);

  if (!enabled) return null;

  const isExpandedLabel = mode === 'view' || mode === 'drag';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[200] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Trailing Outer Architectural Ring */}
      <div
        ref={ringRef}
        className={`fixed top-0 left-0 w-9 h-9 rounded-full flex items-center justify-center transition-colors duration-300 ${
          isExpandedLabel
            ? 'bg-[#B1111A]/90 border border-[#D1343D] text-[#F4F1EB] shadow-[0_8px_24px_rgba(177,17,26,0.35)]'
            : mode === 'pointer'
            ? overPaper
              ? 'border border-[#B1111A] bg-[#B1111A]/10'
              : 'border border-[#D1343D] bg-[#D1343D]/15'
            : overPaper
            ? 'border border-[#191B20]/40 bg-transparent'
            : 'border border-[#F4F1EB]/45 bg-transparent'
        }`}
      >
        <span
          ref={labelRef}
          className="opacity-0 text-[6.5px] font-semibold tracking-[0.18em] uppercase text-[#F4F1EB] select-none"
        >
          {mode === 'view' ? 'VIEW' : mode === 'drag' ? 'DRAG' : ''}
        </span>
      </div>

      {/* Precision Inner Dot */}
      <div
        ref={dotRef}
        className={`fixed top-0 left-0 w-1.5 h-1.5 rounded-full transition-colors duration-200 ${
          mode === 'pointer'
            ? 'bg-[#B1111A]'
            : overPaper
            ? 'bg-[#191B20]'
            : 'bg-[#F4F1EB]'
        }`}
      />
    </div>
  );
}
