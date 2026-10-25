import React, { createContext, useContext, useState, useEffect } from 'react';
import { replaceBrandingGallery } from '../data/brandingPortfolio';
import { addAdvayToSavedPortfolio } from '../data/advayPortfolio';
import { replaceCreativePortfolio } from '../data/creativePortfolio';
import {
  ServiceItem,
  PortfolioItem,
  JobOpening,
  TeamMember,
  FounderInfo,
  CoFounderInfo
} from '../types';
import {
  SERVICES as INITIAL_SERVICES,
  PORTFOLIO_ITEMS as INITIAL_PORTFOLIO,
  JOB_OPENINGS as INITIAL_JOBS,
  DEFAULT_TEAM_MEMBERS as INITIAL_TEAM,
  DEFAULT_FOUNDER_INFO as INITIAL_FOUNDER,
  DEFAULT_COFOUNDER_INFO as INITIAL_COFOUNDER
} from '../data';

interface DataContextType {
  services: ServiceItem[];
  portfolioItems: PortfolioItem[];
  jobOpenings: JobOpening[];
  teamMembers: TeamMember[];
  founderInfo: FounderInfo;
  coFounderInfo: CoFounderInfo;

  // Services CRUD
  addService: (service: ServiceItem) => void;
  updateService: (id: string, updated: Partial<ServiceItem>) => void;
  deleteService: (id: string) => void;

  // Portfolio CRUD
  addPortfolioItem: (item: PortfolioItem) => void;
  updatePortfolioItem: (id: string, updated: Partial<PortfolioItem>) => void;
  deletePortfolioItem: (id: string) => void;

  // Careers CRUD
  addJobOpening: (job: JobOpening) => void;
  updateJobOpening: (id: string, updated: Partial<JobOpening>) => void;
  deleteJobOpening: (id: string) => void;

  // Team CRUD
  addTeamMember: (member: TeamMember) => void;
  updateTeamMember: (id: string, updated: Partial<TeamMember>) => void;
  deleteTeamMember: (id: string) => void;

  // Founder CRUD
  updateFounderInfo: (info: Partial<FounderInfo>) => void;

  // Co-Founder CRUD
  updateCoFounderInfo: (info: Partial<CoFounderInfo>) => void;
  togglePublishCoFounder: () => void;

  // Reset
  resetToDefaults: () => void;
}

const STORAGE_KEYS = {
  SERVICES: 'smd_nexa_services_v2',
  PORTFOLIO: 'smd_nexa_portfolio_v7',
  JOBS: 'smd_nexa_jobs_v2',
  TEAM: 'smd_nexa_team_v2',
  FOUNDER: 'smd_nexa_founder_v2',
  COFOUNDER: 'smd_nexa_cofounder_v2',
};

// Keep one context instance across hot reloads so open previews don't lose the provider.
const globalStore = globalThis as unknown as { __smdDataContext?: React.Context<DataContextType | undefined> };
const DataContext = globalStore.__smdDataContext ?? (globalStore.__smdDataContext = createContext<DataContextType | undefined>(undefined));

