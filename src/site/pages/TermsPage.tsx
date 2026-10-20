import React, { useState } from 'react';
import { COMPANY_INFO } from '../data';
import { SEO } from '../components/SEO';
import { PAGE_SEO } from '../seo/seoData';
import { PageId } from '../types';
import {
  FileText,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  CreditCard,
  RefreshCw,
  Clock,
  Briefcase,
  Layers,
  Lock,
  Scale,
  Sparkles,
  Printer,
  ChevronRight,
  Search,
  ExternalLink,
  Phone,
  Mail,
  ArrowLeft,
  Calendar,
  Globe2,
  Building,
  UserCheck
} from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

interface TermsPageProps {
  onNavigate?: (page: PageId) => void;
}

export const TermsPage: React.FC<TermsPageProps> = ({ onNavigate }) => {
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
      title: 'Scope of Work & Approval',
      category: 'Project Governance',
      icon: Briefcase,
      content: (
        <ul className="space-y-3 text-slate-700">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>The exact services, deliverables, features, estimated timeline, and pricing will be mentioned in the approved proposal, quotation, invoice, or written communication.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Work will begin after receiving the required advance payment and/or written confirmation from the client.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Any feature, page, functionality, service, campaign, integration, or other work requested outside the approved scope will be considered <strong>additional work</strong> and may be charged separately.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Work outside the agreed scope will only be started after the additional requirements and charges are communicated to the client.</span>
          </li>
        </ul>
      )
    },
    {
      id: 'clause-2',
      number: '2',
      title: 'Payments & Refunds',
      category: 'Financial Terms',
      icon: CreditCard,
      content: (
        <div className="space-y-6 text-slate-700">
          {/* Project-Based Services */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200">
            <h4 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-purple-600" />
              Project-Based Services
            </h4>
            <p className="text-xs text-slate-500 mb-3 italic">
              For services such as website development, website redesign, branding, graphic design, and similar projects:
            </p>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2">
                <span className="font-bold text-purple-700 mt-0.5">•</span>
                <span>A <strong>50% advance payment</strong> is generally required before work begins, unless otherwise agreed in writing.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-purple-700 mt-0.5">•</span>
                <span>The advance payment is non-refundable once substantial project work has started, as time and resources are allocated to the project.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-purple-700 mt-0.5">•</span>
                <span>The remaining payment must be cleared according to the payment schedule agreed in the proposal or invoice.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-purple-700 mt-0.5">•</span>
                <span>Final files, source files, credentials, deployment, or transfer of ownership may be provided after all outstanding payments are cleared.</span>
              </li>
            </ul>
          </div>

          {/* Monthly Services */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200">
            <h4 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-600" />
              Monthly Services
            </h4>
            <p className="text-xs text-slate-500 mb-3 italic">
              For SEO, social media management, digital marketing, maintenance, or other monthly retainers:
            </p>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2">
                <span className="font-bold text-indigo-700 mt-0.5">•</span>
                <span><strong>100% advance payment</strong> is generally required at the beginning of each billing cycle.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-indigo-700 mt-0.5">•</span>
                <span>Services may be paused if the renewal payment is not received on time.</span>
              </li>
            </ul>
          </div>

          {/* Advertising Budget */}
          <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200">
            <h4 className="text-base font-bold text-slate-900 mb-2 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-600" />
              Advertising Budget
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2">
                <span className="font-bold text-amber-700 mt-0.5">•</span>
                <span>Advertising spend on platforms such as Google Ads, Meta Ads, or other third-party platforms is <strong>separate from SMD Nexa Solution's service charges</strong>.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-amber-700 mt-0.5">•</span>
                <span>Advertising budgets are paid by the client directly to the respective advertising platform unless otherwise agreed.</span>
              </li>
            </ul>
          </div>

          {/* Late Payments */}
          <div className="p-4 sm:p-5 rounded-2xl bg-red-50/60 border border-red-200">
            <h4 className="text-base font-bold text-red-900 mb-2 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600" />
              Late Payments
            </h4>
            <ul className="space-y-2.5 text-sm text-red-950">
              <li className="flex items-start gap-2">
                <span className="font-bold text-red-600 mt-0.5">•</span>
                <span>If a payment is delayed, SMD Nexa Solution may temporarily pause project work or services until outstanding dues are cleared.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-red-600 mt-0.5">•</span>
                <span>Delays caused by pending payments may also affect the original project timeline.</span>
              </li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 'clause-3',
      number: '3',
      title: 'Revisions & Changes',
      category: 'Design & Engineering',
      icon: RefreshCw,
      content: (
        <ul className="space-y-3 text-slate-700">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>The number of revisions included in a project will be specified in the proposal or quotation.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Minor revisions within the agreed scope will be handled according to the included revision limit.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Major design changes, changes to previously approved work, new pages, new features, or changes in the project direction may be treated as additional work.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Additional work may require additional charges and may extend the project timeline.</span>
          </li>
        </ul>
      )
    },
    {
      id: 'clause-4',
      number: '4',
      title: 'Client Responsibilities',
      category: 'Collaboration',
      icon: UserCheck,
      content: (
        <div className="space-y-4 text-slate-700">
          <p className="text-sm">
            The client agrees to provide the information and materials reasonably required to complete the project, including where applicable:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-4 rounded-2xl bg-slate-50 border border-slate-200">
            {[
              'Logo and brand assets',
              'Text / Content',
              'Images and videos',
              'Product / Service information',
              'Business information',
              'Required approvals and feedback',
              'Access to relevant accounts or platforms'
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-sm font-medium text-slate-800">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-600 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
            <strong>Legal Ownership Notice:</strong> The client is responsible for ensuring that all content, images, videos, logos, fonts, documents, and other materials supplied to SMD Nexa Solution are legally permitted for use.
          </div>
          <p className="text-sm text-slate-600">
            If required information, feedback, approvals, or materials are delayed by the client, the project timeline may automatically be extended.
          </p>
        </div>
      )
    },
    {
      id: 'clause-5',
      number: '5',
      title: 'Project Timeline & Delays',
      category: 'Operations',
      icon: Clock,
      content: (
        <ul className="space-y-3 text-slate-700">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Estimated delivery dates are based on timely communication, approvals, payments, and availability of required materials from the client.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Delays caused by the client, third-party platforms, hosting providers, domain providers, payment gateways, APIs, or other external circumstances may extend the project timeline.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>SMD Nexa Solution will make reasonable efforts to complete work within the agreed timeline but cannot be held responsible for delays caused by circumstances outside our reasonable control.</span>
          </li>
        </ul>
      )
    },
    {
      id: 'clause-6',
      number: '6',
      title: 'Cancellation & Termination',
      category: 'Contractual',
      icon: AlertCircle,
      content: (
        <ul className="space-y-3 text-slate-700">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>If a client cancels a project after work has started, the advance payment will generally remain non-refundable.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Any completed or partially completed work may be charged based on the work performed.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>For monthly services, cancellation or termination will be subject to the billing period and terms agreed in the proposal.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Any outstanding amount for work already completed or services already provided remains payable.</span>
          </li>
        </ul>
      )
    },
    {
      id: 'clause-7',
      number: '7',
      title: 'Domain, Hosting & Maintenance',
      category: 'Infrastructure',
      icon: Globe2,
      content: (
        <ul className="space-y-3 text-slate-700">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Domain registration, hosting, premium themes, plugins, APIs, software subscriptions, email services, and other third-party costs are separate unless specifically included in the proposal.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Domain and hosting renewal charges are the client's responsibility unless a separate maintenance/hosting agreement states otherwise.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>After project delivery, ongoing maintenance, updates, security monitoring, content changes, or technical support are included only if specifically mentioned in the proposal.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Requests outside the included maintenance/support scope may be charged separately.</span>
          </li>
        </ul>
      )
    },
    {
      id: 'clause-8',
      number: '8',
      title: 'Third-Party Platforms & Services',
      category: 'Ecosystem & APIs',
      icon: Layers,
      content: (
        <div className="space-y-4 text-slate-700">
          <p className="text-sm">SMD Nexa Solution may use third-party platforms and services such as:</p>
          <div className="flex flex-wrap gap-2">
            {[
              'Google',
              'Meta',
              'WhatsApp',
              'Razorpay',
              'Shopify',
              'Netlify',
              'Hosting providers',
              'Domain providers',
              'Payment gateways',
              'APIs',
              'Plugins and other software services'
            ].map((platform, idx) => (
              <span
                key={idx}
                className="px-3 py-1 rounded-lg text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200"
              >
                {platform}
              </span>
            ))}
          </div>
          <p className="text-sm">
            SMD Nexa Solution is not responsible for outages, policy changes, account restrictions, API changes, technical failures, pricing changes, service discontinuation, payment delays, or account suspension caused by third-party platforms.
          </p>
          <p className="text-sm font-semibold text-slate-900">
            Third-party charges are the responsibility of the client unless otherwise agreed.
          </p>
        </div>
      )
    },
    {
      id: 'clause-9',
      number: '9',
      title: 'Payment Gateway & Online Transactions',
      category: 'Fintech & E-Commerce',
      icon: CreditCard,
      content: (
        <div className="space-y-3 text-slate-700">
          <p className="text-sm font-medium text-slate-900">Where payment gateway integration is included:</p>
          <ul className="space-y-2.5 text-sm">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
              <span>Gateway approval is subject to the policies and verification process of the payment gateway provider.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
              <span>Transaction failures, settlement delays, chargebacks, refunds, KYC requirements, account restrictions, or gateway-related issues are governed by the respective payment provider's policies.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
              <span>SMD Nexa Solution cannot guarantee approval, transaction success, settlement time, or uninterrupted operation of a third-party payment gateway.</span>
            </li>
          </ul>
        </div>
      )
    },
    {
      id: 'clause-10',
      number: '10',
      title: 'SEO, Marketing & Performance Disclaimer',
      category: 'Marketing Policies',
      icon: Sparkles,
      content: (
        <div className="space-y-4 text-slate-700">
          <p className="text-sm">
            SMD Nexa Solution uses professional strategies and reasonable efforts to improve online visibility, traffic, engagement, leads, and business growth.
          </p>
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200">
            <h5 className="text-xs font-extrabold uppercase tracking-wider text-amber-900 mb-2.5">Important Performance Notice</h5>
            <ul className="space-y-2 text-xs sm:text-sm text-amber-950">
              <li className="flex items-start gap-2">
                <span className="font-bold text-amber-700 mt-0.5">•</span>
                <span>No specific number of leads, sales, revenue, followers, traffic, or conversions is guaranteed.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-amber-700 mt-0.5">•</span>
                <span>No guarantee is made for a specific Google ranking or permanent #1 ranking.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-amber-700 mt-0.5">•</span>
                <span>SEO and advertising performance can be affected by search-engine algorithms, competition, market conditions, advertising platforms, website quality, budget, industry trends, and other external factors.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-bold text-amber-700 mt-0.5">•</span>
                <span>Results may vary from business to business.</span>
              </li>
            </ul>
          </div>
        </div>
      )
    },
    {
      id: 'clause-11',
      number: '11',
      title: 'Security & Account Access',
      category: 'Cybersecurity',
      icon: Lock,
      content: (
        <ul className="space-y-3 text-slate-700">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>SMD Nexa Solution will make reasonable efforts to handle client information and access credentials responsibly.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Clients should provide access through secure methods wherever possible and should not share unnecessary passwords or sensitive information.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Clients are responsible for maintaining the security of their own business accounts and changing credentials when required.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>SMD Nexa Solution is not responsible for unauthorized access resulting from compromised client accounts, weak passwords, third-party breaches, or security issues outside our reasonable control.</span>
          </li>
        </ul>
      )
    },
    {
      id: 'clause-12',
      number: '12',
      title: 'Ownership & Intellectual Property',
      category: 'Intellectual Property',
      icon: ShieldCheck,
      content: (
        <ul className="space-y-3 text-slate-700">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Once all applicable project payments are fully cleared, the client receives ownership of the final deliverables specifically agreed upon in the project.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Third-party software, plugins, fonts, stock images, templates, APIs, or licensed assets remain subject to their respective licenses and terms.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Unused concepts, drafts, internal working files, development methods, reusable components, tools, or proprietary processes may remain the property of SMD Nexa Solution unless otherwise agreed in writing.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Source files or editable files are provided only when included in the agreed scope or separately purchased.</span>
          </li>
        </ul>
      )
    },
    {
      id: 'clause-13',
      number: '13',
      title: 'Client Content & Legal Responsibility',
      category: 'Legal Compliance',
      icon: Scale,
      content: (
        <div className="space-y-3 text-slate-700">
          <p className="text-sm">
            The client is responsible for the accuracy, legality, and ownership/permission of content supplied for the project. This includes:
          </p>
          <div className="flex flex-wrap gap-2 p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            {['Text', 'Images', 'Videos', 'Logos', 'Product information', 'Testimonials', 'Copyrighted materials', 'Trademarks', 'Documents and other business content'].map((item, idx) => (
              <span key={idx} className="text-xs font-semibold px-2.5 py-1 rounded bg-white text-slate-800 border border-slate-200">
                {item}
              </span>
            ))}
          </div>
          <p className="text-sm font-bold text-red-700 pt-1">
            SMD Nexa Solution is not responsible for legal claims arising from materials supplied by the client.
          </p>
        </div>
      )
    },
    {
      id: 'clause-14',
      number: '14',
      title: 'Portfolio & Promotional Rights',
      category: 'Marketing Rights',
      icon: Sparkles,
      content: (
        <ul className="space-y-3 text-slate-700">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>SMD Nexa Solution may display completed client work, website screenshots, project descriptions, or publicly available project information in its portfolio, website, social media, presentations, or marketing materials.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>If the client requires the project to remain confidential or not be displayed publicly, this should be communicated and agreed upon in writing before or during the project.</span>
          </li>
        </ul>
      )
    },
    {
      id: 'clause-15',
      number: '15',
      title: 'Confidentiality',
      category: 'Privacy & NDA',
      icon: Lock,
      content: (
        <ul className="space-y-3 text-slate-700">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>SMD Nexa Solution respects the confidentiality of sensitive business information shared by clients.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Reasonable care will be taken to protect confidential business information, credentials, documents, strategies, and other non-public information provided for project purposes.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Information that is already publicly available or becomes publicly available without breach of confidentiality will not be considered confidential.</span>
          </li>
        </ul>
      )
    },
    {
      id: 'clause-16',
      number: '16',
      title: 'Project Approval & Acceptance',
      category: 'Hand-over',
      icon: CheckCircle2,
      content: (
        <ul className="space-y-3 text-slate-700">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>The client is responsible for reviewing submitted designs, content, features, and deliverables within a reasonable time.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Once a design, page, feature, or project stage has been approved by the client, later major changes may be treated as additional work.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Final project delivery / hand-over may require clearance of all outstanding payments.</span>
          </li>
        </ul>
      )
    },
    {
      id: 'clause-17',
      number: '17',
      title: 'Limitation of Liability',
      category: 'Legal Shield',
      icon: Scale,
      content: (
        <ul className="space-y-3 text-slate-700">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>SMD Nexa Solution will make reasonable professional efforts to provide the agreed services.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>However, SMD Nexa Solution shall not be responsible for indirect losses, loss of profits, loss of business opportunities, loss of data, third-party failures, platform outages, or other consequences arising from circumstances outside our reasonable control, to the extent permitted by applicable law.</span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
            <span>Nothing in these Terms is intended to exclude any liability that cannot legally be excluded under applicable law.</span>
          </li>
        </ul>
      )
    },
    {
      id: 'clause-18',
      number: '18',
      title: 'Force Majeure',
      category: 'Unforeseen Events',
      icon: AlertCircle,
      content: (
        <p className="text-sm text-slate-700 leading-relaxed">
          SMD Nexa Solution will not be responsible for delays or failure to perform caused by circumstances beyond reasonable control, including major technical failures, internet/service outages, natural disasters, government restrictions, cyber incidents affecting third-party infrastructure, platform shutdowns, or other unforeseen events.
        </p>
      )
    },
    {
      id: 'clause-19',
      number: '19',
      title: 'Disputes & Governing Law',
      category: 'Jurisdiction',
      icon: Building,
      content: (
        <div className="space-y-3 text-slate-700">
          <p className="text-sm">
            These Terms & Conditions shall be governed by and interpreted in accordance with the applicable laws of <strong>India</strong>.
          </p>
          <p className="text-sm">
            The parties will first attempt to resolve any dispute through good-faith communication and mutual discussion.
          </p>
          <div className="p-4 rounded-2xl bg-purple-50/70 border border-purple-200">
            <p className="text-sm text-purple-950 font-medium">
              If a dispute cannot be resolved mutually, any formal dispute shall be subject to the <strong>jurisdiction of the competent courts having jurisdiction in Halol, Gujarat, India</strong>, subject to applicable law.
            </p>
          </div>
        </div>
      )
    },
    {
      id: 'clause-20',
      number: '20',
      title: 'Acceptance of Terms',
      category: 'Binding Agreement',
      icon: CheckCircle2,
      content: (
        <div className="space-y-4 text-slate-700">
          <p className="text-sm font-medium text-slate-900">By performing any of the following actions:</p>
          <ul className="space-y-2 text-sm">
            {[
              'Approving a proposal or quotation',
              'Confirming the project through written communication',
              'Making an advance/payment',
              'Providing approval to begin work, or',
              'Continuing to use the services of SMD Nexa Solution'
            ].map((action, idx) => (
              <li key={idx} className="flex items-center gap-2 font-medium text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-purple-600 shrink-0" />
                <span>{action}</span>
              </li>
            ))}
          </ul>
          <p className="text-sm font-semibold text-slate-900 pt-2 border-t border-slate-200">
            The client acknowledges that they have read, understood, and agreed to these Terms & Conditions.
          </p>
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
      <SEO {...PAGE_SEO.terms} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb & Navigation */}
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
            <span className="text-slate-900">Legal Documentation</span>
            <span>/</span>
            <span className="text-purple-700 font-bold">Terms & Conditions</span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => onNavigate?.('privacy')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-700 text-xs font-bold hover:bg-purple-100 transition-all shadow-xs cursor-pointer"
              title="View Privacy Policy"
            >
              <span>Privacy Policy</span>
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
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-72 h-72 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold uppercase tracking-widest text-[#F5D97A] mb-4">
              <ShieldCheck className="w-4 h-4 text-[#F5D97A]" />
              <span>Legal Governance • Client Service Agreement</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4">
              CLIENT TERMS & CONDITIONS
            </h1>

            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-sm text-slate-300 mb-6">
              <div className="flex items-center gap-2">
                <span className="text-slate-400">Company:</span>
                <strong className="text-white font-bold">SMD NEXA SOLUTION</strong>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-400">Prepared by:</span>
                <strong className="text-[#F5D97A] font-bold">Maitri Mehta</strong>
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-slate-200">
                  Founder, SMD Nexa Solution
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" />
                <span className="text-slate-400">Effective:</span>
                <span className="text-white font-medium">Active Standard Agreement</span>
              </div>
            </div>

            {/* Preamble Callout */}
            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-sm sm:text-base text-slate-200 leading-relaxed">
              <p className="font-semibold text-white mb-2">Welcome to SMD Nexa Solution.</p>
              <p className="mb-2">
                We believe in keeping our work process simple, transparent, and professional. These Terms & Conditions explain the basic terms applicable to our website development, branding, SEO, social media, digital marketing, and other services.
              </p>
              <p className="text-xs sm:text-sm text-[#F5D97A] font-semibold">
                By approving a proposal, confirming a project, making a payment, or allowing work to begin, the client agrees to these Terms & Conditions.
              </p>
            </div>
          </div>
        </div>

        {/* Main Content Layout with Sidebar & Clauses */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Interactive Clause Navigator (Sticky on Desktop) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm sticky top-28">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-purple-600" />
                  <span>Clauses Directory ({clauses.length})</span>
                </h3>
              </div>

              {/* Search Filter */}
              <div className="relative mb-4">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search clause (e.g. payment, refund)..."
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

              {/* Founder Direct Assistance Contact Box */}
              <div className="mt-6 pt-6 border-t border-slate-100">
                <div className="text-xs font-bold text-slate-900 mb-1">Questions Regarding Terms?</div>
                <p className="text-[11px] text-slate-500 mb-3">
                  Reach out directly to founder Maitri Mehta for any contractual clarification or custom enterprise agreements.
                </p>
                <div className="flex flex-col gap-2">
                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-purple-600" />
                    <span>{COMPANY_INFO.formattedPhone}</span>
                  </a>
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-[#20ba59] transition-colors shadow-xs"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-white" />
                    <span>Chat with Founder</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Full Clause Document */}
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

            {/* Document Signature & Thank You Card */}
            <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-[#1E1B4B] to-slate-950 p-8 sm:p-10 text-white border border-slate-800 shadow-lg mt-10">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-bold uppercase tracking-wider text-[#F5D97A] mb-4">
                  <Sparkles className="w-3.5 h-3.5 text-[#F5D97A]" />
                  <span>Partnership Commitment</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
                  Thank You for Choosing SMD Nexa Solution
                </h3>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-8">
                  We value transparency, professionalism, and long-term relationships with our clients. Our dedicated team is committed to delivering exceptional web systems, strategic brand assets, and measurable business growth.
                </p>

                <div className="pt-6 border-t border-white/15 flex items-center justify-between flex-wrap gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">
                      Prepared & Authorized By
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
                      Contact Our Team
                    </button>
                    <button
                      onClick={handlePrint}
                      className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-xs font-bold transition-all cursor-pointer flex items-center gap-2"
                    >
                      <Printer className="w-4 h-4" />
                      <span>Print Terms</span>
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
