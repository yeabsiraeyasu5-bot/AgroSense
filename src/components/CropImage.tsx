import {Sprout} from 'lucide-react';
import {useEffect, useState} from 'react';
import {APP_ASSETS} from '../config/constants';

interface CropImageProps {
  src: string | null;
  alt: string;
  fallbackAlt: string;
  cropLabel: string;
  className?: string;
}

/**
 * Resilient crop image loader with two-stage fallback:
 * 1. Remote Supabase Storage URL when provided and valid.
 * 2. Local generated botanical photograph.
 * 3. Styled CSS/SVG botanical container if image loading fails completely.
 */
export function CropImage({
  src,
  alt,
  fallbackAlt,
  cropLabel,
  className = '',
}: CropImageProps) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'empty'>(
    src ? 'primary' : 'fallback'
  );

  useEffect(() => {
    setStage(src ? 'primary' : 'fallback');
  }, [src]);

  if (stage === 'empty') {
    return (
      <div
        role="img"
        aria-label={fallbackAlt}
        className={`flex flex-col items-center justify-center bg-[#E8F1E9] text-[#174C35]/70 ${className}`}
      >
        <Sprout className="h-9 w-9 stroke-[1.5]" aria-hidden="true" />
        <span className="mt-2 font-display text-sm font-medium capitalize text-[#174C35]/80">
          {cropLabel}
        </span>
      </div>
    );
  }

  const activeSrc = stage === 'primary' && src ? src : APP_ASSETS.botanicalFallback;
  const activeAlt = stage === 'primary' && src ? alt : fallbackAlt;

  return (
    <img
      src={activeSrc}
      alt={activeAlt}
      referrerPolicy="no-referrer"
      onError={() => {
        setStage((prev) => (prev === 'primary' ? 'fallback' : 'empty'));
      }}
      className={`object-cover ${className}`}
    />
  );
}
