import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sparkles,
  ShieldCheck,
  Award,
  Send,
  Languages,
  CheckCircle2,
  Subtitles,
  ExternalLink,
  UserCheck
} from 'lucide-react';
import { COMPANY_INFO } from '../data';
import { WhatsAppIcon } from './WhatsAppIcon';

interface HeroPresenterVideoProps {
  onOpenProposal: () => void;
  className?: string;
  autoStart?: boolean;
}

interface Chapter {
  start: number;
  end: number;
  title: string;
  enText: string;
  hiText: string;
}

const VIDEO_CHAPTERS: Chapter[] = [
  {
    start: 0,
    end: 9,
    title: 'परिचय (Intro)',
    hiText: 'नमस्ते! मैं मैत्री मेहता, फाउंडर और मैनेजिंग डायरेक्टर, एसएमडी नेक्सा सॉल्यूशन के ऑफिस से आपका स्वागत करती हूँ। हम आपके बिज़नेस को नेक्स्ट लेवल डिजिटल ब्रांड में बदलते हैं।',
    enText: 'Namaste! I am Maitri Mehta, Founder & Managing Director, welcoming you from our SMD Nexa Solution office. We transform ambitious businesses into leading digital brands.'
  },
  {
    start: 9,
    end: 20,
    title: 'फाउंडर विज़न (Vision)',
    hiText: 'हमारी एजेंसी पुरानी और धीमी कार्यप्रणाली को ख़ारिज करती है। यहां हर प्रोजेक्ट पर हमारी सीधी अकाउंटेबिलिटी और सुपर-फास्ट डिलीवरी की गारंटी होती है।',
    enText: 'Our agency rejects sluggish traditional agency timelines. We provide direct founder accountability, transparent milestones, and high-velocity engineering.'
  },
  {
    start: 20,
    end: 32,
    title: 'टेक व सर्विसेज (Services)',
    hiText: 'हम हाई-स्पीड वेबसाइट्स, कस्टम मोबाइल ऐप्स, हाई-आरओएएस डिजिटल मार्केटिंग, एसईओ और एआई सॉल्यूशंस बनाते हैं जो आपके बिज़नेस के लिए वास्तविक रेवेन्यू लाते हैं।',
    enText: 'From sub-second Next.js web applications, mobile apps, to high-ROAS ads, SEO, and AI workflows, we drive measurable revenue for your brand.'
  },
  {
    start: 32,
    end: 44,
    title: 'पार्टनरशिप (Connect)',
    hiText: 'क्या आप अपनी कंपनी को एक डिजिटल पावरहाउस बनाने के लिए तैयार हैं? अभी मुझसे सीधे संपर्क करें और आइए आज ही आपका डिजिटल भविष्य गढ़ते हैं!',
    enText: 'Ready to turn your website into a high-converting growth engine? Connect with founder Maitri Mehta today and let us build your digital reality.'
  }
];

const TOTAL_DURATION = 44;

