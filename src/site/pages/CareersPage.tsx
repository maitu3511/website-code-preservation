import React, { useState } from 'react';
import { COMPANY_INFO } from '../data';
import { useData } from '../context/DataContext';
import { JobOpening } from '../types';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { SlideRightToLeftText } from '../components/AnimatedHeadings';
import { SEO } from '../components/SEO';
import { PAGE_SEO } from '../seo/seoData';
import { sanitizeInput } from '../utils/security';
import { motion } from 'motion/react';
import { HeroZoomBackground } from '../components/HeroZoomBackground';
import {
  Briefcase,
  MapPin,
  Clock,
  DollarSign,
  ArrowRight,
  CheckCircle2,
  Send,
  Sparkles,
  Zap,
  Globe2,
  TrendingUp,
  HeartHandshake,
  FileText,
  Mail,
  X
} from 'lucide-react';

interface CareersPageProps {
  onContactClick?: () => void;
}

export const CareersPage: React.FC<CareersPageProps> = () => {
  const { jobOpenings } = useData();
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [activeJob, setActiveJob] = useState<JobOpening | null>(null);
  const [applyingJob, setApplyingJob] = useState<JobOpening | null>(null);

  // Application form state
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantPortfolio, setApplicantPortfolio] = useState('');
  const [applicantNote, setApplicantNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const departments = ['All', 'Engineering', 'Marketing', 'Design', 'Operations'];

  const filteredJobs = selectedDept === 'All'
    ? jobOpenings
    : jobOpenings.filter((job) => job.department === selectedDept);

  const handleOpenApplyModal = (job: JobOpening) => {
    setApplyingJob(job);
    setIsSubmitted(false);
  };

  const handleSubmitApplication = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const cleanName = sanitizeInput(applicantName, 100);
    const cleanEmail = sanitizeInput(applicantEmail, 100);
    const cleanPhone = sanitizeInput(applicantPhone, 30);
    const cleanPortfolio = sanitizeInput(applicantPortfolio, 250);
    const cleanNote = sanitizeInput(applicantNote, 1000);

    const text = `*New Job Application (SMD Nexa Careers)*\n\n• *Role:* ${applyingJob?.title || 'Open Position'}\n• *Name:* ${cleanName}\n• *Email:* ${cleanEmail}\n• *Phone:* ${cleanPhone}\n• *Portfolio:* ${cleanPortfolio}\n• *Note:* ${cleanNote || 'N/A'}`;
    const url = `https://wa.me/918460107287?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  const careerStructuredData = [
    ...PAGE_SEO.career.structuredData,
    ...jobOpenings.map((job) => ({
      '@context': 'https://schema.org',
      '@type': 'JobPosting',
      title: job.title,
      description: `${job.description} Requirements: ${job.requirements.join(', ')}`,
      datePosted: '2026-01-15',
      validThrough: '2026-12-31',
      employmentType: 'FULL_TIME',
      hiringOrganization: {
        '@type': 'Organization',
        name: 'SMD Nexa Solution',
        sameAs: 'https://smdnexasolution.com',
        logo: 'https://smdnexasolution.com/logo.svg',
      },
      jobLocation: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Halol',
          addressRegion: 'Gujarat',
          addressCountry: 'India',
        },
      },
      jobLocationType: 'TELECOMMUTE',
      applicantLocationRequirements: {
        '@type': 'Country',
        name: 'India',
      },
    })),
  ];

  return (
    <div className="pt-16 pb-20 bg-white">
      {/* Search Engine Optimization for Careers */}
      <SEO
        {...PAGE_SEO.career}
        structuredData={careerStructuredData}
      />

      {/* 1. Hero Section: Predominantly White/Light with 3D Knowledge Sphere */}
      <section data-hero-section="true" data-no-particles="true" className="page-hero-section relative overflow-hidden pt-12 pb-16 border-b border-slate-200/80 bg-white text-[#111111]">
        {/* Topic-matched Zoom In & Zoom Out Background Image */}
        <HeroZoomBackground
          image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop"
          alt="SMD Nexa Squad Engineering and Growth Culture"
          overlayOpacity="bg-white/60 sm:bg-white/55"
        />

        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-[#1E5FFF]/6 via-[#7C3AED]/6 to-[#D4AF37]/8 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-[#111111] text-xs font-semibold mb-5 shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>WE ARE HIRING • JOIN SMD NEXA SQUAD</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111111] max-w-4xl mx-auto leading-tight"
          >
            Build the Future of Digital Velocity with{' '}
            <SlideRightToLeftText
              words={[
                'SMD Nexa Solution',
                'World-Class Engineers',
                'Visionary Creators',
                'Rapid Innovators',
              ]}
              interval={2800}
            />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 text-base sm:text-lg text-[#555555] max-w-2xl mx-auto leading-relaxed"
          >
            Work directly alongside founder <span className="text-[#111111] font-semibold">{COMPANY_INFO.founder}</span> and 
            high-caliber engineers, growth marketers, and designers on high-stakes global products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#open-roles"
              className="px-7 py-3.5 rounded-full font-bold text-sm bg-[#111111] text-white hover:bg-slate-800 shadow-md transition-all flex items-center gap-2 hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Explore Open Positions ({jobOpenings.length})</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${COMPANY_INFO.careersEmail}?subject=Direct%20Career%20Inquiry%20-%20SMD%20Nexa`}
              className="px-6 py-3.5 rounded-full font-extrabold text-sm bg-purple-700 text-white hover:bg-purple-800 border-2 border-purple-600 shadow-md hover:shadow-lg transition-all flex items-center gap-2.5 hover:scale-[1.02] active:scale-[0.98]"
            >
              <Mail className="w-4 h-4 text-white" />
              <span className="font-extrabold text-white tracking-wide">Email Founder Directly</span>
            </a>
          </motion.div>

          {/* Quick Metrics - High-contrast light cards with crystal clear typography & vivid badges */}
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-300 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
            >
              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 inline-block mb-1.5">
                Worldwide
              </span>
              <div className="text-2xl sm:text-3xl font-black text-[#1E5FFF]">100%</div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 mt-1">Remote-First Flexibility</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-300 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
            >
              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-purple-100 text-purple-800 inline-block mb-1.5">
                Top Compensation
              </span>
              <div className="text-2xl sm:text-3xl font-black text-[#7C3AED]">Top 5%</div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 mt-1">Competitive Pay & Bonus</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-300 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
            >
              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 inline-block mb-1.5">
                Zero Bureaucracy
              </span>
              <div className="text-2xl sm:text-3xl font-black text-[#047857]">Zero</div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 mt-1">Corporate Red Tape</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-300 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
            >
              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 inline-block mb-1.5">
                Direct Mentorship
              </span>
              <div className="text-2xl sm:text-3xl font-black text-[#B45309]">1-on-1</div>
              <div className="text-xs sm:text-sm font-bold text-slate-900 mt-1">Founder Mentorship</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Culture & Perks */}
      <section className="py-16 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="text-xs font-bold uppercase tracking-wider text-[#AA7C11] mb-2">Our Culture & Ethos</div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A] tracking-tight">
              Why Engineers & Marketers Thrive at SMD Nexa
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:border-[#D4AF37]/50 transition-all">
              <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center text-[#AA7C11] mb-5">
                <Globe2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0A0A0A] mb-2">Autonomous Remote Freedom</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Work from anywhere in India or globally. We measure success by outputs, velocity, and customer delight—not by seat time or micromanagement.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:border-[#D4AF37]/50 transition-all">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600 mb-5">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0A0A0A] mb-2">Modern High-Octane Stack</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                No legacy spaghetti code. We engineer clean systems in Next.js, React 19, TypeScript, Tailwind, Node, and state-of-the-art AI tooling.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:border-[#D4AF37]/50 transition-all">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600 mb-5">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0A0A0A] mb-2">Empirical Meritocracy & Growth</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Fast-track promotions and performance bonuses tied to actual client results. We reward proactive problem solvers and high-velocity builders.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Open Positions Section */}
      <section id="open-roles" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 flex flex-col items-center">
          <div className="text-xs font-bold uppercase tracking-wider text-[#AA7C11] mb-2">Current Openings</div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0A0A0A] tracking-tight text-center">
            Join Our Engineering & Growth Squad
          </h2>
          <p className="text-sm text-slate-600 mt-2 max-w-xl mx-auto text-center">
            Select a position below to view detailed requirements, responsibilities, and to submit your application directly.
          </p>

          {/* Department Filter Pills Centered */}
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDept(dept)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  selectedDept === dept
                    ? 'bg-[#0A0A0A] text-[#F5D97A] shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        {/* Roles List */}
        <div className="space-y-4">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="p-6 rounded-2xl bg-white border border-slate-200 hover:border-[#D4AF37] hover:shadow-md transition-all group"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2.5 mb-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#D4AF37]/15 text-[#AA7C11] text-[11px] font-bold uppercase">
                      {job.department}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-500" />
                      {job.type}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-500" />
                      {job.location}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold flex items-center gap-1">
                      <DollarSign className="w-3 h-3 text-emerald-600" />
                      {job.compensation}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#0A0A0A] group-hover:text-[#AA7C11] transition-colors">
                    {job.title}
                  </h3>

                  <p className="text-sm text-slate-600 mt-2 leading-relaxed max-w-3xl">
                    {job.description}
                  </p>

                  {/* Skills tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {job.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 shrink-0">
                  <button
                    onClick={() => setActiveJob(activeJob?.id === job.id ? null : job)}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-all cursor-pointer"
                  >
                    {activeJob?.id === job.id ? 'Hide Details' : 'View Requirements'}
                  </button>
                  <button
                    onClick={() => handleOpenApplyModal(job)}
                    className="px-5 py-2.5 rounded-xl bg-[#0A0A0A] hover:bg-[#222222] text-[#F5D97A] text-xs font-bold transition-all shadow-sm hover:scale-[1.02] cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Apply Now</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Accordion Detail (When Expanded) */}
              {activeJob?.id === job.id && (
                <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-50/70 p-5 rounded-xl">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A0A0A] mb-3 flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Key Requirements & Qualifications
                    </h4>
                    <ul className="space-y-2 text-xs text-slate-700">
                      {job.requirements.map((req, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] mt-1.5 shrink-0" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#0A0A0A] mb-3 flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-[#AA7C11]" />
                        Role Highlights
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Experience: <strong>{job.experience}</strong> • Department: <strong>{job.department}</strong>.
                        We look for builders who love shipping production code and driving measurable metrics.
                      </p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-500">Ready to join?</span>
                      <button
                        onClick={() => handleOpenApplyModal(job)}
                        className="px-4 py-2 rounded-lg bg-[#D4AF37] hover:bg-[#AA7C11] text-[#0A0A0A] text-xs font-bold transition-colors cursor-pointer"
                      >
                        Start Application
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Don't see your role? Open Pitch Card */}
        <div className="mt-12 p-8 rounded-3xl bg-gradient-to-br from-[#111111] to-[#1a1a1a] text-white border border-[#D4AF37]/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#F5D97A] text-xs font-semibold mb-3">
              <HeartHandshake className="w-3.5 h-3.5 text-[#F5D97A]" />
              <span>OPEN SPECULATIVE APPLICATION</span>
            </div>
            <h3 className="text-2xl font-bold text-white">Don't see your exact role listed?</h3>
            <p className="text-sm text-slate-300 mt-2 max-w-xl leading-relaxed">
              We are constantly scouting high-impact talent. If you have exceptional superpowers in engineering, UI design, copywriting, or video editing, pitch us directly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href={`mailto:${COMPANY_INFO.careersEmail}?subject=Speculative%20Pitch%20-%20SMD%20Nexa`}
              className="px-6 py-3 rounded-full font-bold text-xs bg-[#D4AF37] text-[#0A0A0A] hover:bg-[#F5D97A] transition-colors flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>Pitch via Email</span>
            </a>
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white transition-colors flex items-center gap-2"
            >
              <WhatsAppIcon className="w-4 h-4 text-white" />
              <span>Ping on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. Application Modal */}
      {applyingJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden">
            {/* Header */}
            <div className="p-6 bg-[#0A0A0A] text-white flex items-center justify-between border-b border-[#D4AF37]/30">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#F5D97A]">
                  Job Application
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">{applyingJob.title}</h3>
                <span className="text-xs text-slate-300">
                  {applyingJob.location} • {applyingJob.type}
                </span>
              </div>
              <button
                onClick={() => setApplyingJob(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 max-h-[75vh] overflow-y-auto">
              {isSubmitted ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-[#0A0A0A]">Application Submitted!</h4>
                  <p className="text-sm text-slate-600 mt-2 max-w-sm mx-auto leading-relaxed">
                    Thank you, <strong>{applicantName || 'Candidate'}</strong>. Our hiring team and founder Maitri Mehta will review your profile and get in touch within 24-48 hours.
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={`https://wa.me/918460107287?text=Hello%20Maitri,%20I%20have%20submitted%20my%20application%20for%20the%20${encodeURIComponent(applyingJob.title)}%20role.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 transition-colors flex items-center gap-2"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>Confirm via WhatsApp</span>
                    </a>
                    <button
                      onClick={() => setApplyingJob(null)}
                      className="px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmitApplication} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Email Address <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@domain.com"
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Phone / WhatsApp <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={applicantPhone}
                        onChange={(e) => setApplicantPhone(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Portfolio / GitHub / LinkedIn URL <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="url"
                      required
                      placeholder="https://github.com/... or linkedin.com/in/..."
                      value={applicantPortfolio}
                      onChange={(e) => setApplicantPortfolio(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Brief Note / Why SMD Nexa?
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Share what makes you an ideal fit for this role and your most proud accomplishment..."
                      value={applicantNote}
                      onChange={(e) => setApplicantNote(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-xl bg-[#0A0A0A] hover:bg-[#222222] text-[#F5D97A] font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-[#F5D97A] border-t-transparent rounded-full animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <span>Submit</span>
                      )}
                    </button>
                    <p className="text-[11px] text-center text-slate-400 mt-2">
                      Applications are processed in 24-48 hours. Zero spam guaranteed.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
