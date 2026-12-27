import React from 'react';
import { PageId } from './Navbar';
import { CONFERENCE_INFO } from '../data/conferenceData';
import conferenceLogo from '../assets/images/icamicst_emblem_logo_1790412988555.jpg';
import { Mail, Phone, MapPin, ExternalLink, ShieldCheck, Award } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenSubmitModal: () => void;
  onOpenRegisterModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenSubmitModal,
  onOpenRegisterModal,
}) => {
  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-800">
      {/* Upper Footer: Institutional Brand and Quick Action */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Col 1 & 2: Conference Overview */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-14 h-14 rounded-full bg-white p-1.5 shadow-lg shrink-0 flex items-center justify-center">
                <img
                  src={conferenceLogo}
                  alt="ICAMICST 2027 Logo"
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-cinzel text-2xl font-bold tracking-tight text-white block">
                  ICAMICST <span className="text-amber-400">2027</span>
                </span>
                <p className="text-xs text-stone-400 font-medium">
                  {CONFERENCE_INFO.fullTitle}
                </p>
              </div>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed max-w-md">
              A premier international forum bringing together world-class researchers, engineers, academic scholars, and industrial innovators to exchange breakthroughs in sustainable functional materials, neural intelligent architectures, and next-generation green systems.
            </p>

            <div className="pt-2 border-t border-stone-800 space-y-1.5 text-xs text-stone-400">
              <p className="font-medium text-stone-300">Organized Jointly By Departments of:</p>
              <p className="text-stone-300/90 leading-relaxed">
                Electronics and Communication Engineering, Computer Science Engineering, Information Technology, Artificial Intelligence and Data Structures, Artificial Intelligence and Machine Learning, and Mathematics
              </p>
              <p className="text-stone-400 font-medium">{CONFERENCE_INFO.hostInstitution}</p>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs text-stone-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Peer Reviewed by Expert Referees · Taylor &amp; Francis Group Proceedings (Indexed in Scopus)</span>
            </div>
          </div>

          {/* Col 3: Conference Navigation */}
          <div>
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4 border-b border-stone-800 pb-1.5">
              Conference
            </h3>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  About the Conference
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  Important Deadlines
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('speakers')}
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  Keynote & Plenary Speakers
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('committees')}
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  Organizing Committees
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('advisory')}
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  International Advisory Board
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: For Authors & Participants */}
          <div>
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4 border-b border-stone-800 pb-1.5">
              For Authors & Attendees
            </h3>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <button
                  onClick={() => onNavigate('tracks')}
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  Call for Papers &amp; 5 Tracks
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('authors')}
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  Author Guidelines & Templates
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenSubmitModal}
                  className="hover:text-amber-300 transition-colors text-left font-medium text-amber-200"
                >
                  Paper Submission Portal
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('registration')}
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  Registration Fees & Categories
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('program')}
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  Program Schedule (Day 1 & 2)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('travel')}
                  className="hover:text-amber-300 transition-colors text-left"
                >
                  Plan Travel & Campus Venue
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Contact Secretariat */}
          <div>
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider mb-4 border-b border-stone-800 pb-1.5">
              Conference Secretariat
            </h3>
            <div className="space-y-3 text-xs text-stone-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  SRM TRP Engineering College Campus, NH-45, Irungalur, Tiruchirappalli, Tamil Nadu, India - 621105
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <a
                  href={`mailto:${CONFERENCE_INFO.contactEmail}`}
                  className="hover:text-amber-300 transition-colors truncate"
                >
                  {CONFERENCE_INFO.contactEmail}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{CONFERENCE_INFO.convenorPhone1}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span>{CONFERENCE_INFO.convenorPhone2}</span>
              </div>

              <div className="pt-3">
                <button
                  onClick={onOpenRegisterModal}
                  className="w-full py-2 px-3 text-xs font-semibold text-stone-900 bg-amber-400 hover:bg-amber-300 rounded text-center transition-colors"
                >
                  Register as Delegate
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Footer: Copyright & Compliance */}
        <div className="mt-12 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© 2027 ICAMICST. All academic rights reserved.</p>
          <div className="flex items-center gap-4 text-stone-400">
            <span>Peer Review Policy</span>
            <span aria-hidden="true">·</span>
            <span>Publication Ethics</span>
            <span aria-hidden="true">·</span>
            <button
              onClick={() => onNavigate('contact')}
              className="hover:text-stone-300 transition-colors"
            >
              Reach Us
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
