import { useEffect, useState } from 'react';
import api from '../../services/api';

interface AcademicSchool {
  id: number;
  name: string;
  description: string;
  image_url: string | null;
}

const Academics = () => {
  const [schools, setSchools] = useState<AcademicSchool[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/academic-schools')
      .then((res) => setSchools(res.data || []))
      .catch((err) => console.error('Failed to load schools:', err))
      .finally(() => setLoading(false));
  }, []);

  const programCategories = [
    {
      title: "Technical Education",
      desc: "Industrial, vocational, agricultural, and technical training built on practical workshops.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      color: "text-blue-600 bg-blue-50 border-blue-100"
    },
    {
      title: "Science Education",
      desc: "Scientific inquiry, database logic, chemistry, biology, and computer science study lines.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      color: "text-indigo-600 bg-indigo-50 border-indigo-100"
    },
    {
      title: "Arts & Social Sciences",
      desc: "Humanities, social frameworks, history, economics, and cultural development pathways.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h2a2.5 2.5 0 002.5-2.5V14a2 2 0 012-2h.065M9 3h6a2 2 0 012 2v12a2 2 0 01-2 2H9a2 2 0 01-2-2V5a2 2 0 012-2z" />
        </svg>
      ),
      color: "text-emerald-600 bg-emerald-50 border-emerald-100"
    },
    {
      title: "General Studies Education",
      desc: "Core teacher instruction methodologies, pedagogy, values, and interdisciplinary concepts.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      color: "text-asceta-gold-dark bg-asceta-gold/10 border-asceta-gold/20"
    },
    {
      title: "Mathematics Education",
      desc: "Quantitative reasoning, mathematics teaching, equations, statistics, and calculations.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      ),
      color: "text-rose-600 bg-rose-50 border-rose-100"
    },
    {
      title: "English Education",
      desc: "Linguistics study, english composition, grammar rules, literature, and communications instruction.",
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
      ),
      color: "text-teal-600 bg-teal-50 border-teal-100"
    }
  ];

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

      {/* Premium Header Banner */}
      <div className="bg-gradient-to-r from-asceta-dark-blue to-asceta-blue text-white py-16 px-4 relative overflow-hidden shadow-lg mb-12">
        {/* Background image overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/academics_image.jpg"
            alt="Academics Banner Background"
            className="w-full h-full object-cover opacity-12 mix-blend-overlay"
          />
        </div>
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-blue-500/20 rounded-full blur-2xl pointer-events-none"></div>

        <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
          <span className="bg-asceta-gold text-slate-950 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block shadow-md animate-pulse-subtle">
            Programs List
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-4 uppercase animate-float-slow">
            Academics
          </h1>
          <div className="w-16 h-1 bg-asceta-gold rounded mx-auto my-4"></div>
          <p className="text-blue-100/90 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            ASCETA offers premium NCE (Nigeria Certificate in Education) programs designed to deliver practical competencies in technical education and teacher training.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Intro Card */}
        <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-md mb-12">
          <div className="border-l-4 border-asceta-blue pl-3 font-extrabold uppercase text-slate-800 tracking-wider text-xs mb-4">
            Academic Overview
          </div>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Abia State College of Education (Technical), Arochukwu provides a comprehensive curriculum that blends theoretical foundations with hands-on technical workshop practices. Our institutional framework empowers candidates with both teacher certifications and modern computing skills to serve primary and junior secondary school clusters throughout Nigeria.
          </p>
        </div>

        {/* Dynamic Schools Section */}
        <div className="mb-12">
          <div className="border-l-4 border-asceta-blue pl-3 font-extrabold uppercase text-slate-800 tracking-wider text-xs mb-6">
            Institutional Schools
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-16">
              <div className="w-10 h-10 border-4 border-asceta-blue border-t-transparent rounded-full animate-spin" />
            </div>
          ) : schools.length === 0 ? (
            <div className="bg-white border border-slate-200/50 rounded-2xl p-8 text-center text-slate-400 text-sm shadow-sm">
              No academic schools available at this time.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {schools.map((school) => (
                <div
                  key={school.id}
                  className="bg-white border border-slate-200/50 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
                >
                  <div className="h-52 overflow-hidden bg-slate-100 relative">
                    <img
                      src={school.image_url || "/images/academics_image.jpg"}
                      alt={school.name}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      onError={(e) => {
                        const img = e.target as HTMLImageElement;
                        if (!img.src.includes('academics_image.jpg')) {
                          img.src = '/images/academics_image.jpg';
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <span className="bg-asceta-gold text-slate-950 text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider">
                        Active School
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-slate-800 group-hover:text-asceta-blue transition-colors">{school.name}</h3>
                    <p className="text-xs sm:text-sm text-slate-500 mt-2.5 leading-relaxed">{school.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Rebranded Programmes Showcase Grid */}
        <div>
          <div className="border-l-4 border-asceta-blue pl-3 font-extrabold uppercase text-slate-800 tracking-wider text-xs mb-6">
            NCE Programmes Catalog
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programCategories.map((prog, index) => (
              <div 
                key={index}
                className="bg-white border border-slate-200/50 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shadow-inner shrink-0 group-hover:scale-110 transition-transform duration-300 ${prog.color}`}>
                    {prog.icon}
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm sm:text-base group-hover:text-asceta-blue transition-colors">
                    {prog.title}
                  </h4>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">
                  {prog.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Academics;
