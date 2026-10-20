import React from 'react';
import { EmeraldPlexusGlobe } from './EmeraldPlexusGlobe';
import {
  Radio,
  Sparkles,
  Globe,
  ShieldCheck,
} from 'lucide-react';

export const ContactGlobeHeroVisual: React.FC = () => {
  return (
    <div className="relative w-full max-w-4xl mx-auto select-none mt-8 text-left">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-2 mb-4">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-800">
            Interactive 3D Emerald Plexus Network • Global Reach
          </span>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-[11px] font-mono text-emerald-800 font-semibold shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>Live Interactive Canvas</span>
        </div>
      </div>

      {/* Live Interactive Rotating 3D Globe Card */}
      <div className="relative rounded-3xl overflow-hidden bg-[#0A0E10] border border-[#10B981]/30 shadow-xl">
        <EmeraldPlexusGlobe height={380} showControls={true} interactive={true} />
      </div>

      {/* Sub-Feature Badges */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Radio className="w-4 h-4 text-emerald-500 animate-pulse" />
          </div>
          <div className="text-left">
            <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Interconnected Network</div>
            <div className="text-xs font-black text-[#111111]">135 Glowing Plexus Nodes</div>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-left">
            <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Global Response</div>
            <div className="text-xs font-black text-[#111111]">&lt; 2-Hour Verified SLA</div>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-white border border-slate-200/90 shadow-2xs flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <Globe className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-left">
            <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Strategic Hubs</div>
            <div className="text-xs font-black text-[#111111]">India • US • UK • UAE • SG</div>
          </div>
        </div>
      </div>
    </div>
  );
};
