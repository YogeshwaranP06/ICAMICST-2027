import React from 'react';
import { Calendar, Clock, MapPin, Layers, Video, Award, CheckCircle2, AlertCircle } from 'lucide-react';
import { CONFERENCE_INFO } from '../data/conferenceData';
import { CalendarButton } from './CalendarButton';

export const ProgramView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-10">
      {/* Header */}
      <div className="border-b border-stone-200 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-2">
            Conference Agenda & Timetable
          </p>
          <h1 className="text-3xl sm:text-4xl font-serif-academic font-bold text-stone-900 leading-tight">
            Program Schedule
          </h1>
          <p className="text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
            Technical presentations, keynote addresses, and valedictory awards across all 5 multidisciplinary tracks.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-50 border border-amber-300 text-amber-900 text-xs font-semibold rounded-lg shadow-2xs">
          <Clock className="w-4 h-4 text-amber-800 shrink-0" />
          <span>Status: To Be Updated After Confirmation</span>
        </div>
      </div>

      {/* Main Notice Banner: To Be Updated */}
      <div className="bg-stone-100 border border-stone-200 border-l-4 border-l-amber-800 rounded-lg p-6 sm:p-8">
        <div className="max-w-3xl space-y-4">
          <p className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 uppercase tracking-widest">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Session Schedule Status</span>
          </p>

          <h2 className="text-xl sm:text-2xl font-serif-academic font-bold text-stone-900">
            Technical Session Schedule · To Be Updated
          </h2>

          <p className="text-sm text-stone-700 leading-relaxed">
            The detailed session schedule, including individual oral presentation slots, session chairs, track groupings, and keynote timings, is currently being finalized. The complete timetable will be uploaded and published here after paper reviews and author confirmations are completed.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-medium text-stone-700">
            <div className="flex items-center gap-1.5 bg-white border border-stone-200 px-3 py-1.5 rounded-md">
              <Calendar className="w-3.5 h-3.5 text-amber-800" />
              <span>Conference Dates: <strong>April 5–6, 2027</strong></span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-stone-200 px-3 py-1.5 rounded-md">
              <Video className="w-3.5 h-3.5 text-amber-800" />
              <span>Mode: <strong>Hybrid (In-Person & Online)</strong></span>
            </div>
            <CalendarButton />
          </div>
        </div>
      </div>

      {/* Program Framework & Confirmation Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 bg-white border border-stone-200 rounded-xl space-y-3 shadow-2xs">
          <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center text-amber-800">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-stone-900">1. Review & Notification</h3>
          <p className="text-xs text-stone-600 leading-relaxed">
            All submitted manuscripts undergo double-blind peer review. Authors of accepted papers will receive formal confirmation and registration guidance.
          </p>
        </div>

        <div className="p-6 bg-white border border-stone-200 rounded-xl space-y-3 shadow-2xs">
          <div className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-blue-800">
            <Layers className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-stone-900">2. Track Allotment</h3>
          <p className="text-xs text-stone-600 leading-relaxed">
            Accepted papers will be assigned to parallel oral sessions across the 5 conference tracks with session chairs and expert panelists.
          </p>
        </div>

        <div className="p-6 bg-white border border-stone-200 rounded-xl space-y-3 shadow-2xs">
          <div className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-800">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-stone-900">3. Final Program Release</h3>
          <p className="text-xs text-stone-600 leading-relaxed">
            The detailed schedule booklet, track-wise paper presentation codes, and virtual meeting links will be published here for download.
          </p>
        </div>
      </div>

      {/* Venue & Hall Information: To Be Updated */}
      <div className="bg-stone-50 border border-stone-200 rounded-xl p-6 sm:p-7 space-y-3">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-amber-800 shrink-0" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-stone-900">
            Venue & Presentation Halls · To Be Updated Soon
          </h3>
        </div>
        <p className="text-xs text-stone-600 leading-relaxed">
          The specific auditorium, presentation halls, and session room allocations on the SRM TRP Engineering College campus are currently being finalized. The exact venue and hall designations will be officially announced and updated on this portal prior to the conference dates.
        </p>
      </div>

      {/* Note for Authors */}
      <div className="p-4 bg-white border border-stone-200 rounded-lg flex items-start gap-3 text-xs text-stone-600">
        <Clock className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Note for Registered Authors:</strong> You will be notified via email regarding your assigned date, timeslot, session chair details, and presentation instructions prior to the conference dates.
        </p>
      </div>
    </div>
  );
};
