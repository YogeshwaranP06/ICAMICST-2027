import React from 'react';
import { COMMITTEES } from '../data/conferenceData';
import { Users, Award, Shield, Mail, Phone } from 'lucide-react';

export const CommitteesView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-16">
      {/* Header */}
      <div className="border-b border-stone-200 pb-8">
        <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-2">
          Conference Leadership & Governance
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif-academic font-bold text-stone-900 leading-tight">
          Organizing Committees
        </h1>
        <p className="text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
          The distinguished academic leaders, department chairs, convenors, and executive coordinators orchestrating ICAMICST 2027.
        </p>
      </div>

      {/* Committees Grouped by Role */}
      <div className="space-y-12">
        {COMMITTEES.map((group, idx) => (
          <section key={idx} className="space-y-4">
            <div className="flex items-center gap-3 border-b border-stone-200 pb-2">
              <span className="w-2 h-2 rounded-full bg-amber-800" />
              <h2 className="text-xl font-serif-academic font-bold text-stone-900">
                {group.role}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {group.members.map((member, mIdx) => (
                <div
                  key={mIdx}
                  className="p-5 bg-white border border-stone-200 rounded-lg hover:border-amber-400 transition-colors space-y-2 flex flex-col justify-between"
                >
                  <div className="space-y-1">
                    <h3 className="text-sm font-bold text-stone-900">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-amber-800">
                      {member.designation}
                    </p>
                    {member.department && (
                      <p className="text-xs text-stone-500">
                        {member.department}
                      </p>
                    )}
                    {member.institution && (
                      <p className="text-xs text-stone-400 font-medium">
                        {member.institution}
                      </p>
                    )}
                  </div>

                  {(member.phone || member.email) && (
                    <div className="pt-3 border-t border-stone-100 space-y-1 text-[11px] text-stone-500">
                      {member.phone && (
                        <div className="flex items-center gap-1.5">
                          <Phone className="w-3 h-3 text-stone-400" />
                          <span>{member.phone}</span>
                        </div>
                      )}
                      {member.email && (
                        <div className="flex items-center gap-1.5">
                          <Mail className="w-3 h-3 text-stone-400" />
                          <a href={`mailto:${member.email}`} className="text-amber-800 hover:underline truncate">
                            {member.email}
                          </a>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
