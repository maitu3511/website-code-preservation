import React from 'react';

interface SmdLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  theme?: 'dark' | 'light';
  tagline?: string;
}

export const SmdLogo: React.FC<SmdLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
  theme = 'light',
  tagline = 'Transforming Ideas Into Digital Reality',
}) => {
  const logoHeights = {
    sm: 'h-8 sm:h-9',
    md: 'h-10 sm:h-11',
    lg: 'h-13 sm:h-14',
    xl: 'h-16 sm:h-20',
  };

  const taglineSizes = {
    sm: 'text-[7.5px]',
    md: 'text-[8.5px]',
    lg: 'text-[10px]',
    xl: 'text-xs',
  };

  return (
    <div className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      {/* High-Resolution Official Brand Logo Emblem Asset */}
      <div className={`relative ${logoHeights[size]} aspect-square shrink-0 flex items-center justify-center group`}>
        {/* Soft Ambient Radial Backlight Glow matching logo gradient */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#00D2FF]/30 via-[#0052FF]/25 to-[#D900FF]/30 opacity-60 blur-md group-hover:opacity-95 group-hover:scale-110 transition-all duration-300 pointer-events-none" />

        <img
          src="/logo.png"
          alt="SMD Nexa Solution Official Logo"
          className="relative h-full w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,82,255,0.25)] group-hover:scale-105 transition-transform duration-300"
          loading="eager"
          decoding="async"
        />
      </div>

      {showText && (
        <div className="flex flex-col justify-center leading-none">
          {/* Main Brand Typography in Orbitron to match Logo Artwork */}
          <div className="flex items-baseline gap-1 sm:gap-1.5 whitespace-nowrap">
            <span
              className={`font-black tracking-tight ${
                theme === 'light' ? 'text-[#060A1E]' : 'text-white'
              } text-sm sm:text-base lg:text-lg`}
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              SMD
            </span>
            <span
              className="font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-[#0052FF] via-[#7C3AED] to-[#D900FF] text-sm sm:text-base lg:text-lg"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              NEXA
            </span>
            <span
              className={`font-black tracking-tight ${
                theme === 'light' ? 'text-[#060A1E]' : 'text-slate-100'
              } text-sm sm:text-base lg:text-lg`}
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              SOLUTION
            </span>
          </div>

          {/* Subtitle / Tagline directly underneath */}
          {tagline && (
            <div className="flex items-center gap-1.5 mt-1 whitespace-nowrap">
              <span
                className={`font-bold tracking-[0.12em] uppercase ${taglineSizes[size]} bg-clip-text text-transparent bg-gradient-to-r from-[#0052FF] via-[#7C3AED] to-[#00D2FF]`}
                style={{ fontFamily: "'Orbitron', sans-serif" }}
              >
                {tagline}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#00D2FF] to-[#D900FF] shrink-0 animate-pulse" />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
