import React, { useState } from 'react';
import { REGISTRATION_FEES, CONFERENCE_INFO } from '../data/conferenceData';
import { X, CreditCard, CheckCircle2, Copy, Check, ShieldCheck, Download, UserCheck } from 'lucide-react';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedCategory?: string;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen,
  onClose,
  preselectedCategory,
}) => {
  const [category, setCategory] = useState<string>(
    preselectedCategory || 'UG / PG Students'
  );
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [institution, setInstitution] = useState('');
  const [country, setCountry] = useState('India');
  const [isAuthor, setIsAuthor] = useState(true);
  const [paperId, setPaperId] = useState('');
  const [paperTitle, setPaperTitle] = useState('');
  const [presentationMode, setPresentationMode] = useState<'In-Person On-Campus' | 'Live Virtual Stream'>('In-Person On-Campus');
  const [paymentRef, setPaymentRef] = useState('');
  const [paymentDate, setPaymentDate] = useState(new Date().toISOString().split('T')[0]);
  const [dietary, setDietary] = useState('Vegetarian');

  const [registrationReceipt, setRegistrationReceipt] = useState<{
    regId: string;
    amount: string;
    date: string;
  } | null>(null);

  const [copiedRegId, setCopiedRegId] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !institution) {
      alert('Please fill all mandatory personal and institutional details.');
      return;
    }

    const regNum = `REG-ICAM-2027-${Math.floor(2000 + Math.random() * 8000)}`;
    const feeLookup = REGISTRATION_FEES.find((f) => f.category === category);
    const amountPaid = feeLookup ? feeLookup.earlyBird : '₹8,500';

    setRegistrationReceipt({
      regId: regNum,
      amount: amountPaid,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-xl shadow-2xl border border-stone-200 w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-amber-500 text-stone-950 rounded">
              <UserCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-cinzel font-bold tracking-tight">
                Online Delegate Registration
              </h2>
              <p className="text-xs text-stone-400">
                ICAMICST 2027 · Author & Participant Enrollment
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white rounded hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 max-h-[75vh] overflow-y-auto">
          {registrationReceipt ? (
            <div className="p-6 bg-emerald-50 border border-emerald-300 rounded-lg text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>

              <div>
                <h3 className="text-lg font-bold text-stone-900">
                  Registration Confirmed!
                </h3>
                <p className="text-xs text-stone-600 mt-1">
                  Your registration token and electronic receipt have been generated.
                </p>
              </div>

              {/* Electronic Receipt Card */}
              <div className="p-4 bg-white border border-stone-200 rounded-lg max-w-md mx-auto text-left space-y-2 text-xs">
                <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                  <span className="text-stone-500">Registration Number:</span>
                  <div className="flex items-center gap-1">
                    <span className="font-tabular font-bold text-stone-900 text-sm">
                      {registrationReceipt.regId}
                    </span>
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(registrationReceipt.regId);
                        setCopiedRegId(true);
                        setTimeout(() => setCopiedRegId(false), 2000);
                      }}
                      className="p-1 text-stone-500 hover:text-stone-900 rounded"
                    >
                      {copiedRegId ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                  <span className="text-stone-500">Participant:</span>
                  <span className="font-semibold text-stone-800">{fullName}</span>
                </div>

                <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                  <span className="text-stone-500">Category:</span>
                  <span className="font-semibold text-stone-800 truncate max-w-[200px]">{category}</span>
                </div>

                {isAuthor && paperId && (
                  <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                    <span className="text-stone-500">Linked Paper ID:</span>
                    <span className="font-tabular font-bold text-amber-900">{paperId}</span>
                  </div>
                )}

                <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                  <span className="text-stone-500">Presentation Mode:</span>
                  <span className="font-semibold text-stone-800">{presentationMode}</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-stone-500">Tariff Recorded:</span>
                  <span className="font-tabular font-bold text-emerald-700 text-sm">
                    {registrationReceipt.amount}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => {
                    alert(`Formal registration pass for ${registrationReceipt.regId} downloaded.`);
                  }}
                  className="px-4 py-2 text-xs font-semibold bg-stone-900 hover:bg-stone-800 text-white rounded flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-amber-400" />
                  <span>Download Pass PDF</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold bg-stone-200 hover:bg-stone-300 text-stone-800 rounded cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {/* Category */}
              <div>
                <label className="block font-bold text-stone-800 mb-1">
                  Registration Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs text-stone-900"
                >
                  {REGISTRATION_FEES.map((f, i) => (
                    <option key={i} value={f.category}>
                      {f.category} ({f.earlyBird} Early / {f.regular} Regular)
                    </option>
                  ))}
                </select>
              </div>

              {/* Personal Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">
                    Delegate Full Name (for Certificate) *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Dr. Priyadharshini K."
                    className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs text-stone-900"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-800 mb-1">
                    Official Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. delegate@institution.ac.in"
                    className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs text-stone-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-800 mb-1">
                    Mobile / WhatsApp Contact *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 98401 23456"
                    className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs text-stone-900"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-800 mb-1">
                    Country *
                  </label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="e.g. India, Japan, Germany"
                    className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs text-stone-900"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-800 mb-1">
                  Affiliation / University / Organization *
                </label>
                <input
                  type="text"
                  required
                  value={institution}
                  onChange={(e) => setInstitution(e.target.value)}
                  placeholder="e.g. Department of Mechanical Engineering, IIT Madras"
                  className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs text-stone-900"
                />
              </div>

              {/* Author linkage */}
              <div className="p-3 bg-stone-50 border border-stone-200 rounded space-y-3">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="isAuthorCheck"
                    checked={isAuthor}
                    onChange={(e) => setIsAuthor(e.target.checked)}
                    className="rounded text-amber-900"
                  />
                  <label htmlFor="isAuthorCheck" className="font-bold text-stone-800 cursor-pointer">
                    I am registering as a paper author / presenter
                  </label>
                </div>

                {isAuthor && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <label className="block font-semibold text-stone-700 mb-1">
                        Accepted Paper ID (CMT-XXXX) *
                      </label>
                      <input
                        type="text"
                        value={paperId}
                        onChange={(e) => setPaperId(e.target.value)}
                        placeholder="e.g. CMT-ICAM-2027-4821"
                        className="w-full p-2 bg-white border border-stone-300 rounded text-xs text-stone-900 font-tabular"
                      />
                    </div>
                    <div>
                      <label className="block font-semibold text-stone-700 mb-1">
                        Presentation Mode *
                      </label>
                      <select
                        value={presentationMode}
                        onChange={(e) => setPresentationMode(e.target.value as any)}
                        className="w-full p-2 bg-white border border-stone-300 rounded text-xs text-stone-900"
                      >
                        <option value="In-Person On-Campus">In-Person On-Campus (Tiruchirappalli)</option>
                        <option value="Live Virtual Stream">Live Virtual Stream (Remote)</option>
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Payment Details */}
              <div className="p-3 bg-stone-50 border border-stone-200 rounded space-y-2">
                <p className="font-bold text-stone-800">Payment Remittance Details:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-600 mb-1">
                      Bank Transaction ID / UTR / Reference No. *
                    </label>
                    <input
                      type="text"
                      required
                      value={paymentRef}
                      onChange={(e) => setPaymentRef(e.target.value)}
                      placeholder="e.g. UTR / NEFT / IMPS ref number"
                      className="w-full p-2 bg-white border border-stone-300 rounded text-xs text-stone-900 font-tabular"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-600 mb-1">
                      Date of Payment Remittance *
                    </label>
                    <input
                      type="date"
                      value={paymentDate}
                      onChange={(e) => setPaymentDate(e.target.value)}
                      className="w-full p-2 bg-white border border-stone-300 rounded text-xs text-stone-900 font-tabular"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 border border-stone-300 text-stone-700 rounded text-xs font-semibold hover:bg-stone-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-900 hover:bg-amber-950 text-white rounded text-xs font-semibold transition-colors cursor-pointer"
                >
                  Complete Registration
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
