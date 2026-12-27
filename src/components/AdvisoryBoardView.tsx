import React, { useState } from 'react';
import { ADVISORY_BOARD, AdvisoryMember } from '../data/conferenceData';
import { Globe2, Search, Building2, BookOpen } from 'lucide-react';

export const AdvisoryBoardView: React.FC = () => {
  const [boardType, setBoardType] = useState<'international' | 'national' | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMembers = ADVISORY_BOARD.filter((member) => {
    const matchesType = boardType === 'all' || member.type === boardType;
    const matchesSearch =
      member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.institution.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.domain.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-12">
      {/* Header */}
      <div className="border-b border-stone-200 pb-8">
        <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-2">
          Global Academic Mentorship
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif-academic font-bold text-stone-900 leading-tight">
          Advisory Board
        </h1>
        <p className="text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
          Eminent professors, research fellows, and scientific directors from premier global universities and research institutes providing strategic guidance, track oversight, and academic rigor for ICAMICST 2027.
        </p>
      </div>

      {/* Modern Filter Switch and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 bg-white border border-stone-200 rounded-lg shadow-xs">
        {/* International / National Tab Switch */}
        <div className="flex items-center gap-1.5 p-1 bg-stone-100 rounded-md">
          <button
            onClick={() => setBoardType('all')}
            className={`px-3 py-1.5 text-xs font-bold rounded transition-colors cursor-pointer ${
              boardType === 'all'
                ? 'bg-amber-900 text-white shadow-xs'
                : 'text-stone-700 hover:text-stone-900'
            }`}
          >
            All Members ({ADVISORY_BOARD.length})
          </button>
          <button
            onClick={() => setBoardType('international')}
            className={`px-3 py-1.5 text-xs font-bold rounded transition-colors cursor-pointer ${
              boardType === 'international'
                ? 'bg-amber-900 text-white shadow-xs'
                : 'text-stone-700 hover:text-stone-900'
            }`}
          >
            International ({ADVISORY_BOARD.filter((m) => m.type === 'international').length})
          </button>
          <button
            onClick={() => setBoardType('national')}
            className={`px-3 py-1.5 text-xs font-bold rounded transition-colors cursor-pointer ${
              boardType === 'national'
                ? 'bg-amber-900 text-white shadow-xs'
                : 'text-stone-700 hover:text-stone-900'
            }`}
          >
            National ({ADVISORY_BOARD.filter((m) => m.type === 'national').length})
          </button>
        </div>

        {/* Search */}
        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search advisor by name, country, or university..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-stone-50 border border-stone-200 rounded focus:ring-2 focus:ring-amber-800 focus:bg-white text-stone-900"
          />
        </div>
      </div>

      {/* Modern Cards Grid (Replacing old plain tables) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMembers.map((member) => (
          <div
            key={member.id}
            className="p-6 bg-white border border-stone-200 rounded-lg hover:border-amber-400 hover:shadow-xs transition-all flex flex-col justify-between"
          >
            <div>
              {/* Top Row: Flag & Category */}
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="text-base" title={member.country}>
                  {member.countryFlag} <span className="text-xs text-stone-600 font-medium ml-1">{member.country}</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                  {member.type}
                </span>
              </div>

              {/* Scholar Name */}
              <h2 className="text-base font-serif-academic font-bold text-stone-900 leading-snug">
                {member.name}
              </h2>

              {/* Designation */}
              <p className="text-xs text-amber-800 font-medium mt-1">
                {member.designation}
              </p>

              {/* Institution */}
              <div className="flex items-start gap-1.5 text-xs text-stone-600 mt-2">
                <Building2 className="w-3.5 h-3.5 text-stone-400 shrink-0 mt-0.5" />
                <span className="font-medium text-stone-800">{member.institution}</span>
              </div>
            </div>

            {/* Research Domain */}
            <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
              <span className="truncate">Area: <strong>{member.domain}</strong></span>
            </div>
          </div>
        ))}
      </div>

      {filteredMembers.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg border border-stone-200 p-8">
          <p className="text-sm font-semibold text-stone-800">No board members match your search.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setBoardType('all');
            }}
            className="mt-3 px-3 py-1.5 text-xs bg-stone-100 hover:bg-stone-200 text-stone-800 rounded font-semibold"
          >
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};