export const DataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Services
  const [services, setServices] = useState<ServiceItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.SERVICES);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load services from localStorage', e);
    }
    return INITIAL_SERVICES;
  });

  // Portfolio
  const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.PORTFOLIO);
      if (saved) return JSON.parse(saved);
      const previousV6 = localStorage.getItem('smd_nexa_portfolio_v6');
      if (previousV6) return replaceCreativePortfolio(JSON.parse(previousV6));
      const previousV5 = localStorage.getItem('smd_nexa_portfolio_v5');
      if (previousV5) return replaceCreativePortfolio(addAdvayToSavedPortfolio(JSON.parse(previousV5)));
      const previous = localStorage.getItem('smd_nexa_portfolio_v4');
      if (previous) return replaceCreativePortfolio(addAdvayToSavedPortfolio(replaceBrandingGallery(JSON.parse(previous))));
    } catch (e) {
      console.error('Failed to load portfolio from localStorage', e);
    }
    return INITIAL_PORTFOLIO;
  });

  // Careers
  const [jobOpenings, setJobOpenings] = useState<JobOpening[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.JOBS);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load jobs from localStorage', e);
    }
    return INITIAL_JOBS;
  });

  // Team
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.TEAM);
      if (saved) {
        const parsed: TeamMember[] = JSON.parse(saved);
        return parsed.map((m) => {
          if (m.id === 'maitri-mehta' && !m.role.toLowerCase().includes('designer')) {
            return {
              ...m,
              role: 'Founder, Managing Director & Main Designer',
              bio: m.bio.includes('Main Designer') ? m.bio : 'Leading SMD Nexa Solution’s vision with direct client accountability as Founder and Main Designer. Personally guides brand aesthetics, UI/UX systems, architectural quality standards, and milestone delivery.',
              specialties: m.specialties.some((s) => s.toLowerCase().includes('designer'))
                ? m.specialties
                : ['Main Designer & UI/UX', 'Enterprise Strategy', 'Brand Identity', 'Full-Stack Architecture']
            };
          }
          return m;
        });
      }
    } catch (e) {
      console.error('Failed to load team from localStorage', e);
    }
    return INITIAL_TEAM;
  });

  // Founder
  const [founderInfo, setFounderInfo] = useState<FounderInfo>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FOUNDER);
      if (saved) {
        const parsed: FounderInfo = JSON.parse(saved);
        if (parsed && !parsed.role.toLowerCase().includes('designer')) {
          return {
            ...parsed,
            role: 'Founder, Managing Director & Main Designer'
          };
        }
        return parsed;
      }
    } catch (e) {
      console.error('Failed to load founder info from localStorage', e);
    }
    return INITIAL_FOUNDER;
  });

  // Co-Founder (Defaults to unpublished/draft mode)
  const [coFounderInfo, setCoFounderInfo] = useState<CoFounderInfo>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.COFOUNDER);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load cofounder info from localStorage', e);
    }
    return INITIAL_COFOUNDER;
  });

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(services));
    } catch (e) {
      console.error('Failed to save services to localStorage', e);
    }
  }, [services]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PORTFOLIO, JSON.stringify(portfolioItems));
    } catch (e) {
      console.error('Failed to save portfolio to localStorage', e);
    }
  }, [portfolioItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(jobOpenings));
    } catch (e) {
      console.error('Failed to save jobs to localStorage', e);
    }
  }, [jobOpenings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TEAM, JSON.stringify(teamMembers));
    } catch (e) {
      console.error('Failed to save team to localStorage', e);
    }
  }, [teamMembers]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.FOUNDER, JSON.stringify(founderInfo));
    } catch (e) {
      console.error('Failed to save founder to localStorage', e);
    }
  }, [founderInfo]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.COFOUNDER, JSON.stringify(coFounderInfo));
    } catch (e) {
      console.error('Failed to save cofounder to localStorage', e);
    }
  }, [coFounderInfo]);

  // Services Actions
  const addService = (newService: ServiceItem) => {
    setServices((prev) => [newService, ...prev]);
  };

  const updateService = (id: string, updated: Partial<ServiceItem>) => {
    setServices((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
  };

  const deleteService = (id: string) => {
    setServices((prev) => prev.filter((item) => item.id !== id));
  };

  // Portfolio Actions
  const addPortfolioItem = (newItem: PortfolioItem) => {
    setPortfolioItems((prev) => [newItem, ...prev]);
  };

  const updatePortfolioItem = (id: string, updated: Partial<PortfolioItem>) => {
    setPortfolioItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
  };

  const deletePortfolioItem = (id: string) => {
    setPortfolioItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Jobs Actions
  const addJobOpening = (newJob: JobOpening) => {
    setJobOpenings((prev) => [newJob, ...prev]);
  };

  const updateJobOpening = (id: string, updated: Partial<JobOpening>) => {
    setJobOpenings((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
  };

  const deleteJobOpening = (id: string) => {
    setJobOpenings((prev) => prev.filter((item) => item.id !== id));
  };

  // Team Actions
  const addTeamMember = (newMember: TeamMember) => {
    setTeamMembers((prev) => [...prev, newMember]);
  };

  const updateTeamMember = (id: string, updated: Partial<TeamMember>) => {
    setTeamMembers((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updated } : item))
    );
  };

  const deleteTeamMember = (id: string) => {
    setTeamMembers((prev) => prev.filter((item) => item.id !== id));
  };

  // Founder Action
  const updateFounderInfo = (info: Partial<FounderInfo>) => {
    setFounderInfo((prev) => ({ ...prev, ...info }));
  };

  // Co-Founder Actions
  const updateCoFounderInfo = (info: Partial<CoFounderInfo>) => {
    setCoFounderInfo((prev) => ({ ...prev, ...info }));
  };

  const togglePublishCoFounder = () => {
    setCoFounderInfo((prev) => ({ ...prev, isPublished: !prev.isPublished }));
  };

  // Reset to Defaults
  const resetToDefaults = () => {
    setServices(INITIAL_SERVICES);
    setPortfolioItems(INITIAL_PORTFOLIO);
    setJobOpenings(INITIAL_JOBS);
    setTeamMembers(INITIAL_TEAM);
    setFounderInfo(INITIAL_FOUNDER);
    setCoFounderInfo(INITIAL_COFOUNDER);
    try {
      localStorage.removeItem(STORAGE_KEYS.SERVICES);
      localStorage.removeItem(STORAGE_KEYS.PORTFOLIO);
      localStorage.removeItem(STORAGE_KEYS.JOBS);
      localStorage.removeItem(STORAGE_KEYS.TEAM);
      localStorage.removeItem(STORAGE_KEYS.FOUNDER);
      localStorage.removeItem(STORAGE_KEYS.COFOUNDER);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <DataContext.Provider
      value={{
        services,
        portfolioItems,
        jobOpenings,
        teamMembers,
        founderInfo,
        coFounderInfo,
        addService,
        updateService,
        deleteService,
        addPortfolioItem,
        updatePortfolioItem,
        deletePortfolioItem,
        addJobOpening,
        updateJobOpening,
        deleteJobOpening,
        addTeamMember,
        updateTeamMember,
        deleteTeamMember,
        updateFounderInfo,
        updateCoFounderInfo,
        togglePublishCoFounder,
        resetToDefaults
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
