import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { SmdLogo } from './SmdLogo';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Zap,
  Globe,
  Cpu,
  Volume2,
  VolumeX,
  RotateCcw,
  Quote
} from 'lucide-react';
import { COMPANY_INFO } from '../data';
import founderMaitriImg from '../assets/images/founder_maitri_mehta_1788583226115.jpg';

interface WelcomeScreenProps {
  onComplete: () => void;
}

const TOTAL_DURATION_SECONDS = 35; // Set precisely in the 30-40 seconds range requested by user

const FOUNDER_VOICE_SCRIPT =
  "Hello and welcome to SMD Nexa Solution! I am Maitri Mehta, Founder of SMD Nexa Solution. We transform your ambitious ideas into high-performance digital reality. Explore our web engineering, AI automation, and growth solutions. Welcome aboard!";

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [secondsRemaining, setSecondsRemaining] = useState(TOTAL_DURATION_SECONDS);
  const [isDismissing, setIsDismissing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [hasUserInteracted, setHasUserInteracted] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Initialize Speech Synthesis
  useEffect(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      setSpeechSupported(true);

      const initAndSpeak = () => {
        if (isMuted) return;

        // Cancel any lingering utterance
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(FOUNDER_VOICE_SCRIPT);
        utteranceRef.current = utterance;

        // Attempt to find a warm, natural female voice
        const voices = window.speechSynthesis.getVoices();
        const preferredVoice =
          voices.find(
            (v) =>
              (v.lang.includes('en-IN') || v.lang.includes('hi-IN')) &&
              (v.name.toLowerCase().includes('female') ||
                v.name.toLowerCase().includes('heera') ||
                v.name.toLowerCase().includes('veena') ||
                v.name.toLowerCase().includes('priya') ||
                v.name.toLowerCase().includes('google'))
          ) ||
          voices.find(
            (v) =>
              v.lang.startsWith('en') &&
              (v.name.toLowerCase().includes('female') ||
                v.name.toLowerCase().includes('samantha') ||
                v.name.toLowerCase().includes('karen') ||
                v.name.toLowerCase().includes('victoria') ||
                v.name.toLowerCase().includes('natural') ||
                v.name.toLowerCase().includes('zira'))
          ) ||
          voices.find((v) => v.lang.startsWith('en')) ||
          voices[0];

        if (preferredVoice) {
          utterance.voice = preferredVoice;
        }

        utterance.rate = 0.94; // Calm, articulate, professional pacing
        utterance.pitch = 1.06; // Pleasant, warm female pitch
        utterance.volume = 1.0;

        utterance.onstart = () => {
          setIsSpeaking(true);
        };

        utterance.onend = () => {
          setIsSpeaking(false);
        };

        utterance.onerror = (e) => {
          console.warn('Voice greeting notification:', e);
          setIsSpeaking(false);
        };

        try {
          window.speechSynthesis.speak(utterance);
        } catch {
          // If browser restricts un-prompted autoplay, user click will re-trigger
        }
      };

      // Speak on voice list load or immediately
      if (window.speechSynthesis.getVoices().length > 0) {
        initAndSpeak();
      } else {
        window.speechSynthesis.onvoiceschanged = () => {
          initAndSpeak();
        };
      }
    }

    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [isMuted]);

  // Handle first user gesture to unlock browser audio if blocked initially
  const handleGlobalTouch = () => {
    if (!hasUserInteracted) {
      setHasUserInteracted(true);
      if (!isSpeaking && !isMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        } else if (!window.speechSynthesis.speaking) {
          playVoice();
        }
      }
    }
  };

  const playVoice = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(FOUNDER_VOICE_SCRIPT);
    utteranceRef.current = utterance;

    const voices = window.speechSynthesis.getVoices();
    const preferredVoice =
      voices.find(
        (v) =>
          (v.lang.includes('en-IN') || v.lang.includes('hi-IN')) &&
          (v.name.toLowerCase().includes('female') ||
            v.name.toLowerCase().includes('heera') ||
            v.name.toLowerCase().includes('veena'))
      ) ||
      voices.find(
        (v) =>
          v.lang.startsWith('en') &&
          (v.name.toLowerCase().includes('female') ||
            v.name.toLowerCase().includes('samantha') ||
            v.name.toLowerCase().includes('karen') ||
            v.name.toLowerCase().includes('natural'))
      ) ||
      voices[0];

    if (preferredVoice) utterance.voice = preferredVoice;
    utterance.rate = 0.94;
    utterance.pitch = 1.06;
    utterance.volume = 1.0;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
    setIsMuted(false);
  };

  const toggleMute = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      setIsMuted(true);
    } else {
      setIsMuted(false);
      playVoice();
    }
  };

  // Smooth 35-second duration countdown & progress (30-40 seconds range requested by user)
  useEffect(() => {
    const startTime = Date.now();
    const totalMs = TOTAL_DURATION_SECONDS * 1000;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, Math.floor((elapsed / totalMs) * 100));
      const remaining = Math.max(0, Math.ceil((totalMs - elapsed) / 1000));

      setProgress(pct);
      setSecondsRemaining(remaining);

      if (elapsed >= totalMs) {
        clearInterval(interval);
        handleEnter();
      }
    }, 150);

    return () => clearInterval(interval);
  }, []);

  const handleEnter = () => {
    // Stop voice immediately when entering website
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsDismissing(true);
    setTimeout(() => {
      onComplete();
    }, 550);
  };

  // Status message based on current progress across 35 seconds
  const getStatusText = () => {
    if (progress < 20) return 'Initializing High-Speed Core Architecture...';
    if (progress < 45) return 'Founder Maitri Mehta Welcoming You...';
    if (progress < 70) return 'Loading Full-Spectrum Digital Capabilities & Case Studies...';
    if (progress < 90) return 'Calibrating High-Performance UI Experience...';
    return 'Readying Experience • Welcome to SMD Nexa Solution!';
  };

  return (
    <AnimatePresence>
      {!isDismissing && (
        <motion.div
          id="welcome-splash-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.03,
            filter: 'blur(12px)',
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          onClick={handleGlobalTouch}
          className="fixed inset-0 z-[100000] flex flex-col items-center justify-center bg-white text-[#111111] overflow-y-auto overflow-x-hidden select-none px-4 py-8"
        >
          {/* Subtle Ambient Radial Glows Matching Website Hero Theme */}
          <div className="absolute -top-32 right-1/4 w-[600px] h-[450px] rounded-full bg-gradient-to-b from-[#1E5FFF]/8 via-[#7C3AED]/6 to-transparent blur-[120px] pointer-events-none" />
          <div className="absolute top-1/3 -left-32 w-[450px] h-[450px] rounded-full bg-[#1E5FFF]/6 blur-[130px] pointer-events-none" />
          <div className="absolute bottom-10 right-10 w-[450px] h-[450px] rounded-full bg-[#D4AF37]/8 blur-[130px] pointer-events-none" />

          {/* Subtle Clean Dot Matrix Grid Matching Website Architecture */}
          <div
            className="absolute inset-0 opacity-[0.035] pointer-events-none"
            style={{
              backgroundImage: `radial-gradient(#111111 1px, transparent 1px)`,
              backgroundSize: '28px 28px',
            }}
          />

          {/* Top Actions: Voice Control & Skip Button */}
          <div className="absolute top-5 inset-x-6 sm:top-7 sm:inset-x-8 z-20 flex items-center justify-between">
            {/* Founder Voice Status Indicator & Audio Toggle */}
            {speechSupported ? (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleMute();
                }}
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer shadow-xs border ${
                  isSpeaking
                    ? 'bg-purple-50 border-purple-300 text-[#7C3AED] shadow-purple-100'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                }`}
                title={isSpeaking ? 'Click to Mute Voice' : 'Click to Play Founder Voice'}
              >
                {isSpeaking ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-[#7C3AED] animate-pulse" />
                    <span className="hidden sm:inline">Founder Voice Playing</span>
                    {/* Live Equalizer Animation */}
                    <span className="inline-flex items-center gap-0.5 h-3">
                      <span className="w-0.5 h-2 bg-[#7C3AED] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-0.5 h-3 bg-[#1E5FFF] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-0.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      <span className="w-0.5 h-2.5 bg-[#7C3AED] rounded-full animate-bounce" style={{ animationDelay: '75ms' }} />
                    </span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                    <span>Play Voice</span>
                  </>
                )}
              </button>
            ) : (
              <div />
            )}

            {/* Skip / Enter Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleEnter();
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200/80 border border-slate-200 text-xs font-bold text-slate-700 hover:text-slate-900 transition-all cursor-pointer shadow-xs active:scale-95"
              title="Skip intro and enter website immediately"
            >
              <span>Skip Intro</span>
              <span className="px-1.5 py-0.5 rounded-full bg-slate-200/80 text-[10px] text-slate-600 font-mono">
                {secondsRemaining}s
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Central Welcome Presentation Card */}
          <div className="relative z-10 max-w-xl w-full mx-auto my-auto py-6 flex flex-col items-center text-center">
            {/* Top Agency Badge */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-bold uppercase tracking-widest text-[#111111] mb-5 shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
              <span>Full-Spectrum Digital Agency</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#1E5FFF] animate-ping" />
            </motion.div>

            {/* Radiant Pulsing Logo Presentation */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-5"
            >
              {/* Concentric Rotating Orbital Rings */}
              <div
                className="absolute -inset-4 rounded-3xl border border-[#1E5FFF]/25 animate-spin"
                style={{ animationDuration: '24s' }}
              />
              <div
                className="absolute -inset-8 rounded-full border border-dashed border-[#8B2FE8]/25 animate-spin"
                style={{ animationDuration: '32s', animationDirection: 'reverse' }}
              />

              <div className="relative p-3.5 rounded-3xl bg-white border border-slate-200/90 shadow-[0_10px_35px_rgba(30,95,255,0.12)]">
                <SmdLogo size="lg" showText={false} theme="light" />
              </div>
            </motion.div>

            {/* Brand Title with Gradient Typography */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-2"
            >
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-[#111111]">
                Welcome to{' '}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#D4AF37]">
                  SMD Nexa Solution
                </span>
              </h1>

              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                {COMPANY_INFO.tagline}
              </p>
            </motion.div>

            {/* Founder Maitri Mehta Voice Greeting Capsule & Live Transcript */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="w-full max-w-lg mt-5 p-4 rounded-2xl bg-gradient-to-br from-purple-50/50 via-white to-blue-50/40 border border-purple-200/80 shadow-[0_4px_20px_rgba(124,58,237,0.08)] text-left"
            >
              <div className="flex items-center justify-between gap-3 mb-2.5 pb-2.5 border-b border-purple-100">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={founderMaitriImg}
                      alt="Maitri Mehta - Founder, SMD Nexa Solution"
                      className="w-11 h-11 rounded-full object-cover border-2 border-purple-400 shadow-sm"
                    />
                    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-900">Maitri Mehta</span>
                      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-[#C59B27]/15 text-[#8F6F16]">
                        Founder
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium">Founder & Managing Director</p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      playVoice();
                    }}
                    className="p-1.5 rounded-lg bg-white border border-purple-200 text-purple-700 hover:bg-purple-100/60 transition-colors shadow-2xs"
                    title="Replay Voice Greeting"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMute();
                    }}
                    className="p-1.5 rounded-lg bg-white border border-purple-200 text-purple-700 hover:bg-purple-100/60 transition-colors shadow-2xs"
                    title={isSpeaking ? 'Mute' : 'Play Voice'}
                  >
                    {isSpeaking ? (
                      <Volume2 className="w-3.5 h-3.5 text-[#7C3AED]" />
                    ) : (
                      <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* Script Spoken Message */}
              <div className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed font-medium">
                <Quote className="w-4 h-4 text-purple-500 shrink-0 mt-0.5 rotate-180" />
                <p className="italic">
                  &ldquo;{FOUNDER_VOICE_SCRIPT}&rdquo;
                </p>
              </div>
            </motion.div>

            {/* Value Pillars Pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-2 mt-4 text-[11px] font-bold text-slate-700"
            >
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 border border-slate-200/80 shadow-2xs">
                <Zap className="w-3 h-3 text-[#1E5FFF]" />
                Web & Mobile
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 border border-slate-200/80 shadow-2xs">
                <Cpu className="w-3 h-3 text-[#8B2FE8]" />
                AI Automation
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 border border-slate-200/80 shadow-2xs">
                <Globe className="w-3 h-3 text-[#D4AF37]" />
                Pan-India & Global
              </span>
            </motion.div>

            {/* Precision Loading Bar & Status */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="w-full max-w-md mt-6 space-y-2.5"
            >
              <div className="flex items-center justify-between text-xs font-medium text-slate-600 px-1">
                <span className="text-slate-700 font-semibold flex items-center gap-1.5 truncate pr-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1E5FFF] animate-ping shrink-0" />
                  {getStatusText()}
                </span>
                <span className="font-bold text-[#1E5FFF] shrink-0 font-mono">
                  {progress}% <span className="text-slate-400 font-normal">({secondsRemaining}s)</span>
                </span>
              </div>

              {/* Progress Track */}
              <div className="relative w-full h-2 rounded-full bg-slate-100 overflow-hidden p-[1px] border border-slate-200 shadow-inner">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#D4AF37] shadow-[0_0_10px_rgba(30,95,255,0.4)]"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: 'linear' }}
                />
              </div>
            </motion.div>

            {/* Direct Enter Action Button */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mt-6"
            >
              <button
                id="welcome-enter-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleEnter();
                }}
                className="group relative inline-flex items-center gap-2.5 px-8 py-3 rounded-full font-bold text-sm text-white bg-gradient-to-r from-[#1E5FFF] via-[#8B2FE8] to-[#7C3AED] hover:brightness-110 active:scale-95 transition-all shadow-[0_4px_20px_rgba(124,58,237,0.35)] hover:shadow-[0_6px_28px_rgba(124,58,237,0.5)] cursor-pointer"
              >
                <span>Enter Website</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>

          {/* Bottom Security / Trust Footer Note */}
          <div className="relative mt-2 text-center z-10">
            <p className="text-[11px] text-slate-500 font-medium flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Founded by Maitri Mehta • Halol, Gujarat & Global Remote</span>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
