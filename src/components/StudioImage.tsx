import { useState, type CSSProperties } from 'react';
import { Camera } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackLabel?: string;
}

export function StudioImage({
  src,
  alt,
  className = '',
  style,
  loading = 'lazy',
  fetchPriority = 'auto',
  fallbackLabel,
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EAE3D5] text-[#4A4640] border border-[#171717]/10 p-6 text-center ${className}`}
      >
        <Camera className="w-6 h-6 mb-2 opacity-60" strokeWidth={1.25} aria-hidden="true" />
        <span className="font-serif text-sm text-[#171717]">
          {fallbackLabel || 'Photo Park Studio Frame'}
        </span>
        <span className="text-xs text-[#4A4640] mt-1">Original photograph slot</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={style}
      className={className}
    />
  );
}
