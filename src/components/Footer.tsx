import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Instagram, Phone, MapPin, ArrowUpRight, Star } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { BrandLogo } from './BrandLogo';
import { gsap, prefersReducedMotion } from '../lib/gsapConfig';

const footerColumns = [
  {
    title: 'Studio',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About Us', to: '/about' },
      { label: 'Architecture', to: '/architecture' },
      { label: 'Interior Design', to: '/interior-design' },
      { label: 'Construction', to: '/construction' },
    ],
  },
  {
    title: 'Portfolio',
    links: [
      { label: 'All Projects', to: '/projects' },
      { label: 'Luxury Residences', to: '/projects?category=Luxury+Residences' },
      { label: 'Modern Villas', to: '/projects?category=Modern+Villas' },
      { label: 'Classical Architecture', to: '/projects?category=Classical+Architecture' },
      { label: 'Interior Spaces', to: '/projects?category=Interior+Spaces' },
      { label: 'Commercial Projects', to: '/projects?category=Commercial+Projects' },
    ],
  },
  {
    title: 'Consultancy',
    links: [
      { label: 'Contact Studio', to: '/contact' },
      { label: 'Discuss Your Project', to: '/contact#inquiry-form' },
      { label: 'Google Rating · 4.8/5', to: '/about#reviews' },
    ],
  },
];

export function Footer() {
  const [openCol, setOpenCol] = useState<string | null>(null);
  const [lahoreTime, setLahoreTime] = useState('');
  const footerRef = useRef<HTMLElement>(null);
  const watermarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tick = () => {
      try {
        setLahoreTime(
          new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Asia/Karachi',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setLahoreTime('');
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const footer = footerRef.current;
    if (!footer || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (watermarkRef.current) {
        gsap.fromTo(
          watermarkRef.current,
          { x: 40, opacity: 0.02 },
          {
            x: -20,
            opacity: 0.045,
            ease: 'none',
            scrollTrigger: {
              trigger: footer,
              start: 'top bottom',
              end: 'bottom bottom',
              scrub: true,
            },
          }
        );
      }
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#0E0F12] text-[#F4F1EB] pt-16 md:pt-24 pb-10 overflow-hidden"
    >
      {/* Reference-inspired centered top architectural accent bar */}
      <div
        className="hidden md:block absolute top-0 left-1/2 -translate-x-1/2 w-[80%] max-w-[1320px] h-[6px] bg-[#B1111A]"
        aria-hidden="true"
      />

      {/* Oversized subtle architectural monogram watermark */}
      <div
        ref={watermarkRef}
        className="pointer-events-none select-none absolute -bottom-10 right-6 md:right-14 text-[180px] md:text-[320px] font-bold leading-none tracking-[-0.06em] text-white/[0.035]"
        aria-hidden="true"
      >
        MM
      </div>

      <div className="mm-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-14 border-b border-white/12">
          {/* Brand Column */}
          <div className="lg:col-span-5 space-y-6">
            <Link to="/" className="inline-block" aria-label="Mazhar Munir Home">
              <BrandLogo variant="light-on-dark" className="h-[28px] md:h-[32px]" />
            </Link>

            <p className="text-[22px] sm:text-[26px] md:text-[30px] font-light leading-[1.2] tracking-[-0.02em] text-[#F4F1EB]/90 max-w-md">
              Designing Timeless Spaces.{' '}
              <span className="mm-italic-em text-[#D9D1C7]">
                Building Extraordinary Experiences.
              </span>
            </p>

            <a
              href={siteConfig.phoneHref}
              className="block text-[26px] sm:text-[34px] font-light tracking-[-0.02em] tabular-nums text-[#F4F1EB] hover:text-[#D1343D] transition-colors"
            >
              {siteConfig.phoneDisplay}
            </a>

            <div className="space-y-2 text-[14px] text-[#F4F1EB]/65 max-w-sm">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B1111A] shrink-0 mt-1" />
                <span>{siteConfig.address}</span>
              </p>
              <p className="text-[11px] tracking-[0.16em] uppercase text-[#F4F1EB]/45 pl-6">
                {siteConfig.hours}
              </p>
            </div>
          </div>

          {/* 3 Link Columns */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-8">
            {footerColumns.map((col) => {
              const isOpen = openCol === col.title;
              return (
                <div
                  key={col.title}
                  className="border-b border-white/12 md:border-none pb-2 md:pb-0"
                >
                  <button
                    type="button"
                    onClick={() => setOpenCol(isOpen ? null : col.title)}
                    className="w-full py-3.5 flex items-center justify-between md:hidden text-left text-[11px] font-semibold tracking-[0.2em] uppercase text-[#F4F1EB]/75"
                    aria-expanded={isOpen}
                  >
                    <span>{col.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <h3 className="hidden md:block text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#F4F1EB]/45 mb-5">
                    {col.title}
                  </h3>

                  <ul
                    className={`${
                      isOpen ? 'block pb-4' : 'hidden'
                    } md:block space-y-2.5`}
                  >
                    {col.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.to}
                          className="text-[14.5px] text-[#F4F1EB]/78 hover:text-white transition-colors duration-300 inline-flex items-center gap-1.5"
                        >
                          <span>{link.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sub-footer strip */}
        <div className="py-7 border-b border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-4 text-[10.5px] tracking-[0.18em] uppercase text-[#F4F1EB]/55">
            <span>25 Years of Excellence</span>
            <span className="h-3 w-px bg-white/15" />
            <span className="inline-flex items-center gap-1.5 text-[#F4F1EB]/80">
              <Star className="w-3 h-3 fill-[#B1111A] text-[#B1111A]" />
              {siteConfig.googleRating} Google Rating · {siteConfig.googleReviewsCount} Reviews
            </span>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[#F4F1EB]/75 hover:border-[#B1111A] hover:text-white transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={siteConfig.phoneHref}
              aria-label="Call Mazhar Munir"
              className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-[#F4F1EB]/75 hover:border-[#B1111A] hover:text-white transition-colors"
            >
              <Phone className="w-4 h-4" />
            </a>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/15 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#F4F1EB]/80 hover:border-[#B1111A] hover:text-white transition-colors"
            >
              <span>WhatsApp</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Bottom Legal & Coordinates Bar */}
        <div className="pt-6 pb-16 sm:pb-8 md:pr-44 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-[10.5px] tracking-[0.16em] uppercase text-[#F4F1EB]/40">
          <p>© {new Date().getFullYear()} {siteConfig.fullName}</p>
          <p className="tabular-nums">
            {siteConfig.coordinates} · PKT {lahoreTime}
          </p>
          <p>DHA Lahore · Pakistan</p>
        </div>
      </div>
    </footer>
  );
}
