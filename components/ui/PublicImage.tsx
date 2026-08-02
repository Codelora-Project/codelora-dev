/* eslint-disable @next/next/no-img-element */
import Image from 'next/image';

interface PublicImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

function canUseNextImage(src: string): boolean {
  try {
    const hostname = new URL(src).hostname;
    return hostname === 'images.unsplash.com' || hostname.endsWith('.supabase.co');
  } catch {
    return src.startsWith('/');
  }
}

export default function PublicImage({
  src,
  alt,
  className = 'object-cover',
  sizes = '100vw',
  priority = false,
}: PublicImageProps) {
  if (!canUseNextImage(src)) {
    return (
      <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" className={className} />
    );
  }
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={className} />;
}
