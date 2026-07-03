import { useNavigate } from 'react-router-dom';
import BackgroundMotion from '../../components/BackgroundMotion';

const SpecialIntervention = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen pb-16">
      <BackgroundMotion />

      {/* Page Header - Rebranded with TETFund Deep Forest Green & Gold Accent */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 text-white py-16 px-4 relative overflow-hidden shadow-lg border-b-4 border-asceta-gold">
        {/* Background image overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/campus_project.jpg"
            alt="TETFund Projects Background"
            className="w-full h-full object-cover opacity-10 mix-blend-overlay"
          />
        </div>
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
          <div className="inline-flex items-center gap-2.5 bg-emerald-900/60 border border-emerald-500/30 text-asceta-gold text-xs font-bold px-4 py-2 rounded-full uppercase tracking-wider mb-4 shadow-md backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-asceta-gold animate-ping"></span>
            TETFund Institutional Beneficiary
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-2 uppercase animate-float-slow leading-tight">
            TETFund Special Intervention
          </h1>
          <div className="w-20 h-1 bg-asceta-gold rounded mx-auto my-5"></div>
          <p className="text-emerald-100/90 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            Special Projects, High-Impact Interventions, Regional Zonal Programs, & National Research Funding initiatives
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 max-w-6xl relative z-10 mt-10">
        
        {/* Back Link */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="text-slate-600 hover:text-emerald-700 font-semibold text-sm flex items-center gap-1.5 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
        </div>

        {/* Summary Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          
          {/* Card 1: High Impact */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-slate-200/50 hover:shadow-xl hover:border-emerald-500/20 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-emerald-700 transition-colors">
                High Impact
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                Targeted structural and capacity interventions aimed at transforming critical facilities.
              </p>
            </div>
            <span className="inline-block bg-emerald-50 border border-emerald-100 text-emerald-700 px-3 py-1 rounded-lg text-xs font-bold w-fit">
              Strategic Projects
            </span>
          </div>

          {/* Card 2: Zonal */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-slate-200/50 hover:shadow-xl hover:border-emerald-500/20 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-teal-700 transition-colors">
                Zonal Focus
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                Regional collaborative programs and infrastructure resources specific to the South-East zone.
              </p>
            </div>
            <span className="inline-block bg-teal-50 border border-teal-100 text-teal-700 px-3 py-1 rounded-lg text-xs font-bold w-fit">
              Regional Focus
            </span>
          </div>

          {/* Card 3: National Research Fund */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-slate-200/50 hover:shadow-xl hover:border-emerald-500/20 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1 md:col-span-1 lg:col-span-1">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-asceta-gold-dark flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-asceta-gold-dark transition-colors">
                National Research Fund
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                Funding support for research projects focused on technology innovation and pedagogy studies.
              </p>
            </div>
            <span className="inline-block bg-asceta-gold/10 border border-asceta-gold/20 text-asceta-gold-dark px-3 py-1 rounded-lg text-xs font-bold w-fit">
              Research Excellence
            </span>
          </div>
        </div>

        {/* Special Intervention Details */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl border border-slate-200/50 shadow-md mb-8 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-900 to-emerald-950 text-white px-6 py-5 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-white/10">
              <svg className="w-5 h-5 text-asceta-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold">Special Intervention Project Details</h2>
              <p className="text-emerald-100/70 text-[10px] sm:text-xs mt-0.5 font-medium">TETFund special allocation portfolio guidelines</p>
            </div>
          </div>
          <div className="p-6 sm:p-10">
            
            {/* High Impact Interventions */}
            <div className="mb-8 pb-8 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-800 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-3 bg-emerald-700 rounded-sm"></span>
                High Impact Interventions
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-4 leading-relaxed">
                These interventions focus on transformational projects that significantly impact institutional capacity, classroom capability, and modern vocational labs.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-emerald-50/40 rounded-2xl p-5 border border-emerald-100 hover:shadow-sm transition-all">
                  <h4 className="font-bold text-slate-800 text-xs sm:text-sm mb-2">
                    Modern Auditorium Development
                  </h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Sponsorship for academic workshops, conference auditoriums, and structural study spaces.
                  </p>
                </div>
                <div className="bg-emerald-50/40 rounded-2xl p-5 border border-emerald-100 hover:shadow-sm transition-all">
                  <h4 className="font-bold text-slate-800 text-xs sm:text-sm mb-2">
                    Applied Technical Workshops
                  </h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Acquisition of technical workshop machines, learning apparatuses, and specialized instructor tooling.
                  </p>
                </div>
              </div>
            </div>

            {/* Zonal Interventions */}
            <div className="mb-8 pb-8 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-800 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-3 bg-teal-700 rounded-sm"></span>
                Zonal Interventions
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-4 leading-relaxed">
                Regional collaboration and development programmes within the South-East zone to boost cooperative academic ventures.
              </p>
              <div className="bg-teal-50/30 rounded-2xl p-5 border border-teal-100/70">
                <h4 className="font-bold text-slate-800 text-xs sm:text-sm mb-2">
                  South-East Zone Collaboration
                </h4>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Joint research projects, resource sharing, and inter-institutional seminars aimed at standardizing pedagogy across South-East education colleges.
                </p>
              </div>
            </div>

            {/* National Research Fund */}
            <div>
              <h3 className="text-base font-bold text-slate-800 mb-3 flex items-center gap-2">
                <span className="w-1.5 h-3 bg-asceta-gold-dark rounded-sm"></span>
                National Research Fund
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mb-4 leading-relaxed">
                Support for cutting-edge research projects with national significance, solving real-world educational and technological challenges.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-emerald-50/40 rounded-2xl p-5 border border-emerald-100 hover:shadow-sm transition-all">
                  <h4 className="font-bold text-slate-800 text-xs sm:text-sm mb-2">
                    Educational Technology Research
                  </h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Research into innovative virtual teaching methodologies, database management, and mobile instructional technologies.
                  </p>
                </div>
                <div className="bg-emerald-50/40 rounded-2xl p-5 border border-emerald-100 hover:shadow-sm transition-all">
                  <h4 className="font-bold text-slate-800 text-xs sm:text-sm mb-2">
                    Sustainable Development Research
                  </h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    Research projects focused on agricultural technology, environmental sustainability, and local community enrichment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialIntervention;
