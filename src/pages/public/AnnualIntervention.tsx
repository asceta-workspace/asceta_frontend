import { useNavigate } from 'react-router-dom';
import BackgroundMotion from '../../components/BackgroundMotion';

const AnnualIntervention = () => {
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
            TETFund Annual Intervention
          </h1>
          <div className="w-20 h-1 bg-asceta-gold rounded mx-auto my-5"></div>
          <p className="text-emerald-100/90 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
            Tertiary Education Trust Fund Approved Allocations, Infrastructure Projects, & Academic Staff Development for 2025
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
          
          {/* Card 1 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-slate-200/50 hover:shadow-xl hover:border-emerald-500/20 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-emerald-700 transition-colors">
                2025 Allocation Letter
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                Official institutional allocation mandate and guideline documents for the 2025 TETFund projects.
              </p>
            </div>
            <button className="text-emerald-700 hover:text-emerald-900 text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all mt-2 text-left bg-transparent border-none">
              View Allocation Mandate →
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-slate-200/50 hover:shadow-xl hover:border-emerald-500/20 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-teal-700 transition-colors">
                Physical Infrastructure
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                Approved structural developments, classroom expansions, and physical campus project upgrades.
              </p>
            </div>
            <p className="text-emerald-700 font-bold text-sm bg-emerald-50 border border-emerald-100 rounded-lg px-3.5 py-1.5 inline-block w-fit mt-2">
              3 Projects Approved
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-slate-200/50 hover:shadow-xl hover:border-emerald-500/20 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-asceta-gold-dark flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-asceta-gold-dark transition-colors">
                Staff Training & Development
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                Sponsorships for postgraduate studies, doctorate programs, and academic staff specializations.
              </p>
            </div>
            <p className="text-asceta-gold-dark font-bold text-sm bg-asceta-gold/10 border border-asceta-gold/20 rounded-lg px-3.5 py-1.5 inline-block w-fit mt-2">
              15 Beneficiaries
            </p>
          </div>

          {/* Card 4 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-slate-200/50 hover:shadow-xl hover:border-emerald-500/20 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-indigo-700 transition-colors">
                Library Development
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                Funding for academic books, digital library resources, subscriptions, and reference catalogs.
              </p>
            </div>
            <p className="text-indigo-700 font-bold text-sm bg-indigo-50 border border-indigo-100 rounded-lg px-3.5 py-1.5 inline-block w-fit mt-2">
              200+ Books Approved
            </p>
          </div>

          {/* Card 5 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-slate-200/50 hover:shadow-xl hover:border-emerald-500/20 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-rose-700 transition-colors">
                Conference Attendance
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                Sponsorship for academic staff to attend, publish, and present at national and international workshops.
              </p>
            </div>
            <p className="text-rose-700 font-bold text-sm bg-rose-50 border border-rose-100 rounded-lg px-3.5 py-1.5 inline-block w-fit mt-2">
              12 Conferences
            </p>
          </div>

          {/* Card 6 */}
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-sm border border-slate-200/50 hover:shadow-xl hover:border-emerald-500/20 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-sky-700 transition-colors">
                ICT Support Services
              </h3>
              <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-4">
                Technological infrastructural enhancements, campus networking, CBT systems, and servers.
              </p>
            </div>
            <p className="text-sky-700 font-bold text-sm bg-sky-50 border border-sky-100 rounded-lg px-3.5 py-1.5 inline-block w-fit mt-2">
              Technology Upgrade
            </p>
          </div>
        </div>

        {/* Physical Infrastructure Projects Table */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl border border-slate-200/50 shadow-md mb-8 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-900 to-emerald-950 text-white px-6 py-5 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-white/10">
              <svg className="w-5 h-5 text-asceta-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold">2025 Physical Infrastructure Approved Projects</h2>
              <p className="text-emerald-100/70 text-[10px] sm:text-xs mt-0.5 font-medium">TETFund structural development intervention allocations</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="px-6 py-4">Project Description</th>
                  <th className="px-6 py-4 text-right">Amount Approved</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-slate-700">Support for academic conferences and workshops</td>
                  <td className="px-6 py-4 text-right font-bold text-emerald-800">₦45,000,000</td>
                </tr>
                <tr className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-slate-700">Renovation of Library Building</td>
                  <td className="px-6 py-4 text-right font-bold text-emerald-800">₦38,000,000</td>
                </tr>
                <tr className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-slate-700">ICT Center Equipment Upgrade</td>
                  <td className="px-6 py-4 text-right font-bold text-emerald-800">₦15,000,000</td>
                </tr>
                <tr className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-slate-700">Student Hostel Facility</td>
                  <td className="px-6 py-4 text-right font-bold text-emerald-800">₦35,000,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Academic Staff Training/Development Beneficiaries Table */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl border border-slate-200/50 shadow-md mb-8 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-900 to-emerald-950 text-white px-6 py-5 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-white/10">
              <svg className="w-5 h-5 text-asceta-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold">Academic Staff Training/Development Beneficiaries</h2>
              <p className="text-emerald-100/70 text-[10px] sm:text-xs mt-0.5 font-medium">TETFund training sponsorship list</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="px-4 py-4 text-center">S/No</th>
                  <th className="px-4 py-4">Name</th>
                  <th className="px-4 py-4">Department</th>
                  <th className="px-4 py-4">School</th>
                  <th className="px-4 py-4">Programme</th>
                  <th className="px-4 py-4 text-right">Amount Approved</th>
                  <th className="px-4 py-4">Start Date</th>
                  <th className="px-4 py-4">Completion Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-4 text-center font-bold">1</td>
                  <td className="px-4 py-4 font-semibold text-slate-700">Dr. John Doe</td>
                  <td className="px-4 py-4">Computer Science</td>
                  <td className="px-4 py-4">SOSE</td>
                  <td className="px-4 py-4">PhD Programme</td>
                  <td className="px-4 py-4 text-right font-bold text-emerald-800">₦2,500,000</td>
                  <td className="px-4 py-4">Jan 2025</td>
                  <td className="px-4 py-4">Dec 2027</td>
                </tr>
                <tr className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-4 text-center font-bold">2</td>
                  <td className="px-4 py-4 font-semibold text-slate-700">Prof. Jane Smith</td>
                  <td className="px-4 py-4">Mathematics</td>
                  <td className="px-4 py-4">SOSE</td>
                  <td className="px-4 py-4">Research Fellowship</td>
                  <td className="px-4 py-4 text-right font-bold text-emerald-800">₦1,800,000</td>
                  <td className="px-4 py-4">Mar 2025</td>
                  <td className="px-4 py-4">Mar 2026</td>
                </tr>
                <tr className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-4 text-center font-bold">3</td>
                  <td className="px-4 py-4 font-semibold text-slate-700">Dr. Mike Johnson</td>
                  <td className="px-4 py-4">Physics</td>
                  <td className="px-4 py-4">SOSE</td>
                  <td className="px-4 py-4">Masters Programme</td>
                  <td className="px-4 py-4 text-right font-bold text-emerald-800">₦1,200,000</td>
                  <td className="px-4 py-4">Feb 2025</td>
                  <td className="px-4 py-4">Feb 2027</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Library Development - Approved Books */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl border border-slate-200/50 shadow-md mb-8 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-900 to-emerald-950 text-white px-6 py-5 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-white/10">
              <svg className="w-5 h-5 text-asceta-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold">Library Development - Approved Books</h2>
              <p className="text-emerald-100/70 text-[10px] sm:text-xs mt-0.5 font-medium">TETFund reference and textbook catalog allocations</p>
            </div>
          </div>
          <div className="p-6 sm:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex justify-between items-center py-3 px-4 bg-slate-50 border border-slate-100 rounded-xl hover:bg-white hover:shadow-sm transition-all">
                <span className="text-xs font-semibold text-slate-700">Advanced Mathematics for Technical Education</span>
                <span className="text-xs font-bold text-emerald-800">₦850,000</span>
              </div>
              <div className="flex justify-between items-center py-3 px-4 bg-slate-50 border border-slate-100 rounded-xl hover:bg-white hover:shadow-sm transition-all">
                <span className="text-xs font-semibold text-slate-700">Computer Programming Fundamentals</span>
                <span className="text-xs font-bold text-emerald-800">₦650,000</span>
              </div>
              <div className="flex justify-between items-center py-3 px-4 bg-slate-50 border border-slate-100 rounded-xl hover:bg-white hover:shadow-sm transition-all">
                <span className="text-xs font-semibold text-slate-700">Engineering Drawing and Design</span>
                <span className="text-xs font-bold text-emerald-800">₦750,000</span>
              </div>
              <div className="flex justify-between items-center py-3 px-4 bg-slate-50 border border-slate-100 rounded-xl hover:bg-white hover:shadow-sm transition-all">
                <span className="text-xs font-semibold text-slate-700">Educational Psychology and Learning</span>
                <span className="text-xs font-bold text-emerald-800">₦550,000</span>
              </div>
              <div className="flex justify-between items-center py-3 px-4 bg-slate-50 border border-slate-100 rounded-xl hover:bg-white hover:shadow-sm transition-all md:col-span-2">
                <span className="text-xs font-semibold text-slate-700">Scientific Research Methodology</span>
                <span className="text-xs font-bold text-emerald-800">₦480,000</span>
              </div>
            </div>
          </div>
        </div>

        {/* Conference Attendance */}
        <div className="bg-white/90 backdrop-blur-sm rounded-3xl border border-slate-200/50 shadow-md mb-8 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-900 to-emerald-950 text-white px-6 py-5 flex items-center gap-3">
            <div className="p-2 rounded-lg bg-white/10">
              <svg className="w-5 h-5 text-asceta-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg font-bold">Conference Attendance</h2>
              <p className="text-emerald-100/70 text-[10px] sm:text-xs mt-0.5 font-medium">TETFund workshop & symposium sponsorships</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-left text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="px-4 py-4 text-center">S/No</th>
                  <th className="px-4 py-4">Name</th>
                  <th className="px-4 py-4">Conference Title & Location</th>
                  <th className="px-4 py-4">Date</th>
                  <th className="px-4 py-4 text-right">Amount Approved</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-600">
                <tr className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-4 text-center font-bold">1</td>
                  <td className="px-4 py-4 font-semibold text-slate-700">Dr. Sarah Wilson</td>
                  <td className="px-4 py-4">International Education Technology Conference, Lagos</td>
                  <td className="px-4 py-4">June 2025</td>
                  <td className="px-4 py-4 text-right font-bold text-emerald-800">₦450,000</td>
                </tr>
                <tr className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-4 text-center font-bold">2</td>
                  <td className="px-4 py-4 font-semibold text-slate-700">Prof. David Brown</td>
                  <td className="px-4 py-4">African Mathematics Symposium, Accra</td>
                  <td className="px-4 py-4">August 2025</td>
                  <td className="px-4 py-4 text-right font-bold text-emerald-800">₦380,000</td>
                </tr>
                <tr className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-4 text-center font-bold">3</td>
                  <td className="px-4 py-4 font-semibold text-slate-700">Dr. Mary Davis</td>
                  <td className="px-4 py-4">Science Education Forum, Abuja</td>
                  <td className="px-4 py-4">September 2025</td>
                  <td className="px-4 py-4 text-right font-bold text-emerald-800">₦320,000</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnualIntervention;
