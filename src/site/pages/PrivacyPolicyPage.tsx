import React, { useState } from 'react';
import { COMPANY_INFO } from '../data';
import { SEO } from '../components/SEO';
import { PAGE_SEO } from '../seo/seoData';
import { PageId } from '../types';
import {
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Lock,
  Eye,
  FileText,
  Clock,
  Printer,
  ChevronRight,
  Search,
  Phone,
  Mail,
  ArrowLeft,
  Calendar,
  Building,
  KeyRound,
  UserCheck,
  Server,
  Layers,
  Sparkles,
  Cookie,
  Baby,
  ExternalLink,
  ShieldAlert
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface PrivacyPolicyPageProps {
  onNavigate?: (page: PageId) => void;
}

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const handlePrint = () => {
    window.print();
  };

  const scrollToClause = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -100;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const clauses = [
    {
      id: 'clause-1',
      number: '1',
      title: 'Information We Collect',
      category: 'Data Collection',
      icon: Eye,
      content: (
        <div className="space-y-4 text-slate-700">
          <p className="text-sm">
            Depending on the services you request, we may collect information such as:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            {[
              'Name',
              'Email address',
              'Phone number',
              'Company / business name',
              'Business or project details',
              'Website or social media information',
              'Billing & payment-related details',
              'Communication & enquiry records',
              'Information required for services'
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm font-medium text-slate-800">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-600 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-purple-50/60 border border-purple-200 text-sm text-purple-950">
            <p className="font-semibold mb-1">Platform Credentials & Access Notice:</p>
            <p className="text-xs sm:text-sm text-purple-900 leading-relaxed">
              If you hire us for website development, SEO, digital marketing, social media management, or related services, we may also require access or administrative permissions to relevant business platforms.
            </p>
          </div>

          <p className="text-xs sm:text-sm font-medium text-slate-600 italic">
            * We request only the information reasonably necessary for providing our services.
          </p>
        </div>
      )
    },
    {
      id: 'clause-2',
      number: '2',
      title: 'How We Use Your Information',
      category: 'Purpose of Processing',
      icon: FileText,
      content: (
        <div className="space-y-4 text-slate-700">
          <p className="text-sm">We may use the information we collect to:</p>
          <ul className="space-y-2.5 text-sm">
            {[
              'Provide and manage the services requested by you',
              'Develop, maintain, or manage websites and digital platforms',
              'Perform SEO, digital marketing, advertising, or social media services',
              'Communicate regarding projects, requirements, approvals, invoices, and support',
              'Process or verify payments where applicable',
              'Respond to enquiries and customer support requests',
              'Maintain business and project records',
              'Improve our services and website',
              'Protect our systems and prevent unauthorized or fraudulent activity',
              'Comply with applicable legal or regulatory requirements'
            ].map((useCase, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{useCase}</span>
              </li>
            ))}
          </ul>
          <div className="p-3.5 rounded-xl bg-slate-100 text-xs text-slate-700 border border-slate-200">
            We do not use your personal information for purposes unrelated to our business activities without an appropriate basis or permission where required.
          </div>
        </div>
      )
    },
    {
      id: 'clause-3',
      number: '3',
      title: 'Sharing of Information',
      category: 'Third-Party Disclosure',
      icon: Layers,
      content: (
        <div className="space-y-4 text-slate-700">
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 font-bold text-sm flex items-center gap-2.5">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>We DO NOT sell, rent, or trade your personal information to third parties.</span>
          </div>

          <p className="text-sm leading-relaxed">
            We may share or provide limited information or access to trusted third-party services when reasonably necessary to provide our services. These may include platforms such as:
          </p>

          <div className="flex flex-wrap gap-2">
            {[
              'Google',
              'Meta',
              'WhatsApp',
              'Hosting providers',
              'Domain providers',
              'Payment gateways',
              'Analytics platforms',
              'Cloud services',
              'Website and software tools',
              'Project-specific service partners'
            ].map((plat, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200"
              >
                {plat}
              </span>
            ))}
          </div>

          <ul className="space-y-2 text-xs sm:text-sm text-slate-600 pt-1">
            <li className="flex items-start gap-2">
              <span className="font-bold text-purple-600 mt-0.5">•</span>
              <span>Third-party platforms may have their own privacy policies and terms. Their handling of information is subject to their respective policies.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-purple-600 mt-0.5">•</span>
              <span>We only provide information or access that is reasonably necessary for the relevant service, wherever practicable.</span>
            </li>
          </ul>
        </div>
      )
    },
    {
      id: 'clause-4',
      number: '4',
      title: 'Website Cookies & Analytics',
      category: 'Cookies & Tracking',
      icon: Cookie,
      content: (
        <div className="space-y-4 text-slate-700">
          <p className="text-sm">Our website may use cookies, analytics tools, or similar technologies to:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            {[
              'Improve website functionality',
              'Understand website traffic and usage',
              'Enhance user experience & navigation',
              'Measure marketing or advertising performance'
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm font-medium text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Some third-party services used on our website may also use cookies or similar technologies according to their own policies. You may be able to control or disable cookies through your browser settings. However, disabling certain cookies may affect some website functionality.
          </p>
        </div>
      )
    },
    {
      id: 'clause-5',
      number: '5',
      title: 'Protection & Security of Information',
      category: 'Data Security',
      icon: Lock,
      content: (
        <ul className="space-y-3 text-slate-700 text-sm">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>We take reasonable technical and organizational measures to protect personal and business information against unauthorized access, misuse, loss, or disclosure.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>Where we receive access credentials or administrative permissions for a client's platforms, we use them only for the agreed project or service purposes.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>However, no online system, internet transmission, or digital storage method can be guaranteed to be completely secure. Therefore, we cannot guarantee absolute security against every possible security incident, cyberattack, third-party breach, or unauthorized access.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>Clients should also take reasonable steps to protect their own accounts, passwords, devices, and access credentials.</span>
          </li>
        </ul>
      )
    },
    {
      id: 'clause-6',
      number: '6',
      title: 'Client Account Access & Credentials',
      category: 'Access Management',
      icon: KeyRound,
      content: (
        <div className="space-y-4 text-slate-700">
          <p className="text-sm font-medium text-slate-900">
            When access to a client's website, hosting account, advertising account, social media account, payment gateway, or other platform is required:
          </p>
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
              <span>Access will be used <strong>only for the agreed services</strong>.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
              <span>We will make reasonable efforts to keep such access confidential.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
              <span>Clients should provide only the level of access reasonably required for the work.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
              <span>After completion of the relevant work, clients may revoke or modify our access where appropriate.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0 mt-0.5" />
              <span>Clients are responsible for maintaining the security of their own accounts and credentials.</span>
            </li>
          </ul>
        </div>
      )
    },
    {
      id: 'clause-7',
      number: '7',
      title: 'Data Retention',
      category: 'Data Storage Lifecycles',
      icon: Server,
      content: (
        <div className="space-y-4 text-slate-700">
          <p className="text-sm">
            We retain information only for as long as reasonably necessary for the purposes for which it was collected, including:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            {[
              'Providing ongoing services',
              'Maintaining project records',
              'Handling payments and invoices',
              'Resolving disputes',
              'Meeting legal/accounting requirements',
              'Protecting legitimate business interests'
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm font-medium text-slate-800">
                <Clock className="w-3.5 h-3.5 text-purple-600 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            When information is no longer reasonably required and there is no legal or legitimate reason to retain it, we may delete or securely dispose of it.
          </p>
        </div>
      )
    },
    {
      id: 'clause-8',
      number: '8',
      title: 'Your Privacy Rights & Choices',
      category: 'User Rights',
      icon: UserCheck,
      content: (
        <div className="space-y-4 text-slate-700">
          <p className="text-sm font-medium text-slate-900">
            Depending on applicable law, you may contact us to request:
          </p>
          <ul className="space-y-2 text-sm">
            {[
              'Correction or updating of inaccurate information',
              'Information about how your data is being handled',
              'Revocation of access previously provided for a project',
              'Deletion of certain information where legally and practically possible',
              'Withdrawal of certain communications or marketing preferences'
            ].map((right, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{right}</span>
              </li>
            ))}
          </ul>
          <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-950">
            <strong>Retention Exception:</strong> Some information may need to be retained where required by law, for accounting purposes, to complete transactions, protect our legal rights, resolve disputes, or maintain necessary business records.
          </div>
          <p className="text-xs sm:text-sm text-slate-600">
            To make a privacy-related request, please contact SMD Nexa Solution using the contact details provided below.
          </p>
        </div>
      )
    },
    {
      id: 'clause-9',
      number: '9',
      title: 'Marketing Communications',
      category: 'Communications',
      icon: Sparkles,
      content: (
        <ul className="space-y-3 text-slate-700 text-sm">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>If you provide your contact information to enquire about our services, we may contact you regarding your enquiry, project, services, offers, or business-related updates where permitted by applicable law.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>You may request that we stop sending promotional or marketing communications at any time.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>Service-related communications, such as project updates, invoices, payment information, security notices, or other necessary communications, may still be sent where required.</span>
          </li>
        </ul>
      )
    },
    {
      id: 'clause-10',
      number: '10',
      title: "Children's Privacy",
      category: 'Age Restrictions',
      icon: Baby,
      content: (
        <ul className="space-y-3 text-slate-700 text-sm">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>Our services are intended for businesses, organizations, and general users.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>We do not knowingly collect personal information from children where such collection is prohibited by applicable law.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>If you believe that a child has provided personal information to us improperly, please contact us so that we can take appropriate action.</span>
          </li>
        </ul>
      )
    },
    {
      id: 'clause-11',
      number: '11',
      title: 'Third-Party Websites & Services',
      category: 'External Links',
      icon: ExternalLink,
      content: (
        <ul className="space-y-3 text-slate-700 text-sm">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>Our website or communications may contain links to third-party websites, platforms, or services.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>We are not responsible for the privacy practices, security, content, or policies of third-party websites.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>We recommend reviewing the privacy policy of any third-party service before providing personal information to that service.</span>
          </li>
        </ul>
      )
    },
    {
      id: 'clause-12',
      number: '12',
      title: 'Data Breaches & Security Incidents',
      category: 'Incident Response',
      icon: ShieldAlert,
      content: (
        <p className="text-sm text-slate-700 leading-relaxed">
          If we become aware of a security incident involving personal information that requires notification under applicable law, we will take reasonable steps to investigate, contain, and respond to the incident and provide notifications where legally required.
        </p>
      )
    },
    {
      id: 'clause-13',
      number: '13',
      title: 'Changes to This Privacy Policy',
      category: 'Policy Updates',
      icon: Clock,
      content: (
        <div className="space-y-3 text-slate-700 text-sm">
          <p>
            We may update this Privacy Policy from time to time to reflect changes in our services, technology, legal requirements, or business practices.
          </p>
          <p>
            The latest version will always be made available on our website. We recommend reviewing this page periodically for any updates.
          </p>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700">
            Last Updated: September 2026
          </div>
        </div>
      )
    },
    {
      id: 'clause-14',
      number: '14',
      title: 'Contact Us',
      category: 'Grievance & Queries',
      icon: Building,
      content: (
        <div className="space-y-4 text-slate-700">
          <p className="text-sm">
            If you have any questions, concerns, or requests regarding this Privacy Policy or the handling of your information, you may contact:
          </p>
          <div className="p-5 rounded-2xl bg-purple-50/80 border border-purple-200 space-y-3">
            <div className="font-extrabold text-base text-slate-900">SMD NEXA SOLUTION</div>
            <div className="text-sm text-slate-700">
              <span className="text-slate-500">Founder: </span>
              <strong>Maitri Mehta</strong>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-purple-700 hover:text-purple-900 transition-colors"
              >
                <Mail className="w-4 h-4 text-purple-600" />
                <span>{COMPANY_INFO.email}</span>
              </a>
              <span className="hidden sm:inline text-slate-300">•</span>
              <a
                href={`tel:${COMPANY_INFO.phone}`}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-purple-700 hover:text-purple-900 transition-colors"
              >
                <Phone className="w-4 h-4 text-purple-600" />
                <span>{COMPANY_INFO.formattedPhone}</span>
              </a>
            </div>
            <div className="text-xs text-slate-500 pt-1 border-t border-purple-100">
              Location: <strong>Halol, Gujarat, India</strong>
            </div>
          </div>
        </div>
      )
    },
    {
      id: 'clause-15',
      number: '15',
      title: 'Governing Law & Jurisdiction',
      category: 'Jurisdiction',
      icon: Building,
      content: (
        <div className="space-y-3 text-slate-700">
          <p className="text-sm">
            This Privacy Policy shall be governed by and interpreted in accordance with the applicable laws of <strong>India</strong>.
          </p>
          <p className="text-sm">
            The parties will first attempt to resolve any privacy-related concern or dispute through good-faith communication and mutual discussion.
          </p>
          <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200">
            <p className="text-sm text-purple-950 font-medium">
              If a dispute cannot be resolved mutually, any formal matter shall be subject to the <strong>jurisdiction of the competent courts having jurisdiction in Halol, Gujarat, India</strong>, subject to applicable law.
            </p>
          </div>
        </div>
      )
    }
  ];

  const filteredClauses = searchTerm.trim()
    ? clauses.filter((c) =>
        c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.number.includes(searchTerm)
      )
    : clauses;

  return (
    <div className="pt-28 pb-24 bg-[#FAFAFC] min-h-screen">
      <SEO {...PAGE_SEO.privacy} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Top Bar */}
        <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <button
              onClick={() => onNavigate?.('home')}
              className="hover:text-purple-600 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Home</span>
            </button>
            <span>/</span>
            <span className="text-slate-900">Legal</span>
            <span>/</span>
            <span className="text-purple-700 font-bold">Privacy Policy</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => onNavigate?.('terms')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold hover:bg-purple-100 transition-all shadow-xs cursor-pointer"
              title="View Client Terms & Conditions"
            >
              <span>Terms & Conditions</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 hover:text-slate-900 transition-all shadow-xs cursor-pointer"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5 text-slate-500" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* Hero Header Card */}
        <div data-hero-section="true" data-no-particles="true" className="page-hero-section relative rounded-3xl bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0A0A0A] p-8 sm:p-12 text-white overflow-hidden shadow-xl mb-12">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-72 h-72 bg-emerald-600/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold uppercase tracking-widest text-[#F5D97A] mb-4">
              <ShieldCheck className="w-4 h-4 text-[#F5D97A]" />
              <span>Data Protection • Responsible Privacy</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
              PRIVACY POLICY
            </h1>

            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-sm text-slate-300 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-slate-400">Entity:</span>
                <strong className="text-white font-bold">SMD NEXA SOLUTION</strong>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-400">Founder:</span>
                <strong className="text-[#F5D97A] font-bold">Maitri Mehta</strong>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="text-slate-400">Effective Date:</span>
                <span className="text-white font-medium">September 2026</span>
              </div>
            </div>

            {/* Preamble Callout */}
            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-sm sm:text-base text-slate-200 leading-relaxed">
              <p className="font-semibold text-white mb-2">
                At SMD Nexa Solution, we respect your privacy and are committed to handling your personal and business information responsibly.
              </p>
              <p className="mb-2">
                This Privacy Policy explains what information we may collect, why we collect it, how we use it, when it may be shared, and the steps we take to protect it.
              </p>
              <p className="text-xs sm:text-sm text-[#F5D97A] font-semibold">
                By using our website or communicating with SMD Nexa Solution regarding our services, you acknowledge this Privacy Policy.
              </p>
            </div>
          </div>
        </div>

        {/* Layout with Sidebar Navigator & Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Navigator (Sticky on Desktop) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm sticky top-28">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-purple-600" />
                  <span>Privacy Sections ({clauses.length})</span>
                </h3>
              </div>

              {/* Search Filter */}
              <div className="relative mb-4">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search policy (e.g. cookies, security)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-50 border border-slate-200 focus:outline-none focus:border-purple-500 transition-colors"
                />
              </div>

              {/* Quick Jump List */}
              <div className="space-y-1 max-h-[440px] overflow-y-auto pr-1 scrollbar-thin">
                {filteredClauses.map((clause) => {
                  const isCurrent = activeSection === clause.id;
                  return (
                    <button
                      key={clause.id}
                      onClick={() => scrollToClause(clause.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-left text-xs font-semibold transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-purple-600 text-white shadow-xs'
                          : 'text-slate-700 hover:bg-slate-100 hover:text-purple-700'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 truncate">
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black shrink-0 ${
                            isCurrent ? 'bg-white text-purple-700' : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {clause.number}
                        </span>
                        <span className="truncate">{clause.title}</span>
                      </div>
                      <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${isCurrent ? 'text-white' : 'text-slate-400'}`} />
                    </button>
                  );
                })}
              </div>

              {/* Privacy Inquiry Helpbox */}
              <div className="mt-6 pt-6 border-t border-slate-100">
                <div className="text-xs font-bold text-slate-900 mb-1">Privacy & Data Enquiries</div>
                <p className="text-[11px] text-slate-500 mb-3">
                  Have a question about data access, deletion, or platform credentials?
                </p>
                <div className="flex flex-col gap-2">
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-purple-600" />
                    <span>{COMPANY_INFO.email}</span>
                  </a>
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-[#20ba59] transition-colors shadow-xs"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-white" />
                    <span>WhatsApp Privacy Desk</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: All Policy Clauses */}
          <div className="lg:col-span-8 space-y-6">
            {filteredClauses.map((clause) => {
              const IconComp = clause.icon;
              return (
                <div
                  key={clause.id}
                  id={clause.id}
                  className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-xs hover:border-purple-200 transition-colors scroll-mt-28"
                >
                  <div className="flex items-start justify-between gap-4 mb-5 pb-4 border-b border-slate-100 flex-wrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-700 font-extrabold text-sm shrink-0 shadow-2xs">
                        {clause.number}
                      </div>
                      <div>
                        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                          {clause.number}. {clause.title}
                        </h2>
                        <span className="text-xs font-semibold text-purple-600 uppercase tracking-wider">
                          {clause.category}
                        </span>
                      </div>
                    </div>

                    <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400">
                      <IconComp className="w-4 h-4" />
                    </div>
                  </div>

                  {clause.content}
                </div>
              );
            })}

            {/* Closing Trust & Thank You Banner */}
            <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-[#1E1B4B] to-slate-950 p-8 sm:p-10 text-white border border-slate-800 shadow-lg mt-10">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold uppercase tracking-wider text-[#F5D97A] mb-4">
                  <Sparkles className="w-3.5 h-3.5 text-[#F5D97A]" />
                  <span>Commitment to Transparency</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                  Thank You for Trusting SMD Nexa Solution
                </h3>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
                  Thank you for trusting SMD NEXA SOLUTION with your business and digital requirements. We are committed to handling your information responsibly, transparently, and professionally.
                </p>

                <div className="pt-6 border-t border-white/15 flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">
                      Policy Authorized By
                    </div>
                    <div className="text-xl font-black text-white">Maitri Mehta</div>
                    <div className="text-xs text-[#F5D97A] font-semibold mt-0.5">
                      Founder, SMD Nexa Solution
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => onNavigate?.('contact')}
                      className="px-5 py-2.5 rounded-xl bg-white text-slate-900 text-xs font-bold hover:bg-slate-100 transition-all shadow-md cursor-pointer"
                    >
                      Contact Our Desk
                    </button>
                    <button
                      onClick={handlePrint}
                      className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-2"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Print Policy</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
