import React, { useState } from 'react';
import { Users, Award, Code2, Layout, TrendingUp, Cpu, Search, CheckCircle2, ArrowRight } from 'lucide-react';
import { useData } from '../context/DataContext';
import { TeamMember } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface TeamSectionProps {
  onContactClick?: () => void;
}

export const TeamSection: React.FC<TeamSectionProps> = ({ onContactClick }) => {
  const { teamMembers } = useData();
  const [selectedDept, setSelectedDept] = useState<string>('all');

  const departments = [
    { id: 'all', label: 'All Specialists' },
    { id: 'Leadership', label: 'Leadership' },
    { id: 'Engineering', label: 'Engineering' },
    { id: 'Design', label: 'UI/UX Design' },
    { id: 'Growth', label: 'Growth & Marketing' }
  ];

  const filteredMembers = selectedDept === 'all'
    ? teamMembers
    : teamMembers.filter(member =>
        member.department === selectedDept ||
        (selectedDept === 'Design' && (member.role.toLowerCase().includes('designer') || member.specialties.some(s => s.toLowerCase().includes('design'))))
      );

  return (
    <section
      id="team-section"
      className="py-20 lg:py-24 bg-[#F8F9FB] border-t border-slate-200/90 relative z-10 overflow-hidden"
    >
      {/* Decorative ambient elements */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#1E5FFF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12" data-team-details="true">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 shadow-xs mb-4">
            <Users className="w-4 h-4 text-[#1E5FFF]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#111111]">
              Our Core Team & Leadership
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-tight">
            The Specialists Behind Your{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#D4AF37]">
              Digital Velocity
            </span>
          </h2>

          <p className="mt-4 text-base text-[#555555] leading-relaxed">
            At SMD Nexa Solution, we never outsource your mission-critical vision. Every web platform, user interface, and ad funnel is engineered by dedicated in-house experts under direct founder oversight.
          </p>

          {/* Department Filter Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {departments.map(dept => (
              <button
                key={dept.id}
                onClick={() => setSelectedDept(dept.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedDept === dept.id
                    ? 'bg-[#0A0A0A] text-white shadow-sm border border-[#0A0A0A]'
                    : 'bg-white text-[#555555] hover:text-[#111111] hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {dept.label}
              </button>
            ))}
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredMembers.map((member, idx) => (
              <motion.div
                key={member.id}
                layout
                data-team-card="true"
                data-team-box="true"
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.08, 0.3) }}
                className={`team-card rounded-3xl bg-white transition-shadow duration-300 flex flex-col justify-between overflow-hidden group relative z-10 ${
                  member.featured
                    ? 'border-2 border-[#D4AF37] shadow-[0_8px_30px_rgba(212,175,55,0.15)] hover:shadow-[0_16px_45px_rgba(212,175,55,0.25)]'
                    : 'border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-slate-300'
                }`}
              >
                {/* Member Image Header */}
                <div className="relative aspect-4/3 overflow-hidden bg-slate-100" data-team-image="true">
                  <img
                    src={member.image}
                    alt={`${member.name} - ${member.role}`}
                    width="400"
                    height="300"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top group-hover:scale-108 transition-transform duration-700 ease-out"
                    referrerPolicy="no-referrer"
                  />

                  {/* Badges Overlay */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span
                      className={`px-3 py-1 rounded-lg text-[11px] font-extrabold uppercase tracking-wider backdrop-blur-md ${
                        member.featured
                          ? 'bg-[#0A0A0A]/90 text-[#F5D97A] border border-[#D4AF37]/50'
                          : 'bg-white/90 text-[#111111] border border-slate-200/80'
                      }`}
                    >
                      {member.department}
                    </span>

                    {member.featured && (
                      <span className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-bold bg-[#D4AF37] text-black shadow-sm">
                        <Award className="w-3 h-3" />
                        <span>Founder & Main Designer</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Member Information (Details) */}
                <div className="p-6 flex-1 flex flex-col justify-between" data-team-details="true">
                  <div>
                    <h3 className="text-xl font-extrabold text-[#111111] group-hover:text-[#1E5FFF] transition-colors">
                      {member.name}
                    </h3>
                    <div className="text-xs font-semibold text-[#C59B27] mt-0.5 mb-3">
                      {member.role}
                    </div>

                    <p className="text-xs sm:text-sm text-[#555555] leading-relaxed line-clamp-3">
                      {member.bio}
                    </p>
                  </div>

                  {/* Specialties Chips */}
                  <div className="pt-5 mt-5 border-t border-slate-100">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
                      Core Disciplines
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {member.specialties.map((spec, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md text-[11px] font-medium bg-slate-100 text-[#333333] border border-slate-200/60"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom Trust Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/90 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-lg font-extrabold text-[#111111]">
              Ready to collaborate with a dedicated, high-impact team?
            </h4>
            <p className="text-xs sm:text-sm text-[#555555]">
              Get matched with our senior architects and marketing leads for an initial technical blueprint call.
            </p>
          </div>

          {onContactClick && (
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onContactClick}
              className="shrink-0 px-6 py-3 rounded-xl font-bold text-sm text-white bg-[#0A0A0A] hover:bg-[#222222] border border-[#D4AF37] transition-all flex items-center gap-2 cursor-pointer shadow-sm hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]"
            >
              <span>Schedule Strategy Call</span>
              <ArrowRight className="w-4 h-4 text-[#F5D97A]" />
            </motion.button>
          )}
        </motion.div>
      </div>
    </section>
  );
};
