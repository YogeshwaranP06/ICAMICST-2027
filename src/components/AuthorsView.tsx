import React, { useState } from 'react';
import {
  FileText,
  Download,
  ShieldCheck,
  Award,
  Layers,
  CheckCircle2,
  Users,
  AlertCircle,
  BookOpen,
  Send,
  UserCheck,
  Info,
  Building
} from 'lucide-react';

interface AuthorsViewProps {
  onOpenSubmitModal: () => void;
  onNavigateToRegistration?: () => void;
  onOpenRegisterModal?: () => void;
}

export const AuthorsView: React.FC<AuthorsViewProps> = ({
  onOpenSubmitModal,
  onNavigateToRegistration,
  onOpenRegisterModal,
}) => {
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const handleDownloadTemplate = (type: 'word' | 'latex') => {
    const filename =
      type === 'word'
        ? 'ICAMICST_2027_Manuscript_Template_Word.docx'
        : 'ICAMICST_2027_Manuscript_Template_LaTeX.zip';
    setDownloadSuccess(filename);
    setTimeout(() => setDownloadSuccess(null), 4500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-12">
      {/* 1. Header Bar */}
      <div className="border-b border-stone-200 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-50 border border-amber-200 text-amber-900 text-xs font-semibold rounded-full mb-3">
            <BookOpen className="w-3.5 h-3.5 text-amber-800" />
            <span>Instructions for Authors & Presenters</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-serif-academic font-bold text-stone-900 leading-tight">
            Instructions & Guidelines
          </h1>
          <p className="text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
            Essential instructions for manuscript preparation, peer review protocol, publication & indexing proposal, track awards, and author registration for ICAMICST 2027.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            onClick={onOpenSubmitModal}
            className="px-5 py-2.5 bg-amber-900 hover:bg-amber-950 text-white font-semibold text-xs rounded transition-colors flex items-center gap-2 cursor-pointer shadow-xs"
          >
            <Send className="w-4 h-4 text-amber-300" />
            <span>Submit via Portal</span>
          </button>
          {onOpenRegisterModal && (
            <button
              onClick={onOpenRegisterModal}
              className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-800 font-semibold text-xs rounded transition-colors flex items-center gap-2 cursor-pointer"
            >
              <UserCheck className="w-4 h-4 text-stone-600" />
              <span>Register</span>
            </button>
          )}
        </div>
      </div>

      {/* Download Alert Notification */}
      {downloadSuccess && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs rounded-lg flex items-center justify-between shadow-xs animate-in fade-in duration-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              Downloading official template: <strong>{downloadSuccess}</strong> (6–8 Page format compliant).
            </span>
          </div>
          <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
            Official Template
          </span>
        </div>
      )}

      {/* 2. Paper Submission / Manuscript Preparation Instructions */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center gap-2.5 border-b border-stone-200 pb-3">
          <FileText className="w-5 h-5 text-amber-800" />
          <h2 className="text-xl font-serif-academic font-bold text-stone-900">
            Paper Submission Instructions
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5 text-sm text-stone-700 leading-relaxed">
            <div className="p-4 bg-amber-50/70 border border-amber-200/90 rounded-lg text-amber-950 text-xs sm:text-sm font-medium leading-relaxed">
              While preparing your manuscript, authors are recommended to copy and paste their content directly into the ICAMICST 2027 manuscript template. The official template will be made available on the conference website.
            </div>

            <div className="flex items-center gap-4 p-4 bg-stone-50 border border-stone-200 rounded-lg">
              <div className="w-12 h-12 rounded-lg bg-stone-900 text-amber-400 font-bold flex items-center justify-center shrink-0 text-sm shadow-xs">
                6-8p
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider font-semibold text-stone-500">
                  Maximum Paper Size
                </p>
                <p className="text-base sm:text-lg font-bold text-stone-900">
                  Maximum Paper Size: 6–8 Pages
                </p>
              </div>
            </div>

            <div className="p-4 bg-stone-50 border border-stone-200 rounded-lg text-xs sm:text-sm text-stone-700 space-y-2">
              <p className="font-semibold text-stone-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Formatting & Submission Compliance</span>
              </p>
              <p className="text-stone-600 leading-relaxed">
                Authors are requested to ensure that their manuscripts follow the prescribed formatting and submission guidelines before submission.
              </p>
            </div>
          </div>

          {/* Official Manuscript Templates Download Box */}
          <div className="lg:col-span-5 bg-stone-50 border border-stone-200 rounded-xl p-5 sm:p-6 space-y-4">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900 bg-amber-100/60 px-2 py-0.5 rounded">
                Available on Website
              </span>
              <h3 className="text-sm font-bold text-stone-900 mt-2">
                ICAMICST 2027 Manuscript Template
              </h3>
              <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                Authors are recommended to copy and paste their content directly into the official template:
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => handleDownloadTemplate('word')}
                className="w-full py-3 px-4 bg-white hover:bg-stone-100 border border-stone-300 rounded-lg text-xs font-semibold text-stone-900 flex items-center justify-between transition-colors shadow-2xs cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-700 font-bold text-xs">
                    W
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-stone-900 group-hover:text-blue-700 transition-colors">
                      Microsoft Word Template
                    </p>
                    <p className="text-[11px] text-stone-500">.docx format (6–8 Pages limit)</p>
                  </div>
                </div>
                <Download className="w-4 h-4 text-stone-400 group-hover:text-blue-700 transition-colors" />
              </button>

              <button
                onClick={() => handleDownloadTemplate('latex')}
                className="w-full py-3 px-4 bg-white hover:bg-stone-100 border border-stone-300 rounded-lg text-xs font-semibold text-stone-900 flex items-center justify-between transition-colors shadow-2xs cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 font-bold text-xs">
                    TeX
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-stone-900 group-hover:text-emerald-700 transition-colors">
                      LaTeX Package Template
                    </p>
                    <p className="text-[11px] text-stone-500">.zip archive with style files</p>
                  </div>
                </div>
                <Download className="w-4 h-4 text-stone-400 group-hover:text-emerald-700 transition-colors" />
              </button>
            </div>

            <p className="text-[11px] text-stone-500 italic">
              * Note: Please ensure all figures, tables, and references fit within the 6–8 pages limit.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Review Process */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center gap-2.5 border-b border-stone-200 pb-3">
          <ShieldCheck className="w-5 h-5 text-amber-800" />
          <h2 className="text-xl font-serif-academic font-bold text-stone-900">
            Review Process
          </h2>
        </div>

        <div className="space-y-3.5">
          <div className="p-4 bg-stone-50 border border-stone-200 rounded-lg flex items-start gap-3.5">
            <span className="w-7 h-7 rounded-full bg-amber-900 text-amber-200 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
              1
            </span>
            <div className="space-y-0.5 text-xs sm:text-sm text-stone-800">
              <p className="font-semibold text-stone-900">Scope Evaluation</p>
              <p className="text-stone-600 leading-relaxed">
                At first, the manuscripts received will be evaluated from the perspective of the scope of ICAMICST 2027.
              </p>
            </div>
          </div>

          <div className="p-4 bg-stone-50 border border-stone-200 rounded-lg flex items-start gap-3.5">
            <span className="w-7 h-7 rounded-full bg-amber-900 text-amber-200 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
              2
            </span>
            <div className="space-y-0.5 text-xs sm:text-sm text-stone-800">
              <p className="font-semibold text-stone-900">Initial Quality & Similarity Check</p>
              <p className="text-stone-600 leading-relaxed">
                Submissions that fall within the scope of the conference will undergo an initial quality and similarity check.
              </p>
            </div>
          </div>

          <div className="p-4 bg-stone-50 border border-stone-200 rounded-lg flex items-start gap-3.5">
            <span className="w-7 h-7 rounded-full bg-amber-900 text-amber-200 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
              3
            </span>
            <div className="space-y-0.5 text-xs sm:text-sm text-stone-800">
              <p className="font-semibold text-stone-900">Peer Review by Independent Referees</p>
              <p className="text-stone-600 leading-relaxed">
                Manuscripts meeting the required quality and similarity criteria will subsequently be forwarded for peer review by independent referees.
              </p>
            </div>
          </div>

          <div className="p-4 bg-stone-50 border border-stone-200 rounded-lg flex items-start gap-3.5">
            <span className="w-7 h-7 rounded-full bg-amber-900 text-amber-200 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
              4
            </span>
            <div className="space-y-0.5 text-xs sm:text-sm text-stone-800">
              <p className="font-semibold text-stone-900">Comprehensive Assessment Criteria</p>
              <p className="text-stone-600 leading-relaxed">
                The review process will assess the manuscript based on its technical quality, originality, relevance, methodology, and contribution to the conference themes.
              </p>
            </div>
          </div>

          <div className="p-4 bg-stone-50 border border-stone-200 rounded-lg flex items-start gap-3.5">
            <span className="w-7 h-7 rounded-full bg-amber-900 text-amber-200 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
              5
            </span>
            <div className="space-y-0.5 text-xs sm:text-sm text-stone-800">
              <p className="font-semibold text-stone-900">Final Acceptance Decision</p>
              <p className="text-stone-600 leading-relaxed">
                The final decision regarding acceptance of manuscripts will be based on the recommendations of the reviewers and the conference's technical program committee.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Publication and Indexing */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center gap-2.5 border-b border-stone-200 pb-3">
          <BookOpen className="w-5 h-5 text-amber-800" />
          <h2 className="text-xl font-serif-academic font-bold text-stone-900">
            Publication and Indexing
          </h2>
        </div>

        <div className="p-5 sm:p-6 bg-stone-50 border border-stone-200 rounded-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-stone-900 text-amber-400 font-serif-academic font-bold text-sm flex items-center justify-center shrink-0 text-center leading-tight p-1">
                T&amp;F Group
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-stone-900">
                  PROCEEDINGS WILL BE PUBLISHED IN TAYLOR AND FRANCIS INDEXED IN SCOPUS
                </h3>
                <p className="text-xs text-amber-900 font-semibold mt-0.5">
                  SERIES TITLE: Conference Proceedings Series on Intelligent Systems, Data Engineering, and Optimization
                </p>
              </div>
            </div>

            <span className="px-3 py-1 bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-semibold rounded-full">
              Scopus Indexed · Taylor &amp; Francis
            </span>
          </div>

          <div className="space-y-3 text-xs sm:text-sm text-stone-700 leading-relaxed pt-1">
            <p>
              The articles submitted to the 1st International Conference on Advanced Mathematical Modelling, Intelligent Computing, and Sustainable Smart Technologies (ICAMICST 2027) will be subjected to peer review by a panel of experts.
            </p>
            <p>
              <strong>PROCEEDINGS WILL BE PUBLISHED IN TAYLOR AND FRANCIS INDEXED IN SCOPUS.</strong>
            </p>
            <p>
              <strong>SERIES TITLE:</strong> Conference Proceedings Series on Intelligent Systems, Data Engineering, and Optimization. All accepted and registered papers will be included in the conference proceedings.
            </p>
          </div>

          {/* Publisher & Series Highlight Card */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
            <div className="p-3.5 bg-white border border-stone-200 rounded-lg">
              <p className="text-[11px] text-stone-500 font-medium">Peer Review Protocol</p>
              <p className="text-xs font-bold text-stone-900 mt-0.5">Panel of Domain Experts</p>
              <p className="text-[11px] text-stone-500 mt-1">Rigorous technical review</p>
            </div>
            <div className="p-3.5 bg-white border border-stone-200 rounded-lg">
              <p className="text-[11px] text-stone-500 font-medium">Official Publisher</p>
              <p className="text-xs font-bold text-stone-900 mt-0.5">Taylor &amp; Francis Group</p>
              <p className="text-[11px] text-emerald-700 font-medium mt-1">Indexed in Scopus</p>
            </div>
            <div className="p-3.5 bg-white border border-stone-200 rounded-lg">
              <p className="text-[11px] text-stone-500 font-medium">Series Title</p>
              <p className="text-xs font-bold text-amber-900 mt-0.5 leading-snug">Conference Proceedings Series on Intelligent Systems, Data Engineering, and Optimization</p>
            </div>
          </div>

          {/* Mandatory Publisher Note */}
          <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-2.5 text-xs text-amber-950">
            <Info className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
            <p className="font-medium leading-relaxed">
              <strong>Note:</strong> All accepted and presented papers will be published in the Taylor &amp; Francis Conference Proceedings Series on Intelligent Systems, Data Engineering, and Optimization, indexed in Scopus.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Best Paper Award */}
      <section className="bg-gradient-to-br from-stone-900 via-stone-900 to-amber-950 text-white rounded-xl p-6 sm:p-8 shadow-md space-y-4">
        <div className="flex items-center gap-2.5 border-b border-stone-800 pb-3">
          <Award className="w-5 h-5 text-amber-400" />
          <h2 className="text-xl font-serif-academic font-bold text-white">
            Best Paper Award
          </h2>
        </div>

        <div className="space-y-3">
          <p className="text-sm sm:text-base text-stone-200 leading-relaxed font-serif-academic">
            One paper from each conference track may be selected for the Best Paper Award, based on the quality, originality, technical contribution, and relevance of the submitted research.
          </p>

          <p className="text-xs sm:text-sm text-amber-300 font-medium">
            The selected Best Papers will be announced during the concluding session of ICAMICST 2027.
          </p>
        </div>
      </section>

      {/* 6. Registration Guidelines */}
      <section className="bg-white border border-stone-200 rounded-xl p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center gap-2.5 border-b border-stone-200 pb-3">
          <Users className="w-5 h-5 text-amber-800" />
          <h2 className="text-xl font-serif-academic font-bold text-stone-900">
            Registration Guidelines
          </h2>
        </div>

        <div className="space-y-3 text-xs sm:text-sm text-stone-700">
          <div className="flex items-start gap-3 p-3.5 bg-stone-50 border border-stone-200 rounded-lg">
            <CheckCircle2 className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              For each accepted paper, at least one of the authors must register for the conference.
            </p>
          </div>

          <div className="flex items-start gap-3 p-3.5 bg-stone-50 border border-stone-200 rounded-lg">
            <CheckCircle2 className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Registration in the applicable <strong>Author Registration Category</strong> is required for the presentation of an accepted paper.
            </p>
          </div>

          <div className="flex items-start gap-3 p-3.5 bg-stone-50 border border-stone-200 rounded-lg">
            <CheckCircle2 className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              One author registration will allow the accepted paper to be presented at the conference, subject to the applicable registration guidelines.
            </p>
          </div>

          <div className="flex items-start gap-3 p-3.5 bg-stone-50 border border-stone-200 rounded-lg">
            <CheckCircle2 className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Registration of an accepted paper is required for its consideration for inclusion in the conference proceedings.
            </p>
          </div>

          <div className="flex items-start gap-3 p-3.5 bg-stone-50 border border-stone-200 rounded-lg">
            <CheckCircle2 className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Co-authors who wish to attend the conference may register separately under the applicable <strong>Co-Author / Participant Registration Category</strong>.
            </p>
          </div>

          <div className="flex items-start gap-3 p-3.5 bg-stone-50 border border-stone-200 rounded-lg">
            <CheckCircle2 className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              Authors are required to complete registration within the specified registration deadline to ensure their paper is considered for presentation and publication.
            </p>
          </div>

          <div className="flex items-start gap-3 p-3.5 bg-amber-50/70 border border-amber-200/90 rounded-lg text-amber-950">
            <Info className="w-4 h-4 text-amber-800 shrink-0 mt-0.5" />
            <p className="leading-relaxed font-medium">
              Registration categories, applicable fees, and detailed payment instructions will be announced on the conference website.
            </p>
          </div>
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-3">
          {onOpenRegisterModal && (
            <button
              onClick={onOpenRegisterModal}
              className="px-5 py-2.5 bg-amber-900 hover:bg-amber-950 text-white font-semibold text-xs rounded transition-colors flex items-center gap-2 cursor-pointer shadow-xs"
            >
              <UserCheck className="w-4 h-4 text-amber-300" />
              <span>Open Online Registration</span>
            </button>
          )}
          {onNavigateToRegistration && (
            <button
              onClick={onNavigateToRegistration}
              className="px-4 py-2.5 bg-stone-100 hover:bg-stone-200 border border-stone-300 text-stone-800 font-semibold text-xs rounded transition-colors text-xs cursor-pointer"
            >
              View Registration Fee Structure
            </button>
          )}
        </div>
      </section>
    </div>
  );
};
