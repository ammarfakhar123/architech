import { useEffect, useRef } from 'react';
import { MapPin, Phone, Instagram, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { ContactInquiryForm } from '../ContactInquiryForm';
import { gsap, prefersReducedMotion } from '../../lib/gsapConfig';

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (bgRef.current) {
        gsap.fromTo(
          bgRef.current,
          { scale: 1.12, yPercent: -6 },
          {
            scale: 1.0,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }

      gsap.from('.contact-reveal-col', {
        y: 42,
        opacity: 0,
        rotateX: 6,
        transformPerspective: 1000,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      data-nav-theme="dark"
      className="relative bg-[#0E0F12] text-[#F4F1EB] py-20 md:py-28 overflow-hidden"
    >
      {/* Twilight Architectural Backdrop with GSAP Parallax */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          ref={bgRef}
          src="/images/commercial-architecture.jpg"
          alt=""
          className="w-full h-full object-cover object-center opacity-28 will-change-transform"
          loading="lazy"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,15,18,0.88) 0%, rgba(14,15,18,0.72) 50%, rgba(14,15,18,0.96) 100%)',
          }}
        />
      </div>

      <div className="mm-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Frosted Glass Inquiry Card */}
          <div className="contact-reveal-col lg:col-span-7 mm-glass-card rounded-[16px] p-7 sm:p-10 md:p-12">
            <p className="mm-eyebrow text-[#F4F1EB]/60 mb-3">
              <span className="text-[#B1111A]">✕</span> Project Inquiry
            </p>
            <h2 className="mm-heading-section text-[#F4F1EB] mb-3">
              Let&apos;s Create Something{' '}
              <span className="mm-italic-em font-light text-[#E4DCD0]">Extraordinary.</span>
            </h2>
            <p className="text-[15px] text-[#F4F1EB]/70 mb-8 max-w-xl">
              Share your architectural, interior, or turnkey construction requirements with our Lahore studio.
            </p>

            <ContactInquiryForm variant="dark" />
          </div>

          {/* Right Studio Address, Details & Embedded Google Map */}
          <div className="contact-reveal-col lg:col-span-5 flex flex-col gap-6">
            <div className="mm-glass-card rounded-[16px] p-7 sm:p-9 space-y-5">
              <p className="text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F4F1EB]/55">
                Studio Headquarters
              </p>

              <div className="space-y-4 text-[14.5px] text-[#F4F1EB]/85">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#D1343D] shrink-0 mt-1" />
                  <div>
                    <p className="font-medium text-[#F4F1EB]">{siteConfig.fullName}</p>
                    <p className="text-[#F4F1EB]/70 mt-0.5">{siteConfig.address}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#D1343D] shrink-0" />
                  <a
                    href={siteConfig.phoneHref}
                    className="text-[18px] font-light tabular-nums hover:text-white transition-colors"
                  >
                    {siteConfig.phoneDisplay}
                  </a>
                </div>

                <div className="flex items-center gap-3">
                  <Instagram className="w-4 h-4 text-[#D1343D] shrink-0" />
                  <a
                    href={siteConfig.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                  >
                    <span>{siteConfig.instagramHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="flex-1 min-h-[290px] rounded-[16px] overflow-hidden border border-white/15 bg-[#16181E] relative">
              <iframe
                title="Mazhar Munir Architectural Design & Construction Firm — DHA Lahore Location Map"
                src={siteConfig.googleMapEmbedUrl}
                className="w-full h-full min-h-[290px] border-0 grayscale-[35%] contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
