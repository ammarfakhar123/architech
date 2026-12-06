import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowRight, ArrowLeft, Quote } from 'lucide-react';
import { testimonials } from '../../data/testimonials';
import { siteConfig } from '../../config/siteConfig';
import { gsap, prefersReducedMotion } from '../../lib/gsapConfig';

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  // GSAP ScrollTrigger Staggered Card Reveal
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.testimonial-card', {
        y: 38,
        opacity: 0,
        rotateX: 8,
        transformPerspective: 1000,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '.testimonials-grid',
          start: 'top 86%',
          once: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  // GSAP Spotlight Carousel Slide Animation
  useEffect(() => {
    if (prefersReducedMotion() || !spotlightRef.current) return;
    gsap.fromTo(
      spotlightRef.current,
      { opacity: 0, y: 18, rotateX: -6, transformPerspective: 900 },
      { opacity: 1, y: 0, rotateX: 0, duration: 0.55, ease: 'power3.out' }
    );
  }, [activeIdx]);

  // Auto-advance featured review carousel
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const id = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % testimonials.length);
    }, 5200);
    return () => window.clearInterval(id);
  }, [paused]);

  const currentReview = testimonials[activeIdx];

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      data-nav-theme="paper"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-[#F4F1EB] text-[#191B20] pb-16 md:pb-24"
    >
      <div className="mm-container">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <h2 className="mm-heading-rail text-[#191B20]">
              Client <span className="mm-italic-em font-normal">Trust</span>
            </h2>
            <p className="mt-3 text-[15px] text-[#5A5D66]">
              Verified client reflections from our architectural &amp; construction commissions in DHA Lahore and across Pakistan.
            </p>
          </div>

          <div className="inline-flex items-center gap-3 rounded-full border border-[#191B20]/15 bg-[#EAE5DC]/70 px-4 py-2 text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#191B20] shrink-0 self-start md:self-auto">
            <span className="flex items-center gap-0.5 text-[#B1111A]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-current" />
              ))}
            </span>
            <span>
              {siteConfig.googleRating} Google · {siteConfig.googleReviewsCount} Reviews
            </span>
          </div>
        </div>

        {/* Interactive GSAP Featured Review Carousel */}
        <div className="mb-8 rounded-[16px] border border-[#191B20]/12 bg-[#EAE5DC]/70 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div ref={spotlightRef} className="space-y-4 max-w-3xl">
            <div className="flex items-center gap-3 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#191B20]/55">
              <Quote className="w-4 h-4 text-[#B1111A]" />
              <span>Featured Client Spotlight · 0{activeIdx + 1} / 0{testimonials.length}</span>
            </div>
            <blockquote className="font-editorial text-[28px] sm:text-[34px] lg:text-[38px] leading-[1.24] text-[#191B20]">
              “{currentReview.quote}”
            </blockquote>
            <div className="flex items-center gap-3 text-[12px]">
              <span className="font-semibold text-[#191B20]">{currentReview.author}</span>
              <span className="h-3 w-px bg-[#191B20]/20" />
              <span className="uppercase tracking-[0.15em] text-[10px] text-[#5A5D66]">
                {currentReview.source} · 5.0 ★
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-1.5 mr-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.author}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  aria-label={`View review by ${t.author}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === activeIdx
                      ? 'w-7 bg-[#B1111A]'
                      : 'w-2 bg-[#191B20]/20 hover:bg-[#191B20]/45'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length)
              }
              aria-label="Previous client review"
              className="w-10 h-10 rounded-full border border-[#191B20]/20 flex items-center justify-center text-[#191B20] hover:bg-[#191B20] hover:text-[#F4F1EB] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIdx((prev) => (prev + 1) % testimonials.length)}
              aria-label="Next client review"
              className="w-10 h-10 rounded-full border border-[#191B20]/20 flex items-center justify-center text-[#191B20] hover:bg-[#191B20] hover:text-[#F4F1EB] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Editorial 4-Column Review Grid */}
        <div className="testimonials-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {testimonials.map((review, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <article
                key={review.author}
                onClick={() => setActiveIdx(idx)}
                className={`testimonial-card h-full rounded-[14px] border p-7 flex flex-col justify-between min-h-[260px] transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'border-[#B1111A]/50 bg-[#EAE5DC] shadow-[0_18px_40px_rgba(14,15,18,0.06)]'
                    : 'border-[#191B20]/12 bg-[#EAE5DC]/55 hover:bg-[#EAE5DC]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.18em] uppercase text-[#191B20]/50 pb-4 border-b border-[#191B20]/10">
                    <span>{review.source}</span>
                    <span className="flex items-center gap-0.5 text-[#B1111A]">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-current" />
                      ))}
                    </span>
                  </div>

                  <blockquote className="mt-6 font-editorial text-[23px] sm:text-[25px] leading-[1.35] text-[#191B20]">
                    “{review.quote}”
                  </blockquote>
                </div>

                <div className="mt-8 pt-4 border-t border-[#191B20]/10 flex items-center justify-between">
                  <div>
                    <p className="text-[14px] font-semibold text-[#191B20]">
                      {review.author}
                    </p>
                    <p className="text-[10.5px] tracking-[0.14em] uppercase text-[#5A5D66]">
                      5-Star Rating
                    </p>
                  </div>
                  <span className="text-[10px] font-mono text-[#191B20]/40">
                    0{idx + 1}
                  </span>
                </div>
              </article>
            );
          })}

          {/* 4th Dark End-Card */}
          <Link
            to="/contact"
            className="testimonial-card group h-full min-h-[260px] rounded-[14px] bg-[#0E0F12] text-[#F4F1EB] p-7 flex flex-col justify-between transition-transform duration-500 hover:-translate-y-1"
          >
            <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.18em] uppercase text-[#F4F1EB]/55">
              <span>Private Consultancy</span>
              <span className="w-2 h-2 rounded-full bg-[#B1111A]" />
            </div>

            <div>
              <h3 className="text-[24px] sm:text-[26px] font-normal leading-[1.2] tracking-[-0.02em]">
                Schedule a Studio Meeting in{' '}
                <span className="mm-italic-em text-[#E4DCD0]">DHA Lahore</span>
              </h3>
              <p className="mt-3 text-[13.5px] text-[#F4F1EB]/65 leading-relaxed">
                Bring your plot dimensions or project brief for a one-on-one architectural discussion.
              </p>
            </div>

            <div className="pt-4 border-t border-white/12 flex items-center justify-between text-[10.5px] font-semibold tracking-[0.18em] uppercase">
              <span>Book Appointment</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
