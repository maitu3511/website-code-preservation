import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Building2, MapPin, Sparkles, Shield, Clock, Eye } from 'lucide-react';
import smdCampusGateImg from '../assets/images/smd_campus_main_gate_1791183648283.jpg';
import smdEntranceGlassDoorsImg from '../assets/images/smd_entrance_glass_doors_1791183661127.jpg';
import smdReceptionLobbyImg from '../assets/images/smd_reception_lobby_1791183684479.jpg';

const COMPANY_VIEWS = [
  {
    id: 'gate',
    title: 'SMD Nexa Solution Corporate Campus & Gate',
    shortLabel: 'Campus Main Gate',
    image: smdCampusGateImg,
    location: 'Halol Tech Park, Gujarat',
  },
  {
    id: 'entrance',
    title: 'SMD Nexa Solution Illuminated Glass Portal',
    shortLabel: 'Corporate Entrance',
    image: smdEntranceGlassDoorsImg,
    location: 'Building A, Ground Floor',
  },
  {
    id: 'lobby',
    title: 'SMD Nexa Solution Executive Reception Lobby',
    shortLabel: 'Executive Lobby',
    image: smdReceptionLobbyImg,
    location: 'Headquarters Reception',
  },
];

export const ContactHeroBackground: React.FC = () => {
  const [activeViewIndex, setActiveViewIndex] = useState(0);

  // Gentle cycle through company premises every 9 seconds if untouched
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveViewIndex((prev) => (prev + 1) % COMPANY_VIEWS.length);
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  const currentView = COMPANY_VIEWS[activeViewIndex];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
      {/* 1. SMD Nexa Solution Company Photographic Background */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView.id}
            initial={{ opacity: 0, scale: 1 }}
            animate={{ opacity: 1, scale: [1, 1.12, 1] }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 0.9, ease: 'easeInOut' },
              scale: { duration: 16, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' },
            }}
            className="absolute inset-0"
          >
            <img
              src={currentView.image}
              alt={currentView.title}
              loading="eager"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center filter brightness-[0.96] contrast-105"
            />
          </motion.div>
        </AnimatePresence>

        {/* Crisp balanced overlay allowing the SMD Nexa Solution company building to be clearly visible while maintaining 100% text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/78 via-white/58 to-white/85 backdrop-blur-[0.5px]" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 via-transparent to-blue-900/10 pointer-events-none" />
        {/* Soft edge vignette */}
        <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(255,255,255,0.7)] pointer-events-none" />
      </div>

      {/* 2. Floating Badges & View Switcher (interactive pointer-events-auto on buttons) */}
      <div className="absolute inset-0 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between py-6">
        {/* Top Badges Row */}
        <div className="flex items-center justify-between w-full">
          {/* Top-Left: Verified Company Headquarters Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 backdrop-blur-md border border-purple-200/90 shadow-sm">
            <Building2 className="w-3.5 h-3.5 text-[#7C3AED]" />
            <span className="text-[11px] font-bold text-[#111111] tracking-wide">
              SMD Nexa Solution Pvt Ltd • Headquarters
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          </div>

          {/* Top-Right: Quick Campus View Switcher */}
          <div className="hidden sm:inline-flex items-center gap-1.5 p-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 shadow-sm pointer-events-auto">
            <span className="text-[10px] font-bold text-slate-500 px-2 flex items-center gap-1">
              <Eye className="w-3 h-3 text-[#7C3AED]" />
              <span>Campus View:</span>
            </span>
            {COMPANY_VIEWS.map((view, idx) => (
              <button
                key={view.id}
                type="button"
                onClick={() => setActiveViewIndex(idx)}
                className={`text-[10px] font-bold px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                  activeViewIndex === idx
                    ? 'bg-[#7C3AED] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#7C3AED] hover:bg-purple-50'
                }`}
              >
                {view.shortLabel}
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Badges Row */}
        <div className="flex items-center justify-between w-full pt-4">
          {/* Bottom-Left: Location Tag */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 text-[#333333] shadow-xs text-[11px] font-semibold">
            <MapPin className="w-3.5 h-3.5 text-rose-500" />
            <span>{currentView.title}</span>
            <span className="text-slate-400 font-normal hidden md:inline">({currentView.location})</span>
          </div>

          {/* Bottom-Right: Response Guarantee Badge */}
          <div className="hidden md:inline-flex items-center gap-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-slate-200 shadow-xs text-[11px]">
            <div className="flex items-center gap-1 text-emerald-700 font-bold">
              <Clock className="w-3.5 h-3.5 text-emerald-600" />
              <span>&lt; 15 Min Inbound Response</span>
            </div>
            <span className="text-slate-300">|</span>
            <div className="flex items-center gap-1 text-purple-700 font-bold">
              <Shield className="w-3.5 h-3.5 text-purple-600" />
              <span>NDA Protected</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
