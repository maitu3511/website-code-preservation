import React, { useState, useEffect } from 'react';
import { AdminLogin } from './AdminLogin';
import { OverviewTab } from './OverviewTab';
import { ServicesTab } from './ServicesTab';
import { PortfolioTab } from './PortfolioTab';
import { CareersTab } from './CareersTab';
import { TeamFounderTab } from './TeamFounderTab';
import {
  LayoutDashboard,
  Layers,
  Video,
  Briefcase,
  Users,
  LogOut,
  ExternalLink,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  Lock
} from 'lucide-react';
import { COMPANY_INFO } from '../data';
import { useData } from '../context/DataContext';

interface AdminDashboardProps {
  onNavigateHome: () => void;
}

type TabType = 'overview' | 'services' | 'portfolio' | 'careers' | 'team';

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigateHome }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem('smd_admin_auth') === 'true';
  });

  const [activeTab, setActiveTab] = useState<TabType>('overview');
  const { services, portfolioItems, jobOpenings, teamMembers, founderInfo } = useData();

  // If user is not authenticated, show the login screen
  if (!isAuthenticated) {
    return (
      <AdminLogin
        onLoginSuccess={() => setIsAuthenticated(true)}
        onCancel={onNavigateHome}
      />
    );
  }

  const handleLogout = () => {
    localStorage.removeItem('smd_admin_auth');
    localStorage.removeItem('smd_admin_auth_time');
    setIsAuthenticated(false);
  };

  const navTabs = [
    {
      id: 'overview',
      label: 'Overview',
      icon: LayoutDashboard,
      badge: null
    },
    {
      id: 'services',
      label: 'Services & Rates',
      icon: Layers,
      badge: services.length
    },
    {
      id: 'portfolio',
      label: 'Portfolio & Media',
      icon: Video,
      badge: portfolioItems.length
    },
    {
      id: 'careers',
      label: 'Careers & Jobs',
      icon: Briefcase,
      badge: jobOpenings.length
    },
    {
      id: 'team',
      label: 'Founder & Team',
      icon: Users,
      badge: teamMembers.length
    }
  ];

  return (
    <div className="min-h-screen bg-[#F4F5F8] text-[#111111] flex flex-col font-sans">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A] text-white border-b border-[#D4AF37]/30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo & Admin Crest */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#D4AF37] text-black flex items-center justify-center font-black text-sm shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                SMD
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm sm:text-base tracking-tight text-white">
                    SMD Nexa Admin
                  </span>
                  <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#F5D97A] text-[10px] font-extrabold uppercase">
                    <ShieldCheck className="w-3 h-3 text-[#D4AF37]" />
                    <span>Control Center</span>
                  </span>
                </div>
                <div className="text-[11px] text-neutral-400 font-medium hidden sm:block">
                  Logged in as Administrator ({founderInfo.name})
                </div>
              </div>
            </div>

            {/* Quick Actions & Logout */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={onNavigateHome}
                className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-neutral-300 hover:text-white hover:bg-neutral-800 transition-colors flex items-center gap-1.5 cursor-pointer"
                title="Return to Public Website"
              >
                <span>Live Site</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>

              <div className="h-6 w-px bg-neutral-800 hidden sm:block" />

              <button
                type="button"
                onClick={handleLogout}
                className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-neutral-900 border border-neutral-700 text-neutral-300 hover:text-red-400 hover:border-red-500/50 transition-colors flex items-center gap-1.5 cursor-pointer"
                title="Sign out of Admin Dashboard"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Log Out</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation Navigation Strip */}
        <div className="bg-[#121212] border-t border-neutral-800/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1 overflow-x-auto py-2 scrollbar-none">
              {navTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TabType)}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#D4AF37] text-black shadow-sm font-extrabold'
                        : 'text-neutral-400 hover:text-white hover:bg-neutral-800/60'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-black' : 'text-neutral-400'}`} />
                    <span>{tab.label}</span>
                    {tab.badge !== null && (
                      <span
                        className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                          isActive
                            ? 'bg-black text-[#D4AF37]'
                            : 'bg-neutral-800 text-neutral-300'
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <OverviewTab
            onSelectTab={(tab) => setActiveTab(tab)}
            onNavigateHome={onNavigateHome}
          />
        )}

        {activeTab === 'services' && <ServicesTab />}

        {activeTab === 'portfolio' && <PortfolioTab />}

        {activeTab === 'careers' && <CareersTab />}

        {activeTab === 'team' && <TeamFounderTab />}
      </main>

      {/* Footer info */}
      <footer className="py-4 border-t border-slate-200 text-center text-xs text-slate-500 bg-white">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>{COMPANY_INFO.name} • Executive Dashboard</span>
          <span className="text-[11px] text-slate-400">
            Real-time synchronization enabled across all pages
          </span>
        </div>
      </footer>
    </div>
  );
};
