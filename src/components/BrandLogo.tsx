interface BrandLogoProps {
  variant?: 'light-on-dark' | 'dark-on-light';
  className?: string;
}

export function BrandLogo({ variant = 'light-on-dark', className = '' }: BrandLogoProps) {
  const src =
    variant === 'light-on-dark' ? '/brand/logo-light-ink.png' : '/brand/logo-dark-ink.png';

  return (
    <img
      src={src}
      alt="Mazhar Munir Architectural Design & Construction Firm"
      width={863}
      height={131}
      className={`block w-auto select-none object-contain transition-opacity duration-500 ${className}`}
      style={{ aspectRatio: '863 / 131' }}
      draggable={false}
    />
  );
}
