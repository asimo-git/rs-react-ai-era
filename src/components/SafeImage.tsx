import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
}

export function SafeImage({ src, alt }: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = !src || failedSrc === src;

  if (hasError) {
    return (
      <div className="image-fallback" aria-hidden="true">
        Image unavailable
      </div>
    );
  }

  return <img src={src} alt={alt} onError={() => setFailedSrc(src)} />;
}
