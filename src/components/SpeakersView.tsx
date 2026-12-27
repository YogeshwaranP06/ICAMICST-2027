import React, { useState } from 'react';
import { SPEAKERS, Speaker } from '../data/conferenceData';
import { X, ArrowRight } from 'lucide-react';

export const SpeakersView: React.FC = () => {
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-12">
      {/* Header */}
      <div className="border-b border-stone-200 pb-8">
        <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-2">
          Academic Keynote Lecture
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif-academic font-bold text-stone-900 leading-tight">
          Distinguished Keynote Speaker
        </h1>
        <p className="text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
          ICAMICST 2027 welcomes distinguished international research leadership delivering keynote insights on Artificial Intelligence, Internet of Things, and Cyber-Physical Systems for sustainable smart environments.
        </p>
      </div>

      {/* Speakers Grid */}
      <div className={SPEAKERS.length === 1 ? 'max-w-4xl' : 'grid grid-cols-1 md:grid-cols-2 gap-8'}>
        {SPEAKERS.map((speaker) => (
          <div
            key={speaker.id}
            className="bg-white border border-stone-200 rounded-lg overflow-hidden flex flex-col justify-between hover:border-amber-400 hover:shadow-xs transition-all"
          >
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 p-6 sm:p-8">
                {/* Speaker Portrait */}
                <div className="sm:col-span-4 relative">
                  <div className="aspect-square rounded-lg overflow-hidden bg-stone-100 border border-stone-200">
                    {failedImages[speaker.id] ? (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-amber-950 via-stone-900 to-stone-950 text-amber-200 font-serif-academic font-bold text-2xl select-none">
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
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    )}
                  </div>
                  <span className="mt-2.5 inline-block text-[11px] font-bold text-amber-900 bg-amber-50 px-2.5 py-0.5 rounded">
                    {speaker.role}
                  </span>
                </div>

                {/* Speaker Info */}
                <div className="sm:col-span-8 space-y-3">
                  <div className="space-y-1">
                    <h2 className="text-xl sm:text-2xl font-serif-academic font-bold text-stone-900 leading-tight">
                      {speaker.name}
                    </h2>
                    <p className="text-xs sm:text-sm font-semibold text-amber-800">
                      {speaker.institution}
                    </p>
                    <p className="text-xs text-stone-500">
                      {speaker.title}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-stone-100">
                    <p className="text-xs font-bold text-stone-800 uppercase tracking-wider mb-1">
                      Keynote Lecture:
                    </p>
                    <p className="text-sm text-stone-700 italic font-serif-academic leading-relaxed">
                      "{speaker.talkTitle}"
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed pt-1">
                    {speaker.bio}
                  </p>
                </div>
              </div>
            </div>

            {/* Card Action */}
            <div className="bg-stone-50 px-6 sm:px-8 py-3.5 border-t border-stone-100 flex items-center justify-between text-xs">
              <span className="text-stone-500 font-medium">Country: {speaker.country}</span>
              <button
                onClick={() => setSelectedSpeaker(speaker)}
                className="text-amber-800 hover:text-amber-950 font-bold flex items-center gap-1 cursor-pointer"
              >
                <span>Read Full Lecture Abstract &amp; Bio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Abstract Modal */}
      {selectedSpeaker && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl border border-stone-200 w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="bg-stone-900 text-white p-6 flex items-start justify-between">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                  {selectedSpeaker.role} · ICAMICST 2027
                </span>
                <h3 className="text-xl font-serif-academic font-bold text-white mt-1">
                  {selectedSpeaker.name}
                </h3>
                <p className="text-xs text-stone-300">
                  {selectedSpeaker.institution}
                </p>
              </div>
              <button
                onClick={() => setSelectedSpeaker(null)}
                className="text-stone-400 hover:text-white p-1 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto text-xs text-stone-700 leading-relaxed">
              <div className="space-y-2 bg-amber-50/70 border border-amber-200 rounded p-4">
                <h4 className="font-bold text-amber-950 text-xs uppercase tracking-wider">
                  Keynote Address Title:
                </h4>
                <p className="text-sm font-serif-academic italic text-stone-900">
                  "{selectedSpeaker.talkTitle}"
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-stone-900 uppercase tracking-wider">
                  Abstract of the Lecture:
                </h4>
                <p className="text-stone-700 leading-relaxed text-xs sm:text-sm">
                  {selectedSpeaker.abstract}
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-stone-200">
                <h4 className="font-bold text-stone-900 uppercase tracking-wider">
                  Biographical Profile:
                </h4>
                <p className="text-stone-600 leading-relaxed text-xs">
                  {selectedSpeaker.bio}
                </p>
              </div>
            </div>

            <div className="bg-stone-50 px-6 py-3 border-t border-stone-200 flex justify-end">
              <button
                onClick={() => setSelectedSpeaker(null)}
                className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold rounded cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
