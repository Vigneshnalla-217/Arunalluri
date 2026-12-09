import React, { useState } from 'react';
import { ADVOCATE_PROFILE } from '../data/advocateData';
import { useApp } from '../context/AppContext';

interface AdvocateImageProps {
  variant: 'hero-portrait' | 'about-full' | 'studio-portrait';
  className?: string;
}

export const AdvocateImage: React.FC<AdvocateImageProps> = ({ variant, className = '' }) => {
  const { lang } = useApp();
  const [hasError, setHasError] = useState(false);

  const isHero = variant === 'hero-portrait';
  const isStudio = variant === 'studio-portrait';
  const src = isHero
    ? ADVOCATE_PROFILE.photos.heroPortrait
    : isStudio
      ? ADVOCATE_PROFILE.photos.studioPortrait
      : ADVOCATE_PROFILE.photos.aboutFull;

  const altText = isHero
    ? lang === 'te'
      ? 'తెలంగాణ రాష్ట్ర హైకోర్టు ఎదుట నల్ల గౌను మరియు తెల్ల బ్యాండ్‌లతో న్యాయవాది అరుణ్ అల్లూరి పోర్ట్రెయిట్ చిత్రం'
      : 'Portrait of Advocate Arun Alluri in black advocate gown and white bands before the High Court for the State of Telangana, Hyderabad'
    : isStudio
      ? lang === 'te'
        ? 'న్యాయవాది దుస్తులలో అరుణ్ అల్లూరి స్టూడియో పోర్ట్రెయిట్ చిత్రం'
        : 'Formal studio portrait of Advocate Arun Alluri in black advocate gown and white bands'
      : lang === 'te'
        ? 'తెలంగాణ హైకోర్టు ప్రాంగణంలో న్యాయవాది దుస్తులలో అరుణ్ అల్లూరి చిత్రం'
        : 'Advocate Arun Alluri standing in court attire at the High Court for the State of Telangana';

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#16283A] text-[#F3F5F6] p-8 text-center border border-[#D9B25F]/30 ${className}`}
        role="img"
        aria-label={altText}
      >
        <div className="w-16 h-16 rounded-full border border-[#D9B25F]/60 flex items-center justify-center mb-4 font-serif-display text-2xl text-[#D9B25F]">
          AA
        </div>
        <p className="font-serif-display text-xl text-white">
          {lang === 'te' ? ADVOCATE_PROFILE.fullTitle.te : ADVOCATE_PROFILE.fullTitle.en}
        </p>
        <p className="mt-1 text-xs font-mono-tabular tracking-wider text-[#D9B25F]">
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

  if (isHero) {
    return (
      <div
        className={`relative overflow-hidden bg-[#16283A] aspect-[3/4] ${className}`}
      >
        <img
          src={src}
          alt={altText}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-[50%_36%]"
        />
        {/* Gradient scrim placed strictly at the bottom edge for caption legibility, keeping face and shoulders unobstructed */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F1B26]/90 via-[#0F1B26]/45 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#D9B25F] tracking-wide">
              {ADVOCATE_PROFILE.barNumber}
            </p>
            <p className="text-sm font-medium text-white">
              {lang === 'te'
                ? 'తెలంగాణ రాష్ట్ర హైకోర్టు, హైదరాబాద్'
                : 'High Court for the State of Telangana, Hyderabad'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (isStudio) {
    return (
      <div className={`relative overflow-hidden bg-[#0A0E13] aspect-[3/4] ${className}`}>
        <img
          src={src}
          alt={altText}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="w-full h-full object-cover object-top"
        />
      </div>
    );
  }

  // About Photo 1: Tightly cropped on Advocate Arun Alluri with soft background blur
  // so no bystander in the original frame is identifiable.
  return (
    <div
      className={`relative overflow-hidden bg-[#16283A] aspect-[2/3] ${className}`}
    >
      {/* Layer 1: Softly blurred architectural background */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        style={{
          position: 'absolute',
          left: '50%',
          top: '4%',
          width: '190%',
          maxWidth: 'none',
          height: 'auto',
          transform: 'translate(-39%, -45%) scale(1.04)',
          filter: 'blur(14px) brightness(0.86)',
        }}
      />
      {/* Layer 2: Crisp masked subject centered solely on Advocate Arun Alluri */}
      <img
        src={src}
        alt={altText}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        style={{
          position: 'absolute',
          left: '50%',
          top: '4%',
          width: '190%',
          maxWidth: 'none',
          height: 'auto',
          transform: 'translate(-39%, -45%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 28% 80% at 50% 56%, #000 62%, rgba(0,0,0,0) 88%)',
          maskImage:
            'radial-gradient(ellipse 28% 80% at 50% 56%, #000 62%, rgba(0,0,0,0) 88%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0F1B26]/85 via-[#0F1B26]/35 to-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 p-4">
        <p className="text-xs text-[#D9B25F] font-mono-tabular">{ADVOCATE_PROFILE.barNumber}</p>
        <p className="text-sm text-white font-medium">
          {lang === 'te' ? ADVOCATE_PROFILE.fullTitle.te : ADVOCATE_PROFILE.fullTitle.en}
        </p>
      </div>
    </div>
  );
};
