import { Phone, MapPin, Instagram, ArrowUpRight, MessageCircle } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SubpageHero } from '../components/SubpageHero';
import { ContactInquiryForm } from '../components/ContactInquiryForm';
import { siteConfig } from '../config/siteConfig';

export function ContactPage() {
  return (
    <>
      <PageMeta
        title="Contact Us | Mazhar Munir Architectural Design & Construction Firm"
        description="Contact Mazhar Munir Architectural Design & Construction Firm at 49, 6 Fairways Commercial, Phase Sector M DHA, Lahore or call +92 310 8555551."
      />

      <SubpageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]}
        title="Let's Create Something"
        italicWord="Extraordinary."
        lead="Visit our DHA Lahore consultancy studio or submit your project brief to initiate a private architectural, interior, or turnkey construction discussion."
        image="/images/commercial-architecture.jpg"
        stats={[
          { value: '25', label: 'Years Practice' },
          { value: '4.8/5', label: 'Google Rating' },
        ]}
      />

      {/* 3-Column Studio Information Cards on Paper (Matching Reference /kontakt/ .ax-info-cards--cols-3) */}
      <section data-nav-theme="paper" className="bg-[#F4F1EB] text-[#191B20] py-16 md:py-24">
        <div className="mm-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="rounded-[14px] border border-[#191B20]/12 bg-[#EAE5DC]/65 p-7 space-y-3">
              <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.2em] uppercase text-[#191B20]/55">
                <span>Direct Studio Line</span>
                <Phone className="w-4 h-4 text-[#B1111A]" />
              </div>
              <a
                href={siteConfig.phoneHref}
                className="block text-[24px] sm:text-[28px] font-light tabular-nums hover:text-[#B1111A] transition-colors"
              >
                {siteConfig.phoneDisplay}
              </a>
              <p className="text-[12.5px] text-[#5A5D66]">{siteConfig.hours}</p>
            </div>

            <div className="rounded-[14px] border border-[#191B20]/12 bg-[#EAE5DC]/65 p-7 space-y-3">
              <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.2em] uppercase text-[#191B20]/55">
                <span>Studio Address</span>
                <MapPin className="w-4 h-4 text-[#B1111A]" />
              </div>
              <p className="text-[16px] leading-relaxed font-medium text-[#191B20]">
                {siteConfig.address}
              </p>
              <a
                href={siteConfig.googleMapsDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#B1111A]"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="rounded-[14px] border border-[#191B20]/12 bg-[#EAE5DC]/65 p-7 space-y-4">
              <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.2em] uppercase text-[#191B20]/55">
                <span>Digital Channels</span>
                <Instagram className="w-4 h-4 text-[#B1111A]" />
              </div>
              <div className="flex flex-col gap-2.5">
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-[10px] bg-[#191B20] text-[#F4F1EB] px-4 py-3 text-[11px] font-semibold tracking-[0.16em] uppercase hover:bg-[#B1111A] transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Consultation
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-[10px] border border-[#191B20]/18 px-4 py-3 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#191B20] hover:border-[#191B20] transition-colors"
                >
                  <span>Instagram {siteConfig.instagramHandle}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Inquiry Form + Embedded Google Map */}
          <div
            id="inquiry-form"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch"
          >
            <div className="lg:col-span-7 rounded-[16px] border border-[#191B20]/12 bg-[#EAE5DC]/50 p-7 sm:p-10 md:p-12">
              <p className="mm-eyebrow text-[#191B20]/55 mb-2">
                <span className="text-[#B1111A]">✕</span> Consultation Brief
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-medium tracking-[-0.02em] mb-6">
                Project Inquiry Form
              </h2>
              <ContactInquiryForm variant="light" />
            </div>

            <div className="lg:col-span-5 rounded-[16px] overflow-hidden border border-[#191B20]/15 min-h-[380px] bg-[#EAE5DC]">
              <iframe
                title="Mazhar Munir Architectural Design & Construction Firm — DHA Lahore Google Map"
                src={siteConfig.googleMapEmbedUrl}
                className="w-full h-full min-h-[380px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
