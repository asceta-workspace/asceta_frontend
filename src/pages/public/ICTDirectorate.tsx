
const ICTDirectorate = () => {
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
            src="/images/slide_library.jpg"
            alt="Admissions Banner Background"
            className="w-full h-full object-cover opacity-12 mix-blend-overlay"
          />
        </div>
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-blue-500/20 rounded-full blur-2xl pointer-events-none"></div>

        <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
          <span className="bg-asceta-gold text-slate-950 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block shadow-md animate-pulse-subtle">
            ICT Directorate
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-4 uppercase animate-float-slow">
            ICT Directorate
          </h1>
          <div className="w-16 h-1 bg-asceta-gold rounded mx-auto my-4"></div>
          <p className="text-blue-100/90 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Empowering Education Through Advanced Technology, Infrastructure, and Innovation
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        
        {/* Meet the Director Section */}
        <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-10 shadow-md mb-12 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7">
              <span className="text-xs font-bold text-asceta-blue uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
                Welcome Message
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mt-3 mb-4">
                Meet the Director
              </h2>
              <div className="relative pl-4 border-l-2 border-asceta-gold my-4 italic text-slate-600 text-sm sm:text-base leading-relaxed">
                "On behalf of the staff and technical team at the ICT Directorate, I am delighted to welcome you to our digital gateway. In an era driven by rapid technological innovations, the ICT Directorate is at the forefront of driving Abia State College of Education (Technical), Arochukwu's academic and administrative success. Our focus is on providing a state-of-the-art technological environment, ensuring that both our students and staff have the tools, connectivity, and skills required to excel in their academic and professional pursuits."
              </div>
              <p className="text-slate-500 text-xs sm:text-sm font-semibold mt-4">
                — Director, ICT Services
              </p>
              <div className="mt-6">
                <button 
                  onClick={() => alert("The full ICT Directorate report is currently available at the administrative building.")} 
                  className="border-2 border-asceta-blue hover:bg-asceta-blue hover:text-white text-asceta-blue px-6 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-sm duration-300 hover:scale-[1.02]"
                >
                  Read Director Statement
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative">
              <div className="relative overflow-hidden rounded-3xl shadow-xl border border-slate-200/50 bg-slate-50 p-2 group">
                <img
                  src="/images/ict_image.webp"
                  alt="ICT Laboratory"
                  className="w-full h-72 object-cover object-center rounded-2xl group-hover:scale-[1.02] transition-transform duration-500"
                  onError={(e) => {
                    const img = e.target as HTMLImageElement;
                    if (!img.src.includes('slide_library.jpg')) {
                      img.src = '/images/slide_library.jpg';
                    }
                  }}
                />
                <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 px-4 py-3 rounded-xl border border-white/10 backdrop-blur-sm">
                  <p className="text-white text-[10px] sm:text-xs text-center font-bold leading-normal">
                    ULTRA MODERN ICT LABORATORY ENVIRONMENT
                    <br />
                    <span className="text-asceta-gold font-medium">24/7 Academic Study Power Supply</span>
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* About the ICT Directorate */}
        <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-md mb-12">
          <div className="border-l-4 border-asceta-blue pl-3 font-extrabold uppercase text-slate-800 tracking-wider text-xs mb-4">
            About the Directorate
          </div>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            The Information Communication Technology (ICT) Directorate is the central hub for technological infrastructure and services at Abia State College of Education (Technical), Arochukwu. We oversee the design, implementation, and maintenance of the college's enterprise systems, networks, and e-learning platforms. Our goal is to foster digital literacy and support technical research across all academic departments, preparing candidates for technical knowledge and managerial roles in Nigeria's expanding digital economy.
          </p>
        </div>

        {/* Mission and Vision Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Mission Card */}
          <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between hover:shadow-lg transition-shadow duration-300">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-asceta-blue flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                    <circle cx="12" cy="12" r="6" stroke="currentColor" strokeWidth="2" />
                    <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800">Mission Statement</h3>
              </div>
              
              <div className="space-y-4">
                {[
                  "Instruct competence on the applied sciences, technology and commerce at the sub-professional level.",
                  "Prepare candidates for technical knowledge and managerial skills necessary for industrial, agricultural, and general economic development of Nigeria.",
                  "Develop compute-capable teachers in technical fields for primary and junior secondary school clusters in accordance with standard frameworks."
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <span className="text-asceta-gold font-serif text-2xl flex-shrink-0 leading-none">“</span>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Vision Card */}
          <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-md flex flex-col justify-between hover:shadow-lg transition-shadow duration-300">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-asceta-gold/10 text-asceta-gold-dark flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-slate-800">Vision Statement</h3>
              </div>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                To be a leading technical instruction department, producing skilled professionals who drive innovation and contribute to national development through excellence in teaching, database administration, research, and support service.
              </p>
            </div>
            
            <div className="mt-8 border-t border-slate-100 pt-4 text-xs font-semibold text-slate-400">
              ICT Department Leadership Core
            </div>
          </div>
        </div>

        {/* Our Objectives Grid */}
        <div className="mb-12">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold text-asceta-blue uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
              Strategic Blueprint
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mt-3 mb-2">
              Our Objectives
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Strategic goals that guide our commitment to digital excellence in education.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Objective 1 */}
            <div className="bg-white border border-slate-200/50 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group hover:-translate-y-1">
              <div className="w-14 h-14 rounded-full bg-blue-50 text-asceta-blue flex items-center justify-center mb-4 group-hover:bg-asceta-blue group-hover:text-white transition-all duration-300 shadow-inner">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-base font-bold text-slate-800 mb-2">Digital Learning Access</h3>
              <p className="text-slate-500 text-xs leading-relaxed">Ensuring all candidates and academic staff have access to modern e-learning tools and databases.</p>
            </div>

            {/* Objective 2 */}
            <div className="bg-white border border-slate-200/50 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group hover:-translate-y-1">
              <div className="w-14 h-14 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-inner">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-base font-bold text-slate-800 mb-2">Administrative Efficiency</h3>
              <p className="text-slate-500 text-xs leading-relaxed">Streamlining college databases and portal setups through automated procedures.</p>
            </div>

            {/* Objective 3 */}
            <div className="bg-white border border-slate-200/50 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group hover:-translate-y-1">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 shadow-inner">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h3 className="text-base font-bold text-slate-800 mb-2">Cybersecurity & Integrity</h3>
              <p className="text-slate-500 text-xs leading-relaxed">Protecting institutional data assets, student records, and server architectures.</p>
            </div>

            {/* Objective 4 */}
            <div className="bg-white border border-slate-200/50 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group hover:-translate-y-1">
              <div className="w-14 h-14 rounded-full bg-asceta-gold/10 text-asceta-gold-dark flex items-center justify-center mb-4 group-hover:bg-asceta-gold-dark group-hover:text-white transition-all duration-300 shadow-inner">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-base font-bold text-slate-800 mb-2">Technical Literacy</h3>
              <p className="text-slate-500 text-xs leading-relaxed">Promoting digital literacy, computing courses, and tech workshops college-wide.</p>
            </div>

          </div>
        </div>

        {/* Our Services Section */}
        <div className="mb-12">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold text-asceta-blue uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
              What We Offer
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mt-3 mb-2">
              Our Core Services
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              Standardized computing services provided by the college for staff and candidates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 justify-center">
            
            {[
              {
                title: "ICDL Certification",
                desc: "International Computer Driving License qualification programs structured for digital workspaces.",
                icon: (
                  <svg className="w-8 h-8 text-asceta-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                ),
                color: "border-blue-100 bg-blue-50/10 text-asceta-blue"
              },
              {
                title: "CBT Testing Centre",
                desc: "Equipped Computer-Based Examination center serving local tests and joint matriculation assessments.",
                icon: (
                  <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                ),
                color: "border-indigo-100 bg-indigo-50/10 text-indigo-600"
              },
              {
                title: "TERAS result portal",
                desc: "Tertiary Education Results Analytic System coordinating assessment archives and transcript compilation.",
                icon: (
                  <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                ),
                color: "border-emerald-100 bg-emerald-50/10 text-emerald-600"
              },
              {
                title: "BIMS biodata system",
                desc: "Biodata Information Management System capturing administrative files and biometric registrations.",
                icon: (
                  <svg className="w-8 h-8 text-asceta-gold-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                  </svg>
                ),
                color: "border-asceta-gold/20 bg-asceta-gold/5 text-asceta-gold-dark"
              },
              {
                title: "General ICT Helpdesk",
                desc: "College technical helpdesk for networking, software support, database updates, and email logins.",
                icon: (
                  <svg className="w-8 h-8 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                color: "border-rose-100 bg-rose-50/10 text-rose-600"
              }
            ].map((service, index) => (
              <div
                key={index}
                className="bg-white border border-slate-200/50 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full group hover:-translate-y-1"
              >
                <div className="p-8 text-center flex-grow flex flex-col items-center">
                  <div className={`inline-flex items-center justify-center w-16 h-16 border rounded-2xl mb-5 group-hover:scale-110 transition-transform duration-300 shadow-sm ${service.color}`}>
                    {service.icon}
                  </div>
                  <h4 className="font-bold text-slate-800 text-base mb-2 group-hover:text-asceta-blue transition-colors">{service.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-[240px] mx-auto">{service.desc}</p>
                </div>
                <div className="bg-slate-50 border-t border-slate-100 py-3.5 text-center text-[10px] font-bold tracking-wider uppercase text-asceta-blue group-hover:bg-asceta-blue group-hover:text-white transition-all duration-300">
                  Service Active
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* Get In Touch Callout Card */}
        <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-10 shadow-md">
          <div className="text-center max-w-lg mx-auto mb-10">
            <span className="text-xs font-bold text-asceta-blue uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
              Support Desk
            </span>
            <h2 className="text-2xl font-bold text-slate-800 mt-3 mb-2">Get In Touch</h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">Have questions or need database credentials support? Our technical team is available.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8 text-sm">
            {/* Phone */}
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl text-center flex flex-col items-center group hover:bg-white hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-asceta-blue flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Hotline</p>
              <p className="text-slate-700 font-semibold mt-1.5 text-xs">+234 803 948 1073</p>
            </div>

            {/* Email */}
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl text-center flex flex-col items-center group hover:bg-white hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Email</p>
              <p className="text-slate-700 font-semibold mt-1.5 text-xs">ict@asceta.edu.ng</p>
            </div>

            {/* Office */}
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl text-center flex flex-col items-center group hover:bg-white hover:shadow-md transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-asceta-gold/10 text-asceta-gold-dark flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Office</p>
              <p className="text-slate-700 font-semibold mt-1.5 text-xs">ICT Block, Main Campus</p>
            </div>
          </div>

          <div className="text-center">
            <button onClick={() => alert("Please send your tech support inquiry email directly to ict@asceta.edu.ng. Our administrators will respond within 24 hours.")} className="bg-gradient-to-r from-asceta-blue to-asceta-dark-blue hover:from-blue-700 hover:to-blue-900 text-white font-semibold rounded-xl text-sm px-8 py-3 shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02]">
              Submit Helpdesk Ticket
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ICTDirectorate;