export const HeroPresenterVideo: React.FC<HeroPresenterVideoProps> = ({
  onOpenProposal,
  className = '',
  autoStart = false
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [language, setLanguage] = useState<'hi' | 'en'>('hi');
  const [showSubtitles, setShowSubtitles] = useState<boolean>(true);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Current active chapter
  const currentChapter = VIDEO_CHAPTERS.find(
    (c) => currentTime >= c.start && currentTime < c.end
  ) || VIDEO_CHAPTERS[VIDEO_CHAPTERS.length - 1];

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Web Speech API Voiceover Narration
  const speakChapter = (chapter: Chapter, lang: 'en' | 'hi') => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    window.speechSynthesis.cancel();
    if (isMuted) return;

    const textToSpeak = lang === 'en' ? chapter.enText : chapter.hiText;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = 1.02;
    utterance.pitch = 1.05;

    // Pick best natural female or regional voice
    const voices = window.speechSynthesis.getVoices();
    if (lang === 'hi') {
      const hiVoice = voices.find((v) => v.lang.startsWith('hi') || v.name.includes('Hindi'));
      if (hiVoice) utterance.voice = hiVoice;
      utterance.lang = 'hi-IN';
    } else {
      const enVoice = voices.find(
        (v) =>
          (v.lang.includes('en-IN') || v.lang.includes('en-GB') || v.lang.includes('en-US')) &&
          (v.name.includes('Female') || v.name.includes('Samantha') || v.name.includes('Zira') || v.name.includes('Natural') || v.name.includes('Google'))
      );
      if (enVoice) utterance.voice = enVoice;
      utterance.lang = 'en-US';
    }

    speechRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  // Timer Tick
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = window.setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= TOTAL_DURATION - 0.5) {
            setIsPlaying(false);
            if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
              window.speechSynthesis.cancel();
            }
            return 0;
          }
          return prev + 0.5;
        });
      }, 500);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  // Voice narration triggers when chapter changes
  const prevChapterTitleRef = useRef<string>('');
  useEffect(() => {
    if (isPlaying && !isMuted && currentChapter.title !== prevChapterTitleRef.current) {
      prevChapterTitleRef.current = currentChapter.title;
      speakChapter(currentChapter, language);
    }
  }, [currentChapter, isPlaying, isMuted, language]);

  // Toggle Play / Pause
  const handleTogglePlay = () => {
    if (!isPlaying) {
      setIsPlaying(true);
      speakChapter(currentChapter, language);
    } else {
      setIsPlaying(false);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    }
  };

  // Toggle Mute
  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (nextMuted) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } else if (isPlaying) {
      speakChapter(currentChapter, language);
    }
  };

  // Change Language
  const handleToggleLanguage = () => {
    const nextLang = language === 'en' ? 'hi' : 'en';
    setLanguage(nextLang);
    if (isPlaying && !isMuted) {
      speakChapter(currentChapter, nextLang);
    }
  };

  // Seek to chapter
  const handleJumpToChapter = (startSec: number) => {
    setCurrentTime(startSec);
    const targetChap = VIDEO_CHAPTERS.find(
      (c) => startSec >= c.start && startSec < c.end
    ) || VIDEO_CHAPTERS[0];
    if (isPlaying && !isMuted) {
      speakChapter(targetChap, language);
    }
  };

  // Restart video
  const handleRestart = () => {
    setCurrentTime(0);
    setIsPlaying(true);
    speakChapter(VIDEO_CHAPTERS[0], language);
  };

  // Progress percentage
  const progressPercent = (currentTime / TOTAL_DURATION) * 100;

  return (
    <div
      ref={containerRef}
      data-theme-frame="true"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`video-frame relative w-full max-w-[560px] mx-auto rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(42,36,92,0.18)] bg-[#0B0F19] text-white select-none transition-all duration-300 ${
        isFullscreen ? 'fixed inset-4 z-50 max-w-none max-h-none h-auto bg-black/95 flex flex-col justify-center' : ''
      } ${className}`}
    >
      {/* =========================================================================
          1. VIDEO STAGE (Model Presenter in High-Tech Agency Studio)
          ========================================================================= */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-slate-950 flex items-center justify-center">
        {/* Background Presenter Image with cinematic motion effect when playing */}
        <motion.img
          src="/assets/smd_founder_saree_office.jpg"
          alt="Founder Maitri Mehta wearing elegant saree in SMD Nexa Solution office with laptop speaking in Hindi"
          className="w-full h-full object-cover object-center pointer-events-none"
          animate={
            isPlaying
              ? {
                  scale: [1, 1.04, 1.02],
                  y: [0, -3, 0]
                }
              : { scale: 1, y: 0 }
          }
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          referrerPolicy="no-referrer"
        />

        {/* Studio Ambient Vignette & Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0F19] via-transparent to-black/60 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/30 pointer-events-none" />

        {/* Live Studio Holographic Telemetry & Equalizer when playing */}
        {isPlaying && (
          <div className="absolute top-4 right-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-[#7C3AED]/50">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-red-400">
              लाइव: ऑफिस ब्रॉडकास्ट (Hindi)
            </span>
          </div>
        )}

        {/* Top Left: Presenter & Founder Badge */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-2.5">
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/80 backdrop-blur-md border border-white/20 shadow-md">
            <div className="w-5 h-5 rounded-full bg-[#7C3AED] flex items-center justify-center text-white">
              <Sparkles className="w-3 h-3" />
            </div>
            <div className="flex flex-col text-left">
              <span className="text-[11px] font-bold text-white leading-none">
                मैत्री मेहता (Maitri Mehta)
              </span>
              <span className="text-[9px] font-medium text-emerald-300 leading-tight">
                फाउंडर, SMD Nexa Solution (Office Live)
              </span>
            </div>
          </div>
        </div>

        {/* Central Big Glowing Play Button (when paused) */}
        {!isPlaying && (
          <motion.button
            type="button"
            onClick={handleTogglePlay}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            className="absolute inset-0 m-auto z-20 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-[#6b2e88] to-[#7C3AED] text-white flex items-center justify-center shadow-[0_0_40px_rgba(124,58,237,0.7)] border-2 border-white/30 cursor-pointer group"
            title="Play Introduction Video"
          >
            {/* Pulsing Ripple Rings */}
            <span className="absolute inset-0 rounded-full border-2 border-white/40 animate-ping opacity-75 pointer-events-none" />
            <Play className="w-7 h-7 sm:w-9 sm:h-9 text-white ml-1 group-hover:scale-110 transition-transform" />
          </motion.button>
        )}

        {/* Bottom Speaking Equalizer Bars & Live Audio Reactive Indicator */}
        {isPlaying && (
          <div className="absolute bottom-20 left-4 right-4 z-20 flex items-center justify-between pointer-events-none">
            {/* Audio Wave Bars */}
            <div className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10">
              <span className="text-[10px] font-mono text-purple-300 mr-1.5 flex items-center gap-1">
                <UserCheck className="w-3 h-3 text-emerald-400" />
                <span>Explaining: {currentChapter.title}</span>
              </span>
              <div className="flex items-end gap-0.5 h-3">
                {[40, 90, 60, 100, 70, 85, 50, 95].map((val, idx) => (
                  <motion.span
                    key={idx}
                    animate={{ height: isPlaying && !isMuted ? ['20%', `${val}%`, '30%'] : '25%' }}
                    transition={{
                      duration: 0.45 + idx * 0.08,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}
                    className="w-1 bg-gradient-to-t from-[#7C3AED] to-emerald-400 rounded-full"
                  />
                ))}
              </div>
            </div>

            {/* Founder Verification Pill */}
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A1435]/85 border border-[#7C3AED]/40 text-[10px] font-semibold text-purple-200">
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              <span>Direct Strategic Leadership</span>
            </div>
          </div>
        )}

        {/* =========================================================================
            2. SYNCHRONIZED CLOSED CAPTIONS / SUBTITLES OVERLAY
            ========================================================================= */}
        {showSubtitles && (
          <div className="absolute bottom-12 inset-x-3 sm:inset-x-6 z-20 pointer-events-none">
            <motion.div
              key={currentChapter.title + language}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="p-2.5 sm:p-3 rounded-2xl bg-black/85 backdrop-blur-md border border-white/15 text-center shadow-lg"
            >
              <div className="text-[10px] sm:text-[11px] font-mono font-bold text-purple-300 uppercase tracking-wider mb-0.5">
                {language === 'en' ? 'Spokesperson Explaining' : 'प्रवक्ता विवरण'} • {currentChapter.title}
              </div>
              <p className="text-xs sm:text-sm font-medium text-slate-100 leading-snug">
                "{language === 'en' ? currentChapter.enText : currentChapter.hiText}"
              </p>
            </motion.div>
          </div>
        )}
      </div>

      {/* =========================================================================
          3. CHAPTER NAVIGATION PILLS
          ========================================================================= */}
      <div className="px-3 py-2 bg-[#0E1424] border-t border-white/10 flex items-center justify-between gap-1 overflow-x-auto">
        <div className="flex items-center gap-1 sm:gap-1.5 w-full">
          {VIDEO_CHAPTERS.map((chap, idx) => {
            const isActive = currentTime >= chap.start && currentTime < chap.end;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleJumpToChapter(chap.start)}
                className={`flex-1 min-w-[75px] py-1.5 px-2 rounded-xl text-[10px] sm:text-[11px] font-semibold transition-all text-center cursor-pointer truncate ${
                  isActive
                    ? 'bg-[#7C3AED] text-white shadow-xs'
                    : 'bg-white/5 hover:bg-white/10 text-slate-300'
                }`}
              >
                {chap.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* =========================================================================
          4. INTERACTIVE SCRUBBER BAR & CONTROL TRAY
          ========================================================================= */}
      <div className="p-3 sm:p-4 bg-[#0B0F19] flex flex-col gap-2.5">
        {/* Progress Bar with Scrubber */}
        <div
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const clickPos = (e.clientX - rect.left) / rect.width;
            const targetSec = clickPos * TOTAL_DURATION;
            handleJumpToChapter(targetSec);
          }}
          className="relative w-full h-2 rounded-full bg-white/10 cursor-pointer overflow-hidden group"
        >
          <motion.div
            className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-[#6b2e88] via-[#7C3AED] to-emerald-400 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Bottom Control Bar */}
        <div className="flex items-center justify-between gap-2">
          {/* Left Controls: Play/Pause, Replay, Time */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="w-8 h-8 rounded-full bg-[#7C3AED] hover:bg-[#6b2e88] text-white flex items-center justify-center transition-colors cursor-pointer shadow-xs"
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
              title="Restart Video"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            {/* Time Stamp */}
            <span className="text-[11px] font-mono text-slate-400">
              <span className="text-white font-bold">{formatTime(currentTime)}</span> / {formatTime(TOTAL_DURATION)}
            </span>
          </div>

          {/* Right Controls: Audio Mute, Language (EN/HI), CC Toggle, Action */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Language Switcher (English / Hindi Voice & CC) */}
            <button
              type="button"
              onClick={handleToggleLanguage}
              className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold text-purple-300 flex items-center gap-1 transition-colors cursor-pointer"
              title="Switch Voice Language (English / Hindi)"
            >
              <Languages className="w-3 h-3" />
              <span>{language === 'en' ? 'EN' : 'हिन्दी'}</span>
            </button>

            {/* Closed Captions CC */}
            <button
              type="button"
              onClick={() => setShowSubtitles(!showSubtitles)}
              className={`px-2 py-1 rounded-lg text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                showSubtitles
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                  : 'bg-white/5 text-slate-400'
              }`}
              title="Toggle Subtitles"
            >
              CC
            </button>

            {/* Mute / Unmute Voice */}
            <button
              type="button"
              onClick={handleToggleMute}
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
            </button>

            {/* Fullscreen Toggle */}
            <button
              type="button"
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="hidden sm:flex w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 items-center justify-center transition-colors cursor-pointer"
              title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Direct Action Capsule Under Video: Connect with Founder Maitri Mehta */}
        <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-slate-300 font-medium">
              Want to discuss with <strong className="text-white font-bold">Maitri Mehta</strong>?
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenProposal}
              className="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#6b2e88] to-[#7C3AED] hover:from-[#582371] hover:to-[#6d28d9] text-white text-xs font-bold transition-all shadow-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Send className="w-3 h-3 text-[#C4B5FD]" />
              <span>Get Proposal</span>
            </button>
            <a
              href={COMPANY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-full bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] border border-[#25D366]/40 text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <WhatsAppIcon className="w-3 h-3 text-[#25D366]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
