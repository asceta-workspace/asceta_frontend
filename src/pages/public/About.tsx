import { Link } from 'react-router-dom';

const About = () => {
  const stats = [
    {
      value: "5,000+",
      label: "Active Students",
      icon: (
        <svg className="w-8 h-8 text-asceta-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      )
    },
    {
      value: "6",
      label: "Academic Schools",
      icon: (
        <svg className="w-8 h-8 text-asceta-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    },
    {
      value: "100%",
      label: "Accredited Programs",
      icon: (
        <svg className="w-8 h-8 text-asceta-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      value: "30+",
      label: "Years of Excellence",
      icon: (
        <svg className="w-8 h-8 text-asceta-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    }
  ];

  const roadmapSteps = [
    {
      step: "01",
      title: "Explore Programmes",
      desc: "Browse our academic schools and departments to find the study path that aligns with your professional aspirations.",
      linkText: "Explore Schools",
      linkTo: "/academics"
    },
    {
      step: "02",
      title: "Check Requirements",
      desc: "Verify admission qualifications, exam credentials, and cut-off points required for NCE admissions.",
      linkText: "View Requirements",
      linkTo: "/admission"
    },
    {
      step: "03",
      title: "Submit Application",
      desc: "Complete our simplified online admissions application to request enrollment in your chosen programme.",
      linkText: "Apply Online",
      linkTo: "/admission/apply"
    },
    {
      step: "04",
      title: "Access Student Portal",
      desc: "Once admitted, register courses, download course slips, pay fees, and access library resources directly.",
      linkText: "Portal Login",
      linkTo: "/student/login"
    }
  ];

  return (
    <div className="min-h-screen pb-16 bg-transparent">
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

      {/* Premium Header Hero Banner */}
      <div className="bg-gradient-to-r from-asceta-dark-blue to-asceta-blue text-white py-20 px-4 relative overflow-hidden shadow-lg mb-16">
        {/* Background Image Blend */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/slide_gate.jpg"
            alt="ASCETA Campus Gate"
            className="w-full h-full object-cover opacity-15 mix-blend-overlay"
          />
        </div>
        
        {/* Glow circles */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="container mx-auto px-4 max-w-5xl text-center relative z-10">
          <span className="bg-asceta-gold text-slate-950 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider inline-block mb-4 shadow-md animate-pulse-subtle">
            ESTABLISHED 1993
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-2 uppercase animate-float-slow">
            About ASCETA
          </h1>
          <div className="w-20 h-1 bg-asceta-gold rounded mx-auto my-5"></div>
          
          {/* Clear Value Proposition */}
          <p className="text-slate-100/90 text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed font-medium">
            Pioneering Technical & Vocational Education, Shaping the Future of Next-Generation Educators and Technical Leaders.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-5xl">
        
        {/* Section: Institutional Profile Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="h-px w-8 bg-asceta-gold"></span>
              <span className="text-xs font-bold tracking-wider text-asceta-gold uppercase">Institutional Profile</span>
            </div>
            <h2 className="text-3xl font-extrabold text-slate-800 leading-tight">
              A Legacy of Technical Teacher Excellence
            </h2>
            <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
              Abia State College of Education (Technical) Arochukwu (ASCETA) is a leading institution of higher learning, chartered in 1993 with the core mandate of producing top-tier educators, technical specialists, and innovators. Located in the historic town of Arochukwu, the college bridges the educational and industrial gap by preparing technical and vocational teachers who power primary, secondary, and tertiary schools across the nation.
            </p>
            <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
              Through our specialized Nigeria Certificate in Education (NCE) and professional programmes, ASCETA blends rigorous pedagogical training with hands-on workshop practices. Our students develop the technical competencies, problem-solving skills, and academic foundations required to thrive in a dynamically changing global landscape.
            </p>
          </div>
          
          <div className="lg:col-span-5 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-asceta-gold/20 to-blue-500/10 rounded-3xl -rotate-3 transform scale-105 pointer-events-none"></div>
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200/50 bg-white p-2">
              <img
                src="/images/slide_gate.jpg"
                alt="ASCETA Campus Gate"
                className="w-full h-80 object-cover rounded-2xl hover:scale-[1.02] transition-transform duration-500"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/school_image.png';
                }}
              />
            </div>
          </div>
        </div>

        {/* Section: Key Statistics Showcase */}
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/50 rounded-3xl p-8 shadow-xl mb-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-asceta-gold/5 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
            {stats.map((stat, index) => (
              <div key={index} className="flex flex-col items-center p-4 hover:scale-105 transition-transform duration-300">
                <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-4 border border-slate-100 shadow-sm">
                  {stat.icon}
                </div>
                <span className="text-3xl sm:text-4xl font-extrabold text-slate-800 tracking-tight">
                  {stat.value}
                </span>
                <span className="text-slate-500 text-xs sm:text-sm font-semibold mt-2 uppercase tracking-wide">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Vision, Mission & Core Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {/* Vision Card */}
          <div className="bg-white/80 backdrop-blur-md border-t-4 border-t-asceta-gold border border-slate-200/40 rounded-3xl p-8 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-asceta-gold/10 text-asceta-gold-dark flex items-center justify-center mb-6">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">Our Vision</h3>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base flex-grow">
              To be a world-class College of Education committed to excellence in teacher training, technical education, and community service.
            </p>
          </div>

          {/* Mission Card */}
          <div className="bg-white/80 backdrop-blur-md border-t-4 border-t-asceta-blue border border-slate-200/40 rounded-3xl p-8 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-blue-50 text-asceta-blue flex items-center justify-center mb-6">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">Our Mission</h3>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base flex-grow">
              To produce high-quality educators, conduct innovative research in education, and provide community service that addresses educational and technical challenges.
            </p>
          </div>

          {/* Core Values Card */}
          <div className="bg-white/80 backdrop-blur-md border-t-4 border-t-asceta-gold border border-slate-200/40 rounded-3xl p-8 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col">
            <div className="w-12 h-12 rounded-xl bg-asceta-gold/10 text-asceta-gold-dark flex items-center justify-center mb-6">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-4">Core Values</h3>
            <div className="space-y-2 text-sm sm:text-base flex-grow text-slate-600">
              <div className="flex items-start gap-2">
                <span className="text-asceta-gold font-bold">•</span>
                <p><strong>Excellence:</strong> Maintaining top educational standard & rigour.</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-asceta-gold font-bold">•</span>
                <p><strong>Innovation:</strong> Advancing technology, tools & learning systems.</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-asceta-gold font-bold">•</span>
                <p><strong>Integrity:</strong> Upholding moral clarity, fairness, & transparency.</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-asceta-gold font-bold">•</span>
                <p><strong>Service:</strong> Supporting community outreach & student growth.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Section: Guidance Timeline / Onboarding ("What to do first") */}
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/50 rounded-3xl p-8 shadow-md mb-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-block bg-asceta-gold/10 text-asceta-gold-dark text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
              Onboarding Roadmap
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800">
              Your Journey Starts Here
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2">
              If you are new to the ASCETA portal, follow these steps to explore our programmes, check eligibility, and submit your admission application.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {roadmapSteps.map((step, index) => (
              <div key={index} className="relative flex flex-col h-full bg-slate-50/50 border border-slate-100 rounded-2xl p-6 hover:shadow-md transition-shadow">
                <div className="text-3xl font-extrabold text-asceta-gold/30 mb-4 font-mono">
                  {step.step}
                </div>
                <h4 className="text-base font-bold text-slate-800 mb-2">
                  {step.title}
                </h4>
                <p className="text-slate-500 text-xs sm:text-sm leading-relaxed flex-grow">
                  {step.desc}
                </p>
                <Link
                  to={step.linkTo}
                  className="text-asceta-blue hover:text-asceta-dark-blue font-bold text-xs sm:text-sm inline-flex items-center gap-1 mt-4 transition-colors group"
                >
                  {step.linkText}
                  <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Section: Bottom Prominent Call-to-Actions (CTAs) */}
        <div className="bg-gradient-to-br from-asceta-dark-blue to-asceta-blue text-white rounded-3xl p-8 sm:p-12 shadow-xl text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-52 h-52 bg-asceta-gold/20 rounded-full blur-2xl pointer-events-none"></div>

          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4 relative z-10">
            Empower Your Future with Technical Leadership
          </h3>
          <p className="text-blue-100/90 text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed relative z-10">
            Join a vibrant community of educators, technicians, and innovators. Our admission portal is open and enrolling for the new NCE academic session.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center relative z-10">
            <Link
              to="/admission/apply"
              className="w-full sm:w-auto bg-gradient-to-r from-asceta-gold to-asceta-gold-dark hover:from-asceta-gold-dark hover:to-asceta-gold text-slate-950 font-bold px-8 py-3.5 rounded-xl text-sm sm:text-base transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 text-center"
            >
              Apply Online Now
            </Link>
            <Link
              to="/academics"
              className="w-full sm:w-auto border border-white/40 hover:border-white text-white font-bold px-8 py-3.5 rounded-xl text-sm sm:text-base transition-all hover:bg-white/10 text-center"
            >
              Browse Programmes
            </Link>
            <Link
              to="/student/login"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-3.5 rounded-xl text-sm sm:text-base transition-all text-center"
            >
              Portal Login
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
