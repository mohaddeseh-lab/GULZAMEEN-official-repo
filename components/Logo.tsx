{/*'use client';

import React, { useState } from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  // compact: shorter tagline on two lines, used in the navbar so it never crowds the menu
  compact?: boolean;
}

// The logo image lives at  public/logo.png.
// If that file is ever missing, the original gold emblem below is shown instead.
export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md', compact = false }) => {
  const [logoMissing, setLogoMissing] = useState(false);

  const dimensions = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14'
  }[size];

  // Height of the picture logo (it is taller than it is wide, so only height is set)
  const imageHeight = {
    sm: 'h-8',
    md: 'h-12',
    lg: 'h-20'
  }[size];

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {!logoMissing ? (
        <div className="flex-shrink-0 rounded-xl bg-white border-2 border-[#D4AF37] shadow-md shadow-[#1A100C]/50 p-0.5 overflow-hidden">
          <img
            src="/logo.png"
            alt="Gulzameen logo"
            onError={() => setLogoMissing(true)}
            className={`${imageHeight} w-auto block`}
          />
        </div>
      ) : (
        <div className={`relative ${dimensions} flex-shrink-0 flex items-center justify-center rounded-lg bg-gradient-to-br from-[#D4AF37] via-[#A8452C] to-[#1A100C] p-0.5 shadow-md shadow-[#1A100C]/50`}>
          <div className="w-full h-full bg-[#281C16] rounded-[7px] flex items-center justify-center relative overflow-hidden">
            <svg viewBox="0 0 100 100" className="w-full h-full p-1" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="6" y="6" width="88" height="88" rx="6" stroke="#D4AF37" strokeWidth="2" strokeDasharray="4 2" opacity="0.6" />
              <path d="M50 15 L85 50 L50 85 L15 50 Z" stroke="#A8452C" strokeWidth="2.5" fill="none" />
              <path d="M50 25 L75 50 L50 75 L25 50 Z" fill="#D4AF37" opacity="0.15" />
              <path d="M15 68 Q 35 52, 50 62 T 85 55" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" />
              <path d="M15 78 Q 40 68, 65 74 T 85 70" stroke="#A8452C" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="50" cy="40" r="6" fill="#D4AF37" />
              <circle cx="50" cy="40" r="3" fill="#281C16" />
            </svg>
          </div>
        </div>
      )}

      <div className="flex flex-col whitespace-nowrap">
        <span className="font-serif font-bold text-xl sm:text-2xl text-[#F9F4EE] tracking-wide leading-none flex items-center gap-1.5">
          Gulzameen
        </span>
        <span
          className={
            compact
              ? 'text-[9px] text-[#F9F4EE]/80 tracking-[0.18em] uppercase font-sans font-medium mt-1 leading-tight'
              : 'text-[10px] sm:text-xs text-[#F9F4EE]/80 tracking-widest uppercase font-sans font-medium mt-0.5'
          }
        >
          {compact ? (
            <>
              Balochistan
              <br />
              Cultural Heritage
            </>
          ) : (
            'Balochistan Cultural Heritage'
          )}
        </span>
      </div>
    </div>
  );
};*/}