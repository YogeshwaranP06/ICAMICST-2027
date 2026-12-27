import React, { useState } from 'react';
import { TRACKS } from '../data/conferenceData';
import { Search, Layers, FileUp, CheckCircle2, ChevronRight, Filter } from 'lucide-react';

interface TracksViewProps {
  onOpenSubmitModal: (trackNumber?: number) => void;
  onNavigateToAuthors: () => void;
}

export const TracksView: React.FC<TracksViewProps> = ({
  onOpenSubmitModal,
  onNavigateToAuthors,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(TRACKS.map((t) => t.category)))];

  const filteredTracks = TRACKS.filter((track) => {
    const matchesSearch =
      track.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      track.topics.some((topic) => topic.toLowerCase().includes(searchQuery.toLowerCase())) ||
      track.leadChair.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || track.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-12">
      {/* Header */}
      <div className="border-b border-stone-200 pb-8">
        <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-2">
          Call for Papers · ICAMICST 2027
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif-academic font-bold text-stone-900 leading-tight">
          Conference Tracks & Scope of Topics
        </h1>
        <p className="text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
          We invite original, unpublished research manuscripts across 5 specialized technical tracks encompassing 50 core research areas. All submissions undergo double-blind peer review, and accepted papers will be published in Taylor &amp; Francis indexed in Scopus (Conference Proceedings Series on Intelligent Systems, Data Engineering, and Optimization).
        </p>

        {/* Quick Author Action Links */}
        <div className="flex flex-wrap items-center gap-3 pt-4">
          <button
            onClick={() => onOpenSubmitModal()}
            className="px-4 py-2 bg-amber-900 hover:bg-amber-950 text-white font-semibold text-xs rounded transition-colors flex items-center gap-2 cursor-pointer shadow-xs"
          >
            <FileUp className="w-3.5 h-3.5" />
            <span>Submit Full Paper</span>
          </button>
          <button
            onClick={onNavigateToAuthors}
            className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold text-xs rounded border border-stone-300 transition-colors cursor-pointer"
          >
            Review Author Guidelines & Templates
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 bg-white border border-stone-200 rounded-lg shadow-xs">
        {/* Category Filter Pills (Functional Buttons) */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          <span className="text-xs font-bold text-stone-400 uppercase tracking-wider mr-1 hidden sm:inline">
            Track Filter:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-stone-900 text-white shadow-xs font-semibold'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px] lg:min-w-[280px]">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topic, keyword, or track..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-stone-50 border border-stone-200 rounded focus:outline-none focus:ring-2 focus:ring-amber-800 focus:bg-white text-stone-900 placeholder:text-stone-400"
          />
        </div>
      </div>

      {/* Tracks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredTracks.map((track) => {
          return (
            <div
              key={track.id}
              className={`bg-white border border-stone-200 rounded-lg p-6 hover:border-amber-400 hover:shadow-xs transition-all flex flex-col justify-between ${
                filteredTracks.length === 5 && track.number === 5 ? 'lg:col-span-2' : ''
              }`}
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between text-xs mb-3 border-b border-stone-100 pb-2.5">
                  <span className="font-tabular font-bold text-amber-900 bg-amber-50 px-2.5 py-0.5 rounded">
                    Track {track.number}
                  </span>
                  <span className="text-stone-500 font-medium">{track.category}</span>
                </div>

                <h2 className="text-lg sm:text-xl font-serif-academic font-bold text-stone-900 leading-snug mb-4">
                  Track {track.number}: {track.title}
                </h2>

                <p className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2.5">
                  Sub-Topics &amp; Research Scope:
                </p>

                <ol
                  className={`grid grid-cols-1 ${
                    filteredTracks.length === 5 && track.number === 5 ? 'md:grid-cols-2 gap-x-8 gap-y-2' : 'gap-y-2'
                  } text-xs text-stone-700 mb-6`}
                >
                  {track.topics.map((topic, i) => {
                    const topicNumber = i + 1;
                    return (
                      <li key={i} className="flex items-start gap-2.5 py-0.5">
                        <span className="font-tabular font-bold text-amber-800 shrink-0 min-w-[22px]">
                          {topicNumber}.
                        </span>
                        <span className="leading-relaxed">{topic}</span>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div className="pt-4 border-t border-stone-100 flex items-center justify-between gap-3 text-xs">
                <div>
                  <p className="text-[11px] text-stone-400">Track Lead Chair</p>
                  <p className="font-semibold text-stone-800">{track.leadChair}</p>
                </div>

                <button
                  onClick={() => onOpenSubmitModal(track.number)}
                  className="px-3.5 py-1.5 text-xs font-semibold text-stone-900 bg-amber-100 hover:bg-amber-200 rounded transition-colors flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <span>Submit to Track {track.number}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredTracks.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg border border-stone-200 p-8">
          <p className="text-sm font-semibold text-stone-800">No tracks found matching your query.</p>
          <p className="text-xs text-stone-500 mt-1">Try resetting the category filter or searching with different keywords.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="mt-4 px-4 py-1.5 text-xs font-semibold text-stone-900 bg-stone-100 hover:bg-stone-200 rounded cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Track Submission Footnote */}
      <div className="p-4 bg-stone-100 border border-stone-200 rounded-lg text-xs text-stone-600 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
          <span>Interdisciplinary manuscripts spanning multiple tracks may be routed to joint session chairs during review.</span>
        </div>
        <button
          onClick={() => onOpenSubmitModal()}
          className="text-amber-800 font-bold hover:underline shrink-0 cursor-pointer"
        >
          Open Submission Portal →
        </button>
      </div>
    </div>
  );
};
