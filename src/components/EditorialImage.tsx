import React, { useState } from 'react';
import { Scale } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  aspectClass?: string;
  objectPositionClass?: string;
  className?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  fallbackTitle,
  aspectClass = 'aspect-[4/3]',
  objectPositionClass = 'object-center',
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${aspectClass} w-full bg-[#0F1E36] text-white flex flex-col items-center justify-center p-6 text-center border-b border-[#E6E1D6] dark:border-[#243A57] ${className}`}
      >
        <Scale className="w-7 h-7 text-[#B5945B] mb-2" aria-hidden="true" />
        <p className="font-serif-display text-sm font-semibold text-white">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#11213A] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${objectPositionClass}`}
      />
    </div>
  );
};
