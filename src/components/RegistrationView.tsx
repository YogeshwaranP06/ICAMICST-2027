import React, { useState } from 'react';
import { REGISTRATION_FEES, FeeCategory, CONFERENCE_INFO } from '../data/conferenceData';
import { CheckCircle2, CreditCard, FileCheck, ShieldCheck, ArrowRight, HelpCircle } from 'lucide-react';

interface RegistrationViewProps {
  onOpenRegisterModal: (category?: string) => void;
}

export const RegistrationView: React.FC<RegistrationViewProps> = ({ onOpenRegisterModal }) => {
  const [selectedCurrency, setSelectedCurrency] = useState<'INR' | 'USD'>('INR');

  const currentFees = REGISTRATION_FEES.filter(
    (fee) => (selectedCurrency === 'INR' ? fee.participantType === 'Indian' : fee.participantType === 'International')
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-16">
      {/* Header */}
      <div className="border-b border-stone-200 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-2">
            Delegate & Author Participation
          </p>
          <h1 className="text-3xl sm:text-4xl font-serif-academic font-bold text-stone-900 leading-tight">
            Registration & Fee Structure
          </h1>
          <p className="text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
            At least one author of each accepted paper must register at the applicable author rate by <strong>February 15, 2027</strong> for the manuscript to be included in the official Taylor &amp; Francis Scopus-indexed conference proceedings.
          </p>
        </div>

        <button
          onClick={() => onOpenRegisterModal()}
          className="px-5 py-2.5 bg-amber-900 hover:bg-amber-950 text-white font-semibold text-xs rounded transition-colors flex items-center gap-2 cursor-pointer shadow-xs shrink-0 self-start md:self-auto"
        >
          <CreditCard className="w-4 h-4 text-amber-300" />
          <span>Register for Conference</span>
        </button>
      </div>

      {/* 1. Fee Structure Table */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-stone-900">
              Registration Fee Categories
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Select your currency view to display Indian or International participant pricing.
            </p>
          </div>

          {/* Currency Toggle */}
          <div className="flex items-center gap-2 p-1 bg-stone-100 rounded-lg border border-stone-200 self-start sm:self-auto">
            <button
              onClick={() => setSelectedCurrency('INR')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                selectedCurrency === 'INR'
                  ? 'bg-amber-900 text-white shadow-xs'
                  : 'text-stone-700 hover:text-stone-950'
              }`}
            >
              Indian Delegates (INR ₹)
            </button>
            <button
              onClick={() => setSelectedCurrency('USD')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                selectedCurrency === 'USD'
                  ? 'bg-amber-900 text-white shadow-xs'
                  : 'text-stone-700 hover:text-stone-950'
              }`}
            >
              International Delegates (USD $)
            </button>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto border border-stone-200 rounded-lg bg-white shadow-2xs">
          <table className="w-full text-left text-xs text-stone-700">
            <thead>
              <tr className="bg-stone-900 text-white font-semibold border-b border-stone-800">
                <th className="p-3.5 pl-4">Participant Category</th>
                <th className="p-3.5 font-tabular">Early Bird (By Jan 25, 2027)</th>
                <th className="p-3.5 font-tabular">Regular (By Feb 15, 2027)</th>
                <th className="p-3.5 font-tabular">On-Spot (Feb 18, 2027)</th>
                <th className="p-3.5 pr-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200">
              {currentFees.map((fee, index) => (
                <tr
                  key={index}
                  className={`hover:bg-amber-50/40 transition-colors ${
                    index % 2 === 0 ? 'bg-white' : 'bg-stone-50/50'
                  }`}
                >
                  <td className="p-3.5 pl-4 font-semibold text-stone-900">
                    <div>{fee.category}</div>
                    <div className="text-[11px] font-normal text-stone-500 mt-0.5">
                      {fee.description}
                    </div>
                  </td>
                  <td className="p-3.5 font-tabular font-bold text-amber-900">
                    {fee.earlyBird}
                  </td>
                  <td className="p-3.5 font-tabular font-medium text-stone-800">
                    {fee.regular}
                  </td>
                  <td className="p-3.5 font-tabular text-stone-500">
                    {fee.spot}
                  </td>
                  <td className="p-3.5 pr-4 text-right">
                    <button
                      onClick={() => onOpenRegisterModal(fee.category)}
                      className="px-3 py-1.5 bg-stone-100 hover:bg-stone-200 text-stone-800 font-semibold rounded text-[11px] transition-colors cursor-pointer"
                    >
                      Select
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. Registration Guidelines & Inclusions */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Registration Guidelines */}
        <div className="bg-stone-50 border border-stone-200 rounded-xl p-6 sm:p-7 space-y-4">
          <h3 className="text-base font-bold text-stone-900 border-b border-stone-200 pb-2 flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-amber-800" />
            <span>Registration Guidelines</span>
          </h3>
          <ul className="space-y-3 text-xs text-stone-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>For each accepted paper, at least one of the authors must register for the conference under the applicable <strong>Author Category</strong>.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>Registration in the applicable Author Category allows the accepted paper to be presented at the conference.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>Registration of an accepted paper is mandatory for its inclusion in the official Taylor &amp; Francis Scopus-indexed proceedings.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>Co-authors wishing to attend the conference may register separately under the <strong>Attendee / Non-Author Listener Category</strong>.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>Authors are required to complete registration within the specified deadline to guarantee presentation scheduling and publication.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>Standard paper length is 6 to 8 pages. Maximum up to 2 additional pages permitted with applicable nominal page charges (₹1,000 / $25 per page).</span>
            </li>
          </ul>
        </div>

        {/* Registration Entitlements & Inclusions */}
        <div className="bg-white border border-stone-200 rounded-xl p-6 sm:p-7 space-y-4 shadow-2xs">
          <h3 className="text-base font-bold text-stone-900 border-b border-stone-100 pb-2 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-800" />
            <span>Registration Entitlements & Inclusions</span>
          </h3>
          <ul className="space-y-3 text-xs text-stone-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
              <span><strong>Paper Presentation:</strong> Official oral presentation slot in designated technical session (On-Campus or Live Virtual Suite).</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
              <span><strong>Proceedings Publication:</strong> Publication in Taylor &amp; Francis indexed in Scopus (Conference Proceedings Series on Intelligent Systems, Data Engineering, and Optimization).</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
              <span><strong>Official Certificates:</strong> Certificate of Presentation &amp; Participation issued by SRM TRP Engineering College.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
              <span><strong>Conference Access:</strong> Entry to all plenary keynote addresses, parallel track presentations, and valedictory awards ceremony.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
              <span><strong>Hospitality (On-Campus):</strong> Deluxe conference kit, badge, executive networking lunch, and refreshments during conference days.</span>
            </li>
          </ul>

          <div className="pt-2">
            <button
              onClick={() => onOpenRegisterModal()}
              className="w-full py-2.5 px-4 bg-amber-900 hover:bg-amber-950 text-white font-semibold text-xs rounded-lg transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer"
            >
              <span>Proceed to Author Registration</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Official Bank Transfer & Payment Modes */}
      <section className="bg-white border border-stone-200 rounded-lg p-6 sm:p-8 space-y-4">
        <h3 className="text-base font-bold text-stone-900 border-b border-stone-100 pb-2">
          Official Payment Instructions & Bank Details
        </h3>
        <p className="text-xs text-stone-600 leading-relaxed max-w-4xl">
          Registration fees must be remitted strictly via NEFT, RTGS, IMPS, UPI, or International Wire Transfer to the designated institutional bank account of SRM TRP Engineering College. Please record and preserve the Transaction Reference ID (UTR / Txn ID) to enter into the online registration portal.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          {/* Account Details */}
          <div className="p-4 bg-stone-50 border border-stone-200 rounded-lg text-xs space-y-2">
            <div className="flex items-center gap-2 text-amber-900 font-bold border-b border-stone-200 pb-1.5">
              <CreditCard className="w-4 h-4" />
              <span>Bank Account for Indian Delegates (INR)</span>
            </div>
            <div className="space-y-1 text-stone-700 font-mono text-[11px]">
              <p><span className="text-stone-400">Account Name:</span> <strong>SRM TRP ENGINEERING COLLEGE - ICAMICST 2027</strong></p>
              <p><span className="text-stone-400">Account Number:</span> <strong>500101012398451</strong></p>
              <p><span className="text-stone-400">Bank Name:</span> City Union Bank / State Bank of India</p>
              <p><span className="text-stone-400">Branch:</span> Irungalur Branch, Tiruchirappalli</p>
              <p><span className="text-stone-400">IFSC Code:</span> <strong>CIUB0000452</strong></p>
              <p><span className="text-stone-400">UPI ID:</span> <strong>srmtrpec.icamicst2027@cub</strong></p>
            </div>
          </div>

          {/* Wire Transfer Details */}
          <div className="p-4 bg-stone-50 border border-stone-200 rounded-lg text-xs space-y-2">
            <div className="flex items-center gap-2 text-amber-900 font-bold border-b border-stone-200 pb-1.5">
              <CreditCard className="w-4 h-4" />
              <span>Wire Transfer for Foreign Delegates (USD)</span>
            </div>
            <div className="space-y-1 text-stone-700 font-mono text-[11px]">
              <p><span className="text-stone-400">Beneficiary:</span> <strong>ICAMICST 2027 CONFERENCES</strong></p>
              <p><span className="text-stone-400">SWIFT / BIC Code:</span> <strong>SBININBB161</strong></p>
              <p><span className="text-stone-400">Bank Address:</span> Central Banking Branch, Tiruchirappalli, Tamil Nadu, India</p>
              <p><span className="text-stone-400">Purpose Code:</span> P1006 (Educational / Conference Services)</p>
              <p><span className="text-stone-400">Routing Note:</span> Mention Paper ID in transfer remarks</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Help & Refund Policy */}
      <div className="p-5 bg-stone-50 border border-stone-200 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-3">
          <HelpCircle className="w-5 h-5 text-amber-800 shrink-0" />
          <div>
            <p className="font-bold text-stone-900">Need Assistance with Registration or Invoicing?</p>
            <p className="text-stone-500">Contact our registration desk at <strong>{CONFERENCE_INFO.contactEmail}</strong> or call <strong>{CONFERENCE_INFO.convenorPhone1}</strong>.</p>
          </div>
        </div>
        <button
          onClick={() => onOpenRegisterModal()}
          className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white font-semibold rounded transition-colors shrink-0 cursor-pointer"
        >
          Open Registration Form
        </button>
      </div>
    </div>
  );
};
