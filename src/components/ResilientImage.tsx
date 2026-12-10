import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  fallbackSubtitle?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  fallbackSubtitle,
  className = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-[#0E152E] text-center p-8 ${className}`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(139,107,255,0.22),transparent_55%),radial-gradient(circle_at_80%_80%,rgba(67,97,238,0.16),transparent_55%)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 64 64"
          className="relative mb-4 h-10 w-10 text-[#B7A2FF]/65"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <rect x="8" y="12" width="48" height="40" rx="6" />
          <circle cx="24" cy="27" r="4.5" />
          <path d="M12 45l14-12 10 9 7-6 9 9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="relative font-display text-base font-semibold text-[#F2F4FB]">
          {fallbackTitle}
        </p>
        {fallbackSubtitle && (
          <p className="relative mt-1 text-xs text-[#9AA4C4]">
            {fallbackSubtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
