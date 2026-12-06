import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Info, Maximize2, X } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SectionDivider } from '../components/SectionDivider';
import { getProjectBySlug, projects } from '../data/projects';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug || '') || projects[0];
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const currentIdx = projects.findIndex((p) => p.slug === project.slug);
  const related = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <PageMeta
        title={`${project.title} | Mazhar Munir Portfolio Study`}
        description={project.summary}
      />

      {/* Reference-faithful Project Detail Hero with Frosted Bottom Specs Bar */}
      <section
        data-nav-theme="dark"
        className="relative min-h-[92vh] bg-[#0E0F12] text-[#F4F1EB] flex items-end pt-28 pb-10 sm:pb-14 overflow-hidden"
      >
        <img
          src={project.heroImage}
          alt={`${project.title} — conceptual placeholder photography`}
          className="absolute inset-0 w-full h-full object-cover object-center opacity-70"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(14,15,18,0.65) 0%, rgba(14,15,18,0.28) 45%, rgba(14,15,18,0.92) 100%)',
          }}
        />

        <div className="mm-container relative z-10 w-full">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2.5 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#F4F1EB]/60"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-white/25">/</span>
            <Link to="/projects" className="hover:text-white transition-colors">
              Projects
            </Link>
            <span className="text-white/25">/</span>
            <span className="text-[#F4F1EB]/95">{project.title}</span>
          </nav>

          <h1 className="mm-heading-hero text-[#F4F1EB] max-w-5xl mb-8">
            {project.title}
          </h1>

          {/* Full-Width Frosted Bottom Specifications Bar (Exact reference /inwestycje/zielona-przystan/ pattern) */}
          <div className="mm-glass-card rounded-[14px] p-6 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 mb-5 border-b border-white/12">
              <span className="text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#F4F1EB]/65">
                {project.location}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#F4F1EB] text-[#0E0F12] px-4 py-1.5 text-[9.5px] font-semibold tracking-[0.16em] uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B1111A]" />
                {project.category} · Placeholder
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
              <div>
                <p className="text-[20px] sm:text-[22px] font-light text-[#F4F1EB]">
                  {project.scaleLabel}
                </p>
                <p className="mt-1 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#F4F1EB]/50">
                  Scale &amp; Typology
                </p>
              </div>
              <div className="sm:border-l sm:border-white/12 sm:pl-6">
                <p className="text-[15px] font-normal text-[#F4F1EB]">
                  {project.scope}
                </p>
                <p className="mt-1 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#F4F1EB]/50">
                  Consultancy Scope
                </p>
              </div>
              <div className="lg:border-l lg:border-white/12 lg:pl-6">
                <p className="text-[15px] font-normal text-[#F4F1EB]">
                  Concept Placeholder
                </p>
                <p className="mt-1 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#F4F1EB]/50">
                  Status Notice
                </p>
              </div>
              <div className="flex lg:justify-end">
                <a
                  href="#gallery"
                  className="inline-flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#F4F1EB] hover:text-[#D1343D] transition-colors"
                >
                  <span>Explore Gallery</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Concept & Spatial Highlights on Paper */}
      <section data-nav-theme="paper" className="bg-[#F4F1EB] text-[#191B20] py-20 md:py-24">
        <div className="mm-container">
          <div className="mb-12 rounded-[12px] border border-[#191B20]/12 bg-[#EAE5DC]/80 px-5 py-4 flex items-start gap-3 text-[13.5px] text-[#5A5D66]">
            <Info className="w-4 h-4 text-[#B1111A] shrink-0 mt-0.5" />
            <p>{project.placeholderNotice}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6">
              <p className="mm-eyebrow text-[#191B20]/55">
                <span className="text-[#B1111A]">✕</span> Architectural Narrative
              </p>
              <h2 className="mm-heading-section text-[#191B20]">
                Spatial Vision &amp;{' '}
                <span className="mm-italic-em font-normal">Composition</span>
              </h2>
              <p className="text-[17px] leading-[1.68] text-[#191B20]/85 font-light">
                {project.summary}
              </p>
              <p className="text-[15.5px] leading-[1.7] text-[#5A5D66]">
                {project.architecturalConcept}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div className="rounded-[14px] border border-[#191B20]/12 bg-[#EAE5DC]/55 p-7 space-y-4">
                <h3 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#191B20]/60">
                  Key Spatial Highlights
                </h3>
                <ul className="space-y-3">
                  {project.spatialHighlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-[14.5px] text-[#191B20]/85">
                      <Check className="w-4 h-4 text-[#B1111A] shrink-0 mt-1" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#191B20]/60 mb-3">
                  Material Palette
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.materialPalette.map((m) => (
                    <span
                      key={m}
                      className="px-3.5 py-1.5 rounded-full border border-[#191B20]/15 bg-[#EAE5DC]/60 text-[12px] text-[#191B20]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SectionDivider label="Visual Plates" meta="Click to Enlarge" theme="paper" />

      {/* Large Architectural Image Gallery */}
      <section id="gallery" data-nav-theme="paper" className="bg-[#F4F1EB] text-[#191B20] pb-20 md:pb-28">
        <div className="mm-container space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {project.gallery.map((item, idx) => (
              <button
                key={item.caption}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className={`group relative rounded-[14px] overflow-hidden bg-[#191B20] text-left cursor-pointer ${
                  idx === 0 ? 'lg:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0E0F12]/70 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#0E0F12]/60 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#F4F1EB] opacity-80 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-4 text-[#F4F1EB]">
                  <p className="text-[13.5px] sm:text-[14.5px] font-light">
                    {item.caption}
                  </p>
                  <span className="text-[10px] font-mono tracking-widest text-[#F4F1EB]/60 shrink-0">
                    0{idx + 1}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <div className="pt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#191B20]/12">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#191B20] hover:text-[#B1111A] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to All Projects</span>
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-[10px] bg-[#191B20] text-[#F4F1EB] text-[10.5px] font-semibold tracking-[0.16em] uppercase hover:bg-[#B1111A] transition-colors"
            >
              <span>Inquire About Similar Commission</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Related Concept Studies on Obsidian */}
      <section data-nav-theme="dark" className="bg-[#0E0F12] text-[#F4F1EB] py-20">
        <div className="mm-container">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-[28px] sm:text-[34px] font-medium tracking-[-0.02em]">
              More Architectural <span className="mm-italic-em font-light">Studies</span>
            </h2>
            <span className="text-[11px] font-mono text-[#F4F1EB]/45">
              0{currentIdx + 1} / 0{projects.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((r) => (
              <Link
                key={r.slug}
                to={`/projects/${r.slug}`}
                className="group rounded-[14px] overflow-hidden border border-white/12 bg-[#16181E] flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={r.heroImage}
                    alt={r.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[9.5px] tracking-[0.18em] uppercase text-[#D1343D]">
                    {r.category}
                  </p>
                  <h3 className="mt-1 text-[19px] font-medium text-[#F4F1EB]">
                    {r.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged project photograph"
          className="fixed inset-0 z-[110] bg-[#07080A]/95 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute top-6 right-6 w-11 h-11 rounded-full border border-white/20 text-[#F4F1EB] flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className="max-w-6xl w-full space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={project.gallery[lightboxIdx].src}
              alt={project.gallery[lightboxIdx].caption}
              className="w-full max-h-[78vh] object-contain rounded-[12px]"
            />
            <div className="flex items-center justify-between text-[#F4F1EB]/80 text-[14px]">
              <p>{project.gallery[lightboxIdx].caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + project.gallery.length) % project.gallery.length
                    )
                  }
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 cursor-pointer"
                  aria-label="Previous image"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx((lightboxIdx + 1) % project.gallery.length)
                  }
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 cursor-pointer"
                  aria-label="Next image"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
