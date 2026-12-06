import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface CountUpStatProps {
  end: number;
  decimals?: number;
  suffix?: string;
  label: string;
  sublabel?: string;
  accent?: boolean;
}

export function CountUpStat({
  end,
  decimals = 0,
  suffix = '',
  label,
  sublabel,
  accent = false,
}: CountUpStatProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [val, setVal] = useState(prefersReduced ? end : 0);

  useEffect(() => {
    if (prefersReduced) {
      setVal(end);
      return;
    }
    if (!isInView) return;

    const duration = 1100;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(end * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setVal(end);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isInView, end, prefersReduced]);

  const formatted = decimals > 0 ? val.toFixed(decimals) : Math.round(val).toString();

  return (
    <div ref={ref} className="pt-5 md:pt-0 md:px-6 first:pl-0 last:pr-0">
      <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#191B20]/50 mb-2">
        {label}
      </p>
      <p
        className={`text-[36px] sm:text-[44px] lg:text-[52px] font-light leading-none tracking-[-0.03em] tabular-nums ${
          accent ? 'text-[#B1111A]' : 'text-[#191B20]'
        }`}
      >
        {formatted}
        {suffix ? <span className="text-[0.65em] opacity-65 ml-0.5">{suffix}</span> : null}
      </p>
      {sublabel ? (
        <p className="mt-1.5 text-[12px] text-[#5A5D66]">{sublabel}</p>
      ) : null}
    </div>
  );
}
