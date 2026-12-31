import { useState } from 'react';
import { Droplets } from 'lucide-react';

interface HoneyImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function HoneyImage({ src, alt, className = '' }: HoneyImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2b3336] via-[#374144] to-[#4b3818] text-white/90 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Droplets className="w-12 h-12 text-[#ffc400] mb-3" strokeWidth={1.6} />
        <p className="text-lg font-semibold">১০০% খাঁটি কালোজিরা ফুলের মধু</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
