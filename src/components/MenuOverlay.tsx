import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronDown, Instagram, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { PROJECT_CATEGORIES } from '../data/projects';
import { BrandLogo } from './BrandLogo';

interface MenuOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MenuOverlay({ isOpen, onClose }: MenuOverlayProps) {
  const [projectsExpanded, setProjectsExpanded] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const primaryItems = [
    { num: '01', label: 'Home', to: '/' },
    { num: '02', label: 'About Us', to: '/about' },
    { num: '03', label: 'Architecture', to: '/architecture' },
    { num: '04', label: 'Interior Design', to: '/interior-design' },
    { num: '05', label: 'Construction', to: '/construction' },
    { num: '06', label: 'Projects', to: '/projects', expandable: true },
    { num: '07', label: 'Contact Us', to: '/contact' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="site-menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[100] bg-[#0E0F12]/97 backdrop-blur-2xl text-[#F4F1EB] flex flex-col overflow-y-auto"
        >
          {/* Sticky Top Bar (always visible, never clipped) */}
          <div className="sticky top-0 z-20 bg-[#0E0F12]/95 backdrop-blur-xl border-b border-white/15">
            <div className="mm-container h-[84px] md:h-[96px] flex items-center justify-between">
              <Link to="/" onClick={onClose} aria-label="Mazhar Munir Home">
                <BrandLogo variant="light-on-dark" className="h-[24px] md:h-[28px]" />
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] uppercase text-[#F4F1EB]/85 hover:text-white cursor-pointer py-2 px-3"
              >
                <span>Close</span>
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 2-Column Editorial Menu Grid */}
          <div className="mm-container flex-1 py-8 md:py-14 pb-28 md:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            {/* Left Column: Numbered 01–07 Navigation */}
            <nav className="lg:col-span-7 divide-y divide-white/15 border-b border-white/15">
              {primaryItems.map((item, idx) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.04 * idx,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {item.expandable ? (
                    <div className="py-4 md:py-5">
                      <div className="flex items-center justify-between gap-4">
                        <Link
                          to={item.to}
                          onClick={onClose}
                          className="group flex items-baseline gap-5 md:gap-7"
                        >
                          <span className="text-[11px] font-mono tracking-widest text-[#F4F1EB]/40 group-hover:text-[#D1343D] transition-colors">
                            {item.num}
                          </span>
                          <span className="text-[26px] sm:text-[32px] md:text-[38px] font-light tracking-[-0.025em] group-hover:translate-x-1.5 transition-transform duration-300">
                            {item.label}
                          </span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => setProjectsExpanded((v) => !v)}
                          aria-expanded={projectsExpanded}
                          aria-label="Toggle project categories"
                          className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-white/50 transition-colors cursor-pointer"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-300 ${
                              projectsExpanded ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                      </div>

                      {projectsExpanded && (
                        <div className="pl-10 md:pl-14 pt-4 pb-1 flex flex-wrap gap-2.5">
                          {PROJECT_CATEGORIES.map((cat) => (
                            <Link
                              key={cat}
                              to={
                                cat === 'All'
                                  ? '/projects'
                                  : `/projects?category=${encodeURIComponent(cat)}`
                              }
                              onClick={onClose}
                              className="px-3.5 py-1.5 rounded-full border border-white/15 text-[11px] tracking-[0.12em] uppercase text-[#F4F1EB]/80 hover:bg-[#F4F1EB] hover:text-[#0E0F12] transition-colors"
                            >
                              {cat}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ) : (
                    <Link
                      to={item.to}
                      onClick={onClose}
                      className="group py-4 md:py-5 flex items-baseline gap-5 md:gap-7"
                    >
                      <span className="text-[11px] font-mono tracking-widest text-[#F4F1EB]/40 group-hover:text-[#D1343D] transition-colors">
                        {item.num}
                      </span>
                      <span className="text-[26px] sm:text-[32px] md:text-[38px] font-light tracking-[-0.025em] group-hover:translate-x-1.5 transition-transform duration-300">
                        {item.label}
                      </span>
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>

            {/* Right Column: Studio Consultancy Card (Matching Reference) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="mm-glass-card rounded-[16px] p-7 md:p-9 space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F4F1EB]/55">
                    Consultancy Studio · DHA Lahore
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.16em] uppercase text-[#D1343D]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D1343D]" />
                    25 Years
                  </span>
                </div>

                <a
                  href={siteConfig.phoneHref}
                  className="block text-[28px] sm:text-[36px] font-light tracking-[-0.02em] tabular-nums hover:text-[#D1343D] transition-colors"
                >
                  {siteConfig.phoneDisplay}
                </a>

                <div className="space-y-2 text-[14px] text-[#F4F1EB]/75 leading-relaxed">
                  <p className="text-[10.5px] tracking-[0.18em] uppercase text-[#F4F1EB]/45">
                    {siteConfig.hours}
                  </p>
                  <p className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-[#D1343D] shrink-0 mt-1" />
                    <span>{siteConfig.address}</span>
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] bg-[#F4F1EB] text-[#0E0F12] text-[10.5px] font-semibold tracking-[0.16em] uppercase hover:bg-[#D9D1C7] transition-colors"
                  >
                    <span>WhatsApp Studio</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    to="/contact"
                    onClick={onClose}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-[10px] border border-white/25 text-[#F4F1EB] text-[10.5px] font-semibold tracking-[0.16em] uppercase hover:bg-white/10 transition-colors"
                  >
                    <span>Book Consultation</span>
                  </Link>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-white/15 text-[11px] tracking-[0.14em] uppercase text-[#F4F1EB]/80 hover:border-[#D1343D] hover:text-white transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>{siteConfig.instagramHandle}</span>
                </a>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full border border-white/15 text-[11px] tracking-[0.14em] uppercase text-[#F4F1EB]/80 hover:border-white/45 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call</span>
                </a>
              </div>
            </div>
          </div>

          {/* Mobile Fixed Bottom Dual-Pill Bar (Exact reference mobile pattern) */}
          <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-[#0E0F12]/95 border-t border-white/10 grid grid-cols-2 gap-3">
            <Link
              to="/projects"
              onClick={onClose}
              className="py-3.5 rounded-[10px] bg-[#F4F1EB] text-[#0E0F12] text-center text-[10.5px] font-semibold tracking-[0.16em] uppercase"
            >
              Projects
            </Link>
            <a
              href={siteConfig.phoneHref}
              className="py-3.5 rounded-[10px] border border-white/25 text-[#F4F1EB] text-center text-[10.5px] font-semibold tracking-[0.16em] uppercase"
            >
              Call Now
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
