import { useLocation } from "react-router-dom";
import ScrollToTop from "../ScrollToTop";
import Footer from "./Footer";
import Header from "./Header";
import BackgroundMotion from "../BackgroundMotion";

const PortalHeader = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");
  
  const handleSignOut = () => {
    if (isAdmin) {
      sessionStorage.removeItem("asceta_ad_authenticated");
      sessionStorage.removeItem("asceta_ad_role");
      window.location.href = "/admin/ad-control";
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/student/login";
    }
  };

  return (
    <header className="bg-[#1e326b] text-white shadow-md border-b border-white/10 no-print relative z-20">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <a href={isAdmin ? "/admin/ad-control" : "/student/dashboard"} className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="ASCETA Logo"
              className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-white p-0.5 border border-asceta-gold animate-[spin_25s_linear_infinite]"
              onError={(e) => {
                (e.target as HTMLImageElement).src = '/images/school_image.png';
              }}
            />
            <div>
              <h1 className="text-sm sm:text-base font-extrabold text-white tracking-wide uppercase leading-tight">
                Abia State College of Education
                <span className="block text-[9px] sm:text-xs text-asceta-gold font-bold">
                  (Technical) Arochukwu • {isAdmin ? "AD Control Panel" : "Student Portal"}
                </span>
              </h1>
            </div>
          </a>
          <button
            onClick={handleSignOut}
            className="bg-white/10 hover:bg-rose-600 hover:border-rose-600 hover:text-white text-white border border-white/20 px-3.5 py-1.5 rounded-lg font-bold text-xs uppercase tracking-wider transition-all duration-200"
          >
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
};

const PortalFooter = () => (
  <footer className="bg-slate-900 text-slate-400 py-5 text-center text-xs no-print border-t border-slate-800 relative z-20">
    <p>© {new Date().getFullYear()} Abia State College of Education (Technical) Arochukwu. Student Portal Services.</p>
  </footer>
);

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isAccaddRoute = location.pathname.startsWith("/accadd");
  const isPortalRoute = location.pathname.startsWith("/student") || location.pathname.startsWith("/admin");
  const isQaRoute =
    location.pathname.startsWith("/quality-assurance") ||
    location.pathname.startsWith("/qa") ||
    location.pathname.startsWith("/institutional-quality-assurance");

  if (isQaRoute) {
    return (
      <>
        <ScrollToTop />
        <main className="min-h-screen">{children}</main>
      </>
    );
  }

  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col relative overflow-hidden bg-gradient-to-br from-[#f8fafc] via-[#eff6ff]/35 to-[#fef3c7]/20">
        <BackgroundMotion />
        {isPortalRoute ? <PortalHeader /> : <Header isAccaddRoute={isAccaddRoute} />}
        <main className="flex-grow relative z-10">{children}</main>
        {isPortalRoute ? <PortalFooter /> : <Footer />}
      </div>
    </>
  );
}
