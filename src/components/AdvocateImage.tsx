import React, { useState } from 'react';
import { ADVOCATE_PROFILE } from '../data/advocateData';
import { useApp } from '../context/AppContext';

interface AdvocateImageProps {
  variant: 'hero-portrait' | 'about-full' | 'studio-portrait';
  className?: string;
}

export const AdvocateImage: React.FC<AdvocateImageProps> = ({ variant, className = '' }) => {
  const { lang } = useApp();
  const [useFallback, setUseFallback] = useState(false);
  const [hasError, setHasError] = useState(false);

  const isHero = variant === 'hero-portrait';
  const isStudio = variant === 'studio-portrait';

  const primarySrc = isHero
    ? ADVOCATE_PROFILE.photos.heroPortrait
    : isStudio
      ? ADVOCATE_PROFILE.photos.studioPortrait
      : ADVOCATE_PROFILE.photos.aboutFull;

  const fallbackSrc = isHero ? ADVOCATE_PROFILE.photos.heroPortraitFallback : primarySrc;
  const activeSrc = useFallback ? fallbackSrc : primarySrc;

  const altText = isHero
    ? lang === 'te'
      ? 'హైదరాబాద్ సరూర్‌నగర్ ఛాంబర్‌లో న్యాయవాది అరుణ్ అల్లూరి చిత్రం'
      : 'Arun Alluri, Advocate, in his chambers at Saroor Nagar, Hyderabad'
    : isStudio
      ? lang === 'te'
        ? 'న్యాయవాది దుస్తులలో అరుణ్ అల్లూరి పోర్ట్రెయిట్ చిత్రం'
        : 'Arun Alluri, Advocate, in advocate robes and white neckbands'
      : lang === 'te'
        ? 'తెలంగాణ హైకోర్టు ప్రాంగణంలో అరుణ్ అల్లూరి, న్యాయవాది'
        : 'Arun Alluri, Advocate, at the High Court for the State of Telangana, Hyderabad';

  const handleImageError = () => {
    if (!useFallback && fallbackSrc !== primarySrc) {
      setUseFallback(true);
      return;
    }
    setHasError(true);
  };

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#0F1E36] text-[#F9F7F2] p-8 text-center border border-[#B5945B]/35 aspect-[3/4] ${className}`}
        role="img"
        aria-label={altText}
      >
        <div className="w-16 h-16 rounded-full border border-[#B5945B]/60 flex items-center justify-center mb-4 font-serif-display text-2xl text-[#B5945B]">
          AA
        </div>
        <p className="font-serif-display text-xl text-white">
          {lang === 'te' ? ADVOCATE_PROFILE.fullTitle.te : ADVOCATE_PROFILE.fullTitle.en}
        </p>
        <p className="mt-1 text-xs font-mono-tabular tracking-wider text-[#B5945B]">
          {ADVOCATE_PROFILE.barNumber}
        </p>
        <p className="mt-2 text-xs text-slate-300 max-w-xs">
          {lang === 'te'
            ? ADVOCATE_PROFILE.primaryCourtShort.te
            : ADVOCATE_PROFILE.primaryCourtShort.en}
        </p>
      </div>
    );
  }

  if (isStudio) {
    return (
      <div className={`relative overflow-hidden bg-[#0F1E36] aspect-[3/4] ${className}`}>
        <img
          src={activeSrc}
          alt={altText}
          width={600}
          height={800}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={handleImageError}
          className="w-full h-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden bg-[#0F1E36] aspect-[3/4] ${className}`}
    >
      <img
        src={activeSrc}
        alt={altText}
        width={600}
        height={800}
        loading={isHero ? 'eager' : 'lazy'}
        fetchPriority={isHero ? 'high' : undefined}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={handleImageError}
        className={
          isHero
            ? 'w-full h-full object-cover object-top'
            : 'w-full h-full object-cover object-[40%_45%]'
        }
      />

      <div className="bg-[#0F1E36] px-4 py-3 sm:px-5 sm:py-3.5 border-t border-[#B5945B]/35">
        <p className="text-[11px] font-mono-tabular font-medium text-[#B5945B] tracking-[0.08em] uppercase">
          {ADVOCATE_PROFILE.barNumber}
        </p>
        <p className="text-sm font-medium text-[#F9F7F2] mt-0.5">
          {isHero
            ? lang === 'te'
              ? 'తెలంగాణ రాష్ట్ర హైకోర్టు, హైదరాబాద్'
              : 'High Court for the State of Telangana, Hyderabad'
            : lang === 'te'
              ? ADVOCATE_PROFILE.fullTitle.te
              : ADVOCATE_PROFILE.fullTitle.en}
        </p>
      </div>
    </div>
  );
};
