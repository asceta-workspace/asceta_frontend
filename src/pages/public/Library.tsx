// Dr. Alvan Azinna Ikoku Library page component
import { useState, useEffect } from "react";
import api from "../../services/api";
import BackgroundMotion from "../../components/BackgroundMotion";

interface Leader {
  id?: number;
  name: string;
  position: string;
  image: string;
  bio: string;
  email: string;
  alternateEmail?: string;
  category: string;
}

interface ManagementMember {
  id: number;
  name: string;
  position: string;
  image_url: string | null;
  bio: string;
  email: string | null;
  alternate_email: string | null;
}

const Library = () => {
  const [activeTab, setActiveTab] = useState<"about" | "portal" | "resources">("about");
  const [activeSubTab, setActiveSubTab] = useState<"vision-mission" | "history" | "director" | "services" | "hours">("vision-mission");
  const [librarian, setLibrarian] = useState<Leader | null>(null);
  const [loadingLibrarian, setLoadingLibrarian] = useState(true);

  useEffect(() => {
    api.get("/management")
      .then((res) => {
        const members: ManagementMember[] = res.data || [];
        const found = members.find((m) =>
          m.position && (
            m.position.toLowerCase().includes("librarian") ||
            m.position.toLowerCase().includes("library")
          )
        );
        if (found) {
          setLibrarian({
            id: found.id,
            name: found.name,
            position: found.position,
            image: found.image_url || "/images/librarian.png",
            bio: found.bio,
            email: found.email || "",
            alternateEmail: found.alternate_email || undefined,
            category: "Management",
          });
        }
      })
      .catch((err) => console.error("Failed to load librarian:", err))
      .finally(() => setLoadingLibrarian(false));
  }, []);

  const defaultLibrarian: Leader = {
    name: "Dr. Mrs. Patricia Uzoma Maduako",
    position: "College Librarian",
    image: "/images/librarian.png",
    bio: "Dr. Mrs. Patricia Uzoma Maduako is the College Librarian of Abia State College of Education (Technical), Arochukwu (ASCETA). A seasoned librarian with extensive experience in academic library management, cataloguing, and e-learning systems. She leads the administration and technological advancement of the Dr. Alvan Azinna Ikoku Library, ensuring students and staff have access to the highest quality educational and research resources.",
    email: "librarian@asceta.edu.ng",
    category: "Management",
  };

  const activeLibrarian = librarian || defaultLibrarian;

  const eResources = [
    {
      name: "IG PUBLISHING 4 E-BOOKS",
      url: "https://portal.igpublish.com/iglibrary/",
      desc: "Comprehensive collection of educational and vocational electronic books across multiple study tracks.",
      badge: "E-Books",
      color: "from-blue-600 to-indigo-600 shadow-blue-500/20",
    },
    {
      name: "JGATE",
      url: "https://gejl.jgatenext.com",
      desc: "A massive electronic gateway to global journal literature, offering index citation and search filters.",
      badge: "Journals & Articles",
      color: "from-amber-600 to-orange-600 shadow-orange-500/20",
    },
    {
      name: "Research4Life",
      url: "https://portal.research4life.org/",
      desc: "Global gateway giving developing countries access to high-quality peer-reviewed research materials.",
      badge: "Global Research",
      color: "from-emerald-600 to-teal-600 shadow-teal-500/20",
    },
    {
      name: "HINARI",
      url: "https://portal.research4life.org/content/hinari",
      desc: "One of the world's largest collections of biomedical and health literature, managed by the WHO.",
      badge: "Health & Medicine",
      color: "from-rose-600 to-red-600 shadow-red-500/20",
    },
    {
      name: "AGORA",
      url: "https://agora.research4life.org/",
      desc: "Access to Global Online Research in Agriculture, providing critical food and agricultural databases.",
      badge: "Agriculture & Science",
      color: "from-green-600 to-emerald-700 shadow-green-500/20",
    },
    {
      name: "ARDI",
      url: "https://ardi.research4life.org/",
      desc: "Access to Research for Development and Innovation, supporting research in science and tech fields.",
      badge: "Innovation & Tech",
      color: "from-purple-600 to-indigo-700 shadow-purple-500/20",
    },
    {
      name: "GOALI",
      url: "https://portal.research4life.org/content/goali",
      desc: "Global Online Access to Legal Information, providing academic journals and books on law and criminology.",
      badge: "Law & Governance",
      color: "from-cyan-600 to-blue-700 shadow-cyan-500/20",
    },
    {
      name: "OARE",
      url: "https://portal.research4life.org/content/oare",
      desc: "Online Access to Research in the Environment, offering environmental science resources.",
      badge: "Environmental Science",
      color: "from-teal-600 to-green-700 shadow-teal-500/20",
    },
  ];

  return (
    <div className="min-h-screen pb-20 relative">
      <BackgroundMotion />

      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes pulse-subtle {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.03); opacity: 0.97; }
        }
        .animate-float-slow {
          animation: float-slow 5s ease-in-out infinite;
        }
        .animate-pulse-subtle {
          animation: pulse-subtle 4s ease-in-out infinite;
        }
      `}</style>

      {/* Main Hero Banner */}
      <div className="bg-slate-900 text-white py-16 px-4 relative overflow-hidden shadow-lg mb-12">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/slide_library.jpg"
            alt="Library Banner Background"
            className="w-full h-full object-cover opacity-50"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/images/academics_image.jpg";
            }}
          />
          {/* Dark gradient overlay for text contrast while letting natural image colors show */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-slate-950/20"></div>
        </div>
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>

        <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
          <span className="bg-asceta-gold text-slate-950 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider inline-block shadow-md animate-pulse-subtle">
            Academic & Research Heart of ASCETA
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-4 uppercase animate-float-slow text-white drop-shadow-md">
            Dr. Alvan Azinna Ikoku Library
          </h1>
          <div className="w-20 h-1 bg-asceta-gold rounded mx-auto my-4"></div>
          <p className="text-blue-100/90 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Empowering students and staff to achieve academic excellence and lifelong learning through exceptional resources, innovative services, and collaborative spaces.
          </p>
          <p className="text-asceta-gold text-xs sm:text-sm font-semibold tracking-wide mt-6 italic drop-shadow-sm">
            Motto: Your Satisfaction is Our Delight
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        {/* Main Tab Navigation */}
        <div className="flex flex-wrap gap-2 justify-center border-b border-slate-200 pb-4 mb-8">
          <button
            onClick={() => setActiveTab("about")}
            className={`px-6 py-3 rounded-full font-bold text-sm sm:text-base transition-all duration-300 ${
              activeTab === "about"
                ? "bg-[#1e326b] text-white shadow-md shadow-blue-900/20"
                : "bg-white text-slate-600 hover:text-[#1e326b] hover:bg-slate-50 border border-slate-200"
            }`}
          >
            About The Library
          </button>
          <button
            onClick={() => setActiveTab("portal")}
            className={`px-6 py-3 rounded-full font-bold text-sm sm:text-base transition-all duration-300 ${
              activeTab === "portal"
                ? "bg-[#1e326b] text-white shadow-md shadow-blue-900/20"
                : "bg-white text-slate-600 hover:text-[#1e326b] hover:bg-slate-50 border border-slate-200"
            }`}
          >
            Virtual Library Portal
          </button>
          <button
            onClick={() => setActiveTab("resources")}
            className={`px-6 py-3 rounded-full font-bold text-sm sm:text-base transition-all duration-300 ${
              activeTab === "resources"
                ? "bg-[#1e326b] text-white shadow-md shadow-blue-900/20"
                : "bg-white text-slate-600 hover:text-[#1e326b] hover:bg-slate-50 border border-slate-200"
            }`}
          >
            Electronic Resources (E-Resources)
          </button>
        </div>

        {/* Tab 1: About the Library */}
        {activeTab === "about" && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* About Sub-tab Navigation */}
            <div className="lg:col-span-1 flex flex-col gap-2">
              <button
                onClick={() => setActiveSubTab("vision-mission")}
                className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  activeSubTab === "vision-mission"
                    ? "bg-slate-100 text-[#1e326b] border-l-4 border-asceta-gold"
                    : "bg-white/80 text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-slate-200/50"
                }`}
              >
                Vision & Mission
              </button>
              <button
                onClick={() => setActiveSubTab("history")}
                className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  activeSubTab === "history"
                    ? "bg-slate-100 text-[#1e326b] border-l-4 border-asceta-gold"
                    : "bg-white/80 text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-slate-200/50"
                }`}
              >
                History & Sections
              </button>
              <button
                onClick={() => setActiveSubTab("director")}
                className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  activeSubTab === "director"
                    ? "bg-slate-100 text-[#1e326b] border-l-4 border-asceta-gold"
                    : "bg-white/80 text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-slate-200/50"
                }`}
              >
                Director's Desk (Librarian)
              </button>
              <button
                onClick={() => setActiveSubTab("services")}
                className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  activeSubTab === "services"
                    ? "bg-slate-100 text-[#1e326b] border-l-4 border-asceta-gold"
                    : "bg-white/80 text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-slate-200/50"
                }`}
              >
                Core Services Rendered
              </button>
              <button
                onClick={() => setActiveSubTab("hours")}
                className={`w-full text-left px-4 py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                  activeSubTab === "hours"
                    ? "bg-slate-100 text-[#1e326b] border-l-4 border-asceta-gold"
                    : "bg-white/80 text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-slate-200/50"
                }`}
              >
                Hours & Eligibility
              </button>
            </div>

            {/* About Subpage Content */}
            <div className="lg:col-span-3">
              {/* Sub-tab 1: Vision & Mission */}
              {activeSubTab === "vision-mission" && (
                <div className="space-y-6 animate-[fadeIn_0.3s_ease-out]">
                  <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-sm">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-800 border-b pb-3 mb-6 flex items-center gap-2">
                      <span className="w-1.5 h-6 bg-[#1e326b] rounded-full"></span>
                      Vision Statement
                    </h2>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-blue-50 rounded-2xl text-blue-600 shrink-0">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </div>
                      <p className="text-slate-600 leading-relaxed text-base sm:text-lg italic">
                        "To be a vibrant hub of learning, innovation, and in-depth research, empowering students and staff to achieve academic excellence and lifelong learning through exceptional resources, innovative services, and collaborative spaces."
                      </p>
                    </div>
                  </div>

                  <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-sm">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-800 border-b pb-3 mb-6 flex items-center gap-2">
                      <span className="w-1.5 h-6 bg-[#1e326b] rounded-full"></span>
                      Mission Statement
                    </h2>
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600 shrink-0">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                        "To support the academic success and intellectual growth of our students, faculty, and staff by providing access to information resources of the highest quality, innovative services, and collaborative learning spaces, to sustain the teaching, learning, research, and professional programmes of the College."
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Sub-tab 2: History & Sections */}
              {activeSubTab === "history" && (
                <div className="space-y-8 animate-[fadeIn_0.3s_ease-out]">
                  <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-sm">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-800 border-b pb-3 mb-6 flex items-center gap-2">
                      <span className="w-1.5 h-6 bg-[#1e326b] rounded-full"></span>
                      History & Description
                    </h2>
                    <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
                      <p>
                        Dr Alvan Azinna Ikoku Library is the academic and research heart of the Abia State College of Education (Technical), Arochukwu (ASCETA). Established alongside the parent institution in 1993 (with academic activities commencing in 1995), the library has grown from a modest initial collection of 100 books and 27 serials into a robust, user-oriented information hub.
                      </p>
                      <p>
                        It was officially named the Dr Alvan Azinna Ikoku Library when it relocated to its modern, purpose-built facility in 2021. As a specialised college library, its core mandate is to provide high-quality intellectual support, information resources, and innovative services to advance the teaching, learning, vocational, technical, and teacher education training, and research goals of ASCETA's students and staff.
                      </p>
                      <p className="font-semibold text-slate-700">
                        The Library Building:
                      </p>
                      <p>
                        The library is housed in a prominent one-story structure located on the left upon entering the ASCETA gate. The building is strategically divided into two functional divisions to maximise technical efficiency and user satisfaction.
                      </p>
                    </div>
                  </div>

                  {/* Divisions */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Technical Division */}
                    <div className="bg-white border border-slate-200/50 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                          </svg>
                        </div>
                        <h3 className="font-extrabold text-slate-800 text-lg uppercase">Technical Services Division</h3>
                      </div>
                      <p className="text-slate-500 text-xs sm:text-sm mb-4">
                        Accommodates the administrative and technical back-end sections of the library.
                      </p>
                      <div className="space-y-4">
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                          <h4 className="font-bold text-slate-700 text-sm">Acquisitions Section</h4>
                          <p className="text-xs text-slate-500 mt-1">
                            Responsible for selecting, procuring, and receiving diverse information resources needed to support academic curriculum.
                          </p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                          <h4 className="font-bold text-slate-700 text-sm">Cataloguing and Classification</h4>
                          <p className="text-xs text-slate-500 mt-1">
                            Information materials are catalogued using AACR2 rules and classified via the Library of Congress Classification Scheme.
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Readers' Division */}
                    <div className="bg-white border border-slate-200/50 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                          </svg>
                        </div>
                        <h3 className="font-extrabold text-slate-800 text-lg uppercase">Readers' Services Division</h3>
                      </div>
                      <p className="text-slate-500 text-xs sm:text-sm mb-4">
                        Designed to bring users into direct, seamless contact with information resources.
                      </p>
                      <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                          <h4 className="font-bold text-slate-700 text-sm">Circulation Section</h4>
                          <p className="text-xs text-slate-500 mt-1">
                            Houses the main open-shelf collections arranged by five (5) schools. Home loans, main reading spaces, and lobby for collaborative reading.
                          </p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                          <h4 className="font-bold text-slate-700 text-sm">Children's Library Section</h4>
                          <p className="text-xs text-slate-500 mt-1">
                            A creative and hands-on space to groom kids and teenagers to become technically skilled, academically sound, and innovative-minded.
                          </p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                          <h4 className="font-bold text-slate-700 text-sm">Reprographic & Bindery</h4>
                          <p className="text-xs text-slate-500 mt-1">
                            Reserved for printing, photocopying, lamination, scanning, spiral binding, and hardcover binding services.
                          </p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                          <h4 className="font-bold text-slate-700 text-sm">Reference / Institutional Repository</h4>
                          <p className="text-xs text-slate-500 mt-1">
                            Non-circulating resources including encyclopedias, journals, atlases, government publications, and student projects.
                          </p>
                        </div>
                        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                          <h4 className="font-bold text-slate-700 text-sm">E-Library Section</h4>
                          <p className="text-xs text-slate-500 mt-1">
                            Features electronic resources, digital tools, modern computer systems, and high-speed internet to support web-based research.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Sub-tab 3: Director's Desk */}
              {activeSubTab === "director" && (
                <div className="animate-[fadeIn_0.3s_ease-out]">
                  <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-sm">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-800 border-b pb-3 mb-6 flex items-center gap-2">
                      <span className="w-1.5 h-6 bg-[#1e326b] rounded-full"></span>
                      Director's Desk
                    </h2>
                    
                    {loadingLibrarian ? (
                      <div className="flex justify-center items-center py-8">
                        <div className="w-8 h-8 border-2 border-asceta-blue border-t-transparent rounded-full animate-spin" />
                      </div>
                    ) : (
                      <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                        <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-3xl overflow-hidden shrink-0 border border-slate-200 bg-slate-50 shadow-inner">
                          <img
                            src={activeLibrarian.image}
                            alt={activeLibrarian.name}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = "/images/librarian_main.jpeg";
                            }}
                          />
                        </div>
                        <div className="flex-1 space-y-4 text-center md:text-left">
                          <div>
                            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-800">
                              {activeLibrarian.name}
                            </h3>
                            <p className="text-[#1e326b] text-sm sm:text-base font-semibold mt-1">
                              {activeLibrarian.position}
                            </p>
                          </div>
                          
                          <div className="w-12 h-1 bg-asceta-gold rounded mx-auto md:mx-0"></div>
                          
                          <p className="text-slate-600 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                            {activeLibrarian.bio}
                          </p>

                          {activeLibrarian.email && (
                            <div className="flex justify-center md:justify-start items-center gap-2 text-slate-500 text-sm pt-2">
                              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                              </svg>
                              <a href={`mailto:${activeLibrarian.email}`} className="hover:underline hover:text-[#1e326b]">
                                {activeLibrarian.email}
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Sub-tab 4: Core Services */}
              {activeSubTab === "services" && (
                <div className="space-y-6 animate-[fadeIn_0.3s_ease-out]">
                  <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-sm">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-800 border-b pb-3 mb-6 flex items-center gap-2">
                      <span className="w-1.5 h-6 bg-[#1e326b] rounded-full"></span>
                      Core Services Rendered
                    </h2>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 hover:shadow-md transition-shadow">
                        <div className="w-10 h-10 bg-blue-100 text-blue-700 rounded-xl flex items-center justify-center mb-3">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                          </svg>
                        </div>
                        <h4 className="font-extrabold text-slate-800 text-base">User Education & Library Tours</h4>
                        <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
                          Comprehensive orientation and guided tours at the start of each academic session to equip new students with essential retrieval, cataloguing, and search competencies.
                        </p>
                      </div>

                      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 hover:shadow-md transition-shadow">
                        <div className="w-10 h-10 bg-indigo-100 text-indigo-700 rounded-xl flex items-center justify-center mb-3">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.256 18a4.5 4.5 0 011.355-6.963 8.85 8.85 0 012.22-.777 4.5 4.5 0 014.5 0 8.85 8.85 0 012.22.777 4.5 4.5 0 011.355 6.963 8.85 8.85 0 01-11.65 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9a3 3 0 100-6 3 3 0 000 6z" />
                          </svg>
                        </div>
                        <h4 className="font-extrabold text-slate-800 text-base">Research & Query Assistance</h4>
                        <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
                          Personalised, professional guidance to help patrons navigate the physical library collections and provide them with the specific information required.
                        </p>
                      </div>

                      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 hover:shadow-md transition-shadow">
                        <div className="w-10 h-10 bg-emerald-100 text-emerald-700 rounded-xl flex items-center justify-center mb-3">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                          </svg>
                        </div>
                        <h4 className="font-extrabold text-slate-800 text-base">Current Awareness (CAS) & Selective Dissemination (SDI)</h4>
                        <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
                          Proactive alerts notifying departments and individuals when new publications or resources matching their specific research interests arrive.
                        </p>
                      </div>

                      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 hover:shadow-md transition-shadow">
                        <div className="w-10 h-10 bg-rose-100 text-rose-700 rounded-xl flex items-center justify-center mb-3">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </div>
                        <h4 className="font-extrabold text-slate-800 text-base">User-Participatory Selection</h4>
                        <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
                          A collaborative request framework allowing staff and students to suggest curriculum-relevant books for institutional acquisition.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Sub-tab 5: Hours & Eligibility */}
              {activeSubTab === "hours" && (
                <div className="space-y-6 animate-[fadeIn_0.3s_ease-out]">
                  <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-sm">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-800 border-b pb-3 mb-6 flex items-center gap-2">
                      <span className="w-1.5 h-6 bg-[#1e326b] rounded-full"></span>
                      Operational Hours & Eligibility
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Hours */}
                      <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 flex items-start gap-4 shadow-inner">
                        <div className="p-3 bg-amber-50 text-amber-600 rounded-xl shrink-0">
                          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800 text-lg">Opening Hours</h4>
                          <div className="w-12 h-0.5 bg-asceta-gold rounded my-2"></div>
                          <p className="text-sm text-slate-600 font-semibold leading-relaxed">
                            Monday to Friday
                          </p>
                          <p className="text-base text-slate-800 font-extrabold mt-1">
                            9:00 AM – 4:00 PM
                          </p>
                          <p className="text-xs text-slate-400 mt-2">
                            * Closed on weekends and public holidays.
                          </p>
                        </div>
                      </div>

                      {/* Eligibility */}
                      <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 flex items-start gap-4 shadow-inner">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-800 text-lg">Eligibility</h4>
                          <div className="w-12 h-0.5 bg-[#1e326b] rounded my-2"></div>
                          <p className="text-sm text-slate-600 leading-relaxed">
                            Dr Alvan Azinna Ikoku Library is open to all ASCETA students, staff, and external researchers or community members explicitly authorised by the College Librarian.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Virtual Library Portal */}
        {activeTab === "portal" && (
          <div className="max-w-3xl mx-auto animate-[fadeIn_0.3s_ease-out]">
            <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-10 shadow-lg text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 -mt-12 -mr-12 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none"></div>
              <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-32 h-32 bg-asceta-gold/10 rounded-full blur-2xl pointer-events-none"></div>

              <div className="w-20 h-20 bg-blue-50 text-[#1e326b] rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-inner">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 uppercase tracking-tight">
                Virtual-Library Portal
              </h2>
              <div className="w-16 h-1 bg-asceta-gold rounded mx-auto my-4"></div>
              
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl mx-auto mb-8">
                Welcome to the digital single sign-on access gateway for the Dr. Alvan Azinna Ikoku Library. Log in to search libraries catalog, access technical databases, and retrieve digital books.
              </p>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 sm:p-6 mb-8 text-left inline-block max-w-md w-full">
                <span className="text-xs uppercase font-extrabold tracking-wider text-slate-400 block mb-1">
                  Access URL
                </span>
                <a
                  href="https://iam.asceta.lib.ng/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 font-bold break-all text-sm sm:text-base hover:underline flex items-center gap-1.5"
                >
                  https://iam.asceta.lib.ng/
                  <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>

              <div>
                <a
                  href="https://iam.asceta.lib.ng/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1e326b] hover:bg-blue-900 text-white font-extrabold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5 duration-200 text-sm sm:text-base"
                >
                  Launch Virtual Portal
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: E-Resources */}
        {activeTab === "resources" && (
          <div className="space-y-8 animate-[fadeIn_0.3s_ease-out]">
            <div className="text-center max-w-xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 uppercase">
                Electronic Databases
              </h2>
              <div className="w-12 h-1 bg-asceta-gold rounded mx-auto my-3"></div>
              <p className="text-slate-500 text-sm sm:text-base">
                Click any of the licensed electronic gateways below to connect to specialized research articles, academic journals, and digital textbooks.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {eResources.map((res, index) => (
                <div
                  key={index}
                  className="bg-white border border-slate-200/50 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 bg-slate-100 px-2.5 py-1 rounded-md">
                        {res.badge}
                      </span>
                      <div className="text-[#1e326b] group-hover:scale-110 transition-transform duration-300">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                        </svg>
                      </div>
                    </div>

                    <h3 className="font-extrabold text-slate-800 text-sm sm:text-base leading-snug group-hover:text-blue-600 transition-colors">
                      {res.name}
                    </h3>

                    <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
                      {res.desc}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-100">
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-1.5 bg-gradient-to-r ${res.color} text-white font-extrabold text-xs px-4 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200`}
                    >
                      Connect Database
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Library;
