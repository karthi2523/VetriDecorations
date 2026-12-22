import { useState, type ImgHTMLAttributes } from 'react';
import fallbackImg from '../../assets/images/hero.jpg';

interface SmartImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

export function SmartImage({
  src,
  fallbackSrc = fallbackImg,
  alt,
  className = '',
  onError,
  onLoad,
  ...rest
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <img
      {...rest}
      src={failed ? fallbackSrc : src}
      alt={alt}
      onLoad={(e) => {
        setLoaded(true);
        onLoad?.(e);
      }}
      onError={(e) => {
        if (!failed) setFailed(true);
        onError?.(e);
      }}
      className={`transition-opacity duration-500 ${
        loaded || rest.loading === 'eager' || rest.fetchPriority === 'high'
          ? 'opacity-100'
          : 'opacity-0'
      } ${className}`}
    />
  );
}
