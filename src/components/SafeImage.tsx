import { useState } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Head Spa by Marwa',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#293227] via-[#1E1E20] to-[#3A2F29] p-6 text-center ${className}`}
      >
        <svg
          className="mb-3 h-10 w-10 text-[#D4A387]/70"
          viewBox="0 0 48 48"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          aria-hidden="true"
        >
          <path d="M24 40C24 40 12 31 12 19C12 12 17 7 24 7C31 7 36 12 36 19C36 31 24 40 24 40Z" />
          <path d="M24 14V34" />
          <path d="M24 22L18 17" />
          <path d="M24 26L30 21" />
        </svg>
        <span className="font-serif text-sm tracking-wide text-[#E8C5B0]/85">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onLoad={() => setIsLoaded(true)}
      onError={() => setHasError(true)}
      className={`transition-opacity duration-700 ease-out ${
        isLoaded ? 'opacity-100' : 'opacity-0'
      } ${className}`}
    />
  );
}
