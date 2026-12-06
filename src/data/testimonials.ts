export interface Testimonial {
  author: string;
  rating: number;
  source: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    author: 'Haroon Rashid',
    rating: 5,
    source: 'Google Review',
    quote: 'One of the renowned architect in dha lahore with best services',
  },
  {
    author: 'Muhammad Awais',
    rating: 5,
    source: 'Google Review',
    quote: 'He is one of the finest architectural firm in pakistan.',
  },
  {
    author: 'Muhammad Ramzan',
    rating: 5,
    source: 'Google Review',
    quote: 'Good work',
  },
];
