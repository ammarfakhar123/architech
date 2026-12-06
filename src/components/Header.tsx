import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  onOpenMenu: () => void;
  isMenuOpen: boolean;
}

export function Header({ onOpenMenu, isMenuOpen }: HeaderProps) {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lightNav, setLightNav] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;

    const evaluateNav = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      if (y > 160 && y > lastY + 8 && !isMenuOpen) {
        setHidden(true);
      } else if (y < lastY - 6 || y <= 140) {
        setHidden(false);
      }
      lastY = y;

      // Detect whether navbar sits over a light [data-nav-theme="paper"] band
      const probeY = 72;
      const sections = document.querySelectorAll<HTMLElement>('[data-nav-theme]');
      let activeTheme: string = 'dark';
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          activeTheme = sec.dataset.navTheme || 'dark';
        }
      });
      setLightNav(activeTheme === 'paper');
      ticking = false;
    };

    evaluateNav();

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(evaluateNav);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [location.pathname, isMenuOpen]);

  const navLinks = [
    { label: 'About', to: '/about' },
    { label: 'Architecture', to: '/architecture' },
    { label: 'Interior Design', to: '/interior-design' },
    { label: 'Construction', to: '/construction' },
    { label: 'Projects', to: '/projects' },
  ];

  const isProjectDetail = location.pathname.startsWith('/projects/');

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        hidden ? '-translate-y-[96px]' : 'translate-y-0'
      }`}
    >
      {/* Floating Glassmorphic Pill Navbar */}
      <div className="px-3 sm:px-5 lg:px-8 pt-3 sm:pt-4">
        <nav
          aria-label="Primary navigation"
          className={`mx-auto h-[64px] rounded-[14px] flex items-center gap-3 md:gap-6 px-3.5 sm:px-5 lg:px-7 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrolled ? 'max-w-[1560px]' : 'max-w-[1680px]'
          } ${lightNav ? 'mm-glass-light text-[#191B20]' : 'mm-glass-dark text-[#F4F1EB]'}`}
        >
          {/* Official Brand Logo */}
          <Link
            to="/"
            aria-label="Mazhar Munir — Home"
            className="shrink-0 flex items-center py-1 focus-visible:outline-none"
          >
            <BrandLogo
              variant={lightNav ? 'dark-on-light' : 'light-on-dark'}
              className="h-[22px] sm:h-[26px]"
            />
          </Link>

          {/* Desktop Quick Links */}
          <div className="hidden xl:flex items-center gap-6 ml-8">
            {navLinks.map((item) => {
              const active =
                item.to === '/projects'
                  ? location.pathname.startsWith('/projects')
                  : location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`relative text-[11px] font-medium tracking-[0.16em] uppercase transition-colors duration-300 py-1 ${
                    active
                      ? lightNav
                        ? 'text-[#B1111A]'
                        : 'text-[#F4F1EB]'
                      : lightNav
                      ? 'text-[#191B20]/70 hover:text-[#191B20]'
                      : 'text-[#F4F1EB]/70 hover:text-[#F4F1EB]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#B1111A]" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Controls: Asymmetric MENU Trigger + Primary CTA */}
          <div className="ml-auto flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={onOpenMenu}
              aria-expanded={isMenuOpen}
              aria-controls="site-menu-overlay"
              className={`inline-flex items-center gap-3 text-[10.5px] font-medium tracking-[0.2em] uppercase cursor-pointer py-2 px-1 transition-opacity duration-300 hover:opacity-75 ${
                lightNav ? 'text-[#191B20]' : 'text-[#F4F1EB]'
              }`}
            >
              <span>Menu</span>
              <span className="flex flex-col items-end gap-[5px] w-[22px]" aria-hidden="true">
                <span className="h-[1.5px] w-full bg-current block" />
                <span className="h-[1.5px] w-[60%] bg-current block" />
              </span>
            </button>

            <Link
              to={isProjectDetail ? '/contact' : '/projects'}
              className={`hidden md:inline-flex items-center gap-2 px-5 py-3 rounded-[10px] text-[10.5px] font-semibold tracking-[0.16em] uppercase transition-all duration-300 ${
                lightNav
                  ? 'bg-[#191B20] text-[#F4F1EB] hover:bg-[#B1111A]'
                  : 'bg-[#F4F1EB] text-[#0E0F12] hover:bg-[#D9D1C7]'
              }`}
            >
              <span>{isProjectDetail ? 'Discuss Project' : 'Explore Projects'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
