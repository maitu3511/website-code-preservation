import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { COMPANY_INFO } from '../data';
import logo from '../assets/images/smd-logo-transparent.png';
import founder from '../assets/images/founder_maitri_mehta_1788583226115.jpg';
import './welcome.css';

interface WelcomeScreenProps { onComplete: () => void; }
const TOTAL_DURATION_SECONDS = 35;
const GREETING = "Hello and welcome to SMD Nexa Solution! I am Maitri Mehta, Founder of SMD Nexa Solution. We transform your ambitious ideas into high-performance digital reality. Explore our web engineering, AI automation, and growth solutions. Welcome aboard!";

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [speaking, setSpeaking] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const completed = useRef(false);
  const onCompleteRef = useRef(onComplete);
  const reduceMotion = useReducedMotion();
  onCompleteRef.current = onComplete;

  const enter = () => {
    if (completed.current) return;
    completed.current = true;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    setLeaving(true);
  };

  useEffect(() => {
    setSpeechSupported('speechSynthesis' in window);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const start = Date.now();
    const timer = window.setInterval(() => {
      const value = Math.min(1, (Date.now() - start) / (TOTAL_DURATION_SECONDS * 1000));
      setProgress(value);
      if (value >= 1) enter();
    }, 150);
    return () => {
      window.clearInterval(timer);
      document.body.style.overflow = previousOverflow;
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(() => onCompleteRef.current(), reduceMotion ? 0 : 450);
    return () => window.clearTimeout(timer);
  }, [leaving, reduceMotion]);

  const toggleVoice = () => {
    if (!('speechSynthesis' in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(GREETING);
    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang === 'en-IN') || voices.find(v => v.lang.startsWith('en'));
    if (voice) utterance.voice = voice;
    utterance.rate = 0.94;
    utterance.pitch = 1.06;
    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <motion.div id="welcome-splash-screen" className="welcome-screen"
      role="dialog" aria-modal="true" aria-labelledby="welcome-title"
      initial={{ opacity: 1 }} animate={{ opacity: leaving ? 0 : 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.45 }}>
      <header className="welcome-top">
        <span className="welcome-top-label">SMD NEXA SOLUTION</span>
        <Button variant="ghost" className="welcome-skip" onClick={enter}>Skip Intro <ArrowRight /></Button>
      </header>
      <main className="welcome-main">
        <motion.img src={logo} alt="SMD Nexa Solution" className="welcome-logo"
          initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }} decoding="async" fetchPriority="high" />
        <div>
          <h1 id="welcome-title" className="welcome-title">Welcome to SMD Nexa Solution</h1>
          <p className="welcome-tagline">{COMPANY_INFO.tagline}</p>
        </div>
        <div className="welcome-founder">
          <img src={founder} alt="Maitri Mehta" />
          <div><div className="welcome-founder-name">Maitri Mehta</div><div className="welcome-founder-role">Founder &amp; Managing Director</div></div>
          {speechSupported && <Button variant="ghost" size="icon" className="welcome-audio" onClick={toggleVoice}
            aria-label={speaking ? 'Mute greeting' : 'Play welcome greeting'} title={speaking ? 'Mute greeting' : 'Play welcome greeting'}>
            {speaking ? <Volume2 /> : <VolumeX />}
          </Button>}
        </div>
        <Button id="welcome-enter-btn" className="welcome-enter" onClick={enter} disabled={leaving}>Enter Website <ArrowRight /></Button>
        <div className="welcome-progress" role="progressbar" aria-label="Welcome intro" aria-valuenow={Math.round(progress * 100)} aria-valuemin={0} aria-valuemax={100}>
          <motion.div className="welcome-progress-fill" animate={{ scaleX: progress }} transition={{ duration: reduceMotion ? 0 : 0.15 }} />
        </div>
        <p className="welcome-bottom">Halol, Gujarat · India &amp; Worldwide</p>
      </main>
    </motion.div>
  );
};
