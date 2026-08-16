import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useAdControlSync } from '../../utils/adControlSync';

const Admission = () => {
  const [admissionImage, setAdmissionImage] = useState(() => {
    return localStorage.getItem("asceta_admission_image") || "/images/new_admission.png";
  });

  const updateImage = useCallback((key?: string) => {
    if (!key || key === 'asceta_admission_image') {
      const saved = localStorage.getItem("asceta_admission_image") || "/images/new_admission.png";
      setAdmissionImage(saved);
      const link = document.getElementById('flyer-link') as HTMLAnchorElement;
      if (link) {
        link.href = saved;
      }
    }
  }, []);

  useAdControlSync(updateImage);

  useEffect(() => {
    window.addEventListener("focus", () => updateImage());
    return () => {
      window.removeEventListener("focus", () => updateImage());
    };
  }, [updateImage]);

  const steps = [
    { 
      title: "JAMB Registration", 
      desc: "Visit any approved JAMB CBT/IPRC center to register under the UTME waiver policy and select ASCETA." 
    },
    { 
      title: "O'Level Result Verification", 
      desc: "Perform result verification on the JAMB portal (₦1,500 for one sitting, ₦2,000 for two sittings)." 
    },
    { 
      title: "Access ASCETA Application Portal", 
      desc: "Go to the ASCETA student portal and create your enrollment application account." 
    },
    { 
      title: "Fill Application Form", 
      desc: "Fill in personal records, course selection, and upload academic credentials." 
    },
    { 
      title: "Process Application Fee", 
      desc: "Complete the online fee payment securely via Interswitch WebPay." 
    },
    { 
      title: "Track JAMB CAPS Admission", 
      desc: "Monitor your Central Admissions Processing System (CAPS) profile for official admission offer acceptance and printing." 
    }
  ];

  return (
    <div className="min-h-screen pb-16 bg-slate-50/50">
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
            src="/images/slide_gate.jpg"
            alt="Admissions Banner Background"
            className="w-full h-full object-cover opacity-15 mix-blend-overlay"
          />
        </div>
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-blue-500/20 rounded-full blur-2xl pointer-events-none"></div>

        <div className="container mx-auto px-4 max-w-5xl text-center relative z-10">
          <span className="bg-asceta-gold text-slate-950 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block mb-4 shadow-md animate-pulse-subtle">
            2026/2027 Session
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mt-4 uppercase animate-float-slow">
            Admissions & Entry Policy
          </h1>
          <div className="w-16 h-1 bg-asceta-gold rounded mx-auto my-4"></div>
          <p className="text-slate-100/90 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed font-medium">
            Nigeria Certificate in Education (NCE) Admission Requirements under the New Federal Government & JAMB Directives.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl">
        
        {/* Urgent Policy Notice Alert Card */}
        <div className="mb-10 bg-amber-50 border-l-4 border-amber-500 rounded-r-2xl p-6 shadow-md">
          <div className="flex gap-4 items-start">
            <div className="bg-amber-100 text-amber-800 p-2.5 rounded-xl shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <div>
              <h3 className="text-base font-bold text-amber-900 uppercase tracking-wide">
                New NCE Entry Mandate
              </h3>
              <p className="text-amber-800 text-xs sm:text-sm mt-1.5 leading-relaxed font-medium">
                Under the new 2026/2027 admission policy, the Federal Government and JAMB have mandated that the <strong>Nigeria Certificate in Education (NCE) is the sole entry route</strong> for Colleges of Education in Nigeria.
              </p>
              <div className="bg-white/60 rounded-xl p-3 mt-3 border border-amber-200 text-amber-900 text-xs leading-relaxed font-semibold">
                ⚠ Admissions into affiliated degree programs, as well as direct entry into 100 or 200-level degree programs, have been officially phased out.
              </div>
            </div>
          </div>
        </div>

        {/* Admission Flyer Image Section */}
        <div className="mb-12 rounded-3xl overflow-hidden shadow-xl border border-slate-200/50 bg-white p-2">
          <a href={admissionImage} target="_blank" rel="noopener noreferrer" title="Click to view full-size flyer" id="flyer-link">
            <img
              src={admissionImage}
              alt="Admission Information Flyer"
              className="w-full rounded-2xl object-cover hover:scale-[1.01] transition-transform duration-300 cursor-zoom-in"
              onError={(e) => {
                const img = e.target as HTMLImageElement;
                img.src = '/images/abia_state_admission.jpg';
                const link = document.getElementById('flyer-link') as HTMLAnchorElement;
                if (link) link.href = '/images/abia_state_admission.jpg';
              }}
            />
          </a>
        </div>

        {/* Dynamic Detailed Requirements Section */}
        <div className="space-y-6 mb-12">
          
          {/* Card 1: UTME Waiver */}
          <div className="bg-white border border-slate-200/60 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3.5 mb-4">
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-asceta-blue flex items-center justify-center font-bold text-xs shrink-0">1</span>
              <h3 className="text-base font-bold text-slate-800 uppercase tracking-wide">UTME Waiver & Alternative Screening</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ml-2">
              <div className="bg-slate-50/80 border border-slate-100 rounded-2xl p-4">
                <span className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-wider block mb-1">
                  ✓ UTME Exemption
                </span>
                <p className="text-slate-650 text-xs sm:text-sm leading-relaxed">
                  You are no longer required to write the JAMB UTME for admission into NCE programs.
                </p>
              </div>
              <div className="bg-slate-50/80 border border-slate-100 rounded-2xl p-4">
                <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-wider block mb-1">
                  ✎ Mandatory Registration
                </span>
                <p className="text-slate-650 text-xs sm:text-sm leading-relaxed">
                  Even with the UTME waiver, you must register with JAMB and process your admission through the Central Admissions Processing System (CAPS).
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: O'Level Criteria */}
          <div className="bg-white border border-slate-200/60 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3.5 mb-4">
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-asceta-blue flex items-center justify-center font-bold text-xs shrink-0">2</span>
              <h3 className="text-base font-bold text-slate-800 uppercase tracking-wide">O'Level Academic Requirements</h3>
            </div>
            <div className="space-y-4 ml-2">
              <div className="bg-slate-50/80 border border-slate-100 rounded-2xl p-4 space-y-2">
                <p className="text-slate-650 text-xs sm:text-sm leading-relaxed">
                  The minimum admissible qualifications for Nigeria Certificate in Education (NCE) awarding institutions are:
                </p>
                <ul className="text-xs text-slate-700 space-y-1.5 pl-4 list-disc font-medium">
                  <li><strong>Five (5) O'Level credit passes</strong> at not more than two (2) sittings in WAEC, NECO, or NABTEB.</li>
                  <li>Compulsory credits must include <strong>English Language</strong> and <strong>Mathematics</strong>.</li>
                  <li>At least <strong>two (2) credits</strong> must be directly relevant to your intended major/programme of study.</li>
                </ul>
              </div>

              <div className="bg-rose-50/50 border border-rose-100 rounded-2xl p-4 flex gap-3 items-start">
                <div className="bg-rose-100 text-rose-700 px-2 py-0.5 rounded text-[10px] font-extrabold uppercase shrink-0 mt-0.5">
                  Verification Required
                </div>
                <p className="text-slate-650 text-xs leading-relaxed">
                  All candidates must undergo mandatory O'Level result verification on the JAMB portal. Verification costs <strong>₦1,500 for one sitting</strong> and <strong>₦2,000 for two sittings</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* Card 3: Transition Rules */}
          <div className="bg-white border border-slate-200/60 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3.5 mb-4">
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-asceta-blue flex items-center justify-center font-bold text-xs shrink-0">3</span>
              <h3 className="text-base font-bold text-slate-800 uppercase tracking-wide">Transition & Enrollment Rules</h3>
            </div>
            <div className="bg-slate-50/80 border border-slate-100 rounded-2xl p-4 ml-2">
              <span className="text-[10px] font-extrabold text-rose-600 uppercase tracking-wider block mb-1">
                🚫 No Degree Migrations
              </span>
              <p className="text-slate-650 text-xs sm:text-sm leading-relaxed">
                Any new enrollee for the 2026 academic session must commit to the standard NCE programme pathway. Exemption from writing the UTME is provided, but registration must be completed at any authorized CBT/IPRC center to have admissions processed through the Central Admissions Processing System (CAPS).
              </p>
            </div>
          </div>

        </div>

        {/* Dynamic Vertical Steps Timeline */}
        <div className="bg-white border border-slate-200/60 rounded-3xl p-6 sm:p-8 shadow-md mb-12">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-asceta-gold/10 text-asceta-gold-dark flex items-center justify-center shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
              </svg>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-800">
              Admission Registration Steps
            </h2>
          </div>

          <div className="relative border-l border-slate-200/80 ml-4 pl-8 space-y-8">
            {steps.map((step, idx) => (
              <div key={idx} className="relative">
                {/* Step indicator circle */}
                <div className="absolute -left-12 top-0.5 w-8 h-8 rounded-full bg-slate-50 border border-slate-200 text-slate-600 flex items-center justify-center font-bold text-xs shadow-sm">
                  {idx + 1}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-base">{step.title}</h4>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Button Section */}
        <div className="text-center mb-12 space-y-3">
          <Link
            to="/admission/apply"
            className="inline-block bg-gradient-to-r from-asceta-gold to-asceta-gold-dark hover:from-asceta-gold-dark hover:to-asceta-gold text-slate-950 px-10 py-4 rounded-xl font-bold text-sm sm:text-base transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
          >
            Apply for NCE Programme
          </Link>
          <div className="flex justify-center items-center gap-2 text-slate-500 text-xs">
            <svg className="w-4 h-4 text-emerald-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span>Application fee payments secured by <strong>Interswitch WebPay</strong></span>
          </div>
        </div>

        {/* Professional Contact Card */}
        <div className="bg-gradient-to-br from-asceta-dark-blue to-asceta-blue text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
          
          <h3 className="text-lg font-bold text-white mb-4 relative z-10">
            For admissions support & enquiries, contact:
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10 text-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div>
                <p className="text-blue-200 text-xs uppercase font-bold tracking-wider">Office</p>
                <p className="font-semibold mt-0.5 text-white">Admissions Office, Block A</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-blue-200 text-xs uppercase font-bold tracking-wider">Email Address</p>
                <p className="font-semibold mt-0.5 text-white">admissions@asceta.edu.ng</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="text-blue-200 text-xs uppercase font-bold tracking-wider">Phone Hotline</p>
                <p className="font-semibold mt-0.5 text-white">+234 (0) 8021234567</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 text-blue-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-blue-200 text-xs uppercase font-bold tracking-wider">Office Hours</p>
                <p className="font-semibold mt-0.5 text-white">Mon - Fri: 8:00 AM - 4:00 PM</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Admission;
