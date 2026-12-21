interface CompanyLogoProps {
  src: string;
  alt: string;
  size?: number;
  className?: string;
}

export function CompanyLogo({ src, alt, size = 36, className }: CompanyLogoProps) {
  const sizeClass = `h-${size / 4} w-${size / 4}`;

  return (
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={`shrink-0 rounded-lg bg-white/95 object-contain p-0.5 ${sizeClass} ${className ?? ''}`}
    />
  );
}
