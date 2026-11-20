import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getColleges } from "../../services/api";

const Header = ({ isAccaddRoute }: { isAccaddRoute: boolean }) => {
  const location = useLocation();
  const { isAuthenticated, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileOpenSection, setMobileOpenSection] = useState<string | null>(null);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isSchoolsFlyoutOpen, setIsSchoolsFlyoutOpen] = useState(false);
  const [colleges, setColleges] = useState<{ id: number; name: string; slug: string }[]>([]);
  const [collegesLoaded, setCollegesLoaded] = useState(false);

  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimeout = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
      dropdownTimeoutRef.current = null;
    }
  };

  const handleMouseEnter = (menuKey: string) => {
    clearCloseTimeout();
    setActiveDropdown(menuKey);
    if (menuKey === "academics") {
      loadColleges();
    }
  };

  const handleMouseLeave = () => {
    clearCloseTimeout();
    dropdownTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
      setIsSchoolsFlyoutOpen(false);
    }, 150);
  };

  const closeAllDropdowns = () => {
    clearCloseTimeout();
    setActiveDropdown(null);
    setIsSchoolsFlyoutOpen(false);
  };

  const toggleMobileSection = (section: string) => {
    setMobileOpenSection((prev) => (prev === section ? null : section));
  };

  useEffect(() => {
    closeAllDropdowns();
    setIsMobileMenuOpen(false);
    setMobileOpenSection(null);
  }, [location.pathname]);

  useEffect(() => {
    return () => {
      clearCloseTimeout();
    };
  }, []);

  const loadColleges = async () => {
    if (collegesLoaded) return;
    try {
      const { data } = await getColleges();
      setColleges(data);
      setCollegesLoaded(true);
    } catch {
      // silently fail — colleges list just won't populate
    }
  };

  if (isAccaddRoute) {
    return (
      <>
        <header className="bg-transparent absolute top-0 left-0 right-0 z-10">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              {/* Top Left: ASCETA Logo */}
              <div className="flex items-center">
                <Link to="/">
                  <img
                    src="/images/logo.png"
                    alt="ASCETA Logo"
                    className="h-16 w-16 rounded-full border-4 border-red-500 bg-white p-1 animate-[spin_20s_linear_infinite]"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                      const fallback = document.createElement("div");
                      fallback.className =
                        "w-16 h-16 bg-white rounded-full border-4 border-red-500 flex items-center justify-center text-asceta-blue font-bold text-xs";
                      fallback.textContent = "ASCETA";
                      (e.target as HTMLImageElement).parentElement?.appendChild(
                        fallback
                      );
                    }}
                  />
                </Link>
              </div>
              {/* Top Right: Apply Now Button */}
              <div className="flex items-center gap-4">
                <Link
                  to={isAuthenticated ? "/accadd/payment" : "/accadd/auth"}
                  className="bg-white/10 text-white px-4 py-2 lg:px-6 lg:py-3 text-xs lg:text-sm transition-all hover:bg-white/20 rounded-full"
                >
                  Apply Now &gt;
                </Link>
              </div>
            </div>
          </div>
        </header>
      </>
    );
  }

  return (
    <>
      {/* Top Bar */}
      <div 
        className="bg-[#1e326b] text-white/80 py-2 border-b border-white/10 relative z-20"
        onMouseEnter={closeAllDropdowns}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-between items-center text-sm">
            <div className="flex gap-4">
              <Link
                to="/ascetanews"
                className="hover:underline hover:text-asceta-gold transition-colors hidden md:inline-block"
              >
                Newsletter
              </Link>
              <Link to="/contact" className="hover:underline hover:text-asceta-gold transition-colors">
                Contact
              </Link>
            </div>
            <div className="flex gap-4">
              {isAuthenticated ? (
                <>
                  <Link to="/student/dashboard" className="hover:underline hover:text-asceta-gold transition-colors">
                    My Portal
                  </Link>
                  <button onClick={logout} className="hover:underline hover:text-asceta-gold transition-colors">
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/student/login" className="hover:underline hover:text-asceta-gold transition-colors">
                  My Portal
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-asceta-dark-blue text-white shadow-lg relative z-30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Title / Logo */}
            <Link 
              to="/" 
              className="flex items-center gap-4"
              onMouseEnter={closeAllDropdowns}
            >
              <img
                src="/images/logo.png"
                alt="ASCETA Logo"
                className="h-16 w-auto animate-[spin_20s_linear_infinite]"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                  const fallback = document.createElement("div");
                  fallback.className =
                    "w-16 h-16 bg-white rounded-full flex items-center justify-center text-asceta-blue font-bold";
                  fallback.textContent = "ASCETA";
                  (e.target as HTMLImageElement).parentElement?.appendChild(
                    fallback
                  );
                }}
              />
              <div className="hidden md:block">
                <h1 className="text-xl font-bold text-white">
                  ABIA STATE COLLEGE OF EDUCATION
                  <span className="block text-sm text-asceta-gold">
                    (TECHNICAL) AROCHUKWU
                  </span>
                </h1>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-6 items-center">
              <Link 
                to="/about" 
                onMouseEnter={closeAllDropdowns}
                className="text-white/90 hover:text-asceta-gold transition-colors font-medium"
              >
                About
              </Link>

              <Link 
                to="/admission" 
                onMouseEnter={closeAllDropdowns}
                className="text-white/90 hover:text-asceta-gold transition-colors font-medium"
              >
                Admission
              </Link>

              {/* Academics dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("academics")}
                onMouseLeave={handleMouseLeave}
              >
                <button className="text-white/90 hover:text-asceta-gold transition-colors flex items-center gap-1 font-medium">
                  Academics
                  <svg
                    className={`w-4 h-4 transition-transform ${activeDropdown === "academics" ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeDropdown === "academics" && (
                  <div
                    className="absolute top-full left-0 pt-2 w-56 z-50"
                    onMouseEnter={clearCloseTimeout}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="bg-white shadow-xl rounded-md py-2 border border-slate-100">
                      {/* Schools & Departments with right fly-out */}
                      <div
                        className="relative"
                        onMouseEnter={() => {
                          clearCloseTimeout();
                          setIsSchoolsFlyoutOpen(true);
                        }}
                        onMouseLeave={() => setIsSchoolsFlyoutOpen(false)}
                      >
                        <div className="flex items-center justify-between px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue cursor-pointer text-sm">
                          Schools & Departments
                          <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </div>
                        {isSchoolsFlyoutOpen && (
                          <div
                            className="absolute left-full top-0 pl-2 w-56 z-50"
                            onMouseEnter={clearCloseTimeout}
                            onMouseLeave={() => setIsSchoolsFlyoutOpen(false)}
                          >
                            <div className="bg-white shadow-xl rounded-md py-2 border border-slate-100 max-h-80 overflow-y-auto">
                              {!collegesLoaded ? (
                                <div className="px-4 py-2 text-gray-500 text-sm">Loading...</div>
                              ) : colleges.length === 0 ? (
                                <div className="px-4 py-2 text-gray-500 text-sm">No colleges found</div>
                              ) : (
                                colleges.map((college) => (
                                  <Link
                                    key={college.id}
                                    to={`/academics/colleges/${college.slug}`}
                                    onClick={closeAllDropdowns}
                                    className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue text-sm"
                                  >
                                    {college.name}
                                  </Link>
                                ))
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <Link 
                to="/library" 
                onMouseEnter={closeAllDropdowns}
                className="text-white/90 hover:text-asceta-gold transition-colors font-medium"
              >
                Library
              </Link>

              {/* Centers dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("centers")}
                onMouseLeave={handleMouseLeave}
              >
                <button className="text-white/90 hover:text-asceta-gold transition-colors flex items-center gap-1 font-medium">
                  Centers
                  <svg
                    className={`w-4 h-4 transition-transform ${activeDropdown === "centers" ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeDropdown === "centers" && (
                  <div
                    className="absolute top-full left-0 pt-2 w-56 z-50"
                    onMouseEnter={clearCloseTimeout}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="bg-white shadow-xl rounded-md py-2 border border-slate-100">
                      <Link
                        to="/achc"
                        onClick={closeAllDropdowns}
                        className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue text-sm"
                      >
                        ACHC
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Leadership dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("leadership")}
                onMouseLeave={handleMouseLeave}
              >
                <button className="text-white/90 hover:text-asceta-gold transition-colors flex items-center gap-1 font-medium">
                  Leadership
                  <svg
                    className={`w-4 h-4 transition-transform ${activeDropdown === "leadership" ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeDropdown === "leadership" && (
                  <div
                    className="absolute top-full left-0 pt-2 w-56 z-50"
                    onMouseEnter={clearCloseTimeout}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="bg-white shadow-xl rounded-md py-2 border border-slate-100">
                      <Link
                        to="/leadership?category=Visitor"
                        onClick={closeAllDropdowns}
                        className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue text-sm"
                      >
                        Visitor
                      </Link>
                      <Link
                        to="/leadership?category=Supervisory Ministry"
                        onClick={closeAllDropdowns}
                        className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue text-sm"
                      >
                        Supervisory Ministry
                      </Link>
                      <Link
                        to="/leadership?category=Management"
                        onClick={closeAllDropdowns}
                        className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue text-sm"
                      >
                        Management
                      </Link>
                      <Link
                        to="/leadership?category=Sug"
                        onClick={closeAllDropdowns}
                        className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue text-sm"
                      >
                        Sug
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                to="/tetfund"
                onMouseEnter={closeAllDropdowns}
                className="text-white/90 hover:text-asceta-gold transition-colors font-medium"
              >
                TetFund
              </Link>

              {/* Directorates dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("directorates")}
                onMouseLeave={handleMouseLeave}
              >
                <button className="text-white/90 hover:text-asceta-gold transition-colors flex items-center gap-1 font-medium">
                  Directorates
                  <svg
                    className={`w-4 h-4 transition-transform ${activeDropdown === "directorates" ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeDropdown === "directorates" && (
                  <div
                    className="absolute top-full left-0 pt-2 w-56 z-50"
                    onMouseEnter={clearCloseTimeout}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="bg-white shadow-xl rounded-md py-2 border border-slate-100">
                      <Link
                        to="/quality-assurance"
                        onClick={closeAllDropdowns}
                        className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue text-sm font-semibold text-amber-700"
                      >
                        Quality Assurance (QA) Policy
                      </Link>
                      <Link
                        to="/ict-directorate"
                        onClick={closeAllDropdowns}
                        className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue text-sm"
                      >
                        ICT Directorate
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* More dropdown */}
              <div
                className="relative"
                onMouseEnter={() => handleMouseEnter("more")}
                onMouseLeave={handleMouseLeave}
              >
                <button className="text-white/90 hover:text-asceta-gold transition-colors flex items-center gap-1 font-medium">
                  More
                  <svg
                    className={`w-4 h-4 transition-transform ${activeDropdown === "more" ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeDropdown === "more" && (
                  <div
                    className="absolute top-full left-0 pt-2 w-44 z-50"
                    onMouseEnter={clearCloseTimeout}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div className="bg-white shadow-xl rounded-md py-2 border border-slate-100">
                      <Link
                        to="/events"
                        onClick={closeAllDropdowns}
                        className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue text-sm"
                      >
                        Events
                      </Link>
                      <Link
                        to="/gallery"
                        onClick={closeAllDropdowns}
                        className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue text-sm"
                      >
                        Gallery
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            </nav>

            {/* Mobile Hamburger Button */}
            <button
              className="md:hidden text-white hover:text-asceta-gold transition-colors text-2xl focus:outline-none"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? "✕" : "☰"}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <nav className="md:hidden mt-4 p-6 bg-slate-50 text-slate-800 rounded-2xl shadow-xl border border-slate-200/50">
              <div className="flex flex-col gap-4 pt-4">
                <Link
                  to="/about"
                  className="text-asceta-blue hover:underline"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About
                </Link>
                <Link
                  to="/admission"
                  className="text-asceta-blue hover:underline"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Admission
                </Link>

                {/* Mobile Academics */}
                <div>
                  <button
                    className="text-asceta-blue hover:underline w-full text-left"
                    onClick={() => {
                      toggleMobileSection("academics");
                      if (mobileOpenSection !== "academics") loadColleges();
                    }}
                  >
                    Academics {mobileOpenSection === "academics" ? "▲" : "▼"}
                  </button>
                  {mobileOpenSection === "academics" && (
                    <div className="ml-4 mt-2 flex flex-col gap-2">
                      <div>
                        <button
                          className="text-gray-600 hover:text-asceta-blue hover:underline w-full text-left"
                          onClick={() => setIsSchoolsFlyoutOpen(!isSchoolsFlyoutOpen)}
                        >
                          Schools & Departments {isSchoolsFlyoutOpen ? "▲" : "▼"}
                        </button>
                        {isSchoolsFlyoutOpen && (
                          <div className="ml-4 mt-2 flex flex-col gap-2">
                            {!collegesLoaded ? (
                              <span className="text-gray-500 text-sm">Loading...</span>
                            ) : colleges.length === 0 ? (
                              <span className="text-gray-500 text-sm">No colleges found</span>
                            ) : (
                              colleges.map((college) => (
                                <Link
                                  key={college.id}
                                  to={`/academics/colleges/${college.slug}`}
                                  className="text-gray-600 hover:text-asceta-blue hover:underline"
                                  onClick={() => setIsMobileMenuOpen(false)}
                                >
                                  {college.name}
                                </Link>
                              ))
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <Link
                  to="/library"
                  className="text-asceta-blue hover:underline"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Library
                </Link>

                {/* Mobile Centers */}
                <div>
                  <button
                    className="text-asceta-blue hover:underline w-full text-left"
                    onClick={() => toggleMobileSection("centers")}
                  >
                    Centers {mobileOpenSection === "centers" ? "▲" : "▼"}
                  </button>
                  {mobileOpenSection === "centers" && (
                    <div className="ml-4 mt-2 flex flex-col gap-2">
                      <Link
                        to="/achc"
                        className="text-gray-600 hover:text-asceta-blue hover:underline"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        ACHC
                      </Link>
                    </div>
                  )}
                </div>

                {/* Mobile Leadership */}
                <div>
                  <button
                    className="text-asceta-blue hover:underline w-full text-left"
                    onClick={() => toggleMobileSection("leadership")}
                  >
                    Leadership {mobileOpenSection === "leadership" ? "▲" : "▼"}
                  </button>
                  {mobileOpenSection === "leadership" && (
                    <div className="ml-4 mt-2 flex flex-col gap-2">
                      <Link
                        to="/leadership?category=Visitor"
                        className="text-gray-600 hover:text-asceta-blue hover:underline"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Visitor
                      </Link>
                      <Link
                        to="/leadership?category=Supervisory Ministry"
                        className="text-gray-600 hover:text-asceta-blue hover:underline"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Supervisory Ministry
                      </Link>
                      <Link
                        to="/leadership?category=Management"
                        className="text-gray-600 hover:text-asceta-blue hover:underline"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Management
                      </Link>
                      <Link
                        to="/leadership?category=Sug"
                        className="text-gray-600 hover:text-asceta-blue hover:underline"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Sug
                      </Link>
                    </div>
                  )}
                </div>

                <Link
                  to="/tetfund"
                  className="text-asceta-blue hover:underline"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  TetFund
                </Link>

                {/* Mobile Directorates */}
                <div>
                  <button
                    className="text-asceta-blue hover:underline w-full text-left"
                    onClick={() => toggleMobileSection("directorates")}
                  >
                    Directorates {mobileOpenSection === "directorates" ? "▲" : "▼"}
                  </button>
                  {mobileOpenSection === "directorates" && (
                    <div className="ml-4 mt-2 flex flex-col gap-2">
                      <Link
                        to="/ict-directorate"
                        className="text-gray-600 hover:text-asceta-blue hover:underline"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        ICT Directorate
                      </Link>
                    </div>
                  )}
                </div>

                {/* Mobile More */}
                <div>
                  <button
                    className="text-asceta-blue hover:underline w-full text-left"
                    onClick={() => toggleMobileSection("more")}
                  >
                    More {mobileOpenSection === "more" ? "▲" : "▼"}
                  </button>
                  {mobileOpenSection === "more" && (
                    <div className="ml-4 mt-2 flex flex-col gap-2">
                      <Link
                        to="/events"
                        className="text-gray-600 hover:text-asceta-blue hover:underline"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Events
                      </Link>
                      <Link
                        to="/gallery"
                        className="text-gray-600 hover:text-asceta-blue hover:underline"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Gallery
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </nav>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;
