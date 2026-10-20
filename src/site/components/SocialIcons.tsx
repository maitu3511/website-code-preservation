import React from 'react';
import { COMPANY_INFO } from '../data';

interface IconProps {
  className?: string;
  size?: number | string;
  colored?: boolean;
}

export const FacebookIcon: React.FC<IconProps> = ({ className = 'w-5 h-5', size }) => (
  <svg
    viewBox="0 0 24 24"
    width={size || '1em'}
    height={size || '1em'}
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

export const InstagramIcon: React.FC<IconProps> = ({ className = 'w-5 h-5', size }) => (
  <svg
    viewBox="0 0 24 24"
    width={size || '1em'}
    height={size || '1em'}
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
  </svg>
);

export const WhatsAppBrandIcon: React.FC<IconProps> = ({ className = 'w-5 h-5', size }) => (
  <svg
    viewBox="0 0 24 24"
    width={size || '1em'}
    height={size || '1em'}
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({ className = 'w-5 h-5', size }) => (
  <svg
    viewBox="0 0 24 24"
    width={size || '1em'}
    height={size || '1em'}
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

export const ThreadsIcon: React.FC<IconProps> = ({ className = 'w-5 h-5', size }) => (
  <svg
    viewBox="0 0 192 192"
    width={size || '1em'}
    height={size || '1em'}
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M141.537 88.9883C140.71 88.5919 139.87 88.2104 139.019 87.8451C137.537 60.5382 122.616 44.905 97.5619 44.745C97.4484 44.7443 97.3355 44.7443 97.222 44.7443C82.2364 44.7443 69.7731 51.1409 62.102 62.7807L75.881 72.2328C81.6116 63.5383 90.6052 61.6848 97.2286 61.6848C97.3051 61.6848 97.3819 61.6848 97.4576 61.6855C105.707 61.7381 112.083 64.218 116.425 69.0559C119.553 72.5408 121.579 77.4402 122.502 83.5606C114.939 82.2035 106.845 81.7925 98.3496 82.3274C68.6186 84.1979 50.9388 100.999 52.3995 124.234C53.8427 147.194 72.3392 161.428 95.8361 161.428C112.518 161.428 125.109 154.21 133.328 139.957C139.954 153.943 151.782 160.984 168.324 160.984C180.203 160.984 188.423 156.963 192 149.336L176.621 138.868C174.523 143.322 170.187 145.318 162.766 145.318C151.189 145.318 144.152 138.749 141.979 125.867C146.467 118.069 148.91 108.835 149.191 98.423C149.395 90.8715 146.994 84.819 141.537 88.9883ZM97.8091 144.821C83.5855 144.821 70.8251 136.634 70.0245 123.896C69.0838 108.932 80.8933 98.3975 99.4182 97.2323C105.772 96.8327 111.83 97.1659 117.478 98.1913C115.342 135.093 105.795 144.821 97.8091 144.821Z" />
  </svg>
);

export const YouTubeIcon: React.FC<IconProps> = ({ className = 'w-5 h-5', size }) => (
  <svg
    viewBox="0 0 24 24"
    width={size || '1em'}
    height={size || '1em'}
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

export interface SocialPlatformConfig {
  name: string;
  url: string;
  component: React.FC<IconProps>;
  accentColor: string;
  bgGradient: string;
  borderBase: string;
  shadowRest: string;
  shadowHover: string;
  tagline: string;
}

export const OFFICIAL_SOCIAL_CHANNELS: SocialPlatformConfig[] = [
  {
    name: 'Instagram',
    url: COMPANY_INFO.instagramUrl || 'https://instagram.com/smdnexasolution',
    component: InstagramIcon,
    accentColor: '#E1306C',
    bgGradient: 'bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888]',
    borderBase: 'border-b-[#7d0e4c]',
    shadowRest: 'shadow-[0_6px_16px_rgba(225,48,108,0.42),0_2px_4px_rgba(0,0,0,0.35)]',
    shadowHover: 'hover:shadow-[0_12px_26px_rgba(225,48,108,0.7),0_4px_8px_rgba(0,0,0,0.45)]',
    tagline: 'Follow',
  },
  {
    name: 'Facebook',
    url: COMPANY_INFO.facebookUrl || 'https://facebook.com/smdnexasolution',
    component: FacebookIcon,
    accentColor: '#1877F2',
    bgGradient: 'bg-gradient-to-b from-[#2a85ff] via-[#1877f2] to-[#0c60d1]',
    borderBase: 'border-b-[#08428d]',
    shadowRest: 'shadow-[0_6px_16px_rgba(24,119,242,0.42),0_2px_4px_rgba(0,0,0,0.35)]',
    shadowHover: 'hover:shadow-[0_12px_26px_rgba(24,119,242,0.7),0_4px_8px_rgba(0,0,0,0.45)]',
    tagline: 'Join Us',
  },
  {
    name: 'WhatsApp',
    url: COMPANY_INFO.whatsappUrl || 'https://wa.me/918460107287?text=Hello%20SMD%20Nexa%20Solution,%20I%20would%20like%20to%20discuss%20a%20project.',
    component: WhatsAppBrandIcon,
    accentColor: '#25D366',
    bgGradient: 'bg-gradient-to-b from-[#2ee672] via-[#25d366] to-[#1ebe5d]',
    borderBase: 'border-b-[#107038]',
    shadowRest: 'shadow-[0_6px_16px_rgba(37,211,102,0.42),0_2px_4px_rgba(0,0,0,0.35)]',
    shadowHover: 'hover:shadow-[0_12px_26px_rgba(37,211,102,0.7),0_4px_8px_rgba(0,0,0,0.45)]',
    tagline: 'Direct Chat',
  },
  {
    name: 'LinkedIn',
    url: COMPANY_INFO.linkedinUrl || 'https://linkedin.com/company/smdnexasolution',
    component: LinkedInIcon,
    accentColor: '#0A66C2',
    bgGradient: 'bg-gradient-to-b from-[#1c7ee5] via-[#0a66c2] to-[#074e96]',
    borderBase: 'border-b-[#043361]',
    shadowRest: 'shadow-[0_6px_16px_rgba(10,102,194,0.42),0_2px_4px_rgba(0,0,0,0.35)]',
    shadowHover: 'hover:shadow-[0_12px_26px_rgba(10,102,194,0.7),0_4px_8px_rgba(0,0,0,0.45)]',
    tagline: 'Connect',
  },
  {
    name: 'Threads',
    url: COMPANY_INFO.threadsUrl || 'https://threads.net/@smdnexasolution',
    component: ThreadsIcon,
    accentColor: '#FFFFFF',
    bgGradient: 'bg-gradient-to-b from-[#383838] via-[#1f1f1f] to-[#080808]',
    borderBase: 'border-b-[#000000]',
    shadowRest: 'shadow-[0_6px_16px_rgba(0,0,0,0.65),0_2px_4px_rgba(255,255,255,0.08)]',
    shadowHover: 'hover:shadow-[0_12px_26px_rgba(255,255,255,0.2),0_4px_8px_rgba(0,0,0,0.85)]',
    tagline: 'Follow',
  },
];

export interface SocialMediaGroupProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showLabels?: boolean;
  showTooltips?: boolean;
  platforms?: string[];
}

export const SocialMediaGroup: React.FC<SocialMediaGroupProps> = ({
  className = '',
  size = 'md',
  showLabels = false,
  showTooltips = true,
  platforms,
}) => {
  const sizeClasses = {
    sm: 'w-9 h-9 rounded-xl border-b-[3px] hover:border-b-[4px]',
    md: 'w-11 h-11 sm:w-12 sm:h-12 rounded-2xl border-b-[4px] hover:border-b-[5px]',
    lg: 'w-13 h-13 sm:w-14 sm:h-14 rounded-2xl border-b-[5px] hover:border-b-[6px]',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5 sm:w-5.5 sm:h-5.5',
    lg: 'w-6 h-6',
  };

  const activeChannels = platforms
    ? OFFICIAL_SOCIAL_CHANNELS.filter((c) => platforms.includes(c.name.toLowerCase()))
    : OFFICIAL_SOCIAL_CHANNELS;

  return (
    <div className={`flex flex-wrap items-center gap-2.5 sm:gap-3 ${className}`}>
      {activeChannels.map((item) => {
        const IconComponent = item.component;
        return (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            title={`Connect with SMD Nexa on ${item.name}`}
            aria-label={item.name}
            className={`group relative flex items-center justify-center select-none cursor-pointer ${sizeClasses[size]} ${item.bgGradient} ${item.borderBase} border-t border-l border-white/50 border-r border-black/20 ${item.shadowRest} ${item.shadowHover} transition-all duration-200 ease-out hover:-translate-y-1.5 hover:scale-105 active:translate-y-1 active:scale-95 active:border-b-[1.5px]`}
          >
            {/* Top 3D glossy light reflection curve */}
            <div className="absolute inset-x-0 top-0 h-[46%] rounded-t-[14px] bg-gradient-to-b from-white/35 via-white/10 to-transparent pointer-events-none" />

            {/* Inner subtle bevel ring */}
            <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/20 pointer-events-none" />

            {/* Embossed Crisp Icon with 3D Drop Shadow */}
            <IconComponent
              className={`${iconSizes[size]} text-white drop-shadow-[0_2px_3px_rgba(0,0,0,0.55)] transition-transform duration-200 group-hover:scale-110 group-hover:-translate-y-0.5 relative z-10`}
            />

            {/* Optional text label */}
            {showLabels && (
              <span className="ml-2 text-xs font-bold whitespace-nowrap text-white drop-shadow-sm relative z-10">
                {item.name}
              </span>
            )}

            {/* 3D Floating Tooltip on Hover */}
            {showTooltips && (
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 group-hover:-translate-y-1 transition-all duration-200 pointer-events-none z-30">
                <div className="px-2.5 py-1 rounded-lg text-[10px] font-bold text-white shadow-2xl bg-[#121212]/95 border border-white/20 backdrop-blur-md flex items-center gap-1.5 whitespace-nowrap">
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0 shadow-xs"
                    style={{ backgroundColor: item.accentColor }}
                  />
                  <span>{item.name}</span>
                  <span className="text-[9px] text-white/60 font-normal">• {item.tagline}</span>
                </div>
                <div className="w-2 h-2 bg-[#121212] border-r border-b border-white/20 rotate-45 mx-auto -mt-1" />
              </div>
            )}
          </a>
        );
      })}
    </div>
  );
};
