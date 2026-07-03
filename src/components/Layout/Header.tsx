import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { getColleges } from "../../services/api";

const Header = ({ isAccaddRoute }: { isAccaddRoute: boolean }) => {
  const { isAuthenticated, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isTetFundDropdownOpen, setIsTetFundDropdownOpen] = useState(false);
  const [isLeadershipDropdownOpen, setIsLeadershipDropdownOpen] = useState(false);
  const [isDirectoratesDropdownOpen, setIsDirectoratesDropdownOpen] = useState(false);
  const [isCentersDropdownOpen, setIsCentersDropdownOpen] = useState(false);
  const [isMoreDropdownOpen, setIsMoreDropdownOpen] = useState(false);
  const [isAcademicsDropdownOpen, setIsAcademicsDropdownOpen] = useState(false);
  const [isSchoolsFlyoutOpen, setIsSchoolsFlyoutOpen] = useState(false);
  const [colleges, setColleges] = useState<{ id: number; name: string; slug: string }[]>([]);
  const [collegesLoaded, setCollegesLoaded] = useState(false);
  let dropdownTimeout: ReturnType<typeof setTimeout>;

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
      <div className="bg-[#1e326b] text-white/80 py-2 border-b border-white/10">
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
      <header className="bg-asceta-dark-blue text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-4">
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
            <nav className="hidden md:flex gap-6 items-center">
              <Link to="/about" className="text-white/90 hover:text-asceta-gold transition-colors font-medium">
                About
              </Link>
              <Link to="/admission" className="text-white/90 hover:text-asceta-gold transition-colors font-medium">
                Admission
              </Link>
              {/* Academics dropdown */}
              <div
                className="relative"
                onMouseEnter={() => {
                  clearTimeout(dropdownTimeout);
                  setIsAcademicsDropdownOpen(true);
                  loadColleges();
                }}
                onMouseLeave={() => {
                  dropdownTimeout = setTimeout(() => {
                    setIsAcademicsDropdownOpen(false);
                    setIsSchoolsFlyoutOpen(false);
                  }, 200);
                }}
              >
                <button className="text-white/90 hover:text-asceta-gold transition-colors flex items-center gap-1 font-medium">
                  Academics
                  <svg
                    className={`w-4 h-4 transition-transform ${isAcademicsDropdownOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {isAcademicsDropdownOpen && (
                  <div
                    className="absolute top-full left-0 mt-2 w-56 bg-white shadow-lg rounded-md py-2 z-50"
                    onMouseEnter={() => clearTimeout(dropdownTimeout)}
                    onMouseLeave={() => {
                      dropdownTimeout = setTimeout(() => {
                        setIsAcademicsDropdownOpen(false);
                        setIsSchoolsFlyoutOpen(false);
                      }, 200);
                    }}
                  >
                    {/* Schools & Departments with right fly-out */}
                    <div
                      className="relative"
                      onMouseEnter={() => {
                        clearTimeout(dropdownTimeout);
                        setIsSchoolsFlyoutOpen(true);
                      }}
                      onMouseLeave={() => {
                        dropdownTimeout = setTimeout(() => {
                          setIsSchoolsFlyoutOpen(false);
                        }, 200);
                      }}
                    >
                      <div className="flex items-center justify-between px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue cursor-pointer">
                        Schools & Departments
                        <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                      {isSchoolsFlyoutOpen && (
                        <div
                          className="absolute left-full top-0 w-56 bg-white shadow-lg rounded-md py-2 z-50"
                          onMouseEnter={() => clearTimeout(dropdownTimeout)}
                          onMouseLeave={() => {
                            dropdownTimeout = setTimeout(() => {
                              setIsSchoolsFlyoutOpen(false);
                              setIsAcademicsDropdownOpen(false);
                            }, 200);
                          }}
                        >
                          {!collegesLoaded ? (
                            <div className="px-4 py-2 text-gray-500 text-sm">Loading...</div>
                          ) : colleges.length === 0 ? (
                            <div className="px-4 py-2 text-gray-500 text-sm">No colleges found</div>
                          ) : (
                            colleges.map((college) => (
                              <Link
                                key={college.id}
                                to={`/academics/colleges/${college.slug}`}
                                className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue"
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
              <Link to="/library" className="text-white/90 hover:text-asceta-gold transition-colors font-medium">
                Library
              </Link>
              <div
                className="relative"
                onMouseEnter={() => {
                  clearTimeout(dropdownTimeout);
                  setIsCentersDropdownOpen(true);
                }}
                onMouseLeave={() => {
                  dropdownTimeout = setTimeout(() => {
                    setIsCentersDropdownOpen(false);
                  }, 200);
                }}
              >
                <button className="text-white/90 hover:text-asceta-gold transition-colors flex items-center gap-1 font-medium">
                  Centers
                  <svg
                    className={`w-4 h-4 transition-transform ${isCentersDropdownOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {isCentersDropdownOpen && (
                  <div
                    className="absolute top-full left-0 mt-2 w-56 bg-white shadow-lg rounded-md py-2 z-50"
                    onMouseEnter={() => clearTimeout(dropdownTimeout)}
                    onMouseLeave={() => {
                      dropdownTimeout = setTimeout(() => {
                        setIsCentersDropdownOpen(false);
                      }, 200);
                    }}
                  >
                    <Link
                      to="/achc"
                      className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue"
                    >
                      ACHC
                    </Link>
                  </div>
                )}
              </div>
              <div
                className="relative"
                onMouseEnter={() => {
                  clearTimeout(dropdownTimeout);
                  setIsLeadershipDropdownOpen(true);
                }}
                onMouseLeave={() => {
                  dropdownTimeout = setTimeout(() => {
                    setIsLeadershipDropdownOpen(false);
                  }, 200);
                }}
              >
                <button className="text-white/90 hover:text-asceta-gold transition-colors flex items-center gap-1 font-medium">
                  Leadership
                  <svg
                    className={`w-4 h-4 transition-transform ${isLeadershipDropdownOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {isLeadershipDropdownOpen && (
                  <div
                    className="absolute top-full left-0 mt-2 w-56 bg-white shadow-lg rounded-md py-2 z-50"
                    onMouseEnter={() => clearTimeout(dropdownTimeout)}
                    onMouseLeave={() => {
                      dropdownTimeout = setTimeout(() => {
                        setIsLeadershipDropdownOpen(false);
                      }, 200);
                    }}
                  >
                    <Link
                      to="/leadership?category=Visitor"
                      className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue"
                    >
                      Visitor
                    </Link>
                    <Link
                      to="/leadership?category=Supervisory Ministry"
                      className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue"
                    >
                      Supervisory Ministry
                    </Link>
                    <Link
                      to="/leadership?category=Management"
                      className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue"
                    >
                      Management
                    </Link>
                    <Link
                      to="/leadership?category=Sug"
                      className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue"
                    >
                      Sug
                    </Link>
                  </div>
                )}
              </div>
              <div
                className="relative"
                onMouseEnter={() => {
                  clearTimeout(dropdownTimeout);
                  setIsTetFundDropdownOpen(true);
                }}
                onMouseLeave={() => {
                  dropdownTimeout = setTimeout(() => {
                    setIsTetFundDropdownOpen(false);
                  }, 200);
                }}
              >
                <button className="text-white/90 hover:text-asceta-gold transition-colors flex items-center gap-1 font-medium">
                  TetFund
                  <svg
                    className={`w-4 h-4 transition-transform ${isTetFundDropdownOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {isTetFundDropdownOpen && (
                  <div
                    className="absolute top-full left-0 mt-2 w-56 bg-white shadow-lg rounded-md py-2 z-50"
                    onMouseEnter={() => clearTimeout(dropdownTimeout)}
                    onMouseLeave={() => {
                      dropdownTimeout = setTimeout(() => {
                        setIsTetFundDropdownOpen(false);
                      }, 200);
                    }}
                  >
                    <Link
                      to="/tetfund/annual-intervention"
                      className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue"
                    >
                      Annual Intervention
                    </Link>
                    <Link
                      to="/tetfund/special-intervention"
                      className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue"
                    >
                      Special Intervention
                    </Link>
                  </div>
                )}
              </div>
              <div
                className="relative"
                onMouseEnter={() => {
                  clearTimeout(dropdownTimeout);
                  setIsDirectoratesDropdownOpen(true);
                }}
                onMouseLeave={() => {
                  dropdownTimeout = setTimeout(() => {
                    setIsDirectoratesDropdownOpen(false);
                  }, 200);
                }}
              >
                <button className="text-white/90 hover:text-asceta-gold transition-colors flex items-center gap-1 font-medium">
                  Directorates
                  <svg
                    className={`w-4 h-4 transition-transform ${isDirectoratesDropdownOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {isDirectoratesDropdownOpen && (
                  <div
                    className="absolute top-full left-0 mt-2 w-56 bg-white shadow-lg rounded-md py-2 z-50"
                    onMouseEnter={() => clearTimeout(dropdownTimeout)}
                    onMouseLeave={() => {
                      dropdownTimeout = setTimeout(() => {
                        setIsDirectoratesDropdownOpen(false);
                      }, 200);
                    }}
                  >
                    <Link
                      to="/ict-directorate"
                      className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue"
                    >
                      ICT Directorate
                    </Link>
                  </div>
                )}
              </div>

              {/* More dropdown */}
              <div
                className="relative"
                onMouseEnter={() => {
                  clearTimeout(dropdownTimeout);
                  setIsMoreDropdownOpen(true);
                }}
                onMouseLeave={() => {
                  dropdownTimeout = setTimeout(() => {
                    setIsMoreDropdownOpen(false);
                  }, 200);
                }}
              >
                <button className="text-white/90 hover:text-asceta-gold transition-colors flex items-center gap-1 font-medium">
                  More
                  <svg
                    className={`w-4 h-4 transition-transform ${isMoreDropdownOpen ? 'rotate-180' : ''}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {isMoreDropdownOpen && (
                  <div
                    className="absolute top-full left-0 mt-2 w-44 bg-white shadow-lg rounded-md py-2 z-50"
                    onMouseEnter={() => clearTimeout(dropdownTimeout)}
                    onMouseLeave={() => {
                      dropdownTimeout = setTimeout(() => {
                        setIsMoreDropdownOpen(false);
                      }, 200);
                    }}
                  >
                    <Link
                      to="/events"
                      className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue"
                    >
                      Events
                    </Link>
                    <Link
                      to="/gallery"
                      className="block px-4 py-2 hover:bg-gray-100 text-gray-700 hover:text-asceta-blue"
                    >
                      Gallery
                    </Link>
                  </div>
                )}
              </div>
            </nav>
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
                      setIsAcademicsDropdownOpen(!isAcademicsDropdownOpen);
                      if (!isAcademicsDropdownOpen) loadColleges();
                    }}
                  >
                    Academics ▼
                  </button>
                  {isAcademicsDropdownOpen && (
                    <div className="ml-4 mt-2 flex flex-col gap-2">
                      <div>
                        <button
                          className="text-gray-600 hover:text-asceta-blue hover:underline w-full text-left"
                          onClick={() => setIsSchoolsFlyoutOpen(!isSchoolsFlyoutOpen)}
                        >
                          Schools & Departments ▼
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
                                  to="/academics"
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
                <div>
                  <button
                    className="text-asceta-blue hover:underline w-full text-left"
                    onClick={() => setIsCentersDropdownOpen(!isCentersDropdownOpen)}
                  >
                    Centers ▼
                  </button>
                  {isCentersDropdownOpen && (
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
                <div>
                  <button
                    className="text-asceta-blue hover:underline w-full text-left"
                    onClick={() => setIsLeadershipDropdownOpen(!isLeadershipDropdownOpen)}
                  >
                    Leadership ▼
                  </button>
                  {isLeadershipDropdownOpen && (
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
                <div>
                  <button
                    className="text-asceta-blue hover:underline w-full text-left"
                    onClick={() => setIsTetFundDropdownOpen(!isTetFundDropdownOpen)}
                  >
                    TetFund ▼
                  </button>
                  {isTetFundDropdownOpen && (
                    <div className="ml-4 mt-2 flex flex-col gap-2">
                      <Link
                        to="/tetfund/annual-intervention"
                        className="text-gray-600 hover:text-asceta-blue hover:underline"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Annual Intervention
                      </Link>
                      <Link
                        to="/tetfund/special-intervention"
                        className="text-gray-600 hover:text-asceta-blue hover:underline"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        Special Intervention
                      </Link>
                    </div>
                  )}
                </div>
                <div>
                  <button
                    className="text-asceta-blue hover:underline w-full text-left"
                    onClick={() => setIsDirectoratesDropdownOpen(!isDirectoratesDropdownOpen)}
                  >
                    Directorates ▼
                  </button>
                  {isDirectoratesDropdownOpen && (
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

                <div>
                  <button
                    className="text-asceta-blue hover:underline w-full text-left"
                    onClick={() => setIsMoreDropdownOpen(!isMoreDropdownOpen)}
                  >
                    More ▼
                  </button>
                  {isMoreDropdownOpen && (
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
