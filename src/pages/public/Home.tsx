import { useEffect, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import WelcomeModal from "../../components/WelcomeModal";
import { useAdControlSync } from "../../utils/adControlSync";

interface Event {
  id: string;
  title: string;
  description: string;
  event_date: string;
  location?: string;
  image_url?: string;
}

interface News {
  id: string;
  title: string;
  description: string;
  published_date: string;
  image_url?: string;
}

const Home = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [news, setNews] = useState<News[]>([]);
  const [loading, setLoading] = useState(true);
  const [showWelcomeModal, setShowWelcomeModal] = useState(() => {
    return !localStorage.getItem("hasSeenWelcomeModal");
  });

  // Carousel images loaded dynamically from localStorage to support AD control panel updates
  const [carouselImages, setCarouselImages] = useState<string[]>(() => {
    const saved = localStorage.getItem("asceta_carousel_images");
    return saved ? JSON.parse(saved) : [
      "/images/slide_gate.jpg",
      "/images/slide_library.jpg",
      "/images/slide_block.jpg",
      "/images/mat_slide.jpg",
      "/images/hero-1.png",
      "/images/academics_image.jpg",
      "/images/art-department.png",
      "/images/campus_project.jpg",
      "/images/citadel-building.png",
      "/images/governor_project.jpg",
      "/images/hero-2.png",
    ];
  });
  const [carouselSpeed, setCarouselSpeed] = useState<number>(() => {
    const savedSpeed = localStorage.getItem("asceta_carousel_speed");
    return savedSpeed ? parseInt(savedSpeed, 10) : 6;
  });
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const syncAdControlData = useCallback((key?: string) => {
    if (!key || key === 'asceta_carousel_images') {
      const saved = localStorage.getItem("asceta_carousel_images");
      if (saved) {
        setCarouselImages(JSON.parse(saved));
      }
    }
    if (!key || key === 'asceta_carousel_speed') {
      const savedSpeed = localStorage.getItem("asceta_carousel_speed");
      if (savedSpeed) {
        setCarouselSpeed(parseInt(savedSpeed, 10));
      }
    }
  }, []);

  useAdControlSync(syncAdControlData);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [eventsRes, newsRes] = await Promise.all([
          api.get('/events'),
          api.get('/news?limit=3')
        ]);
        const allEvents: Event[] = eventsRes.data || [];
        // Sort ascending by date and take closest 3 upcoming events
        const sorted = [...allEvents].sort(
          (a, b) => new Date(a.event_date).getTime() - new Date(b.event_date).getTime()
        );
        setEvents(sorted.slice(0, 3));
        setNews(newsRes.data || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Auto-scroll carousel with configurable speed from AD Control panel
  useEffect(() => {
    const speedMs = (carouselSpeed || 6) * 1000;
    const interval = setInterval(() => {
      setCurrentImageIndex(
        (prevIndex) => (prevIndex + 1) % carouselImages.length
      );
    }, speedMs);

    return () => clearInterval(interval);
  }, [carouselImages.length, carouselSpeed]);

  return (
    <div className="relative min-h-screen">
      {/* Watermark Logo */}
      <div
        className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center"
        style={{
          backgroundImage: "url('/images/logo.png')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "40%",
          opacity: 0.02,
        }}
      ></div>

      {/* Hero Section: Rebranded with glassmorphism overlay and smooth slide fades */}
      <section className="relative text-white min-h-[600px] flex items-center overflow-hidden py-16 sm:py-24">
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full">
            {carouselImages.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`ASCETA Campus Slide ${index + 1}`}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1500 ease-in-out filter saturate-150 contrast-105 brightness-105 ${
                  index === currentImageIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"
                }`}
                style={{ transition: 'opacity 1.5s ease-in-out, transform 6s ease-in-out' }}
              />
            ))}
            {/* Multi-layered elegant overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-900/40 to-transparent"></div>
            <div className="absolute inset-0 bg-slate-950/10"></div>
          </div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="bg-asceta-gold text-slate-950 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block mb-4 shadow-md">
              Established 1993
            </span>
            <div className="w-12 h-1 bg-asceta-gold rounded mb-4"></div>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-4 leading-tight">
              ABIA STATE COLLEGE OF EDUCATION
              <span className="block text-asceta-gold mt-2 text-xl sm:text-3xl font-bold font-serif uppercase tracking-normal">
                (Technical) Arochukwu
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-200 mb-8 leading-relaxed max-w-xl">
              Empowering educators, technologists, and innovators. Embark on an extraordinary journey towards academic success, professional technical skills, and technical excellence.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/admission"
                className="bg-gradient-to-r from-asceta-gold to-asceta-gold-dark hover:from-asceta-gold-dark hover:to-asceta-gold text-slate-950 px-8 py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
              >
                Apply for Admission
              </Link>
              <Link
                to="/about"
                className="bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold text-sm transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                Learn More about ASCETA
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Provost's Desk Section */}
      <section className="py-12 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-10 shadow-md max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Provost Text Block */}
              <div className="lg:col-span-7">
                <span className="text-xs font-bold text-asceta-blue uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
                  Leadership Welcome
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mt-3 mb-4">
                  Message from the Provost
                </h2>
                <div className="relative pl-4 border-l-2 border-asceta-gold my-4 italic text-slate-600 text-sm sm:text-base leading-relaxed">
                  "Welcome to Abia State College of Education (Technical), Arochukwu. Established with a commitment to academic excellence, vocational training, and technical advancement, ASCETA stands as a premier institution in Nigeria's educational landscape. We prepare candidates to excel in technical instruction and pedagogy, fostering a community of innovative, skilled educators. Explore our portals and begin your path to a bright and successful future."
                </div>
                <p className="text-slate-700 font-bold text-sm mt-4">
                  Professor (Mrs.) Idowu Obukohwo Eluwa
                </p>
                <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">
                  Provost, ASCETA
                </p>
              </div>

              {/* Provost Portrait container */}
              <div className="lg:col-span-5 relative">
                <div className="relative overflow-hidden rounded-3xl shadow-xl border border-slate-200/50 bg-slate-50 p-2 group">
                  <img
                    src="/images/provost_idowu.png"
                    alt="Provost of ASCETA"
                    className="w-full h-80 object-cover object-top rounded-2xl group-hover:scale-[1.01] transition-transform duration-500"
                    onError={(e) => {
                      const img = e.target as HTMLImageElement;
                      if (!img.src.includes('provost.png')) {
                        img.src = '/images/provost.png';
                      }
                    }}
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 px-4 py-2.5 rounded-xl border border-white/10 backdrop-blur-sm">
                    <p className="text-white text-[10px] sm:text-xs text-center font-bold tracking-wide uppercase">
                      Office of the Provost
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Action Center Section (Quick Access) - Shifted below Provost Desk */}
      <section className="py-12 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <Link
              to="/admission"
              className="bg-white border border-slate-200/50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group flex items-start gap-4 hover:-translate-y-1.5"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-asceta-blue flex items-center justify-center shrink-0 group-hover:bg-asceta-blue group-hover:text-white transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div>
                <h3 className="text-md font-bold text-slate-800 group-hover:text-asceta-blue transition-colors">Admission Info</h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">Explore programs, check requirements, and start your college application.</p>
              </div>
            </Link>

            <Link
              to="/academics"
              className="bg-white border border-slate-200/50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group flex items-start gap-4 hover:-translate-y-1.5"
            >
              <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
              </div>
              <div>
                <h3 className="text-md font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">Academics</h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">Discover our six academic schools, departments, and course curricula.</p>
              </div>
            </Link>

            <Link
              to="/student/login"
              className="bg-white border border-slate-200/50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group flex items-start gap-4 hover:-translate-y-1.5"
            >
              <div className="w-12 h-12 rounded-xl bg-asceta-gold/10 text-asceta-gold flex items-center justify-center shrink-0 group-hover:bg-asceta-gold group-hover:text-white transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="text-md font-bold text-slate-800 group-hover:text-asceta-gold transition-colors">Student Portal</h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">Access course registration, grades, transcripts, and financial portal.</p>
              </div>
            </Link>

            <Link
              to="/events"
              className="bg-white border border-slate-200/50 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group flex items-start gap-4 hover:-translate-y-1.5"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-md font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">College Events</h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">Check previous events, upcoming matrix schedules, and notices.</p>
              </div>
            </Link>

          </div>
        </div>
      </section>

      {/* Featured Academic Programmes Section */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold text-asceta-blue uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">Specialized Programs</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mt-3">Featured Study Portals</h2>
            <p className="text-slate-500 text-sm mt-2">Connect to specific institute branches and professional diplomas.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* ACCADD Card */}
            <Link
              to="/accadd"
              className="bg-white border border-slate-200/50 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col h-full hover:-translate-y-1"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src="/images/accadd_flyer.jpg"
                  alt="ACCADD Program"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/10 transition-colors"></div>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 group-hover:text-asceta-blue transition-colors">ACCADD Programme</h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">Center for Curriculum and Academic Development Development application portal.</p>
                </div>
                <span className="text-xs font-bold text-asceta-blue mt-4 flex items-center gap-1 group-hover:gap-2 transition-all">
                  Open Portal →
                </span>
              </div>
            </Link>

            {/* CSITM Card */}
            <Link
              to="/csitm"
              className="bg-white border border-slate-200/50 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col h-full hover:-translate-y-1"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src="/images/cstim_img.jpeg"
                  alt="CSITM Program"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/10 transition-colors"></div>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 group-hover:text-asceta-blue transition-colors">CSITM Portal</h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">Advanced Cyber Security & IT Management certificate and application courses.</p>
                </div>
                <span className="text-xs font-bold text-asceta-blue mt-4 flex items-center gap-1 group-hover:gap-2 transition-all">
                  Open Portal →
                </span>
              </div>
            </Link>

            {/* Professional Diploma in Education Card */}
            <a
              href="https://bit.ly/4rhcCDn"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-slate-200/50 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group flex flex-col h-full hover:-translate-y-1"
            >
              <div className="h-48 bg-gradient-to-br from-asceta-blue to-asceta-dark-blue flex items-center justify-center relative overflow-hidden">
                {/* Background decorative circles */}
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/10 rounded-full blur-lg"></div>
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-asceta-gold/20 rounded-full blur-lg"></div>
                
                <svg className="h-16 w-16 text-white group-hover:scale-110 transition-transform duration-300 z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 group-hover:text-asceta-blue transition-colors">Professional Diploma in Education</h3>
                  <p className="text-xs text-slate-500 mt-2 leading-relaxed">Advance your teaching credentials and pedagogy certificates (PDE).</p>
                </div>
                <span className="text-xs font-bold text-asceta-blue mt-4 flex items-center gap-1 group-hover:gap-2 transition-all">
                  Register Online →
                </span>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* Admission Status Checker Banner */}
      <section className="py-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-gradient-to-r from-asceta-gold to-asceta-gold-dark hover:from-asceta-gold-dark hover:to-asceta-gold rounded-2xl shadow-md p-4 text-center transition-all">
            <Link
              to="/check-status"
              className="text-slate-950 font-bold hover:underline text-lg sm:text-xl flex items-center justify-center gap-2"
            >
              <span>🔍</span>
              <span>Check Your Admission Application Status here</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Core Body: Partner Marquee and Announcements Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8 justify-between items-start">
            
            {/* Sliding Partners Showcase */}
            <div className="flex-1 bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-md overflow-hidden w-full">
              <h3 className="text-lg font-bold text-slate-800 mb-6 text-center lg:text-left">
                Our Partners & Affiliations
              </h3>
              
              <div className="relative">
                <div
                  className="flex items-center gap-6 animate-marquee"
                  style={{
                    animation: "marquee 22s linear infinite",
                  }}
                >
                  {[
                    { name: "Tertiary Education Trust Fund", img: "/images/tetfund.png", url: "https://tetfund.gov.ng" },
                    { name: "National Board for Technical Education", img: "/images/nbte.png", url: "https://nbte.gov.ng" },
                    { name: "Federal Ministry of Education", img: "/images/mined.png", url: "https://education.gov.ng" },
                    { name: "Abia State Government", img: "/images/abialogo.jpeg", url: "https://abiastate.gov.ng" },
                    { name: "Tertiary Education Trust Fund", img: "/images/tetfund.png", url: "https://tetfund.gov.ng" },
                    { name: "National Board for Technical Education", img: "/images/nbte.png", url: "https://nbte.gov.ng" },
                    { name: "Federal Ministry of Education", img: "/images/mined.png", url: "https://education.gov.ng" },
                    { name: "Abia State Government", img: "/images/abialogo.jpeg", url: "https://abiastate.gov.ng" }
                  ].map((partner, index) => (
                    <a
                      key={index}
                      href={partner.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-slate-50 border border-slate-100 rounded-xl p-4 shadow-sm hover:shadow-md transition-all hover:scale-[1.02] flex flex-col items-center justify-center shrink-0 w-52 h-36"
                    >
                      <img
                        src={partner.img}
                        alt={partner.name}
                        className="h-14 object-contain mb-2"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                          const fb = document.createElement("div");
                          fb.className = "text-[10px] text-center font-bold text-slate-400";
                          fb.textContent = partner.name;
                          (e.target as HTMLImageElement).parentElement?.appendChild(fb);
                        }}
                      />
                      <span className="text-[10px] font-bold text-slate-600 text-center line-clamp-2 leading-tight">
                        {partner.name}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
              <style>{`
                @keyframes marquee {
                  0% { transform: translateX(0); }
                  100% { transform: translateX(-50%); }
                }
              `}</style>
            </div>

            {/* Social IFrame widgets and contacts */}
            <div className="flex flex-col gap-6 shrink-0 w-full lg:w-[340px]">
              
              {/* Facebook widget */}
              <div className="bg-white border border-slate-200/50 rounded-3xl shadow-md overflow-hidden mx-auto lg:mx-0">
                <iframe
                  src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fprofile.php%3Fid%3D61581371700215&tabs=timeline&width=340&height=300&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=true"
                  width="340"
                  height="300"
                  style={{ border: "none", overflow: "hidden" }}
                  scrolling="no"
                  frameBorder="0"
                  allowFullScreen={true}
                  allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                  title="ASCETA Facebook Feed"
                ></iframe>
              </div>

              {/* Support contact button card */}
              <Link
                to="/contact"
                className="block relative overflow-hidden rounded-3xl shadow-md hover:shadow-lg transition-all hover:scale-[1.01] w-[340px] mx-auto lg:mx-0 border border-slate-200/50"
              >
                <div className="h-24 relative">
                  <img
                    src="/images/slide_gate.jpg"
                    alt="Campus gate"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-asceta-dark-blue/90 to-asceta-blue/90"></div>
                  <div className="absolute inset-0 flex items-center justify-center gap-3 text-white">
                    <svg className="w-6 h-6 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span className="font-bold text-sm">Contact Support & ICT Team</span>
                  </div>
                </div>
              </Link>

            </div>

          </div>
        </div>
      </section>

      {/* College Background & Historical Introduction */}
      <section className="py-12 bg-white/60 backdrop-blur-sm border-t border-slate-100/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mb-6">
              Explore your career & bright future with us
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-8 max-w-3xl mx-auto">
              Join the Abia State College of Education Arochukwu (ASCETA) and embark on an extraordinary journey towards success and innovation. Established in 1993, ASCETA stands as a beacon of excellence in Africa's educational landscape, committed to training professional educators, technical instructors, and future leaders in science and arts.
            </p>
            <Link
              to="/career-future"
              className="inline-block bg-asceta-blue hover:bg-asceta-dark-blue text-white font-semibold text-sm px-8 py-3.5 rounded-xl shadow-md transition-all hover:shadow-lg"
            >
              Learn More About ASCETA
            </Link>
          </div>
        </div>
      </section>

      {/* Latest News & Announcements Grid Showcase */}
      <section className="py-12 border-t border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8 max-w-5xl mx-auto">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">News & Announcements</h2>
              <p className="text-slate-500 text-xs mt-1">Stay updated with live administrative notices and campus stories</p>
            </div>
            <Link
              to="/news"
              className="text-sm font-semibold text-asceta-blue hover:underline"
            >
              View All News →
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <svg className="animate-spin h-8 w-8 text-asceta-blue" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
          ) : news.length === 0 ? (
            <div className="text-center py-12 text-slate-500 bg-white border border-dashed border-slate-200 rounded-2xl max-w-5xl mx-auto">
              No recent news announcements listed at the moment.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {news.map((item) => (
                <Link
                  key={item.id}
                  to={`/news/${item.id}`}
                  className="bg-white rounded-2xl border border-slate-200/50 shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300 group flex flex-col h-full hover:-translate-y-1"
                >
                  <div className="h-44 overflow-hidden relative bg-slate-100">
                    <img
                      src={item.image_url || "/images/slide_library.jpg"}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                      onError={(e) => {
                        const img = e.target as HTMLImageElement;
                        if (!img.src.includes('slide_library.jpg')) {
                          img.src = '/images/slide_library.jpg';
                        }
                      }}
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-asceta-blue text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                        News
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                        {new Date(item.published_date).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric'
                        })}
                      </div>
                      <h3 className="font-bold text-slate-800 text-sm sm:text-base mt-2 line-clamp-2 group-hover:text-asceta-blue transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-slate-500 text-xs mt-2 line-clamp-3 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-asceta-blue mt-4 inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read Article →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Previous Events Grid Showcase */}
      <section className="py-12 border-t border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8 max-w-5xl mx-auto">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Campus Events</h2>
              <p className="text-slate-500 text-xs mt-1">Review recently organized activities and seminars</p>
            </div>
            <Link
              to="/events"
              className="text-sm font-semibold text-asceta-blue hover:underline"
            >
              View All Events →
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-12">
              <svg className="animate-spin h-8 w-8 text-asceta-blue" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            </div>
          ) : events.length === 0 ? (
            <div className="text-center py-12 text-slate-500 bg-white border border-dashed border-slate-200 rounded-2xl max-w-5xl mx-auto">
              No recent events listed at the moment.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {events.map((event) => (
                <Link
                  key={event.id}
                  to={`/events/${event.id}`}
                  className="bg-white rounded-2xl border border-slate-200/50 shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300 group flex flex-col h-full hover:-translate-y-1"
                >
                  {event.image_url ? (
                    <div className="h-44 overflow-hidden relative">
                      <img
                        src={event.image_url}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                          const backup = (e.target as HTMLImageElement).parentElement?.querySelector('.event-backup') as HTMLElement;
                          if (backup) backup.style.display = "flex";
                        }}
                      />
                      <div className="absolute inset-0 bg-slate-950/10 group-hover:bg-transparent transition-all"></div>
                      <div
                        className="event-backup absolute inset-0 bg-blue-50 text-asceta-blue flex items-center justify-center"
                        style={{ display: 'none' }}
                      >
                        <span className="text-xs font-bold uppercase tracking-wider">ASCETA Event</span>
                      </div>
                    </div>
                  ) : (
                    <div className="h-44 bg-blue-50 text-asceta-blue flex items-center justify-center relative">
                      <span className="text-xs font-bold uppercase tracking-wider">ASCETA Event</span>
                    </div>
                  )}
                  
                  <div className="p-5 flex-grow flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-slate-800 mb-2 line-clamp-2 group-hover:text-asceta-blue transition-colors text-sm sm:text-base leading-snug">
                        {event.title}
                      </h3>
                      {event.description && (
                        <p className="text-xs text-slate-500 line-clamp-2 mb-4 leading-relaxed">
                          {event.description}
                        </p>
                      )}
                    </div>
                    
                    <div className="flex flex-col gap-1 text-[11px] text-slate-400 border-t border-slate-100 pt-3">
                      <div className="flex items-center gap-1.5">
                        <span>📅</span>
                        <span>
                          {new Date(event.event_date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                      {event.location && (
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span>📍</span>
                          <span className="line-clamp-1">{event.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Institutional Quality Assurance Policy Spotlight Banner (Above Footer) */}
      <section className="py-8 bg-gradient-to-r from-[#0B2240] via-[#0F294A] to-[#1E3A8A] text-white mt-12 mb-0 shadow-lg border-y-2 border-amber-500">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-6 py-2">
            <div className="flex items-center gap-4 text-center lg:text-left">
              <img
                src="/images/asceta-policy-logo.jpeg"
                alt="ASCETA Quality Assurance Seal"
                className="w-16 h-16 rounded border-2 border-amber-400 bg-white p-0.5 object-cover hidden sm:block shadow-md flex-shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/images/logo.png";
                }}
              />
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-400 block mb-1">
                  Official Institutional Document • 2026 Edition
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  ASCETA Institutional Quality Assurance Policy
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl leading-relaxed">
                  Committed to academic and administrative excellence through a structured quality assurance framework.
                  Explore the 7-part policy or download the complete approved document.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-shrink-0 w-full sm:w-auto justify-center">
              <Link
                to="/quality-assurance"
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold px-5 py-2.5 rounded text-xs uppercase tracking-wider shadow-md transition-all whitespace-nowrap"
              >
                Explore QA Policy
              </Link>
              <a
                href="/files/ASCETA-Institutional-Quality-Assurance-Policy-2026.pdf"
                download="ASCETA-Institutional-Quality-Assurance-Policy-2026.pdf"
                className="bg-white/10 hover:bg-white/20 text-white border border-white/30 font-bold px-4 py-2.5 rounded text-xs uppercase tracking-wider backdrop-blur-sm transition-all whitespace-nowrap"
              >
                Download PDF
              </a>
            </div>
          </div>
        </div>
      </section>

      <WelcomeModal
        isOpen={showWelcomeModal}
        onClose={() => {
          setShowWelcomeModal(false);
          localStorage.setItem("hasSeenWelcomeModal", "true");
        }}
      />
    </div>
  );
};

export default Home;
