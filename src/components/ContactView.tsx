import React, { useState } from 'react';
import { CONFERENCE_INFO } from '../data/conferenceData';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, Clock, Globe } from 'lucide-react';

export const ContactView: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Paper Submission Query');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-16">
      {/* Header */}
      <div className="border-b border-stone-200 pb-8">
        <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-2">
          Conference Secretariat & Convenors
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif-academic font-bold text-stone-900 leading-tight">
          Reach Us
        </h1>
        <p className="text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
          Have queries regarding manuscript submissions, track scope, registration procedures, or international travel arrangements? The organizing team is here to assist you.
        </p>
      </div>

      {/* 1. Convenors & Co-Convenors Contact Cards */}
      <section className="space-y-6">
        <h2 className="text-xl font-serif-academic font-bold text-stone-900 border-b border-stone-200 pb-2">
          Convenors & Co-Convenors Direct Contacts
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Convenor 1 */}
          <div className="p-5 bg-white border border-stone-200 rounded-lg space-y-3 shadow-xs">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 bg-amber-50 px-2 py-0.5 rounded">
                Conference Convenor
              </span>
              <h3 className="text-sm font-bold text-stone-900 mt-2">
                Dr. G. Senthil Kumar
              </h3>
              <p className="text-xs text-stone-500">Associate Professor</p>
              <p className="text-xs text-stone-600">Dept. of Computer Science & Engineering</p>
            </div>
            <div className="pt-2 border-t border-stone-100 space-y-1 text-xs text-stone-600">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                <span className="font-tabular">{CONFERENCE_INFO.convenorPhone1}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                <a href="mailto:convenor.cse@institute.ac.in" className="hover:text-amber-900 truncate">
                  convenor.cse@institute.ac.in
                </a>
              </div>
            </div>
          </div>

          {/* Convenor 2 */}
          <div className="p-5 bg-white border border-stone-200 rounded-lg space-y-3 shadow-xs">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900 bg-amber-50 px-2 py-0.5 rounded">
                Conference Convenor
              </span>
              <h3 className="text-sm font-bold text-stone-900 mt-2">
                Dr. N. Karpagam
              </h3>
              <p className="text-xs text-stone-500">Associate Professor</p>
              <p className="text-xs text-stone-600">Dept. of Metallurgical & Materials Engg.</p>
            </div>
            <div className="pt-2 border-t border-stone-100 space-y-1 text-xs text-stone-600">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                <span className="font-tabular">{CONFERENCE_INFO.convenorPhone2}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                <a href="mailto:convenor.mme@institute.ac.in" className="hover:text-amber-900 truncate">
                  convenor.mme@institute.ac.in
                </a>
              </div>
            </div>
          </div>

          {/* Co-Convenor 1 */}
          <div className="p-5 bg-white border border-stone-200 rounded-lg space-y-3 shadow-xs">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-stone-600 bg-stone-100 px-2 py-0.5 rounded">
                Co-Convenor
              </span>
              <h3 className="text-sm font-bold text-stone-900 mt-2">
                Dr. A. Dinesh Babu
              </h3>
              <p className="text-xs text-stone-500">Assistant Professor (Sr. Grade)</p>
              <p className="text-xs text-stone-600">Dept. of Computer Science & Engineering</p>
            </div>
            <div className="pt-2 border-t border-stone-100 space-y-1 text-xs text-stone-600">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                <span className="font-tabular">+91 94420 31145</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                <a href="mailto:coconvenor.cse@institute.ac.in" className="hover:text-amber-900 truncate">
                  coconvenor.cse@institute.ac.in
                </a>
              </div>
            </div>
          </div>

          {/* Co-Convenor 2 */}
          <div className="p-5 bg-white border border-stone-200 rounded-lg space-y-3 shadow-xs">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-stone-600 bg-stone-100 px-2 py-0.5 rounded">
                Co-Convenor
              </span>
              <h3 className="text-sm font-bold text-stone-900 mt-2">
                Dr. M. Kavitha
              </h3>
              <p className="text-xs text-stone-500">Assistant Professor (Sr. Grade)</p>
              <p className="text-xs text-stone-600">Dept. of Electronics & Communication</p>
            </div>
            <div className="pt-2 border-t border-stone-100 space-y-1 text-xs text-stone-600">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                <span className="font-tabular">+91 97890 22481</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                <a href="mailto:coconvenor.ece@institute.ac.in" className="hover:text-amber-900 truncate">
                  coconvenor.ece@institute.ac.in
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Inquiry Form & Institutional Office Address */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-lg p-6 sm:p-8 space-y-4 shadow-xs">
          <div className="space-y-1 border-b border-stone-100 pb-3">
            <h3 className="text-lg font-serif-academic font-bold text-stone-900">
              Send an Official Inquiry
            </h3>
            <p className="text-xs text-stone-500">
              The conference desk typically responds within 24–48 business hours.
            </p>
          </div>

          {submitted ? (
            <div className="p-6 bg-emerald-50 border border-emerald-300 rounded-lg text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-700 mx-auto" />
              <h4 className="text-base font-bold text-stone-900">
                Inquiry Transmitted Successfully
              </h4>
              <p className="text-xs text-stone-600 max-w-md mx-auto">
                Thank you, <strong>{name}</strong>. A conference coordinator has received your message regarding "{subject}" and will respond to <strong>{email}</strong> shortly.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setMessage('');
                }}
                className="mt-2 px-4 py-1.5 bg-stone-900 text-white rounded text-xs font-semibold cursor-pointer"
              >
                Send Another Query
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Your Full Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Prof. / Dr. / Scholar Name"
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded text-xs focus:ring-2 focus:ring-amber-800 focus:bg-white text-stone-900"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-800 mb-1">Your Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. researcher@university.edu"
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded text-xs focus:ring-2 focus:ring-amber-800 focus:bg-white text-stone-900"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-800 mb-1">Inquiry Topic *</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded text-xs text-stone-900"
                >
                  <option value="Paper Submission & CMT Assistance">Paper Submission & CMT Assistance</option>
                  <option value="Author Registration & Fee Verification">Author Registration & Fee Verification</option>
                  <option value="Visa Support Letter for Foreign Delegates">Visa Support Letter for Foreign Delegates</option>
                  <option value="Accommodation & Campus Guest House">Accommodation & Campus Guest House</option>
                  <option value="Sponsorship & Industrial Exhibition">Sponsorship & Industrial Exhibition</option>
                  <option value="General Query">General Query</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-stone-800 mb-1">Your Message or Detailed Question *</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Please specify your Paper ID (if already submitted), track number, or specific question..."
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded text-xs focus:ring-2 focus:ring-amber-800 focus:bg-white text-stone-900"
                />
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-amber-900 hover:bg-amber-950 text-white font-semibold rounded text-xs transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Transmit Query</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Institution Address & Official Secretariat */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-stone-50 border border-stone-200 rounded-lg p-6 space-y-4">
            <h3 className="text-base font-bold text-stone-900 border-b border-stone-200 pb-2">
              Conference Secretariat Address
            </h3>

            <div className="space-y-3 text-xs text-stone-700">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-stone-900">{CONFERENCE_INFO.hostInstitution}</p>
                  <p className="text-stone-600 mt-0.5">NH-45, Irungalur, Mannachanallur Taluk, Tiruchirappalli, Tamil Nadu, India - 621105</p>
                  <p className="text-stone-500 text-[11px] mt-0.5">(Specific campus hall to be announced soon)</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-800 shrink-0" />
                <div>
                  <p className="font-semibold text-stone-900">Official Correspondence:</p>
                  <a href={`mailto:${CONFERENCE_INFO.contactEmail}`} className="text-amber-800 hover:underline">
                    {CONFERENCE_INFO.contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-amber-800 shrink-0" />
                <div>
                  <p className="font-semibold text-stone-900">Office Working Hours:</p>
                  <p className="text-stone-600">Monday – Saturday: 08:30 to 17:00 IST</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Map Visualizer */}
          <div className="bg-white border border-stone-200 rounded-lg p-5 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900">
                Campus Location & Coordinates
              </h4>
              <span className="text-[11px] font-tabular text-stone-500">10.9575° N, 78.7402° E</span>
            </div>

            {/* Stylized Map View Box */}
            <div className="relative rounded-lg overflow-hidden bg-stone-100 border border-stone-200 p-6 text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-stone-900">SRM TRP Engineering College Campus</p>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  NH-45 (Tiruchirappalli - Chennai Highway), Irungalur, Tiruchirappalli
                </p>
              </div>

              <a
                href="https://maps.google.com/?q=SRM+TRP+Engineering+College+Irungalur+Tiruchirappalli"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded text-xs font-semibold transition-colors"
              >
                <span>Open in Google Maps</span>
                <Globe className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
