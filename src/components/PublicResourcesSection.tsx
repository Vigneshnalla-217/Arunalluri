import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PUBLIC_LEGAL_RESOURCES } from '../data/advocateData';
import { pickText } from '../utils/sanitize';

export const PublicResourcesSection: React.FC = () => {
  const { lang } = useApp();

  return (
    <div className="space-y-6">
      <div className="space-y-1.5 max-w-2xl">
        <p className="text-xs font-medium text-[#8A6518] dark:text-[#D9B25F]">
          {lang === 'te' ? 'పౌరుల ఉపయోగార్థం' : 'Public Judiciary Directory'}
        </p>
        <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#0F1B26] dark:text-white">
          {pickText(PUBLIC_LEGAL_RESOURCES.heading, lang)}
        </h2>
        <p className="text-sm text-[#334454] dark:text-slate-300">
          {pickText(PUBLIC_LEGAL_RESOURCES.subheading, lang)}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PUBLIC_LEGAL_RESOURCES.items.map((item) => (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white dark:bg-[#16283A] border border-[#E2E7EC] dark:border-[#23394F] hover:border-[#D9B25F] rounded-lg p-6 flex flex-col justify-between space-y-4 transition-colors"
          >
            <div className="space-y-2">
              <p className="font-mono-tabular text-xs text-[#8A6518] dark:text-[#D9B25F]">
                {item.domain}
              </p>
              <h3 className="font-serif-display text-xl font-semibold text-[#0F1B26] dark:text-white group-hover:underline">
                {pickText(item.name, lang)}
              </h3>
              <p className="text-sm text-[#334454] dark:text-slate-300 leading-relaxed">
                {pickText(item.description, lang)}
              </p>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1B26] dark:text-[#D9B25F] pt-3 border-t border-[#E2E7EC] dark:border-[#23394F]">
              <span>{lang === 'te' ? 'అధికారిక సైట్ తెరవండి' : 'Visit official portal'}</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};
