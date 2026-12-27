import React from 'react';
import { PageId } from './Navbar';
import { useCampusImage } from '../context/CampusImageContext';
import {
  CONFERENCE_INFO,
  IMPORTANT_DATES,
  TRACKS,
  SPEAKERS,
  REGISTRATION_FEES
} from '../data/conferenceData';
import {
  Calendar,
  MapPin,
  Globe2,
  FileText,
  Clock,
  ArrowRight,
  BookOpen,
  Award,
  ShieldCheck,
  CheckCircle2,
  Users,
  Compass,
  Download,
  Building2,
  Sparkles
} from 'lucide-react';
import { CalendarButton } from './CalendarButton';

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
  onOpenSubmitModal: (trackNumber?: number) => void;
  onOpenRegisterModal: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onOpenSubmitModal,
  onOpenRegisterModal
}) => {
  const { campusImage, overlayStyle } = useCampusImage();
  const [failedImages, setFailedImages] = React.useState<Record<string, boolean>>({});

  return (
    <div className="space-y-16 lg:space-y-24 pb-16">
      {/* 1. Conference Hero Section - Aligned to Reference */}
      <section className="relative text-white overflow-hidden py-14 sm:py-20 lg:py-24">
        {/* Background Campus Building with Blue-to-Magenta Gradient Tint (Exact match to reference) */}
        <div className="absolute inset-0 z-0">
          <img
            src={campusImage}
            alt="SRM TRP Engineering College Campus Venue"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          {/* Dynamic Gradient Overlay */}
          {overlayStyle === 'default' && (
            <>
              <div className="absolute inset-0 bg-gradient-to-r from-[#092b57]/80 via-[#182352]/72 to-[#7a1246]/76 mix-blend-multiply" />
              <div className="absolute inset-0 bg-black/25" />
            </>
          )}
          {overlayStyle === 'subtle' && (
            <>
              <div className="absolute inset-0 bg-gradient-to-r from-[#0b3366]/60 via-[#2b2b68]/50 to-[#b5175b]/55 mix-blend-multiply" />
              <div className="absolute inset-0 bg-black/35" />
            </>
          )}
          {overlayStyle === 'none' && (
            <div className="absolute inset-0 bg-black/45" />
          )}
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center justify-center">
          {/* Conference Main Title */}
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight max-w-4xl drop-shadow-md">
            Advanced Mathematical Modelling, Intelligent Computing, and Sustainable Smart Technologies
          </h1>

          {/* Acronym in Parentheses */}
          <p className="mt-3 text-lg sm:text-2xl font-bold text-white/95 tracking-wide drop-shadow-xs">
            ({CONFERENCE_INFO.acronym})
          </p>

          {/* Presentation Mode */}
          <p className="mt-3 sm:mt-4 text-xs sm:text-sm md:text-base text-white/90 font-medium tracking-wide">
            Hybrid Mode (Online &amp; Offline)
          </p>

          {/* Conference Dates with Calendar Icon */}
          <div className="mt-5 sm:mt-6 flex items-center justify-center gap-2 sm:gap-2.5 text-base sm:text-xl lg:text-2xl font-bold text-white tracking-wide">
            <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-white shrink-0" />
            <span>
              18<sup className="text-xs sm:text-sm font-normal">th</sup> &amp; 19<sup className="text-xs sm:text-sm font-normal">th</sup> FEBRUARY 2027
            </span>
          </div>

          {/* Location with Pin Icon */}
          <div className="mt-2.5 sm:mt-3 flex items-center justify-center gap-2 text-sm sm:text-lg font-medium text-white/95">
            <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-white shrink-0" />
            <span>SRM TRP Engineering College, Tiruchirappalli</span>
          </div>

          {/* Centered Action Buttons: Blue (Paper Submission) & Pink (Register) */}
          <div className="mt-7 sm:mt-9 flex flex-wrap items-center justify-center gap-3.5 sm:gap-5">
            <button
              onClick={() => onOpenSubmitModal()}
              className="px-7 sm:px-9 py-3 sm:py-3.5 bg-[#1d64f2] hover:bg-[#1550ca] text-white font-semibold text-sm sm:text-base rounded-lg shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
            >
              <span>Paper Submission</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onOpenRegisterModal}
              className="px-7 sm:px-9 py-3 sm:py-3.5 bg-[#d82570] hover:bg-[#bd185c] text-white font-semibold text-sm sm:text-base rounded-lg shadow-xl hover:shadow-2xl transition-all duration-200 transform hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
            >
              <span>Register</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Submission Deadline Pill / Badge */}
          <div className="mt-6 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white/95 bg-black/35 backdrop-blur-xs border border-white/20 px-4 py-1.5 rounded-full">
            <Clock className="w-3.5 h-3.5 text-amber-300" />
            <span>Full Paper Submission Deadline: <strong>January 10, 2027</strong></span>
          </div>
        </div>
      </section>

      {/* 2. Organized By Institution Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-stone-200 rounded-lg p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border-b border-stone-100 pb-6">
            <div>
              <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-1">
                Organized Jointly By
              </p>
              <h2 className="text-xl sm:text-2xl font-serif-academic font-bold text-stone-900">
                {CONFERENCE_INFO.hostInstitution}
              </h2>
              <p className="text-xs text-stone-500 mt-1">
                Approved by AICTE, New Delhi · Affiliated to Anna University, Chennai · NAAC Accredited · SRM Group of Institutions
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-stone-600 bg-stone-50 border border-stone-200 px-3 py-2 rounded">
              <Building2 className="w-4 h-4 text-stone-500" />
              <span>NH-45, Irungalur, Tiruchirappalli - 621105</span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CONFERENCE_INFO.departments.map((dept, index) => (
              <div key={index} className="p-4 bg-stone-50 rounded-lg border border-stone-200/90 hover:border-amber-400 hover:shadow-xs transition-all flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider">Department 0{index + 1}</span>
                    <span className="text-[10px] font-semibold text-stone-500 bg-stone-200/60 px-1.5 py-0.5 rounded">SRM TRP</span>
                  </div>
                  <p className="text-sm font-bold text-stone-900 leading-snug">{dept}</p>
                </div>
                <p className="text-xs text-stone-500 mt-2.5 pt-2 border-t border-stone-200/60">
                  Recognized Centre for advanced R&amp;D, technical investigations &amp; student innovation.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Conference Highlights (Curated, not bloated) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-bold text-amber-800 uppercase tracking-widest">
              About the Conference
            </p>
            <p className="text-sm text-stone-600 leading-relaxed">
              The <strong>1st International Conference on Advanced Mathematical Modelling, Intelligent Computing, and Sustainable Smart Technologies (ICAMICST-2027)</strong> provides a premier world-class platform to bridge theoretical breakthroughs with sustainable engineering applications.
            </p>
            <p className="text-sm text-stone-600 leading-relaxed">
              With 120 submissions planned for this event across specialized multidisciplinary tracks, the conference brings together academic visionaries, leading scientists, and industry captains to explore advanced mathematical models, intelligent computing algorithms, and sustainable smart technologies.
            </p>
            <div className="pt-2">
              <button
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 hover:text-amber-950 uppercase tracking-wider group cursor-pointer"
              >
                <span>Read Full Scope, Objectives & Institutional Vision</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 bg-white border border-stone-200 rounded-lg space-y-2">
              <div className="w-8 h-8 rounded bg-amber-50 flex items-center justify-center text-amber-800">
                <BookOpen className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-stone-900">Scopus Indexed Proceedings (Taylor &amp; Francis)</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Proceedings will be published in Taylor &amp; Francis indexed in Scopus. Series Title: Conference Proceedings Series on Intelligent Systems, Data Engineering, and Optimization.
              </p>
            </div>

            <div className="p-5 bg-white border border-stone-200 rounded-lg space-y-2">
              <div className="w-8 h-8 rounded bg-amber-50 flex items-center justify-center text-amber-800">
                <Globe2 className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-stone-900">Seamless Hybrid Experience</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Overseas and distant delegates can present virtually via dedicated low-latency live streaming auditoriums with interactive Q&A and digital certificate delivery.
              </p>
            </div>

            <div className="p-5 bg-white border border-stone-200 rounded-lg space-y-2">
              <div className="w-8 h-8 rounded bg-amber-50 flex items-center justify-center text-amber-800">
                <Award className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-stone-900">Best Paper Citations & Awards</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Prestigious awards along with trophies and commendation certificates will be awarded to outstanding research contributions in each track.
              </p>
            </div>

            <div className="p-5 bg-white border border-stone-200 rounded-lg space-y-2">
              <div className="w-8 h-8 rounded bg-amber-50 flex items-center justify-center text-amber-800">
                <Users className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-stone-900">Eminent International Advisory</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Advised by distinguished professors from Cambridge, MIT, Tokyo Tech, ETH Zürich, IISc, IITs, and CNRS Paris ensuring rigorous academic standards.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Important Dates Section */}
      <section className="bg-stone-100 py-12 sm:py-16 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-1">
                Deadlines & Milestones
              </p>
              <h2 className="text-2xl sm:text-3xl font-serif-academic font-bold text-stone-900">
                Important Dates
              </h2>
            </div>
            <p className="text-xs text-stone-500 max-w-sm">
              All deadlines follow Indian Standard Time (IST, UTC+5:30). Please adhere strictly to manuscript submission timelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {IMPORTANT_DATES.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className={`p-5 rounded-lg border bg-white relative transition-shadow hover:shadow-sm ${
                  item.status === 'urgent'
                    ? 'border-amber-400 ring-1 ring-amber-300'
                    : 'border-stone-200'
                }`}
              >
                {item.status === 'urgent' && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 bg-amber-100 px-2 py-0.5 rounded absolute top-3 right-3">
                    Active Deadline
                  </span>
                )}
                <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">
                  {item.event}
                </p>
                <p className="text-xl font-bold font-tabular text-stone-900 mb-1">
                  {item.formattedDate}
                </p>
                <p className="text-xs text-stone-500">{item.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 p-4 bg-white rounded border border-stone-200 text-xs">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-800" />
              <span className="font-semibold text-stone-900">Conference Dates:</span>
              <span className="text-stone-700">February 18–19, 2027 (Hybrid Inauguration & Parallel Sessions)</span>
            </div>
            <CalendarButton />
          </div>
        </div>
      </section>

      {/* 5. Call for Papers & 5 Tracks Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden bg-gradient-to-r from-[#0d284e] via-[#103366] to-[#1e293b] border border-blue-800/60 rounded-2xl p-6 sm:p-8 mb-8 shadow-lg text-white">
          {/* Subtle decorative radial glow */}
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-52 h-52 bg-gradient-to-br from-blue-400/20 to-sky-300/10 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 -mb-10 w-60 h-28 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/40 text-blue-200 text-xs font-bold uppercase tracking-wider shadow-2xs backdrop-blur-xs">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                <span>Scope of Research · 50 Sub-Topics</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif-academic font-bold text-white tracking-tight leading-tight">
                Call for Papers ·{' '}
                <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-yellow-100 bg-clip-text text-transparent">
                  5 Technical Tracks
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-blue-100/90 font-normal max-w-2xl leading-relaxed">
                Explore multidisciplinary domains spanning mathematical modelling, IoT &amp; semiconductor devices, sustainable smart technologies, digital twins, and robotics &amp; AI/ML.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={() => onNavigate('tracks')}
                className="px-5 py-2.5 text-xs sm:text-sm font-bold text-stone-950 bg-gradient-to-r from-amber-400 via-amber-300 to-yellow-400 hover:from-amber-300 hover:to-yellow-300 border border-amber-300/70 rounded-xl shadow-md hover:shadow-xl transition-all flex items-center gap-2 cursor-pointer group active:scale-[0.98]"
              >
                <span>Explore All 5 Tracks</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-stone-950" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {TRACKS.map((track) => {
            return (
              <div
                key={track.id}
                className={`p-6 bg-white border border-stone-200 rounded-lg hover:border-amber-400 transition-colors group flex flex-col justify-between ${
                  track.number === 5 ? 'lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-stone-500 mb-2 border-b border-stone-100 pb-2">
                    <span className="font-tabular font-bold text-amber-900 bg-amber-50 px-2.5 py-0.5 rounded">
                      Track {track.number}
                    </span>
                    <span className="text-stone-400 font-medium">{track.category}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-serif-academic font-bold text-stone-900 group-hover:text-amber-900 transition-colors leading-snug mb-3">
                    Track {track.number}: {track.title}
                  </h3>
                  <ol
                    className={`grid grid-cols-1 ${
                      track.number === 5 ? 'md:grid-cols-2 gap-x-8 gap-y-1.5' : 'gap-y-1.5'
                    } text-xs text-stone-600 mb-4`}
                  >
                    {track.topics.map((topic, i) => {
                      const topicNum = i + 1;
                      return (
                        <li key={i} className="flex items-start gap-2">
                          <span className="font-tabular font-bold text-amber-800 shrink-0 min-w-[20px]">
                            {topicNum}.
                          </span>
                          <span className="leading-relaxed">{topic}</span>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                  <span className="text-[11px] truncate">Chair: {track.leadChair}</span>
                  <button
                    onClick={() => onNavigate('tracks')}
                    className="text-amber-800 hover:text-amber-950 font-semibold cursor-pointer shrink-0"
                  >
                    View Track &amp; Submit →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Keynote Speaker Spotlight */}
      <section className="bg-stone-900 text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold text-amber-400 uppercase tracking-widest mb-1">
                Academic Leadership
              </p>
              <h2 className="text-2xl sm:text-3xl font-serif-academic font-bold text-white">
                Distinguished Keynote Speaker
              </h2>
            </div>
            <button
              onClick={() => onNavigate('speakers')}
              className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 cursor-pointer"
            >
              <span>View Full Keynote Biography &amp; Abstract</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className={SPEAKERS.length === 1 ? 'max-w-4xl mx-auto' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'}>
            {SPEAKERS.map((speaker) => (
              <div
                key={speaker.id}
                className={`bg-stone-950 border border-stone-800 rounded-lg overflow-hidden hover:border-amber-700/60 transition-colors ${
                  SPEAKERS.length === 1
                    ? 'grid grid-cols-1 md:grid-cols-12'
                    : 'flex flex-col justify-between'
                }`}
              >
                <div className={SPEAKERS.length === 1 ? 'md:col-span-4 bg-stone-800 relative overflow-hidden aspect-square md:aspect-auto' : 'aspect-square bg-stone-800 relative overflow-hidden'}>
                  {failedImages[speaker.id] ? (
                    <div className="w-full h-full min-h-[240px] flex flex-col items-center justify-center bg-gradient-to-br from-amber-950 via-stone-900 to-stone-950 text-amber-200 font-serif-academic font-bold text-2xl select-none">
                      <span>
                        {speaker.name.replace(/(Prof\.|Dr\.|Prof|Dr)/g, '').trim().split(' ').map((p) => p[0]).slice(0, 2).join('')}
                      </span>
                      <span className="text-[10px] tracking-widest uppercase font-sans text-amber-400/80 mt-1 font-semibold">
                        {speaker.country}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={speaker.image}
                      alt={speaker.name}
                      onError={() => setFailedImages((prev) => ({ ...prev, [speaker.id]: true }))}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div className="absolute top-3 left-3 bg-stone-900/85 backdrop-blur-xs text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 rounded text-amber-300">
                    {speaker.role}
                  </div>
                </div>

                <div className={SPEAKERS.length === 1 ? 'md:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-5' : 'p-4 flex-1 flex flex-col justify-between gap-4'}>
                  <div className="space-y-2.5">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-serif-academic font-bold text-white leading-tight">
                        {speaker.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-amber-300/90 font-medium mt-1">
                        {speaker.institution}
                      </p>
                      <p className="text-xs text-stone-400 mt-0.5">
                        {speaker.title}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-stone-800/80">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400/90 mb-1">
                        Keynote Lecture
                      </p>
                      <p className="text-sm text-stone-200 italic font-serif-academic leading-relaxed">
                        "{speaker.talkTitle}"
                      </p>
                    </div>

                    {SPEAKERS.length === 1 && (
                      <p className="text-xs text-stone-400 leading-relaxed line-clamp-3">
                        {speaker.bio}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <span className="text-xs text-stone-400">
                      Country: <strong className="text-stone-200">{speaker.country}</strong>
                    </span>
                    <button
                      onClick={() => onNavigate('speakers')}
                      className="px-4 py-2 text-xs font-semibold text-stone-950 bg-amber-400 hover:bg-amber-300 rounded transition-colors cursor-pointer inline-flex items-center gap-1.5"
                    >
                      <span>View Lecture Abstract</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Registration & Author Participation Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-amber-50 via-stone-50 to-white border border-stone-200 rounded-lg p-6 sm:p-10 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-bold text-amber-900 uppercase tracking-widest">
              Author & Delegate Registration
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-academic font-bold text-stone-900">
              Transparent, Tiered Registration for Global Participation
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Early bird discounts are active until <strong>January 25, 2027</strong>. Special packages are available for UG/PG students, PhD &amp; post-doc scholars, faculty members, and international virtual presenters.
            </p>
            <div className="flex flex-wrap items-center gap-4 text-xs text-stone-600 pt-2">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Includes Conference Kit & Digest
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Banquet & Cultural Evening Access
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Taylor &amp; Francis / Scopus Publication
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0 w-full sm:w-auto">
            <button
              onClick={onOpenRegisterModal}
              className="px-6 py-3 bg-amber-900 hover:bg-amber-950 text-white font-semibold text-xs rounded transition-colors text-center shadow-xs cursor-pointer"
            >
              Register for Conference
            </button>
            <button
              onClick={() => onNavigate('registration')}
              className="px-6 py-3 bg-white hover:bg-stone-50 border border-stone-300 text-stone-800 font-semibold text-xs rounded transition-colors text-center cursor-pointer"
            >
              View Full Registration Table
            </button>
          </div>
        </div>
      </section>

      {/* 8. Plan Travel & Tiruchirappalli Teaser */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-lg overflow-hidden border border-stone-200">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-10 bg-white flex flex-col justify-between">
              <div className="space-y-4">
                <p className="text-xs font-bold text-amber-800 uppercase tracking-widest">
                  Plan Your Travel
                </p>
                <h2 className="text-2xl sm:text-3xl font-serif-academic font-bold text-stone-900">
                  Discover Tiruchirappalli · The Ancient & Technological Heart of Tamil Nadu
                </h2>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  Conveniently reachable via Tiruchirappalli International Airport (TRZ) with direct flights to Southeast Asia and the Middle East, plus non-stop express rail links to Chennai and Bengaluru. Experience historic marvels like the Rockfort Temple and the 2,000-year-old Grand Anicut.
                </p>
              </div>

              <div className="pt-6 border-t border-stone-100 flex flex-wrap items-center gap-4 text-xs">
                <button
                  onClick={() => onNavigate('travel')}
                  className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5 text-amber-400" />
                  <span>Travel Logistics & Hotels</span>
                </button>
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded font-semibold transition-colors cursor-pointer"
                >
                  Reach Conference Secretariat
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[260px] lg:min-h-full">
              <img
                src={CONFERENCE_INFO.trichyLandmarkImage}
                alt="Tiruchirappalli Landmark - Historic Rockfort"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-4">
                <p className="text-xs text-white/90 font-serif-academic italic">
                  Historic Rockfort Temple & River Kaveri at dawn, Tiruchirappalli
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
