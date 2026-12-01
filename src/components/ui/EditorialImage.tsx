import { useState } from 'react';
import type { MediaAsset } from '../../types';

interface EditorialImageProps {
  media: MediaAsset;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
}

export function EditorialImage({
  media,
  className = '',
  imgClassName = '',
  priority = false,
  sizes,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  const filterClass =
    media.treatment === 'monochrome'
      ? 'grayscale contrast-[1.04]'
      : media.treatment === 'warm-stone'
        ? 'sepia-[0.06] contrast-[1.02]'
        : '';

  return (
    <div className={`relative overflow-hidden bg-[#F4F2EE] ${className}`}>
      {!hasError ? (
        <img
          src={media.src}
          alt={media.alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          sizes={sizes}
          onError={() => setHasError(true)}
          style={{
            objectPosition: media.objectPosition ?? '50% 15%',
          }}
          className={`h-full w-full object-cover transition-transform duration-500 ease-out ${filterClass} ${imgClassName}`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#F4F2EE] p-6 text-center text-[#716D66]">
          <span className="font-editorial text-2xl tracking-wider text-[#111110]">VÉRANE</span>
          <span className="mt-2 max-w-[24ch] text-xs leading-relaxed">{media.alt}</span>
        </div>
      )}
    </div>
  );
}
