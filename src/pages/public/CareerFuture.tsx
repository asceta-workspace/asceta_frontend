import { Link } from "react-router-dom";

const CareerFuture = () => {
  return (
    <div className="min-h-screen pb-16">
      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes pulse-subtle {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.95; }
        }
        .animate-float-slow {
          display: inline-block;
          animation: float-slow 4s ease-in-out infinite;
        }
        .animate-pulse-subtle {
          display: inline-block;
          animation: pulse-subtle 3s ease-in-out infinite;
        }
      `}</style>

      {/* Page Header Banner - Rebranded with Blended Campus Image */}
      <div className="bg-gradient-to-r from-asceta-dark-blue to-asceta-blue text-white py-16 px-4 relative overflow-hidden shadow-lg mb-12">
        {/* Background image overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/slide_block.jpg"
            alt="Career and Future Banner Background"
            className="w-full h-full object-cover opacity-12 mix-blend-overlay"
          />
        </div>
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-blue-500/20 rounded-full blur-2xl pointer-events-none"></div>

        <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
          <span className="bg-asceta-gold text-slate-950 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block shadow-md animate-pulse-subtle">
            Established 1993
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-4 uppercase animate-float-slow">
            Career & Future
          </h1>
          <div className="w-16 h-1 bg-asceta-gold rounded mx-auto my-4"></div>
          <p className="text-blue-100/90 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Redefine your future and shape a fulfilling career with ASCETA's advanced learning pathways.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-5xl">
        
        {/* Highlight Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Card 1: Academic Excellence */}
          <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-asceta-blue flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-asceta-blue transition-colors">Academic Excellence</h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Join the Abia State College of Education Arochukwu (ASCETA) and embark on an extraordinary journey towards success and innovation. ASCETA stands as a beacon of excellence in educational instruction.
              </p>
            </div>
          </div>

          {/* Card 2: Growth & Opportunity */}
          <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-indigo-600 transition-colors">Growth & Innovation</h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                At ASCETA, we offer unparalleled opportunities for growth and development in the fields of Science, Technology, and education. We align curricula with industrial competencies for direct employability.
              </p>
            </div>
          </div>

          {/* Card 3: Modern Facilities */}
          <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1">
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-3 group-hover:text-emerald-600 transition-colors">Premium Infrastructure</h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                Our state-of-the-art facilities, modern technical workshops, and dynamic library resource hubs ensure that every candidate receives the tools required for practical skill acquisition.
              </p>
            </div>
          </div>

        </div>

        {/* Callout Quote Card */}
        <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-10 shadow-md mb-12 max-w-4xl mx-auto hover:shadow-lg transition-shadow duration-300">
          <div className="relative pl-6 border-l-4 border-asceta-gold italic text-slate-600 text-sm sm:text-lg leading-relaxed">
            "Unlock your potential and shape your future with ASCETA. Explore our diverse range of Undergraduate programmes and take the first step towards a fulfilling career."
          </div>
          <div className="mt-4 text-right">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">— ASCETA Career Advisory Core</span>
          </div>
        </div>

        {/* CTA Button Block */}
        <div className="text-center bg-white border border-slate-200/50 rounded-3xl p-8 shadow-md max-w-lg mx-auto">
          <h4 className="font-bold text-slate-800 text-base mb-2">Ready to take the next step?</h4>
          <p className="text-slate-500 text-xs mb-6">Explore the full listing of technical and academic certifications offered in this cycle.</p>
          <Link
            to="/academics"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-asceta-blue to-asceta-dark-blue hover:from-blue-700 hover:to-blue-900 text-white px-8 py-3.5 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
          >
            Explore Undergraduate Programmes
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

      </div>
    </div>
  );
};

export default CareerFuture;
