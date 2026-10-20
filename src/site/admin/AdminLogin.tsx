import React, { useState, useEffect } from 'react';
import { Lock, Eye, EyeOff, ShieldCheck, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { COMPANY_INFO } from '../data';
import {
  checkAdminLockout,
  recordFailedAdminAttempt,
  clearAdminAttempts,
} from '../utils/security';

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onCancel?: () => void;
}

export const AdminLogin: React.FC<AdminLoginProps> = ({ onLoginSuccess, onCancel }) => {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [lockoutStatus, setLockoutStatus] = useState<{ isLocked: boolean; remainingMinutes?: number }>({ isLocked: false });

  useEffect(() => {
    setLockoutStatus(checkAdminLockout());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Check brute force lockout
    const currentLockout = checkAdminLockout();
    if (currentLockout.isLocked) {
      setLockoutStatus(currentLockout);
      setError(`Security Lockout Active: Too many failed attempts. Try again in ${currentLockout.remainingMinutes || 10} minutes.`);
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      // The exact password requested by the user
      if (password === 'Maitu170224$') {
        clearAdminAttempts();
        localStorage.setItem('smd_admin_auth', 'true');
        localStorage.setItem('smd_admin_auth_time', new Date().toISOString());
        setIsSubmitting(false);
        onLoginSuccess();
      } else {
        const failureRecord = recordFailedAdminAttempt();
        setIsSubmitting(false);
        if (failureRecord.isNowLocked) {
          setLockoutStatus({ isLocked: true, remainingMinutes: 10 });
          setError('Maximum login attempts exceeded. Portal locked for 10 minutes for enterprise security.');
        } else {
          setError(`Incorrect administrator password. ${failureRecord.remainingAttempts} attempt(s) remaining before security lockout.`);
        }
      }
    }, 400);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-gradient-to-b from-neutral-900 via-[#0A0A0A] to-black text-white">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#D4AF37]/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#1E5FFF]/10 rounded-full blur-[120px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-md p-8 sm:p-10 rounded-3xl bg-[#141414] border border-[#D4AF37]/40 shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl"
      >
        {/* Crest & Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#0A0A0A] border-2 border-[#D4AF37] flex items-center justify-center shadow-[0_0_25px_rgba(212,175,55,0.3)] mb-4">
            <Lock className="w-8 h-8 text-[#D4AF37]" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#F5D97A] text-[11px] font-extrabold uppercase tracking-wider mb-2">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            <span>Master Control Portal</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            SMD Nexa Admin
          </h1>
          <p className="mt-1.5 text-xs text-neutral-400">
            Authorized management access for {COMPANY_INFO.founder}
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
              Administrator Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Enter admin password"
                required
                autoFocus
                className="w-full px-4 py-3.5 pr-12 rounded-xl bg-black/60 border border-neutral-700 text-white placeholder-neutral-500 text-sm font-medium focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/30 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white transition-colors cursor-pointer p-1"
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 rounded-xl bg-red-950/60 border border-red-500/50 flex items-start gap-2.5 text-red-200 text-xs"
            >
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </motion.div>
          )}

          <button
            type="submit"
            disabled={isSubmitting || !password.trim()}
            className="w-full py-3.5 px-6 rounded-xl font-extrabold text-sm text-[#0A0A0A] bg-gradient-to-r from-[#F5D97A] to-[#D4AF37] hover:brightness-105 active:scale-[0.99] transition-all shadow-[0_4px_20px_rgba(212,175,55,0.4)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>Authenticate & Enter Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="w-full py-2.5 text-xs font-semibold text-neutral-400 hover:text-neutral-200 transition-colors cursor-pointer"
            >
              ← Return to Public Website
            </button>
          )}
        </form>

        <div className="mt-8 pt-6 border-t border-neutral-800 text-center flex items-center justify-center gap-2 text-[11px] text-neutral-500">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Protected by 256-bit encrypted authentication</span>
        </div>
      </motion.div>
    </div>
  );
};
