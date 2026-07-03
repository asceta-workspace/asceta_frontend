import { useLocation } from "react-router-dom";
import ScrollToTop from "../ScrollToTop";
import Footer from "./Footer";
import Header from "./Header";
import BackgroundMotion from "../BackgroundMotion";

export default function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isAccaddRoute = location.pathname.startsWith("/accadd");

  return (
    <>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col relative overflow-hidden bg-gradient-to-br from-[#f8fafc] via-[#eff6ff]/35 to-[#fef3c7]/20">
        <BackgroundMotion />
        <Header isAccaddRoute={isAccaddRoute} />
        <main className="flex-grow relative z-10">{children}</main>
        <Footer />
      </div>
    </>
  );
}
