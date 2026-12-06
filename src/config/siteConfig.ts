export interface SiteConfig {
  companyName: string;
  fullName: string;
  tagline: string;
  description: string;
  experienceYears: number;
  googleRating: string;
  googleReviewsCount: number;
  phoneDisplay: string;
  phoneHref: string;
  whatsappUrl: string;
  instagramUrl: string;
  instagramHandle: string;
  address: string;
  city: string;
  coordinates: string;
  hours: string;
  googleMapEmbedUrl: string;
  googleMapsDirectUrl: string;
  contactEndpoint: string;
}

export const siteConfig: SiteConfig = {
  companyName: 'Mazhar Munir',
  fullName: 'Mazhar Munir Architectural Design & Construction Firm',
  tagline: 'Designing Timeless Spaces. Building Extraordinary Experiences.',
  description:
    "Experience architectural excellence with Mazhar Munir, one of Pakistan's renowned design consultancy firms, transforming spaces for the past 25 years through architectural innovation, sophisticated interiors, and timeless design.",
  experienceYears: 25,
  googleRating: '4.8/5',
  googleReviewsCount: 24,
  phoneDisplay: '+92 310 8555551',
  phoneHref: 'tel:+923108555551',
  whatsappUrl: 'https://wa.me/923108555551',
  instagramUrl: 'https://www.instagram.com/mazharmunir.pk/',
  instagramHandle: '@mazharmunir.pk',
  address: '49, 6 Fairways Commercial, Phase Sector M DHA, Lahore, 54792, Pakistan',
  city: 'Lahore, Pakistan',
  coordinates: '31.4697° N · 74.4050° E',
  hours: 'MON–SAT 10:00 AM – 7:00 PM PKT',
  googleMapEmbedUrl:
    'https://www.google.com/maps?q=49,+6+Fairways+Commercial,+Sector+M+DHA,+Lahore,+54792,+Pakistan&output=embed',
  googleMapsDirectUrl:
    'https://www.google.com/maps/search/?api=1&query=49,+6+Fairways+Commercial,+Sector+M+DHA,+Lahore,+54792,+Pakistan',
  // Configurable submission endpoint: set VITE_CONTACT_ENDPOINT in .env to connect Formspree, Getform, or custom API.
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
};
