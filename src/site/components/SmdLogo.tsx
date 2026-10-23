import React from 'react';
import officialLogo from '../assets/images/smd-logo-transparent.png';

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
  tagline = '',
}) => {
  const logoHeights = {
    sm: 'h-14 w-[100px]',
    md: 'h-16 w-[120px]',
    lg: 'h-[100px] w-[150px]',
    xl: 'h-[174px] w-[260px]',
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
      <div className={`relative ${logoHeights[size]} shrink-0 flex items-center justify-center group`}>
        {/* Soft Ambient Radial Backlight Glow matching logo gradient */}

        <img
          src={officialLogo}
          alt="SMD Nexa Solution Official Logo"
          className="relative h-full w-full object-contain"
          loading="eager"
          decoding="async"
        />
      </div>

      {showText && tagline && (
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
