import React, { useState, useRef, useEffect } from 'react';
import { Calendar, Download, Check, ExternalLink, ChevronDown } from 'lucide-react';
import { downloadIcsFile, getGoogleCalendarUrl, getOutlookCalendarUrl } from '../utils/calendarUtils';

interface CalendarButtonProps {
  className?: string;
  variant?: 'primary' | 'secondary' | 'compact' | 'link';
  showDropdown?: boolean;
}

export const CalendarButton: React.FC<CalendarButtonProps> = ({
  className = '',
  variant = 'secondary',
  showDropdown = true,
}) => {
  const [downloaded, setDownloaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  const handleDownload = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const success = downloadIcsFile('ICAMICST-2027-Conference.ics');
    if (success) {
      setDownloaded(true);
      setMenuOpen(false);
      setTimeout(() => setDownloaded(false), 3500);
    }
  };

  const handleGoogleCalendar = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(getGoogleCalendarUrl(), '_blank', 'noopener,noreferrer');
    setMenuOpen(false);
  };

  const handleOutlookCalendar = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(getOutlookCalendarUrl(), '_blank', 'noopener,noreferrer');
    setMenuOpen(false);
  };

  return (
    <div className={`relative inline-flex items-center ${className}`} ref={containerRef}>
      {/* Primary Action Button */}
      <div className="inline-flex items-stretch rounded-md shadow-2xs border border-stone-200 overflow-hidden bg-white hover:border-amber-400 transition-all">
        <button
          onClick={handleDownload}
          title="Download ICAMICST 2027 conference & deadline dates (.ics)"
          className={`flex items-center gap-2 px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
            downloaded
              ? 'bg-emerald-50 text-emerald-800'
              : variant === 'primary'
              ? 'bg-amber-800 hover:bg-amber-900 text-white'
              : 'text-amber-900 hover:bg-amber-50/80 bg-white'
          }`}
        >
          {downloaded ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600 stroke-[2.5]" />
              <span className="font-bold">Downloaded ICAMICST-2027.ics!</span>
            </>
          ) : (
            <>
              <Calendar className="w-3.5 h-3.5 text-amber-800" />
              <span>Add to Calendar (.ics)</span>
            </>
          )}
        </button>

        {showDropdown && (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            title="Choose calendar format"
            aria-label="More calendar options"
            className="px-1.5 border-l border-stone-200 text-stone-500 hover:text-stone-800 hover:bg-stone-50 cursor-pointer flex items-center justify-center transition-colors"
          >
            <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${menuOpen ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>

      {/* Dropdown Options */}
      {menuOpen && (
        <div className="absolute right-0 top-full mt-1.5 w-72 rounded-lg bg-white shadow-xl border border-stone-200 py-1.5 z-50 text-xs animate-in fade-in zoom-in-95 duration-150">
          <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-stone-400 border-b border-stone-100">
            Export Conference Schedule
          </div>

          <button
            onClick={handleDownload}
            className="w-full text-left px-3 py-2 hover:bg-amber-50/70 flex items-start gap-2.5 transition-colors cursor-pointer group"
          >
            <Download className="w-4 h-4 text-amber-800 mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold text-stone-900 group-hover:text-amber-900">
                Download iCalendar (.ics)
              </p>
              <p className="text-[11px] text-stone-500">
                Compatible with Apple Calendar, MS Outlook, Thunderbird & mobile devices
              </p>
            </div>
          </button>

          <button
            onClick={handleGoogleCalendar}
            className="w-full text-left px-3 py-2 hover:bg-amber-50/70 flex items-start gap-2.5 transition-colors cursor-pointer group"
          >
            <ExternalLink className="w-4 h-4 text-blue-700 mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold text-stone-900 group-hover:text-blue-900">
                Add to Google Calendar
              </p>
              <p className="text-[11px] text-stone-500">
                Open directly in Google Calendar (Feb 18–19, 2027)
              </p>
            </div>
          </button>

          <button
            onClick={handleOutlookCalendar}
            className="w-full text-left px-3 py-2 hover:bg-amber-50/70 flex items-start gap-2.5 transition-colors cursor-pointer group"
          >
            <ExternalLink className="w-4 h-4 text-sky-700 mt-0.5 shrink-0" />
            <div>
              <p className="font-semibold text-stone-900 group-hover:text-sky-900">
                Add to Outlook Online / 365
              </p>
              <p className="text-[11px] text-stone-500">
                Save directly to your Microsoft work or personal account
              </p>
            </div>
          </button>

          <div className="mt-1 px-3 py-1.5 bg-stone-50 border-t border-stone-100 text-[10px] text-stone-500">
            Includes manuscript submission, notification & conference dates.
          </div>
        </div>
      )}
    </div>
  );
};
