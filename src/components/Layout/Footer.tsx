import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setStatus(null);

    try {
      // Save to localStorage for AD Controls portal
      const currentSubs = localStorage.getItem("asceta_newsletter_subscribers");
      const subsArray = currentSubs ? JSON.parse(currentSubs) : [];
      if (!subsArray.includes(email)) {
        subsArray.push(email);
        localStorage.setItem("asceta_newsletter_subscribers", JSON.stringify(subsArray));
      }

      await api.post('/newsletter/subscribe', { email });
      setStatus({ type: 'success', message: 'Thank you for subscribing to our newsletter!' });
      setEmail("");
    } catch (error: any) {
      console.error('Newsletter subscription error:', error);
      // Offline fallback: still succeed locally
      setStatus({ type: 'success', message: 'Thank you for subscribing to our newsletter!' });
      setEmail("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t-4 border-asceta-gold relative z-20">
      
      {/* College Statistics Showcase / Metrics Bar */}
      <div className="bg-slate-950 py-10 border-b border-slate-900 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row justify-around items-center gap-8 text-center text-white">
            
            <div className="transform hover:scale-105 transition-transform duration-300">
              <h3 className="text-3xl sm:text-4xl font-extrabold text-asceta-gold">6</h3>
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 mt-1.5">Academic Schools</p>
            </div>

            <div className="hidden sm:block w-px h-10 bg-slate-900"></div>

            <div className="transform hover:scale-105 transition-transform duration-300">
              <h3 className="text-3xl sm:text-4xl font-extrabold text-asceta-gold">21+</h3>
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 mt-1.5">Departments</p>
            </div>

            <div className="hidden sm:block w-px h-10 bg-slate-900"></div>

            <div className="transform hover:scale-105 transition-transform duration-300">
              <h3 className="text-3xl sm:text-4xl font-extrabold text-asceta-gold">150k+</h3>
              <p className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 mt-1.5">Portal Visitors</p>
            </div>
            
          </div>
        </div>
      </div>

      {/* Upper Footer section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Column 1: College Branding & Contacts (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="ASCETA Logo"
                className="h-12 w-12 object-contain animate-[spin_20s_linear_infinite]"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/images/asceta logo2.jpeg";
                }}
              />
              <div>
                <span className="text-asceta-gold text-[10px] font-bold uppercase tracking-wider block">Established 1993</span>
                <h3 className="font-extrabold text-white text-base leading-snug tracking-tight">
                  ASCETA
                </h3>
              </div>
            </div>
            
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Abia State College of Education (Technical), Arochukwu is dedicated to shaping the future of technical and scientific teacher education.
            </p>

            <div className="space-y-3 text-xs sm:text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <span className="text-asceta-gold">📍</span>
                <span>Arochukwu, Abia State, Nigeria</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-asceta-gold">📞</span>
                <span>+234 (0) 818 146 3664</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-asceta-gold">✉️</span>
                <span>provost@asceta.edu.ng</span>
              </div>
            </div>

            {/* Follow Us Indicators */}
            <div className="pt-2">
              <h4 className="font-bold text-white text-xs uppercase tracking-widest mb-3">Follow Us</h4>
              <div className="flex gap-3">
                <a 
                  href="https://www.facebook.com/share/17xiptRLtB/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-[#1877F2] hover:bg-[#1877F2] hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm"
                  aria-label="Facebook"
                >
                  <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                  </svg>
                </a>
                <a 
                  href="https://vm.tiktok.com/ZSHoMmdaM9Hsj-WFana/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:bg-black hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm"
                  aria-label="TikTok"
                >
                  <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z" />
                  </svg>
                </a>
                <a 
                  href="https://www.instagram.com/asceta_socials/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-[#E4405F] hover:bg-[#E4405F] hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                    <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 0 1 1.772 1.153 4.902 4.902 0 0 1 1.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 0 1-1.153 1.772 4.902 4.902 0 0 1-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 0 1-1.772-1.153 4.902 4.902 0 0 1-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 0 1 1.153-1.772A4.902 4.902 0 0 1 5.468.99c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
                  </svg>
                </a>
                <a 
                  href="https://www.linkedin.com/company/abia-state-college-of-education-technical-arochukwu/" 
                  target="_blank" 
                  className="w-9 h-9 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-[#0077b5] hover:bg-[#0077b5] hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm"
                  aria-label="LinkedIn"
                >
                  <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Academic Directories (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-bold text-white text-xs uppercase tracking-widest border-b border-slate-850 pb-2">
              Academics & Calendars
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link to="/quality-assurance" className="text-amber-400 font-semibold hover:text-amber-300 transition-colors">
                  Quality Assurance Policy (2026)
                </Link>
              </li>
              <li>
                <Link to="/academics" className="text-slate-400 hover:text-asceta-gold transition-colors">
                  Academic Schools
                </Link>
              </li>
              <li>
                <Link to="/career-future" className="text-slate-400 hover:text-asceta-gold transition-colors">
                  Career & Future
                </Link>
              </li>
              <li>
                <Link to="/ict-directorate" className="text-slate-400 hover:text-asceta-gold transition-colors">
                  ICT Directorate
                </Link>
              </li>
              <li>
                <Link to="/calendars/academic" className="text-slate-400 hover:text-asceta-gold transition-colors">
                  Academic Calendar
                </Link>
              </li>
              <li>
                <Link to="/calendars/events" className="text-slate-400 hover:text-asceta-gold transition-colors">
                  Event Calendar
                </Link>
              </li>
              <li>
                <Link to="/calendars/admission" className="text-slate-400 hover:text-asceta-gold transition-colors">
                  Admission Calendar
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Portals & Resources (lg:col-span-2) */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-bold text-white text-xs uppercase tracking-widest border-b border-slate-850 pb-2">
              Resources
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link to="/student/login" className="text-slate-400 hover:text-asceta-gold transition-colors">
                  Student Portal
                </Link>
              </li>
              <li>
                <Link to="/admission" className="text-slate-400 hover:text-asceta-gold transition-colors">
                  Admission Info
                </Link>
              </li>
              <li>
                <Link to="/admission/apply" className="text-slate-400 hover:text-asceta-gold transition-colors">
                  Apply Online
                </Link>
              </li>
              <li>
                <Link to="/check-status" className="text-slate-400 hover:text-asceta-gold transition-colors">
                  Application Status
                </Link>
              </li>
              <li>
                <Link to="/events" className="text-slate-400 hover:text-asceta-gold transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-400 hover:text-asceta-gold transition-colors">
                  Contact Helpdesk
                </Link>
              </li>
              <li>
                <Link to="/recruitment" className="text-amber-400 font-semibold hover:text-amber-300 transition-colors">
                  Recruitment
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Health Services (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-4">
              <h3 className="font-bold text-white text-xs uppercase tracking-widest border-b border-slate-850 pb-2">
                Newsletter
              </h3>
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Enter email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={loading}
                    required
                    className="w-full pl-3 pr-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-asceta-gold focus:border-transparent disabled:opacity-50"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-asceta-gold hover:bg-asceta-gold-dark active:scale-95 text-slate-950 py-2 rounded-xl text-xs font-bold transition-all disabled:opacity-50"
                >
                  {loading ? 'Subscribing...' : 'Subscribe'}
                </button>
                {status && (
                  <p className={`text-[10px] font-bold mt-1 ${status.type === 'success' ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {status.message}
                  </p>
                )}
              </form>
            </div>

            <div className="space-y-4">
              <h3 className="font-bold text-white text-xs uppercase tracking-widest border-b border-slate-850 pb-2">
                Health & Safety
              </h3>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li>
                  <Link to="/health-safety" className="text-slate-400 hover:text-asceta-gold transition-colors">
                    Emergency & Health
                  </Link>
                </li>
                <li>
                  <Link to="/health-safety/counselling" className="text-slate-400 hover:text-asceta-gold transition-colors">
                    Psychological Support
                  </Link>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Lower footer copyright */}
        <div className="border-t border-slate-900 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} Abia State College of Education (Technical) Arochukwu. All Rights Reserved.
          </p>
          <div className="flex gap-6 text-xs text-slate-500">
            <Link to="/about" className="hover:underline">About College</Link>
            <Link to="/leadership" className="hover:underline">Principal Officers</Link>
            <Link to="/recruitment" className="hover:underline">Recruitment</Link>
            <Link to="/achc" className="hover:underline">ACHC</Link>
          </div>
        </div>
        
      </div>
    </footer>
  );
};

export default Footer;
