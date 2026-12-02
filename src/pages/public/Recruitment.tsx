import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  GraduationCap,
  Users,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Search,
  FileCheck2,
  ClipboardList,
  ExternalLink,
  Award,
  Building2,
  ArrowRight,
} from "lucide-react";
import {
  ACADEMIC_POSITIONS,
  NON_TEACHING_POSITIONS,
  GENERAL_REQUIREMENTS,
  APPLICATION_STEPS,
} from "../../data/recruitmentPositions";

export default function Recruitment() {
  const [activeTab, setActiveTab] = useState<"all" | "academic" | "non-teaching">("all");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    document.title = "Supplementary Staff Recruitment (2026) | ASCETA Arochukwu";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Internal Advert for Supplementary Recruitment at Abia State College of Education (Technical), Arochukwu (ASCETA). Academic (CONPCASS) and Non-Teaching (CONTEDISS) positions, qualifications, and application procedure."
      );
    }
  }, []);

  const query = searchQuery.trim().toLowerCase();

  const filteredAcademic = ACADEMIC_POSITIONS.filter((pos) => {
    if (!query) return true;
    return (
      pos.title.toLowerCase().includes(query) ||
      pos.scale.toLowerCase().includes(query) ||
      (pos.specializations && pos.specializations.some((s) => s.toLowerCase().includes(query))) ||
      pos.requirements.some((r) => r.toLowerCase().includes(query))
    );
  });

  const filteredNonTeaching = NON_TEACHING_POSITIONS.filter((pos) => {
    if (!query) return true;
    return (
      pos.title.toLowerCase().includes(query) ||
      pos.scale.toLowerCase().includes(query) ||
      pos.requirements.some((r) => r.toLowerCase().includes(query)) ||
      (pos.subList && pos.subList.some((s) => s.toLowerCase().includes(query))) ||
      (pos.footnote && pos.footnote.toLowerCase().includes(query))
    );
  });

  const showAcademic = activeTab === "all" || activeTab === "academic";
  const showNonTeaching = activeTab === "all" || activeTab === "non-teaching";

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-800 pb-16">
      {/* Official Institutional Recruitment Header */}
      <section className="bg-[#0B2545] text-white border-b-4 border-[#C29B38]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-12 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 text-[#C29B38] text-xs font-bold tracking-wider uppercase mb-4 rounded-sm">
                <Briefcase className="w-3.5 h-3.5" />
                <span>Internal Advert for Supplementary Recruitment</span>
              </div>
              <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                Abia State College of Education (Technical), Arochukwu
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 font-semibold tracking-wider uppercase mt-1.5">
                P. M. B. 1000, Arochukwu, Abia State – Nigeria
              </p>
              <p className="text-sm sm:text-base text-slate-200 mt-4 leading-relaxed max-w-2xl">
                Applications are invited from suitably qualified candidates to fill the vacant Academic (CONPCASS)
                and Non-Teaching (CONTEDISS) staff positions listed below.
              </p>
            </div>

            <div className="bg-[#071B33] border border-[#1E3A63] rounded p-5 md:w-72 flex-shrink-0 space-y-3">
              <div className="flex items-center gap-2 text-[#C29B38] text-xs font-bold uppercase tracking-wider">
                <Calendar className="w-4 h-4" />
                <span>Registration Deadline</span>
              </div>
              <p className="text-xl font-bold text-white">17th December 2026</p>
              <p className="text-xs text-slate-300 leading-relaxed">
                All candidates must complete online registration and submit verifiable documents on or before the deadline.
              </p>
              <Link
                to="/recruitment/apply"
                className="flex items-center justify-center gap-2 w-full bg-[#C29B38] hover:bg-[#A9842C] text-[#0B2545] font-bold px-4 py-2.5 rounded text-xs uppercase tracking-wider transition-colors"
              >
                <span>Proceed to Application</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Key Overview Strip */}
        <div className="bg-[#071B33] border-t border-[#1E3A63] text-xs text-slate-300">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl py-3.5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <span className="text-slate-400 block text-[11px] uppercase tracking-wider">Section A</span>
                <span className="font-semibold text-white">4 Academic Positions (CONPCASS)</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] uppercase tracking-wider">Section B</span>
                <span className="font-semibold text-white">Non-Teaching Staff (CONTEDISS)</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] uppercase tracking-wider">Age Limit</span>
                <span className="font-semibold text-white">Not above 50 yrs (as at 30 Nov 2026)</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] uppercase tracking-wider">Signatory</span>
                <span className="font-semibold text-[#C29B38]">Dr. Ndidi Anyatonwu (Registrar)</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl mt-10 space-y-10">
        {/* General Eligibility Requirements */}
        <section className="bg-white border border-slate-200 rounded p-6 sm:p-8 shadow-sm">
          <div className="flex items-start gap-3 mb-4 border-b border-slate-200 pb-4">
            <div className="w-9 h-9 rounded bg-[#0B2545] text-[#C29B38] flex items-center justify-center flex-shrink-0">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Mandatory Criteria
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-[#0B2545]">
                General Qualifications and Experience Requirements
              </h2>
            </div>
          </div>

          <ul className="space-y-3">
            {GENERAL_REQUIREMENTS.map((req, idx) => (
              <li key={idx} className="flex items-start gap-3 text-sm text-slate-700 leading-relaxed">
                <CheckCircle2 className="w-4 h-4 text-[#C29B38] flex-shrink-0 mt-1" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Filter Bar & Search */}
        <section className="bg-white border border-slate-200 rounded p-4 sm:p-5 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === "all"
                  ? "bg-[#0B2545] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              All Positions
            </button>
            <button
              onClick={() => setActiveTab("academic")}
              className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === "academic"
                  ? "bg-[#0B2545] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              A: Academic (CONPCASS)
            </button>
            <button
              onClick={() => setActiveTab("non-teaching")}
              className={`px-4 py-2 rounded text-xs font-bold uppercase tracking-wider transition-colors ${
                activeTab === "non-teaching"
                  ? "bg-[#0B2545] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              B: Non-Teaching (CONTEDISS)
            </button>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search position, subject, or grade..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
            />
          </div>
        </section>

        {/* SECTION A: ACADEMIC STAFF POSITIONS (CONPCASS) */}
        {showAcademic && (
          <section id="academic-positions" className="space-y-5">
            <div className="border-l-4 border-[#0B2545] pl-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-[#C29B38] uppercase tracking-wider">
                  Section A
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#0B2545] flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-[#0B2545]" />
                  <span>Academic Staff Positions (CONPCASS)</span>
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                {filteredAcademic.length} {filteredAcademic.length === 1 ? "position" : "positions"} shown
              </span>
            </div>

            {filteredAcademic.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded p-6 text-center text-sm text-slate-500">
                No academic staff positions match your search filter.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredAcademic.map((pos) => (
                  <div
                    key={pos.id}
                    className="bg-white border border-slate-200 rounded p-6 shadow-sm flex flex-col justify-between gap-5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-200 mb-4">
                        <div>
                          <span className="text-[11px] font-mono text-slate-500 block">
                            Position {pos.number}
                          </span>
                          <h3 className="text-lg font-bold text-[#0B2545]">{pos.title}</h3>
                        </div>
                        <span className="px-2.5 py-1 bg-[#0B2545] text-[#C29B38] text-[11px] font-bold rounded uppercase tracking-wider whitespace-nowrap">
                          {pos.scale}
                        </span>
                      </div>

                      {pos.specializations && (
                        <div className="mb-4 bg-[#F8F9FA] border border-slate-200 rounded p-3">
                          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-1.5">
                            Applicable Specializations
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {pos.specializations.map((spec, idx) => (
                              <span
                                key={idx}
                                className="inline-block bg-white border border-slate-300 text-[#0B2545] text-xs font-semibold px-2.5 py-1 rounded-sm"
                              >
                                {spec}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div>
                        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                          Qualifications & Experience
                        </span>
                        <ul className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                          {pos.requirements.map((req, idx) => (
                            <li key={idx} className="flex items-start gap-2.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#C29B38] flex-shrink-0 mt-2" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-[11px] text-slate-500 font-medium">
                        Deadline: 17 Dec 2026
                      </span>
                      <Link
                        to={`/recruitment/apply?position=${encodeURIComponent(pos.id)}`}
                        className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#133763] text-white font-bold px-4 py-2 rounded text-xs uppercase tracking-wider transition-colors"
                      >
                        <span>Apply for {pos.title}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#C29B38]" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* SECTION B: NON-TEACHING STAFF POSITIONS (CONTEDISS) */}
        {showNonTeaching && (
          <section id="non-teaching-positions" className="space-y-5">
            <div className="border-l-4 border-[#C29B38] pl-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold text-[#C29B38] uppercase tracking-wider">
                  Section B
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-[#0B2545] flex items-center gap-2">
                  <Users className="w-5 h-5 text-[#0B2545]" />
                  <span>Non-Teaching Staff Positions (CONTEDISS)</span>
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                {filteredNonTeaching.length} {filteredNonTeaching.length === 1 ? "position" : "positions"} shown
              </span>
            </div>

            {filteredNonTeaching.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded p-6 text-center text-sm text-slate-500">
                No non-teaching staff positions match your search filter.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredNonTeaching.map((pos) => (
                  <div
                    key={pos.id}
                    className={`bg-white border border-slate-200 rounded p-6 shadow-sm flex flex-col justify-between gap-5 ${
                      pos.id === "director-physical-planning" ? "md:col-span-2" : ""
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-200 mb-4">
                        <div>
                          <span className="text-[11px] font-mono text-slate-500 block">
                            Cadre Item {pos.number}
                          </span>
                          <h3 className="text-lg font-bold text-[#0B2545]">{pos.title}</h3>
                        </div>
                        <span className="px-2.5 py-1 bg-slate-100 border border-slate-300 text-[#0B2545] text-[11px] font-bold rounded uppercase tracking-wider whitespace-nowrap">
                          {pos.scale}
                        </span>
                      </div>

                      {pos.tenureNote && (
                        <div className="mb-3 px-3 py-2 bg-amber-50 border-l-2 border-[#C29B38] text-xs font-semibold text-[#0B2545]">
                          {pos.tenureNote}
                        </div>
                      )}

                      <div className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {pos.requirements.map((req, idx) => (
                          <p key={idx}>{req}</p>
                        ))}

                        {pos.subList && (
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pl-4 py-2 bg-[#F8F9FA] border border-slate-200 rounded my-2">
                            {pos.subList.map((field, idx) => (
                              <li key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-800">
                                <Building2 className="w-3.5 h-3.5 text-[#C29B38] flex-shrink-0" />
                                <span>{field}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {pos.footnote && (
                          <div className="space-y-1.5 pt-1">
                            {pos.footnote.split(" | ").map((line, idx) => (
                              <p key={idx}>{line}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-[11px] text-slate-500 font-medium">
                        Deadline: 17 Dec 2026
                      </span>
                      <Link
                        to={`/recruitment/apply?position=${encodeURIComponent(pos.id)}`}
                        className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#133763] text-white font-bold px-4 py-2 rounded text-xs uppercase tracking-wider transition-colors"
                      >
                        <span>Apply Now</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#C29B38]" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {/* SECTION C: APPLICATION AND SELECTION PROCEDURE */}
        <section
          id="application-procedure"
          className="bg-white border border-slate-300 rounded shadow-sm overflow-hidden"
        >
          <div className="bg-[#0B2545] text-white px-6 py-5 border-b border-[#1E3A63] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <ClipboardList className="w-5 h-5 text-[#C29B38]" />
              <div>
                <span className="text-[11px] font-bold text-[#C29B38] uppercase tracking-wider block">
                  Section C
                </span>
                <h2 className="text-lg sm:text-xl font-bold">Application and Selection Procedure</h2>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 bg-[#071B33] border border-[#1E3A63] px-3 py-1.5 rounded text-xs font-semibold text-[#C29B38]">
              <Calendar className="w-3.5 h-3.5" />
              <span>Deadline: 17th December 2026</span>
            </span>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <ol className="space-y-3">
              {APPLICATION_STEPS.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3.5 p-3.5 bg-[#F8F9FA] border border-slate-200 rounded text-sm text-slate-800"
                >
                  <span className="w-6 h-6 rounded bg-[#0B2545] text-[#C29B38] text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>

            {/* Application Link & Deadline Box */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
              <div className="border border-slate-200 rounded p-5 bg-[#F8F9FA] space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0B2545] uppercase tracking-wider">
                  <ExternalLink className="w-4 h-4 text-[#C29B38]" />
                  <span>Online Application Portal</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  Select your desired position above or proceed directly to the online recruitment application form to
                  submit your credentials.
                </p>
                <div className="pt-1">
                  <Link
                    to="/recruitment/apply"
                    className="inline-flex items-center gap-2 bg-[#C29B38] hover:bg-[#A9842C] text-[#0B2545] font-bold px-5 py-2.5 rounded text-xs uppercase tracking-wider transition-colors"
                  >
                    <span>Open Recruitment Application Form</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              <div className="border border-slate-200 rounded p-5 bg-[#F8F9FA] space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0B2545] uppercase tracking-wider">
                  <FileCheck2 className="w-4 h-4 text-[#C29B38]" />
                  <span>Registration Deadline & Inquiries</span>
                </div>
                <p className="text-base font-bold text-[#0B2545]">17th December 2026</p>
                <p className="text-xs text-slate-600 leading-relaxed">
                  For further administrative inquiries regarding this recruitment notice, contact the Office of the
                  Registrar or visit the College contact desk.
                </p>
                <div className="pt-1">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2545] hover:underline"
                  >
                    <span>Contact Registry Desk</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Official Notice & Signatory */}
            <div className="border-t border-slate-200 pt-6 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-1.5 text-xs sm:text-sm text-slate-600 max-w-2xl leading-relaxed">
                <p>
                  All interested applicants are advised to take note of the requirements and comply strictly with the
                  application procedure.
                </p>
                <p>
                  The recruitment exercise is subject to applicable government approvals and relevant public service
                  regulations.
                </p>
                <p className="font-semibold text-slate-800 pt-1">Management wishes all applicants success.</p>
              </div>

              <div className="border-l-2 border-[#C29B38] pl-4 flex-shrink-0">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">
                  <Award className="w-3.5 h-3.5 text-[#C29B38]" />
                  <span>Signed</span>
                </div>
                <p className="font-bold text-sm text-[#0B2545]">Dr. Ndidi Anyatonwu</p>
                <p className="text-xs italic text-slate-600">Registrar</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
