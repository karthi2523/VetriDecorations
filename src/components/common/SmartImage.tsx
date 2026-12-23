import { useState, type ImgHTMLAttributes } from 'react';
import { clientLooks } from '../../data/gallery';

const photos = new Map(Object.values(clientLooks).map(item => [item.image, item]));

export function SmartImage({ src, alt, className, sizes = '(min-width: 1024px) 42vw, 100vw', ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [loadedSrc, setLoadedSrc] = useState<string>();
  const [failedSrc, setFailedSrc] = useState<string>();
  if (!src || failedSrc === src) {
    return <span role="img" aria-label={alt} className={`grid place-items-center bg-beige p-4 text-center text-sm text-muted ${className ?? ''}`}>{alt}</span>;
  }

  const photo = photos.get(src);
  return (
    <img
      data-ready={loadedSrc === src}
      onLoad={() => setLoadedSrc(src)}
      decoding="async"
      loading="lazy"
      {...props}
      src={src}
      alt={alt}
      width={photo?.width}
      height={photo?.height}
      srcSet={photo?.srcSet}
      sizes={sizes}
      className={className}
      onError={() => setFailedSrc(src)}
    />
  );
}
