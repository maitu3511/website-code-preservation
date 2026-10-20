import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { TeamMember, FounderInfo, CoFounderInfo } from '../types';
import {
  Users,
  Award,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  Image as ImageIcon,
  Sparkles,
  Phone,
  Mail,
  ShieldCheck,
  X,
  Check,
  Eye,
  EyeOff,
  Globe,
  AlertCircle,
  UserCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const DEPARTMENTS = ['Leadership', 'Engineering', 'Design', 'Growth', 'Operations'];

export const TeamFounderTab: React.FC = () => {
  const {
    founderInfo,
    updateFounderInfo,
    coFounderInfo,
    updateCoFounderInfo,
    teamMembers,
    addTeamMember,
    updateTeamMember,
    deleteTeamMember
  } = useData();

  // Founder Form State
  const [founderName, setFounderName] = useState(founderInfo.name);
  const [founderRole, setFounderRole] = useState(founderInfo.role);
  const [founderImage, setFounderImage] = useState(founderInfo.image);
  const [founderBio, setFounderBio] = useState(founderInfo.bio);
  const [founderPhilosophy, setFounderPhilosophy] = useState(founderInfo.philosophy);
  const [founderPhone, setFounderPhone] = useState(founderInfo.phone);
  const [founderEmail, setFounderEmail] = useState(founderInfo.email);
  const [founderHighlightsText, setFounderHighlightsText] = useState(
    founderInfo.highlights ? founderInfo.highlights.join('\n') : ''
  );

  // Co-Founder Form State (Configurable in Admin, Draft/Hidden by default)
  const [coFounderName, setCoFounderName] = useState(coFounderInfo?.name || '');
  const [coFounderRole, setCoFounderRole] = useState(coFounderInfo?.role || 'Co-Founder & Chief Operating Officer');
  const [coFounderImage, setCoFounderImage] = useState(
    coFounderInfo?.image || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80'
  );
  const [coFounderBio, setCoFounderBio] = useState(
    coFounderInfo?.bio || 'Co-directs SMD Nexa Solution’s global project delivery, client operations, and technical infrastructure. Champions high-velocity engineering, streamlined delivery sprints, and flawless quality execution.'
  );
  const [coFounderPhilosophy, setCoFounderPhilosophy] = useState(
    coFounderInfo?.philosophy || 'Operational discipline is what turns ambitious visions into high-impact reality. We eliminate bottlenecks so our partners experience seamless, predictable growth.'
  );
  const [coFounderPhone, setCoFounderPhone] = useState(coFounderInfo?.phone || '8460107287');
  const [coFounderEmail, setCoFounderEmail] = useState(coFounderInfo?.email || 'smdnexasolution@gmail.com');
  const [coFounderHighlightsText, setCoFounderHighlightsText] = useState(
    coFounderInfo?.highlights ? coFounderInfo.highlights.join('\n') : [
      'Scalable Operations & Sprint Delivery',
      'Cross-Functional Engineering Architecture',
      'Enterprise SLA Guarantees & Client Growth',
      'Technical Excellence & Security Standards'
    ].join('\n')
  );
  const [coFounderPublished, setCoFounderPublished] = useState(Boolean(coFounderInfo?.isPublished));

  // Sync state if context updates
  useEffect(() => {
    if (coFounderInfo) {
      setCoFounderPublished(Boolean(coFounderInfo.isPublished));
    }
  }, [coFounderInfo?.isPublished]);

  // Team Member Modal State
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [editingMemberId, setEditingMemberId] = useState<string | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Team Member Form State
  const [memberName, setMemberName] = useState('');
  const [memberRole, setMemberRole] = useState('');
  const [memberDept, setMemberDept] = useState('Engineering');
  const [memberImage, setMemberImage] = useState('');
  const [memberBio, setMemberBio] = useState('');
  const [memberSpecialties, setMemberSpecialties] = useState('');
  const [memberFeatured, setMemberFeatured] = useState(false);

  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Save Founder info
  const handleSaveFounder = (e: React.FormEvent) => {
    e.preventDefault();
    const highlights = founderHighlightsText
      .split('\n')
      .map((h) => h.trim())
      .filter((h) => h.length > 0);

    updateFounderInfo({
      name: founderName,
      role: founderRole,
      image: founderImage,
      bio: founderBio,
      philosophy: founderPhilosophy,
      phone: founderPhone,
      email: founderEmail,
      highlights
    });

    showNotification('Founder & Leadership details updated successfully!');
  };

  // Save Co-Founder info
  const handleSaveCoFounder = (e: React.FormEvent) => {
    e.preventDefault();
    const highlights = coFounderHighlightsText
      .split('\n')
      .map((h) => h.trim())
      .filter((h) => h.length > 0);

    updateCoFounderInfo({
      name: coFounderName,
      role: coFounderRole,
      image: coFounderImage,
      bio: coFounderBio,
      philosophy: coFounderPhilosophy,
      phone: coFounderPhone,
      email: coFounderEmail,
      highlights,
      isPublished: coFounderPublished
    });

    showNotification(
      coFounderPublished
        ? 'Co-Founder profile saved & PUBLISHED to About page!'
        : 'Co-Founder profile saved as DRAFT (Hidden from website).'
    );
  };

  const handleTogglePublishCoFounder = () => {
    const nextPublished = !coFounderPublished;
    setCoFounderPublished(nextPublished);
    updateCoFounderInfo({
      name: coFounderName,
      role: coFounderRole,
      image: coFounderImage,
      bio: coFounderBio,
      philosophy: coFounderPhilosophy,
      phone: coFounderPhone,
      email: coFounderEmail,
      highlights: coFounderHighlightsText.split('\n').map(h => h.trim()).filter(Boolean),
      isPublished: nextPublished
    });

    showNotification(
      nextPublished
        ? 'Co-Founder profile is now PUBLISHED and live on the About page!'
        : 'Co-Founder profile has been UNPUBLISHED and hidden from the website.'
    );
  };

  // Open add member modal
  const handleOpenAddMember = () => {
    setEditingMemberId(null);
    setMemberName('');
    setMemberRole('');
    setMemberDept('Engineering');
    setMemberImage('https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80');
    setMemberBio('');
    setMemberSpecialties('Full-Stack, React, Next.js');
    setMemberFeatured(false);
    setIsMemberModalOpen(true);
  };

  // Open edit member modal
  const handleOpenEditMember = (member: TeamMember) => {
    setEditingMemberId(member.id);
    setMemberName(member.name);
    setMemberRole(member.role);
    setMemberDept(member.department);
    setMemberImage(member.image);
    setMemberBio(member.bio);
    setMemberSpecialties(member.specialties ? member.specialties.join(', ') : '');
    setMemberFeatured(Boolean(member.featured));
    setIsMemberModalOpen(true);
  };

  // Save member
  const handleSaveMember = (e: React.FormEvent) => {
    e.preventDefault();
    const specs = memberSpecialties
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    if (editingMemberId) {
      updateTeamMember(editingMemberId, {
        name: memberName,
        role: memberRole,
        department: memberDept,
        image: memberImage,
        bio: memberBio,
        specialties: specs,
        featured: memberFeatured
      });
      showNotification(`Team member "${memberName}" updated!`);
    } else {
      const newId = `team-${Date.now()}`;
      const newMember: TeamMember = {
        id: newId,
        name: memberName,
        role: memberRole,
        department: memberDept,
        image: memberImage,
        bio: memberBio,
        specialties: specs,
        featured: memberFeatured
      };
      addTeamMember(newMember);
      showNotification(`New team specialist "${memberName}" added!`);
    }
    setIsMemberModalOpen(false);
  };

  const handleDeleteMember = (id: string) => {
    deleteTeamMember(id);
    setDeleteConfirmId(null);
    showNotification('Team member removed.');
  };

  return (
    <div className="space-y-10">
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 px-5 py-3 rounded-xl bg-emerald-600 text-white font-bold shadow-2xl flex items-center gap-2 border border-emerald-400"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* SECTION 1: FOUNDER & MANAGING DIRECTOR PROFILE */}
      <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="p-6 bg-gradient-to-r from-[#0A0A0A] via-[#141414] to-[#1E1E1E] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37] flex items-center justify-center text-[#D4AF37]">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#D4AF37]/10 text-[#F5D97A] text-[10px] font-extrabold uppercase tracking-wider mb-1">
                <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                <span>Executive Leadership</span>
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Founder & Managing Director Spotlight
              </h2>
            </div>
          </div>
          <span className="text-xs text-slate-400">
            Displayed prominently in About Page & Company Spotlights
          </span>
        </div>

        <form onSubmit={handleSaveFounder} className="p-6 sm:p-8 space-y-6 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Photo & Preview */}
            <div className="lg:col-span-4 space-y-4">
              <label className="block text-xs font-bold uppercase text-slate-700">
                Founder Image & Portrait
              </label>

              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-100 border-2 border-slate-200 shadow-sm group">
                <img
                  src={founderImage}
                  alt={founderName}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80';
                  }}
                />
                <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-black/80 backdrop-blur-md text-white border border-white/20">
                  <div className="text-xs font-bold">{founderName}</div>
                  <div className="text-[10px] text-[#F5D97A]">{founderRole}</div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                  Change Founder Image URL
                </label>
                <input
                  type="text"
                  value={founderImage}
                  onChange={(e) => setFounderImage(e.target.value)}
                  placeholder="https://... or image path"
                  required
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-mono"
                />
              </div>
            </div>

            {/* Right: Founder Details */}
            <div className="lg:col-span-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Founder Name *
                  </label>
                  <input
                    type="text"
                    value={founderName}
                    onChange={(e) => setFounderName(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Official Executive Role *
                  </label>
                  <input
                    type="text"
                    value={founderRole}
                    onChange={(e) => setFounderRole(e.target.value)}
                    required
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Direct Contact Phone
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={founderPhone}
                      onChange={(e) => setFounderPhone(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Executive Direct Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={founderEmail}
                      onChange={(e) => setFounderEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Founder Leadership Bio & Background *
                </label>
                <textarea
                  rows={3}
                  value={founderBio}
                  onChange={(e) => setFounderBio(e.target.value)}
                  required
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Core Vision & Operating Philosophy
                </label>
                <textarea
                  rows={2}
                  value={founderPhilosophy}
                  onChange={(e) => setFounderPhilosophy(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Executive Highlights (One per line)
                </label>
                <textarea
                  rows={3}
                  value={founderHighlightsText}
                  onChange={(e) => setFounderHighlightsText(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-mono"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-extrabold text-black bg-gradient-to-r from-[#F5D97A] to-[#D4AF37] hover:brightness-105 shadow-sm transition-all cursor-pointer"
                >
                  Save & Update Founder Profile
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* SECTION 2: CO-FOUNDER PROFILE (DRAFT / PUBLISH MANAGEMENT) */}
      <div className="rounded-3xl bg-white border border-slate-200/90 shadow-xs overflow-hidden">
        <div className="p-6 bg-gradient-to-r from-[#0B1528] via-[#0F1E38] to-[#162B50] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#1E5FFF]/20 border border-[#1E5FFF] flex items-center justify-center text-[#60A5FA]">
              <UserCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#1E5FFF]/20 text-[#93C5FD] text-[10px] font-extrabold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3 text-[#60A5FA]" />
                  Executive Leadership
                </span>
                {coFounderPublished ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold border border-emerald-500/40">
                    <Eye className="w-3 h-3" />
                    LIVE ON WEBSITE
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-extrabold border border-amber-500/40">
                    <EyeOff className="w-3 h-3" />
                    DRAFT (HIDDEN FROM WEBSITE)
                  </span>
                )}
              </div>
              <h2 className="text-xl font-extrabold text-white">
                Co-Founder Spotlight & Executive Profile
              </h2>
            </div>
          </div>

          {/* Quick Publish / Unpublish Action */}
          <div className="flex items-center gap-2 self-start sm:self-center">
            {coFounderPublished ? (
              <button
                type="button"
                onClick={handleTogglePublishCoFounder}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-500/40 transition-all cursor-pointer"
                title="Hide Co-Founder from the public website"
              >
                <EyeOff className="w-3.5 h-3.5" />
                <span>Unpublish (Keep as Draft)</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleTogglePublishCoFounder}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-extrabold bg-gradient-to-r from-[#1E5FFF] to-[#0040D0] hover:brightness-110 text-white shadow-md border border-[#1E5FFF]/50 transition-all cursor-pointer"
                title="Make Co-Founder visible on the About page"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>Publish to Website</span>
              </button>
            )}
          </div>
        </div>

        {/* Informational Banner */}
        <div
          className={`px-6 py-3.5 border-b text-xs flex items-center justify-between gap-3 ${
            coFounderPublished
              ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
              : 'bg-amber-50/90 border-amber-200 text-amber-900'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <AlertCircle className={`w-4 h-4 shrink-0 ${coFounderPublished ? 'text-emerald-600' : 'text-amber-600'}`} />
            <span>
              {coFounderPublished ? (
                <>
                  <strong>Currently Published:</strong> Co-Founder section is visible to visitors on the About page. You can unpublish at any time.
                </>
              ) : (
                <>
                  <strong>Currently in Draft Mode (Hidden from Website):</strong> As requested, this section is ready in the admin dashboard but will <em>not</em> appear on the public website until you click <strong>"Publish to Website"</strong>.
                </>
              )}
            </span>
          </div>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-white/70 border shrink-0">
            {coFounderPublished ? 'Status: Live' : 'Status: Draft'}
          </span>
        </div>

        <form onSubmit={handleSaveCoFounder} className="p-6 sm:p-8 space-y-6 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Portrait & Image URL */}
            <div className="lg:col-span-4 space-y-4">
              <label className="block text-xs font-bold uppercase text-slate-700">
                Co-Founder Portrait Photo
              </label>

              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-100 border-2 border-slate-200 shadow-sm group">
                <img
                  src={coFounderImage}
                  alt={coFounderName}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <div className="text-xs font-bold leading-tight">{coFounderName || 'Co-Founder'}</div>
                  <div className="text-[10px] text-[#93C5FD] truncate">{coFounderRole || 'Role Title'}</div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 mb-1">
                  Image Direct URL
                </label>
                <input
                  type="url"
                  value={coFounderImage}
                  onChange={(e) => setCoFounderImage(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  required
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#1E5FFF]"
                />
              </div>

              {/* Sample Photo Presets */}
              <div>
                <div className="text-[11px] font-bold text-slate-500 mb-1.5 uppercase tracking-wider">
                  Quick Photo Presets
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setCoFounderImage(
                        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80'
                      )
                    }
                    className="px-2.5 py-1.5 text-[11px] font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors text-left truncate cursor-pointer"
                  >
                    👔 Executive Portrait 1
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCoFounderImage(
                        'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&auto=format&fit=crop&q=80'
                      )
                    }
                    className="px-2.5 py-1.5 text-[11px] font-semibold rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors text-left truncate cursor-pointer"
                  >
                    💼 Executive Portrait 2
                  </button>
                </div>
              </div>

              {/* Publish Toggle Card */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">Publish to Website</span>
                  <input
                    type="checkbox"
                    id="cofounder-publish-toggle"
                    checked={coFounderPublished}
                    onChange={(e) => setCoFounderPublished(e.target.checked)}
                    className="w-4 h-4 text-[#1E5FFF] rounded cursor-pointer"
                  />
                </div>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Checked = Visible on the About page. Unchecked = Hidden (Draft mode in admin only).
                </p>
              </div>
            </div>

            {/* Right: Details & Content */}
            <div className="lg:col-span-8 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Co-Founder Full Name *
                  </label>
                  <input
                    type="text"
                    value={coFounderName}
                    onChange={(e) => setCoFounderName(e.target.value)}
                    placeholder="e.g. Keval Patel"
                    required
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#1E5FFF]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Executive Role / Title *
                  </label>
                  <input
                    type="text"
                    value={coFounderRole}
                    onChange={(e) => setCoFounderRole(e.target.value)}
                    placeholder="e.g. Co-Founder & Chief Operating Officer"
                    required
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#1E5FFF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Direct Contact Phone
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={coFounderPhone}
                      onChange={(e) => setCoFounderPhone(e.target.value)}
                      placeholder="e.g. 8460107287"
                      className="w-full pl-9 pr-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#1E5FFF]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Direct Contact Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="email"
                      value={coFounderEmail}
                      onChange={(e) => setCoFounderEmail(e.target.value)}
                      placeholder="e.g. smdnexasolution@gmail.com"
                      className="w-full pl-9 pr-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#1E5FFF]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Co-Founder Leadership Bio & Background *
                </label>
                <textarea
                  rows={3}
                  value={coFounderBio}
                  onChange={(e) => setCoFounderBio(e.target.value)}
                  placeholder="Describe leadership responsibilities, domain expertise, and executive oversight..."
                  required
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#1E5FFF]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Core Philosophy & Operating Vision
                </label>
                <textarea
                  rows={2}
                  value={coFounderPhilosophy}
                  onChange={(e) => setCoFounderPhilosophy(e.target.value)}
                  placeholder="Co-founder personal operating philosophy, quote, or mission focus..."
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#1E5FFF]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                  Executive Highlights (One per line)
                </label>
                <textarea
                  rows={3}
                  value={coFounderHighlightsText}
                  onChange={(e) => setCoFounderHighlightsText(e.target.value)}
                  placeholder="Scalable Operations&#10;Cross-Functional Engineering&#10;Quality Standards"
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#1E5FFF] font-mono"
                />
              </div>

              {/* Action Buttons */}
              <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleTogglePublishCoFounder}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                      coFounderPublished
                        ? 'bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300'
                        : 'bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border border-emerald-300'
                    }`}
                  >
                    {coFounderPublished ? (
                      <>
                        <EyeOff className="w-4 h-4 text-amber-700" />
                        <span>Unpublish (Move to Draft)</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4 text-emerald-700" />
                        <span>Publish to About Page</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-extrabold text-white bg-gradient-to-r from-[#1E5FFF] to-[#0040D0] hover:brightness-105 shadow-sm transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>Save Co-Founder Details</span>
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>

      {/* SECTION 3: TEAM MEMBERS & SPECIALISTS */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs">
          <div>
            <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-[#1E5FFF]" />
              <span>Core Team Specialists & Staff</span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#0A0A0A] text-[#D4AF37]">
                {teamMembers.length} Members
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Add new team members, edit existing specialist roles and bios, or update portrait images.
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpenAddMember}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-extrabold text-xs text-[#0A0A0A] bg-gradient-to-r from-[#F5D97A] to-[#D4AF37] hover:brightness-105 transition-all shadow-sm cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Team Member</span>
          </button>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden border-b border-slate-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80';
                    }}
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase bg-black/80 text-white backdrop-blur-md">
                      {member.department}
                    </span>
                    {member.featured && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#D4AF37] text-black">
                        Leadership
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-base font-extrabold text-slate-900">{member.name}</h3>
                  <div className="text-xs font-semibold text-[#1E5FFF] mb-2">{member.role}</div>
                  <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed mb-3">
                    {member.bio}
                  </p>

                  {member.specialties && member.specialties.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {member.specialties.map((spec, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-400">ID: {member.id}</span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleOpenEditMember(member)}
                    className="p-2 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-black hover:text-white transition-colors cursor-pointer"
                    title="Edit Member"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteConfirmId(member.id)}
                    className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-colors cursor-pointer"
                    title="Remove Member"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Delete Confirmation */}
      <AnimatePresence>
        {deleteConfirmId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-200 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-extrabold text-slate-900 mb-1">Remove Team Member?</h3>
              <p className="text-xs text-slate-500 mb-6">
                This member will be removed from the public About Us and Team displays.
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDeleteConfirmId(null)}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteMember(deleteConfirmId)}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white transition-colors"
                >
                  Confirm Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Add / Edit Team Member Modal */}
      <AnimatePresence>
        {isMemberModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/70 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="bg-white rounded-3xl max-w-xl w-full my-8 shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
                <div>
                  <h3 className="text-lg font-black text-slate-900">
                    {editingMemberId ? 'Edit Team Member Details' : 'Add New Team Member'}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Configure staff photo, departmental role, and key specialties.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMemberModalOpen(false)}
                  className="p-2 rounded-full hover:bg-slate-200 text-slate-500 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveMember} className="p-6 overflow-y-auto space-y-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={memberName}
                      onChange={(e) => setMemberName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      required
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Role / Title *
                    </label>
                    <input
                      type="text"
                      value={memberRole}
                      onChange={(e) => setMemberRole(e.target.value)}
                      placeholder="e.g. Lead Full-Stack Architect"
                      required
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-medium"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Department *
                    </label>
                    <select
                      value={memberDept}
                      onChange={(e) => setMemberDept(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-medium bg-white"
                    >
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept} value={dept}>
                          {dept}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                      Specialties (Comma separated)
                    </label>
                    <input
                      type="text"
                      value={memberSpecialties}
                      onChange={(e) => setMemberSpecialties(e.target.value)}
                      placeholder="React, Next.js, Cloud, Figma"
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] font-medium"
                    />
                  </div>
                </div>

                {/* Photo URL & Preview */}
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                  <label className="text-xs font-bold uppercase text-slate-800 flex items-center gap-1.5">
                    <ImageIcon className="w-4 h-4 text-[#1E5FFF]" />
                    <span>Member Portrait Image URL *</span>
                  </label>
                  <input
                    type="text"
                    value={memberImage}
                    onChange={(e) => setMemberImage(e.target.value)}
                    placeholder="https://images.unsplash.com/photo-..."
                    required
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37] bg-white font-mono"
                  />
                  {memberImage && (
                    <div className="w-16 h-16 rounded-xl overflow-hidden border border-slate-300">
                      <img src={memberImage} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-700 mb-1">
                    Bio & Technical Focus *
                  </label>
                  <textarea
                    rows={3}
                    value={memberBio}
                    onChange={(e) => setMemberBio(e.target.value)}
                    placeholder="Brief background on client impact, engineering skills, and execution philosophy..."
                    required
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <input
                    type="checkbox"
                    id="featured-member"
                    checked={memberFeatured}
                    onChange={(e) => setMemberFeatured(e.target.checked)}
                    className="w-4 h-4 text-[#D4AF37] focus:ring-[#D4AF37] rounded"
                  />
                  <label htmlFor="featured-member" className="text-xs font-bold text-slate-800 cursor-pointer">
                    Flag as Leadership / Featured Specialist
                  </label>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsMemberModalOpen(false)}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl text-xs font-extrabold text-black bg-gradient-to-r from-[#F5D97A] to-[#D4AF37] hover:brightness-105 shadow-sm transition-all cursor-pointer"
                  >
                    {editingMemberId ? 'Update Member' : 'Add Specialist'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
