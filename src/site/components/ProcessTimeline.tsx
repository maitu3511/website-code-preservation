import React, { useState } from 'react';
import { PROCESS_STEPS, COMPANY_INFO } from '../data';
import {
  Compass,
  Layers,
  Rocket,
  LineChart,
  CheckCircle2,
  ArrowRight,
  Code2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Calendar,
  Check,
  X,
  Clock,
  ShieldCheck,
  Wrench,
  Workflow,
  Zap,
  PhoneCall,
  Eye
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SlideRightToLeftText } from './AnimatedHeadings';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProcessTimelineProps {
  onStartProject: () => void;
}

export const ProcessTimeline: React.FC<ProcessTimelineProps> = ({ onStartProject }) => {
  const [activeStep, setActiveStep] = useState<number | null>(0);

  const getStepIcon = (iconName: string, isHighlighted: boolean = false, isSmall: boolean = true) => {
    const iconSize = isSmall ? 'w-3.5 h-3.5' : 'w-5 h-5';
    const className = `${iconSize} ${isHighlighted ? 'text-[#7C3AED]' : 'text-neutral-600'}`;
    switch (iconName) {
      case 'Compass':
        return <Compass className={className} />;
      case 'Layers':
        return <Layers className={className} />;
      case 'Code2':
        return <Code2 className={className} />;
      case 'Rocket':
        return <Rocket className={className} />;
      case 'LineChart':
        return <LineChart className={className} />;
      default:
        return <Rocket className={className} />;
    }
  };

  const currentStep = activeStep !== null ? PROCESS_STEPS[activeStep] : null;

  const handleToggleStep = (idx: number) => {
    setActiveStep((prev) => (prev === idx ? null : idx));
  };

  const handleClose = () => {
    setActiveStep(null);
  };

  const handlePrev = () => {
    setActiveStep((prev) => (prev !== null && prev > 0 ? prev - 1 : PROCESS_STEPS.length - 1));
  };

  const handleNext = () => {
    setActiveStep((prev) => (prev !== null && prev < PROCESS_STEPS.length - 1 ? prev + 1 : 0));
  };

  return (
    <section id="how-we-work" className="relative py-20 sm:py-28 bg-[#F7F8FA] text-[#111111] overflow-hidden border-t border-neutral-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#7C3AED]/40 shadow-xs mb-4">
            <Rocket className="w-4 h-4 text-[#7C3AED]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#111111]">
              How We Work • 5-Step Sprint Roadmap
            </span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-tight">
            How We Work:{' '}
            <SlideRightToLeftText
              words={[
                '5-Stage Growth Highway',
                'Sprint-by-Sprint Roadmap',
                'Rapid Launch Process',
                'High-Velocity Framework',
              ]}
              interval={2700}
            />
          </h2>
          
          <p className="mt-4 text-sm sm:text-base text-[#555555] leading-relaxed">
            From initial discovery and strategy to rapid engineering and scaling—explore every phase of our transparent 5-step execution process below.
          </p>
        </motion.div>

        {/* 5 Small Boxes in 1 Single Line - Clicking opens full phase details */}
        <div className="relative mb-5 sm:mb-6">
          {/* Connecting line behind boxes */}
          <div className="hidden sm:block absolute top-1/2 left-6 right-6 h-0.5 bg-gradient-to-r from-[#1E5FFF]/20 via-[#8B2FE8]/25 to-[#7C3AED]/30 -translate-y-1/2 z-0" />

          {/* 1 Single Line Row for all 5 boxes */}
          <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5 md:gap-3 relative z-10">
            {PROCESS_STEPS.map((item, idx) => {
              const isSelected = activeStep === idx;
              return (
                <motion.button
                  key={item.step}
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-30px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => handleToggleStep(idx)}
                  title={isSelected ? `Click to close Phase ${item.step}` : `Click to view details for Phase ${item.step}: ${item.title}`}
                  className={`group relative text-left p-2.5 sm:p-3.5 md:p-4 rounded-xl sm:rounded-2xl flex flex-col justify-between transition-all duration-200 cursor-pointer min-h-[110px] sm:min-h-[125px] md:min-h-[135px] ${
                    isSelected
                      ? 'bg-[#0F0A1C] text-white border-2 border-purple-500 hover:border-[#06B6D4] shadow-[0_10px_30px_rgba(124,58,237,0.35)] -translate-y-1'
                      : 'bg-white text-neutral-900 border border-purple-400/50 hover:border-[#06B6D4] shadow-2xs hover:shadow-[0_8px_20px_rgba(6,182,212,0.2)] hover:-translate-y-0.5'
                  }`}
                >
                  {/* Top: Small Number + Small Icon */}
                  <div className="flex items-center justify-between w-full gap-1">
                    <span
                      className={`font-mono text-xs sm:text-sm font-black px-2 py-0.5 rounded-md transition-colors ${
                        isSelected
                          ? 'bg-[#7C3AED] text-white shadow-xs'
                          : 'bg-purple-50 text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white'
                      }`}
                    >
                      {item.step}
                    </span>

                    <div
                      className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-white/10 text-[#C4B5FD] border border-[#7C3AED]/50'
                          : 'bg-purple-50/70 text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white'
                      }`}
                    >
                      {getStepIcon(item.icon, isSelected, true)}
                    </div>
                  </div>

                  {/* Middle: Step Name */}
                  <div className="my-1 sm:my-1.5">
                    <h3
                      className={`text-[11px] sm:text-xs md:text-sm font-extrabold leading-tight transition-colors line-clamp-1 sm:line-clamp-2 ${
                        isSelected ? 'text-white' : 'text-neutral-900 group-hover:text-[#7C3AED]'
                      }`}
                      title={item.title}
                    >
                      {item.title}
                    </h3>
                  </div>

                  {/* View / Close Action Button */}
                  <div className="w-full pt-1.5 border-t border-neutral-100 flex items-center justify-center">
                    <span
                      className={`inline-flex items-center justify-center gap-1.5 w-full py-1 sm:py-1.5 px-2 rounded-lg text-[10px] sm:text-xs font-bold transition-all shadow-2xs ${
                        isSelected
                          ? 'bg-[#7C3AED] text-white border border-purple-400/50'
                          : 'bg-purple-50 text-[#7C3AED] border border-purple-100 group-hover:bg-[#7C3AED] group-hover:text-white'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <X className="w-3.5 h-3.5" />
                          <span>Close</span>
                        </>
                      ) : (
                        <>
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </>
                      )}
                    </span>
                  </div>

                  {/* Downward Pointer Indicator for Active Selected Box */}
                  {isSelected && (
                    <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-[#0F0A1C] border-b-2 border-r-2 border-[#7C3AED] rotate-45 z-20" />
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>



        {/* Detailed Box Underneath the Clicked Item (Only visible when user selects a phase) */}
        <AnimatePresence mode="wait">
          {activeStep !== null && currentStep && (
            <div className="relative mt-4 sm:mt-6">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3 }}
                className="relative p-6 sm:p-9 lg:p-11 rounded-3xl bg-white border-2 border-purple-400/60 hover:border-[#06B6D4] hover:shadow-[0_15px_45px_rgba(6,182,212,0.2)] shadow-[0_15px_40px_rgba(124,58,237,0.08)] overflow-hidden transition-all duration-300"
              >
                {/* Subtle Ambient Background Glow */}
                <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-br from-[#7C3AED]/12 via-[#1E5FFF]/5 to-transparent rounded-full blur-3xl pointer-events-none -z-0" />

                <div className="relative z-10">
                  {/* Top Nav & Stage Badge Row */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-neutral-100">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-[#0F0A1C] text-[#C4B5FD] border border-[#7C3AED]/50 shadow-xs">
                        Phase {currentStep.step} of 05
                      </span>
                      <span className="text-xs font-bold text-[#1E5FFF] uppercase tracking-wider">
                        {currentStep.tagline}
                      </span>
                      {currentStep.duration && (
                        <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-50 text-[#7C3AED]">
                          {currentStep.duration}
                        </span>
                      )}
                    </div>

                    {/* Navigation Controls & Close Button */}
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={handleClose}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 text-xs font-bold transition-colors cursor-pointer border border-neutral-200"
                        title="Close this detail panel"
                      >
                        <X className="w-3.5 h-3.5 text-neutral-600" />
                        <span>Close</span>
                      </button>

                      <div className="flex items-center border border-neutral-200 rounded-xl overflow-hidden bg-white">
                        <button
                          type="button"
                          onClick={handlePrev}
                          title="Previous Step"
                          className="p-2 hover:bg-neutral-50 text-neutral-700 transition-colors cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <span className="text-xs font-mono font-bold text-neutral-500 px-1.5">
                          {activeStep + 1} / {PROCESS_STEPS.length}
                        </span>
                        <button
                          type="button"
                          onClick={handleNext}
                          title="Next Step"
                          className="p-2 hover:bg-neutral-50 text-neutral-700 transition-colors cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                {/* Main Content Grid */}
                <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column: Title & Detailed Description */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-[#0F0A1C] border border-[#7C3AED]/50 flex items-center justify-center shrink-0 shadow-sm">
                        {getStepIcon(currentStep.icon, true, false)}
                      </div>
                      <div>
                        <h3 className="text-2xl sm:text-3xl font-extrabold text-neutral-950 tracking-tight">
                          {currentStep.title}
                        </h3>
                        <p className="text-xs font-semibold text-[#7C3AED]">
                          Stage {currentStep.step} Execution Framework
                        </p>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-neutral-600 leading-relaxed pt-2">
                      {currentStep.description}
                    </p>

                    {/* Strategic Objective */}
                    {currentStep.objective && (
                      <div className="p-4 rounded-2xl bg-purple-50/70 border border-[#7C3AED]/30">
                        <div className="text-[11px] font-black uppercase tracking-wider text-[#6b2e88] mb-1">
                          Strategic Sprint Objective
                        </div>
                        <p className="text-xs sm:text-sm font-medium text-neutral-800">
                          {currentStep.objective}
                        </p>
                      </div>
                    )}

                    {/* Step Highlight / Sprint Milestone Guarantee */}
                    <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/80 flex items-start gap-3 mt-4">
                      <Sparkles className="w-5 h-5 text-[#7C3AED] shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold text-neutral-900">
                          Sprint Milestone Guarantee
                        </div>
                        <p className="text-xs text-neutral-600 mt-0.5">
                          {currentStep.verificationGate ||
                            'Every deliverable in this phase is verified with empirical testing, client review cycles, and documented sign-off before advancing to the next stage.'}
                        </p>
                      </div>
                    </div>

                    {/* Tools Deployed */}
                    {currentStep.tools && currentStep.tools.length > 0 && (
                      <div className="pt-2 flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-bold text-neutral-500 mr-1">
                          Tools Deployed:
                        </span>
                        {currentStep.tools.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded-md bg-purple-50 text-[#7C3AED] text-xs font-semibold border border-purple-200"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Column: Key Deliverables & Action CTA */}
                  <div className="lg:col-span-5 bg-neutral-50 p-6 rounded-2xl border border-neutral-200/90 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-xs font-extrabold uppercase tracking-wider text-neutral-500">
                          Included Deliverables
                        </span>
                        <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                          100% Transparent
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {currentStep.deliverables.map((item, dIdx) => (
                          <div
                            key={dIdx}
                            className="flex items-center gap-3 p-3 rounded-xl bg-white border border-neutral-200/80 shadow-2xs"
                          >
                            <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                            </div>
                            <span className="text-xs sm:text-sm font-bold text-neutral-800">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-6 pt-5 border-t border-neutral-200/80 space-y-3">
                      <div className="flex flex-col sm:flex-row items-center gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            handleClose();
                            onStartProject();
                          }}
                          className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#7C3AED] hover:bg-[#6D28D9] shadow-md hover:shadow-lg shadow-[#7C3AED]/25 transition-all cursor-pointer"
                        >
                          <PhoneCall className="w-4 h-4 text-white" />
                          <span>Initiate Step {currentStep.step}</span>
                          <ArrowRight className="w-4 h-4 text-[#C4B5FD]" />
                        </button>

                        <a
                          href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
                            `Hello Maitri Mehta, I am reviewing the Agile Launch Framework: Phase ${currentStep.step} (${currentStep.title}) and would like to discuss this for my project.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto px-4 py-3 rounded-xl font-bold text-xs sm:text-sm bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#1ebd59] border border-[#25D366]/30 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <WhatsAppIcon className="w-4 h-4" />
                          <span>WhatsApp</span>
                        </a>

                        <button
                          type="button"
                          onClick={handleClose}
                          className="w-full sm:w-auto px-4 py-3 rounded-xl text-xs sm:text-sm font-bold text-neutral-700 bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                          title="Close details"
                        >
                          <X className="w-4 h-4 text-neutral-500" />
                          <span>Close</span>
                        </button>
                      </div>

                      {activeStep < PROCESS_STEPS.length - 1 && (
                        <button
                          type="button"
                          onClick={handleNext}
                          className="w-full text-center text-xs font-bold text-neutral-500 hover:text-[#7C3AED] py-1 cursor-pointer transition-colors"
                        >
                          Next: {PROCESS_STEPS[activeStep + 1].title} →
                        </button>
                      )}
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

        {/* Bottom Fast Action Prompt */}
        <div className="mt-12 sm:mt-16 text-center">
          <button
            onClick={onStartProject}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl text-sm font-extrabold text-white bg-[#7C3AED] hover:bg-[#6D28D9] border-2 border-[#9333EA] hover:shadow-[0_0_25px_rgba(124,58,237,0.4)] hover:scale-105 active:scale-95 transition-all cursor-pointer shadow-md"
          >
            <span>Ready to Begin Step 01? Schedule Discovery Call</span>
            <ArrowRight className="w-4 h-4 text-[#C4B5FD]" />
          </button>
        </div>

      </div>

    </section>
  );
};

