import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import {
  Layers,
  Briefcase,
  Users,
  Video,
  ExternalLink,
  Plus,
  RefreshCw,
  Download,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COMPANY_INFO } from '../data';

interface OverviewTabProps {
  onSelectTab: (tab: 'services' | 'portfolio' | 'careers' | 'team') => void;
  onNavigateHome: () => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({ onSelectTab, onNavigateHome }) => {
  const { services, portfolioItems, jobOpenings, teamMembers, founderInfo, coFounderInfo, resetToDefaults } = useData();
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const videoCount = portfolioItems.filter((p) => Boolean(p.videoUrl)).length;
  const imageCount = portfolioItems.length - videoCount;

  // Export JSON backup
  const handleExportBackup = () => {
    const backupData = {
      exportedAt: new Date().toISOString(),
      company: COMPANY_INFO.name,
      founder: founderInfo,
      coFounder: coFounderInfo,
      services,
      portfolio: portfolioItems,
      careers: jobOpenings,
      team: teamMembers
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smd_nexa_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Complete site configuration backup downloaded successfully!');
  };

  const handleReset = () => {
    resetToDefaults();
    setResetConfirmOpen(false);
    showToast('Application restored to original factory defaults!');
  };

  return (
    <div className="space-y-8 text-left">
      {/* Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 px-5 py-3 rounded-xl bg-emerald-600 text-white font-bold shadow-2xl flex items-center gap-2 border border-emerald-400"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Welcome Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#0A0A0A] via-[#141414] to-[#1F1F1F] text-white border border-[#D4AF37]/30 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F5D97A] text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Admin Mission Control • Authenticated</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Welcome, {founderInfo.name}
            </h1>
            <p className="text-xs sm:text-sm text-neutral-400 max-w-2xl leading-relaxed">
              You have full administrative privileges to add, edit, or delete services, portfolio case studies (images & videos), career opportunities, and team specialist profiles across {COMPANY_INFO.name}.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onNavigateHome}
              className="px-4 py-2.5 rounded-xl text-xs font-extrabold bg-white text-black hover:bg-neutral-200 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <span>View Public Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 4 Core Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Services Stat */}
        <div
          onClick={() => onSelectTab('services')}
          className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-[#D4AF37] hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1E5FFF] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Layers className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-extrabold uppercase text-slate-400 group-hover:text-slate-900">
              Manage →
            </span>
          </div>
          <div className="text-3xl font-black text-slate-900">{services.length}</div>
          <div className="text-xs font-bold text-slate-700 mt-0.5">Active Services</div>
          <p className="text-[11px] text-slate-500 mt-1">
            Web Dev, UI/UX, AI, SEO & Support
          </p>
        </div>

        {/* Portfolio Stat */}
        <div
          onClick={() => onSelectTab('portfolio')}
          className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-[#D4AF37] hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#8B2FE8] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Video className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-extrabold uppercase text-slate-400 group-hover:text-slate-900">
              Manage →
            </span>
          </div>
          <div className="text-3xl font-black text-slate-900">{portfolioItems.length}</div>
          <div className="text-xs font-bold text-slate-700 mt-0.5">Portfolio Case Studies</div>
          <p className="text-[11px] text-slate-500 mt-1">
            {videoCount} Videos • {imageCount} Images
          </p>
        </div>

        {/* Careers Stat */}
        <div
          onClick={() => onSelectTab('careers')}
          className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-[#D4AF37] hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Briefcase className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-extrabold uppercase text-slate-400 group-hover:text-slate-900">
              Manage →
            </span>
          </div>
          <div className="text-3xl font-black text-slate-900">{jobOpenings.length}</div>
          <div className="text-xs font-bold text-slate-700 mt-0.5">Job Openings</div>
          <p className="text-[11px] text-slate-500 mt-1">
            Engineering, Design, Marketing
          </p>
        </div>

        {/* Team Stat */}
        <div
          onClick={() => onSelectTab('team')}
          className="p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-[#D4AF37] hover:shadow-md transition-all cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-[#C59B27] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-extrabold uppercase text-slate-400 group-hover:text-slate-900">
              Manage →
            </span>
          </div>
          <div className="text-3xl font-black text-slate-900">{teamMembers.length}</div>
          <div className="text-xs font-bold text-slate-700 mt-0.5">Team Specialists</div>
          <p className="text-[11px] text-slate-500 mt-1">
            Under Founder {founderInfo.name}
          </p>
        </div>
      </div>

      {/* Quick Actions & System Utilities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Add Launchers */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
            <Plus className="w-4 h-4 text-[#1E5FFF]" />
            <span>Instant Creation Shortcuts</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onSelectTab('services')}
              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-300 transition-all text-left group cursor-pointer"
            >
              <div className="text-xs font-extrabold text-slate-900 group-hover:text-[#1E5FFF]">
                + Add Service Offering
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                New tech, AI, or marketing solution
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('portfolio')}
              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-300 transition-all text-left group cursor-pointer"
            >
              <div className="text-xs font-extrabold text-slate-900 group-hover:text-[#8B2FE8]">
                + Add Video / Case Study
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                YouTube embed or client portfolio
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('careers')}
              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-300 transition-all text-left group cursor-pointer"
            >
              <div className="text-xs font-extrabold text-slate-900 group-hover:text-emerald-600">
                + Post Job Opening
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                New role in engineering or growth
              </div>
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('team')}
              className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 hover:border-slate-300 transition-all text-left group cursor-pointer"
            >
              <div className="text-xs font-extrabold text-slate-900 group-hover:text-[#D4AF37]">
                + Add Team Specialist
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">
                Update staff portraits & bio
              </div>
            </button>
          </div>
        </div>

        {/* Enterprise Backup & Reset */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-800 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Data Security & Maintenance</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              All edits are persistently saved in your browser storage. You can download a full snapshot backup at any time.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleExportBackup}
              className="flex-1 py-3 px-4 rounded-xl text-xs font-extrabold bg-[#0A0A0A] text-white hover:bg-neutral-800 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4 text-[#D4AF37]" />
              <span>Export JSON Data Backup</span>
            </button>

            <button
              type="button"
              onClick={() => setResetConfirmOpen(true)}
              className="py-3 px-4 rounded-xl text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reset to Defaults</span>
            </button>
          </div>
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      <AnimatePresence>
        {resetConfirmOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
                <RefreshCw className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 mb-1">Reset All Content to Factory Defaults?</h3>
              <p className="text-xs text-slate-500 mb-6">
                This will revert all services, portfolio items, job openings, and team details back to the initial codebase baseline. Any custom additions will be cleared.
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setResetConfirmOpen(false)}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white transition-colors"
                >
                  Yes, Reset All
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
