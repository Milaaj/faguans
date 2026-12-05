import React from 'react';
import { Phone } from 'lucide-react';
import { WhatsAppIcon } from './Icons';
import { COMPANY_INFO } from '../data/grihoData';

const WA_GREEN = 'bg-[#25D366] hover:bg-[#1EBE5A] text-white';

/** WhatsApp + Call buttons side by side. tone = surface they sit on. */
export function QuickContact({ tone = 'light', full = false, className = '' }: { tone?: 'light' | 'dark'; full?: boolean; className?: string }) {
  const call =
    tone === 'dark'
      ? 'border border-white/25 text-white hover:bg-white hover:text-[#1C1C1E]'
      : 'border border-[#1C1C1E]/20 text-[#1C1C1E] hover:bg-[#1C1C1E] hover:text-white';
  const base = `inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium min-h-[46px] whitespace-nowrap transition-colors duration-200 ${full ? 'flex-1' : ''}`;
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a href={COMPANY_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" className={`${base} ${WA_GREEN}`}>
        <WhatsAppIcon className="w-4 h-4" />
        WhatsApp Us
      </a>
      <a href={COMPANY_INFO.phoneHref} className={`${base} ${call}`}>
        <Phone className="w-4 h-4" aria-hidden="true" />
        Call {COMPANY_INFO.phoneDisplay}
      </a>
    </div>
  );
}

/** Fixed bottom-right WhatsApp + Call bubbles on every page */
export function FloatingContact() {
  const bubble =
    'w-14 h-14 inline-flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.25)] hover:-translate-y-0.5 transition-all duration-200';
  return (
    <div className="fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-50 flex flex-col gap-3">
      <a href={COMPANY_INFO.phoneHref} aria-label={`Call Faguans on ${COMPANY_INFO.phoneDisplay}`} className={`${bubble} bg-[#1C1C1E] text-white hover:bg-[#3D454B]`}>
        <Phone className="w-6 h-6" strokeWidth={1.8} />
      </a>
      <a
        href={COMPANY_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Faguans on WhatsApp"
        className={`${bubble} ${WA_GREEN}`}
      >
        <WhatsAppIcon className="w-7 h-7" />
      </a>
    </div>
  );
}
