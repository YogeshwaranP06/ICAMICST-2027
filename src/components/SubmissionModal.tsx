import React, { useState } from 'react';
import { TRACKS, CONFERENCE_INFO } from '../data/conferenceData';
import {
  X,
  FileText,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Upload,
  Search,
  Copy,
  Check,
  ShieldCheck,
  FileCheck
} from 'lucide-react';

interface SubmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedTrack?: number;
}

interface SubmittedPaper {
  id: string;
  title: string;
  trackNumber: number;
  authorName: string;
  email: string;
  institution: string;
  abstract: string;
  submittedAt: string;
  status: 'Under Desk Screening' | 'With Reviewers (Double-Blind)' | 'Accepted' | 'Camera-Ready Pending';
  similarityScore: number;
}

export const SubmissionModal: React.FC<SubmissionModalProps> = ({
  isOpen,
  onClose,
  preselectedTrack,
}) => {
  const [activeTab, setActiveTab] = useState<'portal' | 'form' | 'status'>('portal');

  // Form State
  const [trackNumber, setTrackNumber] = useState<number>(preselectedTrack || 1);
  const [title, setTitle] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [email, setEmail] = useState('');
  const [institution, setInstitution] = useState('');
  const [country, setCountry] = useState('India');
  const [abstract, setAbstract] = useState('');
  const [keywords, setKeywords] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Status & Confirmation
  const [submittedPaper, setSubmittedPaper] = useState<SubmittedPaper | null>(null);
  const [copiedId, setCopiedId] = useState(false);

  // Status Checker State
  const [lookupId, setLookupId] = useState('');
  const [lookupResult, setLookupResult] = useState<SubmittedPaper | null>(null);
  const [lookupError, setLookupError] = useState('');

  if (!isOpen) return null;

  const handleSimulatedSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !authorName || !email || !abstract || !agreeTerms) {
      alert('Please fill all mandatory fields and accept the academic integrity policy.');
      return;
    }

    const randomId = `CMT-ICAM-2027-${Math.floor(1000 + Math.random() * 9000)}`;
    const newSubmission: SubmittedPaper = {
      id: randomId,
      title,
      trackNumber,
      authorName,
      email,
      institution: institution || 'Academic Institute',
      abstract,
      submittedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      status: 'Under Desk Screening',
      similarityScore: 8.5,
    };

    setSubmittedPaper(newSubmission);
  };

  const handleCopyId = () => {
    if (submittedPaper) {
      navigator.clipboard.writeText(submittedPaper.id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2500);
    }
  };

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setLookupError('');
    setLookupResult(null);

    const query = lookupId.trim().toUpperCase();
    if (submittedPaper && (submittedPaper.id.toUpperCase() === query || submittedPaper.email.toLowerCase() === lookupId.trim().toLowerCase())) {
      setLookupResult(submittedPaper);
    } else if (query.includes('CMT') || query.length >= 4) {
      // Mock result for demo
      setLookupResult({
        id: query.startsWith('CMT') ? query : `CMT-ICAM-2027-${query}`,
        title: 'High-Efficiency Perovskite Tandem Cells for Ambient Energy Harvesting',
        trackNumber: 3,
        authorName: 'Corresponding Author',
        email: 'author@research.edu',
        institution: 'Department of Energy Science',
        abstract: 'Investigation of layered halide perovskite heterostructures with demonstrated external quantum efficiency exceeding 28.4% under simulated AM 1.5G radiation.',
        submittedAt: 'Sep 18, 2026',
        status: 'With Reviewers (Double-Blind)',
        similarityScore: 6.2,
      });
    } else {
      setLookupError('No paper found matching this CMT ID or Email. Try your generated Paper ID or sample "CMT-ICAM-2027-1042".');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6">
      <div className="bg-white rounded-xl shadow-2xl border border-stone-200 w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Header */}
        <div className="bg-stone-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-amber-500 text-stone-950 rounded">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-cinzel font-bold tracking-tight">
                Paper Submission Portal
              </h2>
              <p className="text-xs text-stone-400">
                ICAMICST 2027 · Microsoft CMT / Double-Blind Review
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-stone-400 hover:text-white rounded hover:bg-stone-800 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Navigation Tabs (Interactive filter controls) */}
        <div className="flex items-center border-b border-stone-200 bg-stone-50 px-6 pt-2">
          <button
            onClick={() => setActiveTab('portal')}
            className={`py-2.5 px-4 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'portal'
                ? 'border-amber-800 text-amber-900 bg-white rounded-t'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            01. Guidelines & CMT Platform
          </button>
          <button
            onClick={() => setActiveTab('form')}
            className={`py-2.5 px-4 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'form'
                ? 'border-amber-800 text-amber-900 bg-white rounded-t'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            02. Direct Submission Form
          </button>
          <button
            onClick={() => setActiveTab('status')}
            className={`py-2.5 px-4 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
              activeTab === 'status'
                ? 'border-amber-800 text-amber-900 bg-white rounded-t'
                : 'border-transparent text-stone-600 hover:text-stone-900'
            }`}
          >
            03. Check Paper Status
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 max-h-[75vh] overflow-y-auto">
          {/* TAB 1: GUIDELINES & OFFICIAL CMT PLATFORM */}
          {activeTab === 'portal' && (
            <div className="space-y-6">
              {/* Before You Submit Checklist */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider">
                  Before You Submit: Mandatory Pre-Submission Checklist
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-stone-700">
                  <div className="p-3 bg-stone-50 border border-stone-200 rounded flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span><strong>Blind PDF Format:</strong> Author names, emails, and institute affiliations removed from manuscript.</span>
                  </div>
                  <div className="p-3 bg-stone-50 border border-stone-200 rounded flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span><strong>Maximum Paper Size:</strong> Maximum 6–8 pages following the official attached conference template.</span>
                  </div>
                  <div className="p-3 bg-stone-50 border border-stone-200 rounded flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span><strong>Quality &amp; Similarity Check:</strong> Manuscripts undergo initial scope, quality, and similarity screening.</span>
                  </div>
                  <div className="p-3 bg-stone-50 border border-stone-200 rounded flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span><strong>Track Selection:</strong> Topic mapped to one of the 5 official conference tracks.</span>
                  </div>
                </div>
              </div>

              {/* Required Documents */}
              <div className="p-4 bg-amber-50/70 border border-amber-200 rounded-lg text-xs space-y-2">
                <p className="font-bold text-amber-950">Required Submission Documents:</p>
                <ul className="space-y-1 text-stone-700 list-disc pl-5">
                  <li>Full manuscript in single-column PDF format (compiled via Word or LaTeX).</li>
                  <li>Title, Abstract (150–250 words), and 4 to 6 relevant keywords.</li>
                  <li>Conflict of interest declaration (co-authors' affiliations).</li>
                </ul>
              </div>

              {/* Submission Platform Gateway */}
              <div className="p-5 bg-stone-900 text-white rounded-lg flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1 text-center sm:text-left">
                  <h4 className="text-sm font-bold text-amber-300">
                    Microsoft CMT Submission Gateway
                  </h4>
                  <p className="text-xs text-stone-300">
                    Peer review is managed via Microsoft Conference Management Toolkit (CMT).
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href="https://cmt3.research.microsoft.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs rounded transition-colors inline-flex items-center gap-1.5 shadow-sm"
                  >
                    <span>Launch Microsoft CMT</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() => setActiveTab('form')}
                    className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-white font-semibold text-xs rounded border border-stone-600 transition-colors cursor-pointer"
                  >
                    Quick Portal Form
                  </button>
                </div>
              </div>

              {/* After Submission Explanation */}
              <div className="text-xs text-stone-600 space-y-1.5 border-t border-stone-200 pt-4">
                <p className="font-semibold text-stone-800">What Happens After Submission?</p>
                <p>
                  1. You receive an automated confirmation email with your unique <strong>Paper ID (e.g. CMT-ICAM-2027-XXXX)</strong>.<br />
                  2. Desk screening completes within 5 working days.<br />
                  3. Double-blind peer reviews are compiled for the notification date (<strong>December 28, 2026</strong>).
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: DIRECT ONLINE SUBMISSION FORM */}
          {activeTab === 'form' && (
            <div>
              {submittedPaper ? (
                <div className="p-6 bg-emerald-50 border border-emerald-300 rounded-lg text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-stone-900">
                      Manuscript Submitted Successfully!
                    </h3>
                    <p className="text-xs text-stone-600 mt-1">
                      Your paper has been queued for initial desk screening and double-blind peer review.
                    </p>
                  </div>

                  <div className="p-4 bg-white border border-stone-200 rounded-lg max-w-md mx-auto text-left space-y-2 text-xs">
                    <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                      <span className="text-stone-500">Allocated Paper ID:</span>
                      <div className="flex items-center gap-1">
                        <span className="font-tabular font-bold text-stone-900 text-sm">
                          {submittedPaper.id}
                        </span>
                        <button
                          onClick={handleCopyId}
                          className="p-1 text-stone-500 hover:text-stone-900 rounded"
                          title="Copy ID"
                        >
                          {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                      <span className="text-stone-500">Track:</span>
                      <span className="font-semibold text-stone-800">Track 0{submittedPaper.trackNumber}</span>
                    </div>
                    <div className="flex items-center justify-between border-b border-stone-100 pb-2">
                      <span className="text-stone-500">Corresponding Author:</span>
                      <span className="font-semibold text-stone-800">{submittedPaper.authorName}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-stone-500">Current Status:</span>
                      <span className="font-semibold text-amber-800 bg-amber-50 px-2 py-0.5 rounded">
                        {submittedPaper.status}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      onClick={() => {
                        setSubmittedPaper(null);
                        setTitle('');
                        setAbstract('');
                        setKeywords('');
                      }}
                      className="px-4 py-2 text-xs font-semibold bg-stone-100 hover:bg-stone-200 text-stone-800 rounded cursor-pointer"
                    >
                      Submit Another Manuscript
                    </button>
                    <button
                      onClick={() => {
                        setLookupId(submittedPaper.id);
                        setActiveTab('status');
                      }}
                      className="px-4 py-2 text-xs font-semibold bg-amber-900 hover:bg-amber-950 text-white rounded cursor-pointer"
                    >
                      View Live Tracking
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSimulatedSubmit} className="space-y-4 text-xs">
                  {/* Track Selection */}
                  <div>
                    <label className="block font-bold text-stone-800 mb-1">
                      Target Conference Track *
                    </label>
                    <select
                      value={trackNumber}
                      onChange={(e) => setTrackNumber(Number(e.target.value))}
                      className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs focus:ring-2 focus:ring-amber-800 focus:bg-white text-stone-900"
                    >
                      {TRACKS.map((t) => (
                        <option key={t.id} value={t.number}>
                          Track 0{t.number}: {t.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Paper Title */}
                  <div>
                    <label className="block font-bold text-stone-800 mb-1">
                      Full Paper Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Synthesis of 2D MXene Heterostructures for Electrocatalytic Hydrogen Storage"
                      className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs focus:ring-2 focus:ring-amber-800 focus:bg-white text-stone-900"
                    >
                    </input>
                  </div>

                  {/* Author Credentials Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-stone-800 mb-1">
                        Corresponding Author Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={authorName}
                        onChange={(e) => setAuthorName(e.target.value)}
                        placeholder="e.g. Dr. Ramesh Sundaram"
                        className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs focus:ring-2 focus:ring-amber-800 focus:bg-white text-stone-900"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-stone-800 mb-1">
                        Primary Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. author@university.edu"
                        className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs focus:ring-2 focus:ring-amber-800 focus:bg-white text-stone-900"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block font-bold text-stone-800 mb-1">
                        Institutional Affiliation *
                      </label>
                      <input
                        type="text"
                        required
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        placeholder="e.g. National Institute of Technology, Trichy"
                        className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs focus:ring-2 focus:ring-amber-800 focus:bg-white text-stone-900"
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
                        placeholder="e.g. India, Japan, United Kingdom"
                        className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs focus:ring-2 focus:ring-amber-800 focus:bg-white text-stone-900"
                      />
                    </div>
                  </div>

                  {/* Abstract */}
                  <div>
                    <label className="block font-bold text-stone-800 mb-1">
                      Abstract (150–250 words) *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={abstract}
                      onChange={(e) => setAbstract(e.target.value)}
                      placeholder="Briefly state the research problem, methodology, quantitative results, and practical significance..."
                      className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs focus:ring-2 focus:ring-amber-800 focus:bg-white text-stone-900"
                    />
                  </div>

                  {/* Keywords */}
                  <div>
                    <label className="block font-bold text-stone-800 mb-1">
                      Author Keywords (Comma separated) *
                    </label>
                    <input
                      type="text"
                      value={keywords}
                      onChange={(e) => setKeywords(e.target.value)}
                      placeholder="e.g. 2D Nanomaterials, Catalysis, Green Hydrogen, XRD Analysis"
                      className="w-full p-2 bg-stone-50 border border-stone-300 rounded text-xs focus:ring-2 focus:ring-amber-800 focus:bg-white text-stone-900"
                    />
                  </div>

                  {/* PDF Upload Simulator */}
                  <div>
                    <label className="block font-bold text-stone-800 mb-1">
                      Upload Anonymized Manuscript (PDF format only, max 20MB) *
                    </label>
                    <div className="border-2 border-dashed border-stone-300 rounded-lg p-4 text-center bg-stone-50 hover:bg-stone-100 transition-colors">
                      <Upload className="w-5 h-5 text-stone-400 mx-auto mb-1" />
                      <p className="text-xs text-stone-600">
                        {fileName ? (
                          <span className="font-semibold text-emerald-800">Selected: {fileName}</span>
                        ) : (
                          <span>Click to attach PDF file or drag and drop</span>
                        )}
                      </p>
                      <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) => {
                          if (e.target.files && e.target.files[0]) {
                            setFileName(e.target.files[0].name);
                          }
                        }}
                        className="mt-2 text-[11px] text-stone-500"
                      />
                    </div>
                  </div>

                  {/* Compliance Checkbox */}
                  <div className="flex items-start gap-2 pt-2">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={agreeTerms}
                      onChange={(e) => setAgreeTerms(e.target.checked)}
                      className="mt-0.5 rounded text-amber-900 focus:ring-amber-800"
                    />
                    <label htmlFor="terms" className="text-[11px] text-stone-600 leading-tight">
                      I certify that this paper is original, has not been published elsewhere, adheres to Taylor &amp; Francis double-blind review criteria, and complies with the &lt;15% similarity ethics code.
                    </label>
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
                      disabled={!agreeTerms}
                      className={`px-5 py-2 rounded text-xs font-semibold text-white transition-colors cursor-pointer ${
                        agreeTerms ? 'bg-amber-900 hover:bg-amber-950' : 'bg-stone-400 cursor-not-allowed'
                      }`}
                    >
                      Submit Manuscript
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 3: STATUS TRACKER */}
          {activeTab === 'status' && (
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="text-sm font-bold text-stone-900">
                  Track Your Submitted Paper Status
                </h3>
                <p className="text-xs text-stone-600">
                  Enter your Paper ID (e.g. <code>CMT-ICAM-2027-XXXX</code>) or corresponding author email to view current peer review progress.
                </p>

                <form onSubmit={handleLookup} className="flex gap-2 pt-2">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={lookupId}
                      onChange={(e) => setLookupId(e.target.value)}
                      placeholder="e.g. CMT-ICAM-2027-4821 or author@domain.com"
                      className="w-full pl-9 pr-3 py-2 text-xs bg-stone-50 border border-stone-300 rounded focus:ring-2 focus:ring-amber-800 focus:bg-white text-stone-900"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white font-semibold text-xs rounded transition-colors cursor-pointer"
                  >
                    Check Status
                  </button>
                </form>

                {lookupError && (
                  <p className="text-xs text-red-600 pt-1">{lookupError}</p>
                )}
              </div>

              {lookupResult && (
                <div className="p-5 bg-stone-50 border border-stone-200 rounded-lg space-y-4">
                  <div className="flex items-start justify-between border-b border-stone-200 pb-3">
                    <div>
                      <span className="font-tabular text-xs font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded">
                        {lookupResult.id}
                      </span>
                      <h4 className="text-sm font-bold text-stone-900 mt-1">
                        {lookupResult.title}
                      </h4>
                      <p className="text-xs text-stone-500">
                        Track 0{lookupResult.trackNumber} · Submitted {lookupResult.submittedAt}
                      </p>
                    </div>

                    <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-1 rounded shrink-0">
                      {lookupResult.status}
                    </span>
                  </div>

                  {/* Review Pipeline Visualizer */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-stone-500 uppercase tracking-wider">
                      Review Workflow Stages:
                    </p>
                    <div className="grid grid-cols-4 gap-2 text-[11px] text-center">
                      <div className="p-2 bg-emerald-100 text-emerald-900 rounded font-semibold border border-emerald-300">
                        1. Desk Screening (Passed)
                      </div>
                      <div className="p-2 bg-emerald-100 text-emerald-900 rounded font-semibold border border-emerald-300">
                        2. Similarity Check ({lookupResult.similarityScore}% OK)
                      </div>
                      <div className="p-2 bg-amber-100 text-amber-900 rounded font-semibold border border-amber-300 animate-pulse">
                        3. Double-Blind Review
                      </div>
                      <div className="p-2 bg-stone-200 text-stone-600 rounded">
                        4. Final Editorial Decision
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-stone-500 pt-2 border-t border-stone-200">
                    Official notification emails with reviewer commentary will be released on <strong>December 28, 2026</strong>.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-stone-50 px-6 py-3 border-t border-stone-200 flex items-center justify-between text-xs text-stone-500">
          <span className="truncate">Queries? Email: {CONFERENCE_INFO.contactEmail}</span>
          <button
            onClick={onClose}
            className="text-stone-700 hover:text-stone-950 font-semibold cursor-pointer shrink-0"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
