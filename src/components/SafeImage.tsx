import { useState } from 'react';
import { FileText } from 'lucide-react';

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
  fallbackLabel = 'Pratinjau Dokumen PDF A4',
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex min-h-48 flex-col items-center justify-center gap-2 rounded-xl border border-slate-200 bg-brand-50/70 p-6 text-center text-brand-800 ${className}`}
      >
        <FileText className="h-8 w-8 text-brand-700" aria-hidden="true" />
        <span className="text-xs font-semibold">{fallbackLabel}</span>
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
