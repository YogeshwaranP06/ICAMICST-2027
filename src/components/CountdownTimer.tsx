import React, { useState, useEffect } from 'react';
import { Clock, Calendar, Sparkles } from 'lucide-react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

interface CountdownTimerProps {
  targetDateIso?: string; // default to 2027-02-18T09:00:00+05:30
  variant?: 'hero' | 'card' | 'compact';
  className?: string;
}

// Conference starts on February 18, 2027 at 09:00 IST
const DEFAULT_CONFERENCE_START = '2027-02-18T09:00:00+05:30';

function calculateTimeLeft(targetIso: string): TimeLeft {
  const target = new Date(targetIso).getTime();
  const now = new Date().getTime();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return { days, hours, minutes, seconds, isComplete: false };
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  targetDateIso = DEFAULT_CONFERENCE_START,
  variant = 'hero',
  className = '',
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => calculateTimeLeft(targetDateIso));

  useEffect(() => {
    // Initial calculation
    setTimeLeft(calculateTimeLeft(targetDateIso));

    // Update every second for live, responsive ticking
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDateIso));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDateIso]);

  // Format with leading zero
  const pad = (n: number) => n.toString().padStart(2, '0');

  if (timeLeft.isComplete) {
    return (
      <div className={`inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-950/80 border border-emerald-500/40 text-emerald-200 rounded-xl backdrop-blur-md shadow-lg ${className}`}>
        <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
        <span className="font-bold text-sm sm:text-base">ICAMICST 2027 Is Live Now! Welcome Attendees</span>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center gap-3 text-xs font-medium text-stone-700 bg-stone-100 px-3 py-1.5 rounded-lg border border-stone-200 ${className}`}>
        <Clock className="w-3.5 h-3.5 text-amber-700" />
        <span>Conference Starts In:</span>
        <span className="font-bold font-tabular text-stone-900">
          {timeLeft.days}d {pad(timeLeft.hours)}h {pad(timeLeft.minutes)}m
        </span>
      </div>
    );
  }

  return (
    <div className={`w-full max-w-xl mx-auto ${className}`}>
      {/* Header Label */}
      <div className="flex items-center justify-center gap-2 mb-2 text-white/80 text-[11px] sm:text-xs font-semibold uppercase tracking-widest">
        <Clock className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
        <span>Countdown to Inaugural Session · Feb 18, 2027 (09:00 IST)</span>
      </div>

      {/* Main Glassmorphic Countdown Blocks */}
      <div className="grid grid-cols-4 gap-2 sm:gap-3.5 bg-black/40 backdrop-blur-md border border-white/20 rounded-2xl p-2.5 sm:p-4 shadow-2xl">
        {/* Days */}
        <div className="flex flex-col items-center justify-center bg-white/10 hover:bg-white/15 transition-colors border border-white/15 rounded-xl py-2 sm:py-3 px-1 sm:px-2 shadow-inner">
          <span className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-tabular text-amber-300 tracking-tight leading-none drop-shadow-sm">
            {timeLeft.days}
          </span>
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white/75 mt-1">
            Days
          </span>
        </div>

        {/* Hours */}
        <div className="flex flex-col items-center justify-center bg-white/10 hover:bg-white/15 transition-colors border border-white/15 rounded-xl py-2 sm:py-3 px-1 sm:px-2 shadow-inner">
          <span className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-tabular text-white tracking-tight leading-none drop-shadow-sm">
            {pad(timeLeft.hours)}
          </span>
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white/75 mt-1">
            Hours
          </span>
        </div>

        {/* Minutes */}
        <div className="flex flex-col items-center justify-center bg-white/10 hover:bg-white/15 transition-colors border border-white/15 rounded-xl py-2 sm:py-3 px-1 sm:px-2 shadow-inner">
          <span className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-tabular text-white tracking-tight leading-none drop-shadow-sm">
            {pad(timeLeft.minutes)}
          </span>
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white/75 mt-1">
            Minutes
          </span>
        </div>

        {/* Seconds */}
        <div className="flex flex-col items-center justify-center bg-white/10 hover:bg-white/15 transition-colors border border-white/15 rounded-xl py-2 sm:py-3 px-1 sm:px-2 shadow-inner">
          <span className="text-2xl sm:text-4xl lg:text-5xl font-extrabold font-tabular text-amber-200 tracking-tight leading-none drop-shadow-sm">
            {pad(timeLeft.seconds)}
          </span>
          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white/75 mt-1">
            Seconds
          </span>
        </div>
      </div>
    </div>
  );
};
