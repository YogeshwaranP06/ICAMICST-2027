import React from 'react';
import { CONFERENCE_INFO, ORGANIZING_DEPARTMENTS } from '../data/conferenceData';
import srmTrpAerialAbout from '../assets/images/srm_trp_aerial_about.jpg';
import { Target, Compass, Eye, Award, CheckCircle, Building, BookOpen, Layers, ShieldCheck, Globe2 } from 'lucide-react';

export const AboutView: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16 space-y-16">
      {/* Page Header */}
      <div className="border-b border-stone-200 pb-8">
        <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-2">
          Conference & Institutional Background
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif-academic font-bold text-stone-900 leading-tight">
          About ICAMICST 2027
        </h1>
        <p className="text-sm text-stone-600 mt-2 max-w-3xl leading-relaxed">
          The 1st International Conference on Advanced Mathematical Modelling, Intelligent Computing, and Sustainable Smart Technologies unites academic researchers, data scientists, and industrial technologists in pursuit of sustainable technological breakthroughs.
        </p>
      </div>

      {/* 1. About ICAMICST 2027 & Conference Theme */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-2xl font-serif-academic font-bold text-stone-900">
            About the Conference
          </h2>
          <p className="text-sm text-stone-700 leading-relaxed">
            The <strong>1st International Conference on Advanced Mathematical Modelling, Intelligent Computing, and Sustainable Smart Technologies (ICAMICST-2027)</strong> is the inaugural premier global forum hosted by SRM TRP Engineering College in Tiruchirappalli, Tamil Nadu, India. The conference provides an intellectually rigorous platform where mathematicians, computer scientists, data engineers, systems architects, and industrial practitioners collaborate on real-world challenges spanning mathematical simulations, neural processors, intelligent systems, and decarbonized smart infrastructure.
          </p>
          <p className="text-sm text-stone-700 leading-relaxed">
            Organized jointly by six academic departments (Electronics &amp; Communication Engineering, Computer Science Engineering, Information Technology, Artificial Intelligence &amp; Data Structures, Artificial Intelligence &amp; Machine Learning, and Mathematics), ICAMICST-2027 fosters interdisciplinary cross-pollination between rigorous theoretical models and deployable smart engineering solutions.
          </p>

          <div className="bg-amber-50/80 border-l-4 border-amber-800 p-4 rounded-r mt-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-900 mb-1">
              Conference Theme for 2027
            </h3>
            <p className="text-sm font-serif-academic italic text-stone-800">
              "{CONFERENCE_INFO.theme}"
            </p>
            <p className="text-xs text-stone-600 mt-2 leading-relaxed">
              Addressing the urgent imperative to pair machine intelligence algorithms with environmentally benign, energy-efficient nanomaterials to secure sustainable societal growth.
            </p>
          </div>
        </div>

        <div className="lg:col-span-5 bg-stone-50 border border-stone-200 rounded-lg p-6 space-y-5">
          <h3 className="text-base font-bold text-stone-900 border-b border-stone-200 pb-2">
            Conference Highlights at a Glance
          </h3>
          <ul className="space-y-3 text-xs text-stone-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span><strong>Peer-Reviewed:</strong> Rigorous double-blind peer review with min. 2 independent domain experts.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span><strong>Indexing:</strong> Proceedings will be published in Taylor &amp; Francis indexed in Scopus (Series Title: Conference Proceedings Series on Intelligent Systems, Data Engineering, and Optimization).</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span><strong>Curated Participation:</strong> 120 submissions for this event across 5 specialized technical tracks (50 research topics), ensuring high-standard double-blind peer review and premier proceedings indexing.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span><strong>Hybrid Flexibility:</strong> Fully equipped interactive virtual presentation suites alongside traditional on-campus sessions.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span><strong>Industry Collaboration:</strong> Special industrial exhibition and B2B panel discussion on lab-to-commercialization scaling.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* 2. Objectives & Scope */}
      <section className="space-y-6">
        <div className="border-b border-stone-200 pb-3">
          <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-1">
            Guiding Principles
          </p>
          <h2 className="text-2xl font-serif-academic font-bold text-stone-900">
            Conference Objectives & Scope
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="p-5 bg-white border border-stone-200 rounded-lg space-y-2">
            <div className="w-8 h-8 rounded bg-stone-100 flex items-center justify-center text-amber-900">
              <Target className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-stone-900">Foster Interdisciplinary Synergy</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Bridge traditional departmental silos between materials synthesis, computational algorithmic design, and environmental engineering.
            </p>
          </div>

          <div className="p-5 bg-white border border-stone-200 rounded-lg space-y-2">
            <div className="w-8 h-8 rounded bg-stone-100 flex items-center justify-center text-amber-900">
              <Compass className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-stone-900">Catalyze Sustainable Tech</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Accelerate the development of low-carbon materials, circular recycling streams, and energy-neutral computational architectures.
            </p>
          </div>

          <div className="p-5 bg-white border border-stone-200 rounded-lg space-y-2">
            <div className="w-8 h-8 rounded bg-stone-100 flex items-center justify-center text-amber-900">
              <BookOpen className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-stone-900">Empower Early-Career Researchers</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Provide doctoral scholars and young faculty direct mentorship from international keynote speakers and senior journal editors.
            </p>
          </div>

          <div className="p-5 bg-white border border-stone-200 rounded-lg space-y-2">
            <div className="w-8 h-8 rounded bg-stone-100 flex items-center justify-center text-amber-900">
              <Award className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-stone-900">High-Impact Dissemination</h3>
            <p className="text-xs text-stone-600 leading-relaxed">
              Ensure research breakthroughs achieve immediate global visibility and persistent citation through Scopus-indexed Taylor &amp; Francis proceedings.
            </p>
          </div>
        </div>
      </section>

      {/* 3. About the Organizing Institution */}
      <section className="bg-stone-50 border border-stone-200 rounded-lg p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-1">
            Host Institution
          </p>
          <h2 className="text-2xl font-serif-academic font-bold text-stone-900">
            {CONFERENCE_INFO.hostInstitution}
          </h2>
          <p className="text-xs text-stone-500 mt-1">
            Approved by AICTE, Affiliated to Anna University Chennai · Accredited by NAAC · SRM Group of Institutions
          </p>
        </div>

        {/* Campus Photograph: Aerial Campus View */}
        <div className="rounded-xl overflow-hidden border border-stone-200 shadow-xs relative group bg-stone-900">
          <img
            src={srmTrpAerialAbout}
            alt="SRM TRP Engineering College Main Campus Aerial View"
            className="w-full h-64 sm:h-80 object-cover object-center group-hover:scale-102 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-stone-950/90 via-stone-950/50 to-transparent p-4 sm:p-6 text-white flex items-end justify-between">
            <div>
              <p className="text-sm sm:text-base font-bold text-white">
                SRM TRP Engineering College Campus
              </p>
              <p className="text-xs text-stone-300">
                Main Academic Blocks &amp; Green Campus Grounds
              </p>
            </div>
            <span className="px-2.5 py-0.5 bg-amber-500 text-stone-950 text-[11px] font-bold uppercase rounded shadow-xs">
              Aerial View
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3 text-sm text-stone-700 leading-relaxed">
            <p>
              <strong>SRM TRP Engineering College</strong>, a distinguished technical institution under the aegis of the world-renowned SRM Group of Educational Institutions, was established by visionary educationist Dr. T. R. Paarivendhar to provide transformative engineering education and foster high-impact research in Central Tamil Nadu.
            </p>
            <p>
              Situated along the National Highway (NH-45) at Irungalur, Tiruchirappalli, the college features an expansive modern campus equipped with world-class computational centers, state-of-the-art laboratories, and high-speed campus-wide networking.
            </p>
            <p>
              The institution is dedicated to academic excellence, innovative pedagogy, strong industry-institute partnerships, and active research centers that regularly contribute peer-reviewed discoveries in intelligent computing, clean energy, and advanced materials.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-stone-200 rounded p-5 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-900">
              Institutional Benchmarks & Affiliations
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between py-1.5 border-b border-stone-100">
                <span className="text-stone-500">Group Legacy</span>
                <span className="font-semibold text-stone-900">SRM Group of Educational Institutions</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-stone-100">
                <span className="text-stone-500">Affiliation</span>
                <span className="font-semibold text-stone-900">Anna University, Chennai</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-stone-100">
                <span className="text-stone-500">Statutory Approval</span>
                <span className="font-semibold text-stone-900">AICTE, New Delhi</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-stone-100">
                <span className="text-stone-500">Accreditation</span>
                <span className="font-semibold text-stone-900">NAAC A+ &amp; NBA Accredited</span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-stone-500">Campus Location</span>
                <span className="font-semibold text-stone-900">NH-45, Irungalur, Tiruchirappalli - 621105</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dedicated Research Centres, Accreditations & International Collaborations Showcase */}
        <div className="mt-8 pt-8 border-t border-stone-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold text-amber-800 uppercase tracking-widest">
                Research Excellence &amp; Global Reach
              </p>
              <h3 className="text-lg sm:text-xl font-serif-academic font-bold text-stone-900">
                Centres of Research, Accreditations &amp; International Collaborations
              </h3>
            </div>
            <span className="text-xs text-stone-500">
              SRM TRP Engineering College Institutional Portfolio
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
              <p className="text-sm font-bold text-stone-900">NAAC A+ Accredited</p>
              <p className="text-xs text-stone-500">Recognized for academic rigor and quality assurance.</p>
            </div>
            <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
              <Award className="w-5 h-5 text-amber-700" />
              <p className="text-sm font-bold text-stone-900">NBA &amp; UGC 2(F)</p>
              <p className="text-xs text-stone-500">Outcome-based engineering programs and statutory recognition.</p>
            </div>
            <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
              <Layers className="w-5 h-5 text-blue-700" />
              <p className="text-sm font-bold text-stone-900">Centres of Research</p>
              <p className="text-xs text-stone-500">Dedicated labs for AI, intelligent computing, and sustainability.</p>
            </div>
            <div className="bg-white border border-stone-200 rounded-xl p-4 space-y-1.5">
              <Globe2 className="w-5 h-5 text-stone-700" />
              <p className="text-sm font-bold text-stone-900">Global Collaborations</p>
              <p className="text-xs text-stone-500">Active academic MoUs and international research partnerships.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Organizing Departments */}
      <section className="space-y-6">
        <div className="border-b border-stone-200 pb-3">
          <p className="text-xs font-bold text-amber-800 uppercase tracking-widest mb-1">
            Departmental Synergies
          </p>
          <h2 className="text-2xl font-serif-academic font-bold text-stone-900">
            Organizing Departments
          </h2>
          <p className="text-xs text-stone-600 mt-1 max-w-3xl leading-relaxed">
            ICAMICST 2027 is jointly organized by six academic departments of SRM TRP Engineering College, uniting fundamental mathematical theory, computing systems, and smart sustainable technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ORGANIZING_DEPARTMENTS.map((dept) => (
            <div
              key={dept.id}
              className="bg-white border border-stone-200 rounded-lg p-6 space-y-3.5 flex flex-col justify-between hover:border-amber-400 hover:shadow-xs transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-xs font-bold text-amber-800 uppercase tracking-wider">
                    Dept 0{dept.order}
                  </span>
                  <span className="text-[10px] font-semibold text-stone-600 bg-stone-100 px-2 py-0.5 rounded border border-stone-200">
                    {dept.shortName}
                  </span>
                </div>
                <h3 className="text-base font-bold text-stone-900 leading-snug">
                  Department of {dept.name}
                </h3>
                <p className="text-xs text-stone-600 leading-relaxed mt-2.5">
                  {dept.description}
                </p>
              </div>

              <div className="pt-3 border-t border-stone-100">
                <p className="text-[10px] font-bold text-stone-400 uppercase tracking-wider mb-1.5">
                  Key Research Domains
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {dept.researchFocus.map((focus, fIdx) => (
                    <span
                      key={fIdx}
                      className="text-[11px] font-medium bg-amber-50 text-amber-900 px-2 py-0.5 rounded border border-amber-200/60"
                    >
                      {focus}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Institutional Vision & Mission */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 sm:p-8 bg-white border border-stone-200 rounded-lg space-y-4">
          <div className="flex items-center gap-2 text-amber-800 border-b border-stone-100 pb-3">
            <Eye className="w-5 h-5" />
            <h3 className="text-sm font-bold tracking-wider uppercase">Our Vision</h3>
          </div>
          <p className="text-sm sm:text-[15px] text-stone-800 font-normal leading-7">
            "To emerge as a world-renowned center of excellence in engineering education and interdisciplinary scientific innovation, producing ethical technologists and research breakthroughs that advance sustainable human progress."
          </p>
        </div>

        <div className="p-6 sm:p-8 bg-white border border-stone-200 rounded-lg space-y-4">
          <div className="flex items-center gap-2 text-amber-800 border-b border-stone-100 pb-3">
            <Target className="w-5 h-5" />
            <h3 className="text-sm font-bold tracking-wider uppercase">Our Mission</h3>
          </div>
          <ul className="text-sm sm:text-[15px] text-stone-800 space-y-3 leading-7">
            <li className="flex items-start gap-2.5">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-amber-800 shrink-0" />
              <span>Provide transformative, research-centric education anchored in rigorous fundamentals.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-amber-800 shrink-0" />
              <span>Foster collaborative scientific investigations addressing critical global challenges in clean energy and artificial intelligence.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-amber-800 shrink-0" />
              <span>Forge robust academic and industrial linkages that accelerate laboratory discoveries into societal solutions.</span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
};
