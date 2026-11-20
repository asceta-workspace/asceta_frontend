import React, { useState, useEffect } from "react";
import {
  Award,
  ShieldCheck,
  Scale,
  Eye,
  CheckCircle2,
  Users,
  Briefcase,
  Lightbulb,
  TrendingUp,
  BookOpen,
  Layers,
  GraduationCap,
  FileCheck2,
  UserCheck,
  FlaskConical,
  MonitorPlay,
  Library as LibraryIcon,
  HeartHandshake,
  Landmark,
  Building2,
  ShieldAlert,
  Download,
  ExternalLink,
  FileText,
  ChevronRight,
  ChevronDown,
  Compass,
  Target,
  ClipboardCheck,
  RefreshCw,
  Search,
  Menu,
  X,
  Shield,
  FileBadge,
  Info,
  MapPin,
  Globe,
  Maximize2,
  ArrowUpRight
} from "lucide-react";

// --- DATA DEFINITIONS ---

interface CoreValue {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: React.ElementType;
}

interface KeyArea {
  id: string;
  title: string;
  category: "academic" | "administrative" | "student" | "infrastructure";
  description: string;
  provision: string;
  icon: React.ElementType;
}

interface MonitoringMechanism {
  id: string;
  title: string;
  frequency: string;
  focus: string;
  deliverable: string;
  description: string;
  icon: React.ElementType;
}

const CORE_VALUES: CoreValue[] = [
  {
    id: "excellence",
    name: "Excellence",
    tagline: "Rigorous Academic Standards",
    description:
      "The College strives to maintain high standards in academic programmes, teaching, learning, research, professional practice, administration and institutional service delivery.",
    icon: Award,
  },
  {
    id: "accountability",
    name: "Accountability",
    tagline: "Responsible Institutional Stewardship",
    description:
      "Every office, unit, staff member and student is responsible for the proper discharge of assigned duties and contributing to established institutional standards.",
    icon: ShieldCheck,
  },
  {
    id: "integrity",
    name: "Integrity",
    tagline: "Evidential Accuracy & Honesty",
    description:
      "Quality assurance activities are conducted honestly, fairly and responsibly. Institutional records, reports, assessments and decisions reflect accurate information and evidence.",
    icon: Scale,
  },
  {
    id: "transparency",
    name: "Transparency",
    tagline: "Open & Accountable Processes",
    description:
      "Quality assurance procedures, expectations, assessment criteria and relevant findings are communicated clearly and openly to appropriate stakeholders.",
    icon: Eye,
  },
  {
    id: "fairness",
    name: "Fairness and Objectivity",
    tagline: "Impartial Benchmark Evaluation",
    description:
      "Monitoring, evaluation and assessment are conducted impartially and based strictly on established standards, verified evidence and professional judgement.",
    icon: CheckCircle2,
  },
  {
    id: "inclusiveness",
    name: "Inclusiveness and Participation",
    tagline: "Shared Community Ownership",
    description:
      "The College actively encourages the involvement of staff, students and relevant stakeholders in identifying quality concerns, evaluating performance and recommending improvements.",
    icon: Users,
  },
  {
    id: "professionalism",
    name: "Professionalism",
    tagline: "Competence & Ethical Practice",
    description:
      "All members of the College community uphold appropriate professional standards, respect institutional regulations and perform duties with competence and commitment.",
    icon: Briefcase,
  },
  {
    id: "innovation",
    name: "Innovation",
    tagline: "Adaptive Pedagogy & Technology",
    description:
      "The College encourages creativity, research, modern pedagogical technologies, improved teaching methods and the development of progressive institutional practices.",
    icon: Lightbulb,
  },
  {
    id: "continuous-improvement",
    name: "Continuous Improvement and Service",
    tagline: "Iterative Institutional Progress",
    description:
      "The College regularly assesses activities, identifies areas for improvement, implements appropriate measures, and promotes a service culture dedicated to stakeholder welfare.",
    icon: TrendingUp,
  },
];

const KEY_AREAS: KeyArea[] = [
  {
    id: "programme-development",
    title: "Academic Programme Development",
    category: "academic",
    description:
      "Structured institutional frameworks for proposing, benchmarking, and securing regulatory approval for new NCE, Degree, and vocational programmes.",
    provision: "Part Three, Section 19",
    icon: BookOpen,
  },
  {
    id: "curriculum-review",
    title: "Curriculum Review",
    category: "academic",
    description:
      "Mandated triennial reviews of course syllabi, curriculum alignment with regulatory benchmarks, and industry workforce relevance.",
    provision: "Part Three, Section 20",
    icon: Layers,
  },
  {
    id: "teaching-learning",
    title: "Teaching and Learning",
    category: "academic",
    description:
      "Monitoring pedagogical delivery, timely syllabus distribution, active student engagement, lecturer attendance, and punctual lecture schedules.",
    provision: "Part Three, Sections 21–22",
    icon: GraduationCap,
  },
  {
    id: "assessment-exams",
    title: "Student Assessment and Examination Integrity",
    category: "academic",
    description:
      "Independent moderation of examination questions, strict security of test materials, standardized grading rubrics, and elimination of exam misconduct.",
    provision: "Part Three, Sections 27–30",
    icon: FileCheck2,
  },
  {
    id: "staff-performance",
    title: "Staff Performance and Professional Development",
    category: "administrative",
    description:
      "Systematic annual appraisal systems, faculty development workshops, research conference sponsorships, and merit-based career progression.",
    provision: "Part Four, Sections 32–34",
    icon: UserCheck,
  },
  {
    id: "research-innovation",
    title: "Research and Innovation",
    category: "academic",
    description:
      "Promoting rigorous scholarly inquiry, technical innovations, peer-reviewed journal publications, and ethical research protocols across departments.",
    provision: "Part Four, Section 35",
    icon: FlaskConical,
  },
  {
    id: "ict-digital",
    title: "ICT and Digital Learning",
    category: "infrastructure",
    description:
      "Maintaining digital campus networks, reliable student information portal, electronic learning management tools, and academic computing suites.",
    provision: "Part Four, Section 36",
    icon: MonitorPlay,
  },
  {
    id: "library-services",
    title: "Library and Information Services",
    category: "infrastructure",
    description:
      "Curating essential text collections, managing e-library subscriptions, indexing research materials, and maintaining quiet study environments.",
    provision: "Part Four, Section 37",
    icon: LibraryIcon,
  },
  {
    id: "student-welfare",
    title: "Student Welfare and Counselling",
    category: "student",
    description:
      "Confidential student counselling services, career guidance, functional campus healthcare, safe hostel facilities, and student union collaboration.",
    provision: "Part Four, Sections 38–39",
    icon: HeartHandshake,
  },
  {
    id: "financial-management",
    title: "Financial and Resource Management",
    category: "administrative",
    description:
      "Transparent budgeting protocols, internal financial auditing, statutory accounting compliance, and prudent allocation of institutional funds.",
    provision: "Part Four, Section 41",
    icon: Landmark,
  },
  {
    id: "facilities-infrastructure",
    title: "Facilities, Infrastructure and Maintenance",
    category: "infrastructure",
    description:
      "Routine inspections, preventive maintenance of technical workshops, laboratories, power systems, water distribution, and physical classrooms.",
    provision: "Part Four, Section 42",
    icon: Building2,
  },
  {
    id: "health-safety",
    title: "Health, Safety and Environmental Management",
    category: "infrastructure",
    description:
      "Campus clinic operational readiness, laboratory chemical safety, fire response equipment, sanitation schedules, and environmental hygiene.",
    provision: "Part Four, Section 43",
    icon: ShieldAlert,
  },
];

const MONITORING_MECHANISMS: MonitoringMechanism[] = [
  {
    id: "self-assessment",
    title: "Institutional Self-Assessment",
    frequency: "Triennial Comprehensive Review",
    focus: "Strategic College-wide Performance",
    deliverable: "Institutional Self-Assessment Report (ISAR)",
    description:
      "Comprehensive evaluation of institutional governance, academic performance, resource allocation, statutory compliance, and strategic goals.",
    icon: ClipboardCheck,
  },
  {
    id: "dept-evaluation",
    title: "Departmental and Unit Self-Evaluation",
    frequency: "Annual Operational Cycle",
    focus: "Curriculum Delivery & Administration",
    deliverable: "Departmental Quality Scorecard",
    description:
      "Schools, academic departments, and administrative directorates assess their operational benchmarks using standardized institutional evaluation rubrics.",
    icon: Layers,
  },
  {
    id: "internal-audits",
    title: "Internal Quality Audits",
    frequency: "Biannual / Periodic Inspection",
    focus: "Procedural Compliance & Documentation",
    deliverable: "Internal Quality Audit Report",
    description:
      "The Quality Assurance Unit deploys trained audit teams to review departmental records, assessment files, attendance registers, and compliance evidence.",
    icon: ShieldCheck,
  },
  {
    id: "lecture-monitoring",
    title: "Classroom and Lecture Monitoring",
    frequency: "Continuous / Weekly Random Audits",
    focus: "Pedagogical Delivery & Attendance",
    deliverable: "Weekly Lecture Monitoring Logs",
    description:
      "Unannounced and scheduled monitoring of lecture delivery, teacher punctuality, syllabus coverage, practical demonstrations, and student attendance.",
    icon: GraduationCap,
  },
  {
    id: "student-eval",
    title: "Student Evaluation of Teaching",
    frequency: "End of Every Semester",
    focus: "Student Learning Experience",
    deliverable: "Confidential Student Evaluation Dossier",
    description:
      "Structured, anonymous student questionnaires evaluating instructor clarity, punctuality, course coverage, laboratory support, and assessment fairness.",
    icon: Users,
  },
  {
    id: "stakeholder-feedback",
    title: "Staff and Stakeholder Feedback",
    frequency: "Annual / Periodic Consultations",
    focus: "Workplace Operations & Welfare",
    deliverable: "Staff Satisfaction & Welfare Summary",
    description:
      "Formal consultative fora and structured feedback channels for academic staff, non-teaching personnel, and institutional labour representatives.",
    icon: HeartHandshake,
  },
  {
    id: "infrastructure-inspection",
    title: "Infrastructure and Resource Inspections",
    frequency: "Pre-Semester & Termly Inspections",
    focus: "Workshop, Lab & Classroom Readiness",
    deliverable: "Resource Verification & Readiness Report",
    description:
      "Formal inspection of technical workshops, science laboratories, ICT suites, lecture halls, and campus utilities prior to academic resumption.",
    icon: Building2,
  },
  {
    id: "accreditation-compliance",
    title: "Accreditation Readiness & Regulatory Compliance",
    frequency: "Ongoing Oversight",
    focus: "NCCE, TRCN & University Standards",
    deliverable: "Regulatory Compliance Audit File",
    description:
      "Continuous verification of programme curricula, staffing ratios, and facility requirements to ensure seamless accreditation status.",
    icon: FileBadge,
  },
  {
    id: "graduate-employer",
    title: "Graduate and Employer Feedback",
    frequency: "Annual Tracer Studies",
    focus: "Workforce Competence & Relevance",
    deliverable: "Alumni Tracer & Employer Survey Report",
    description:
      "Systematic surveys gathering feedback from school administrators, technical industries, and alumni regarding graduate readiness and competence.",
    icon: Briefcase,
  },
];

const POLICY_SECTIONS_INDEX = [
  {
    part: "Part One",
    title: "General Provisions",
    sections: "Sections 1 – 12",
    desc: "Preamble, Background and Context, Purpose, Policy Statement, Vision, Mission, Core Values, Aim, Specific Objectives, Scope, and Definitions of Key Terms.",
  },
  {
    part: "Part Two",
    title: "Quality Assurance Framework, Governance & Institutional Planning",
    sections: "Sections 13 – 18 (2.1 – 2.18)",
    desc: "Guiding Principles, Implementation Levels, QA Cycle, Governance Architecture (Council, Provost, Management, Academic Board, QA Unit), Stakeholder Roles, and Indicators.",
  },
  {
    part: "Part Three",
    title: "Academic Quality Assurance",
    sections: "Sections 19 – 31",
    desc: "Programme Development, Curriculum Review, Teaching & Learning Standards, Staff & Student Attendance, Labs/Workshops, Teaching Practice, Assessment, and Exam Moderation.",
  },
  {
    part: "Part Four",
    title: "Institutional and Administrative Quality",
    sections: "Sections 32 – 45",
    desc: "Human Resources, Staff Performance Appraisals, Research Quality, ICT Systems, Library Services, Student Welfare, Facilities Maintenance, and Financial Accountability.",
  },
  {
    part: "Part Five",
    title: "Quality Assurance Monitoring System",
    sections: "Sections 46 – 57",
    desc: "Performance Standards, Institutional Self-Assessment, Internal Quality Audits, Lecture Monitoring, Student Evaluations, Feedback Collection, and Evidence Analysis.",
  },
  {
    part: "Part Six",
    title: "Reporting and Continuous Improvement",
    sections: "Sections 58 – 64",
    desc: "QA Reporting Channels, Institutional QA Database, Corrective Action Plans (CAP), Recommendation Follow-up, Risk Management, and Recognition of Excellence.",
  },
  {
    part: "Part Seven",
    title: "Implementation and Institutional Commitment",
    sections: "Sections 65 – 74",
    desc: "Implementation Framework, Capacity Building, Sensitisation, Compliance Enforcement, Confidentiality & Ethics, Protection against Victimisation, and Institutional Organogram.",
  },
];

export default function QualityAssurance() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeAreaCategory, setActiveAreaCategory] = useState<"all" | "academic" | "administrative" | "student" | "infrastructure">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCycleStep, setActiveCycleStep] = useState(1);
  const [activeLevelTab, setActiveLevelTab] = useState<1 | 2 | 3>(1);
  const [isOrganogramModalOpen, setIsOrganogramModalOpen] = useState(false);
  const [activeTocAccordion, setActiveTocAccordion] = useState<number | null>(0);

  useEffect(() => {
    document.title = "Institutional Quality Assurance Policy (2026) | ASCETA Arochukwu";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        "content",
        "Official Institutional Quality Assurance Policy (2026) of Abia State College of Education (Technical), Arochukwu (ASCETA). Summary of provisions, quality framework, monitoring systems, and approved policy document download."
      );
    }
  }, []);

  const filteredKeyAreas = KEY_AREAS.filter((area) => {
    const matchesCategory = activeAreaCategory === "all" || area.category === activeAreaCategory;
    const matchesSearch =
      area.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      area.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      area.provision.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const pdfUrl = "/files/ASCETA-Institutional-Quality-Assurance-Policy-2026.pdf";

  return (
    <div className="bg-[#F8F9FA] text-[#1E293B] font-sans antialiased min-h-screen flex flex-col selection:bg-[#0B2545] selection:text-white">
      {/* ---------------- 1. STATUTORY INSTITUTIONAL TOP BAR ---------------- */}
      <header className="bg-[#0B2545] text-slate-300 border-b border-[#1E3A63] text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-white tracking-wide">
                ABIA STATE COLLEGE OF EDUCATION (TECHNICAL), AROCHUKWU
              </span>
              <span className="hidden md:inline text-slate-500">|</span>
              <span className="hidden md:inline text-slate-300">
                Established 1 April 1993 (Edict No. 8)
              </span>
            </div>
            <div className="flex items-center gap-4 text-[11px]">
              <span className="text-[#C29B38] font-medium">Policy Edition: 2026</span>
              <span className="text-slate-500">•</span>
              <a
                href="https://www.asceta.edu.ng"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors flex items-center gap-1 text-slate-300"
              >
                <Globe className="w-3.5 h-3.5 text-[#C29B38]" />
                <span>www.asceta.edu.ng</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* ---------------- 2. STICKY INSTITUTIONAL NAVIGATION ---------------- */}
      {/* ---------------- 2. STICKY INSTITUTIONAL HEADER BAR ---------------- */}
      <nav className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo and Identity */}
            <a href="#hero" className="flex items-center gap-3.5 group">
              <a href="/" className="flex items-center gap-3.5 group">
                <img
                  src="/images/asceta-policy-logo.jpeg"
                  alt="ASCETA Official Seal"
                  className="w-12 h-12 rounded border border-slate-300 bg-white p-0.5 object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/images/logo.png";
                  }}
                />
                <div className="flex flex-col">
                  <span className="text-[#0B2545] font-bold text-sm sm:text-base leading-tight tracking-tight">
                    ASCETA Arochukwu
                  </span>
                  <span className="text-slate-600 font-medium text-xs tracking-wide">
                    Directorate of Quality Assurance
                  </span>
                </div>
              </a>

              {/* Desktop Navigation Links */}
              <div className="hidden lg:flex items-center space-x-1">
                {/* Clean Return Link */}
                <div className="flex items-center gap-2">
                  <a
                    href="#hero"
                    className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#0B2545] hover:bg-slate-100 rounded transition-colors"
                    href="/"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#0B2545] px-3.5 py-2 rounded border border-slate-200 hover:bg-slate-50 transition-colors"
                  >
                    Home
                    <span>Main Website</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href="#about"
                    className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#0B2545] hover:bg-slate-100 rounded transition-colors"
                  >
                    About Policy
                  </a>
                  <a
                    href="#framework"
                    className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#0B2545] hover:bg-slate-100 rounded transition-colors"
                  >
                    QA Framework
                  </a>
                  <a
                    href="#values"
                    className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#0B2545] hover:bg-slate-100 rounded transition-colors"
                  >
                    Core Values
                  </a>
                  <a
                    href="#key-areas"
                    className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#0B2545] hover:bg-slate-100 rounded transition-colors"
                  >
                    Key Areas
                  </a>
                  <a
                    href="#monitoring"
                    className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#0B2545] hover:bg-slate-100 rounded transition-colors"
                  >
                    Monitoring & Evaluation
                  </a>
                  <a
                    href="#download"
                    className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#0B2545] hover:bg-slate-100 rounded transition-colors"
                  >
                    Policy Document
                  </a>
                  <a
                    href="#contact"
                    className="px-3 py-2 text-xs font-semibold text-slate-700 hover:text-[#0B2545] hover:bg-slate-100 rounded transition-colors"
                  >
                    Contact
                  </a>
                </div>

                {/* Download CTA Button */}
                <div className="hidden lg:flex items-center">
                  <a
                    href={pdfUrl}
                    download="ASCETA-Institutional-Quality-Assurance-Policy-2026.pdf"
                    className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#133763] text-white font-semibold px-4 py-2 rounded text-xs tracking-wider uppercase border border-[#0B2545] transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-[#C29B38]" />
                    <span>Download Policy</span>
                  </a>
                </div>

                {/* Mobile Hamburger Trigger */}
                <div className="lg:hidden flex items-center">
                  <button
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    className="p-2 text-slate-700 hover:text-[#0B2545] hover:bg-slate-100 rounded focus:outline-none"
                    aria-label="Toggle navigation"
                  >
                    {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                  </button>
                </div>
              </div>
          </div>

          {/* Mobile Slide-down Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-5 space-y-1">
              <a
                href="#hero"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B2545] rounded"
              >
                Home
              </a>
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B2545] rounded"
              >
                About the Policy
              </a>
              <a
                href="#framework"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B2545] rounded"
              >
                Quality Assurance Framework
              </a>
              <a
                href="#values"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B2545] rounded"
              >
                Core Values
              </a>
              <a
                href="#key-areas"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B2545] rounded"
              >
                Key Areas of Assurance
              </a>
              <a
                href="#monitoring"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B2545] rounded"
              >
                Monitoring & Evaluation
              </a>
              <a
                href="#download"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B2545] rounded"
              >
                Policy Document
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B2545] rounded"
              >
                Contact
              </a>
              <div className="pt-3 border-t border-slate-200">
                <a
                  href={pdfUrl}
                  download="ASCETA-Institutional-Quality-Assurance-Policy-2026.pdf"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 bg-[#0B2545] text-white font-semibold px-4 py-2.5 rounded text-xs tracking-wider uppercase"
                >
                  <Download className="w-4 h-4 text-[#C29B38]" />
                  <span>Download Policy Document (PDF)</span>
                </a>
              </div>
            </div>
          )}
      </nav>

      {/* ---------------- 3. HERO SECTION (AUTHORITATIVE & EDITORIAL) ---------------- */}
      <section id="hero" className="relative bg-[#0B2545] text-white border-b-4 border-[#C29B38]">
        {/* Subtle authentic campus background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
          <img
            src="/images/slide_gate.jpg"
            alt="ASCETA College Campus"
            className="w-full h-full object-cover object-center filter grayscale contrast-125"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/images/citadel-building.png";
            }}
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 lg:py-20">
          <div className="max-w-4xl">
            {/* Document Designation Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 border border-white/20 text-[#C29B38] text-xs font-bold tracking-wider uppercase mb-5 rounded-sm">
              <Shield className="w-3.5 h-3.5" />
              <span>INSTITUTIONAL QUALITY ASSURANCE POLICY – 2026</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight mb-5">
              COMMITMENT TO QUALITY, EXCELLENCE AND INSTITUTIONAL DEVELOPMENT
            </h1>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-slate-200 font-normal leading-relaxed mb-8 max-w-3xl">
              Abia State College of Education (Technical), Arochukwu, is committed to maintaining high standards in
              teaching, learning, research, professional development and institutional service delivery through a
              structured quality assurance framework.
            </p>

            {/* Call-to-action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#about"
                className="inline-flex items-center gap-2 bg-[#C29B38] hover:bg-[#A9842C] text-[#0B2545] font-bold px-6 py-3 rounded text-xs tracking-wider uppercase transition-colors"
              >
                <span>Explore Quality Assurance</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <a
                href="#download"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 rounded text-xs tracking-wider uppercase border border-white/30 transition-colors"
              >
                <Download className="w-4 h-4 text-[#C29B38]" />
                <span>Download 2026 Policy</span>
              </a>
            </div>
          </div>
        </div>

        {/* Official Document Reference Strip */}
        <div className="relative z-10 bg-[#071B33] border-t border-[#1E3A63] text-xs text-slate-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <span className="text-slate-400 block text-[11px] uppercase tracking-wider">Statutory Authority</span>
                <span className="font-semibold text-white">Governing Council & Provost</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] uppercase tracking-wider">Effective Date</span>
                <span className="font-semibold text-white">11 November 2025</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] uppercase tracking-wider">Regulatory Standards</span>
                <span className="font-semibold text-white">NCCE • TRCN • NUC</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px] uppercase tracking-wider">Document Scope</span>
                <span className="font-semibold text-[#C29B38]">7 Parts • 74 Operational Sections</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 4. ABOUT THE QUALITY ASSURANCE POLICY ---------------- */}
      <section id="about" className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-5">
              <div className="border-l-2 border-[#0B2545] pl-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Executive Overview</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight mt-0.5">
                  About the Quality Assurance Policy
                </h2>
              </div>

              {/* Exact Mandated Summary */}
              <div className="bg-[#F8F9FA] border-l-4 border-[#C29B38] p-5 text-slate-800 rounded-sm">
                <p className="font-medium text-sm sm:text-base leading-relaxed text-[#0B2545]">
                  "The Institutional Quality Assurance Policy establishes a coordinated framework for monitoring,
                  evaluating and improving the academic, administrative, technical and support activities of ASCETA."
                </p>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed mt-2">
                  "It promotes academic excellence, accountability, professionalism, fairness, transparency and
                  continuous improvement across the College."
                </p>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed">
                Abia State College of Education (Technical), Arochukwu, was established in April 1993 under Edict No. 8
                to train educators and technical specialists. Guided by its motto—
                <strong className="text-slate-800"> Knowledge, Service and Utility</strong>—the College maintains this
                comprehensive policy to guarantee that academic programmes, teaching, examinations, and support
                facilities meet rigorous state and national benchmarks.
              </p>

              {/* Scope Checklist Table */}
              <div className="border border-slate-200 rounded text-xs bg-white">
                <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
                  <div className="p-3.5 space-y-1.5">
                    <span className="font-bold text-[#0B2545] block uppercase tracking-wider text-[11px]">
                      Academic Programmes Covered
                    </span>
                    <p className="text-slate-600">
                      NCE, Degree programmes, Professional Diploma in Education (PDE), and technical certificate courses.
                    </p>
                  </div>
                  <div className="p-3.5 space-y-1.5">
                    <span className="font-bold text-[#0B2545] block uppercase tracking-wider text-[11px]">
                      Regulatory Alignment
                    </span>
                    <p className="text-slate-600">
                      Strict compliance with National Commission for Colleges of Education (NCCE) and TRCN standards.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Supporting Image with Institutional Framing */}
            <div className="lg:col-span-5">
              <div className="border border-slate-200 bg-white p-2 rounded shadow-sm">
                <img
                  src="/images/slide_library.jpg"
                  alt="ASCETA Academic Environment"
                  className="w-full h-80 object-cover rounded-sm"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/images/academics_image.jpg";
                  }}
                />
                <div className="p-3 text-center border-t border-slate-100 mt-2">
                  <span className="text-xs font-semibold text-[#0B2545] block">
                    Academic Infrastructure & Resource Standardisation
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Supporting technical and vocational training across all 6 Academic Schools.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 5. VISION AND MISSION (CHARTER STATEMENTS) ---------------- */}
      <section className="py-14 bg-[#F8F9FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Institutional Framework
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight">
              Vision and Mission of Quality Assurance
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Statutory provisions set forth in Sections 6 and 7 of the Institutional Policy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {/* Vision Card */}
            <div className="bg-white border-t-2 border-[#C29B38] border-x border-b border-slate-200 p-7 rounded shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Compass className="w-5 h-5 text-[#C29B38]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Section 6</span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#C29B38] bg-amber-50 px-2 py-0.5 rounded">
                    Institutional Vision
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#0B2545] mb-3">Vision</h3>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic font-serif">
                  "To establish a sustainable quality assurance system that supports ASCETA in becoming a leading
                  institution in teacher education, technical and vocational education, institutional management,
                  innovation and continuous improvement."
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
                <span>Long-term Institutional Aspiration</span>
                <span className="font-medium text-slate-700">ASCETA 2026</span>
              </div>
            </div>

            {/* Mission Card */}
            <div className="bg-white border-t-2 border-[#0B2545] border-x border-b border-slate-200 p-7 rounded shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Target className="w-5 h-5 text-[#0B2545]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Section 7</span>
                  </div>
                  <span className="text-[11px] font-semibold text-[#0B2545] bg-blue-50 px-2 py-0.5 rounded">
                    Operational Mandate
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#0B2545] mb-3">Mission</h3>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed italic font-serif">
                  "To promote and maintain high standards in teaching, learning, research, practical training,
                  administrative services and institutional management through systematic monitoring, evaluation,
                  accountability, stakeholder participation and continuous improvement."
                </p>
              </div>
              <div className="mt-6 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
                <span>Operational Execution Scope</span>
                <span className="font-medium text-slate-700">ASCETA 2026</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 6. CORE VALUES (STRUCTURED MATRIX) ---------------- */}
      <section id="values" className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Guiding Institutional Ethics
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight">
              Nine Institutional Core Values
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Defined in Section 8 of the Policy to govern all academic and administrative conduct across the College.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CORE_VALUES.map((val) => {
              const IconComp = val.icon;
              return (
                <div
                  key={val.id}
                  className="border border-slate-200 bg-white p-5 rounded hover:border-[#0B2545] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-9 h-9 rounded bg-slate-100 text-[#0B2545] flex items-center justify-center flex-shrink-0">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-bold text-sm text-[#0B2545] leading-tight">{val.name}</h3>
                        <span className="text-[11px] font-semibold text-[#C29B38] block mt-0.5">
                          {val.tagline}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{val.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- 7. QUALITY ASSURANCE FRAMEWORK ---------------- */}
      <section id="framework" className="py-14 bg-[#F8F9FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Structural Governance
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight">
              Quality Assurance Framework
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Part Two: Three Implementation Levels and Five-Stage Continuous Improvement Cycle.
            </p>
          </div>

          {/* Part A: 3 Implementation Levels (Tabbed Dossier) */}
          <div className="bg-white border border-slate-200 rounded p-6 sm:p-8 mb-12 shadow-sm">
            <div className="border-b border-slate-200 pb-4 mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 className="font-bold text-base text-[#0B2545]">
                  Three Implementation Levels (Section 2.1)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Hierarchy of quality monitoring, accountability and regulatory enforcement.
                </p>
              </div>

              {/* Tab Controls */}
              <div className="inline-flex rounded border border-slate-200 p-0.5 bg-slate-50 text-xs">
                <button
                  onClick={() => setActiveLevelTab(1)}
                  className={`px-3 py-1.5 font-semibold rounded-sm transition-colors ${activeLevelTab === 1 ? "bg-[#0B2545] text-white" : "text-slate-600 hover:text-slate-900"
                    }`}
                >
                  Institutional Level
                </button>
                <button
                  onClick={() => setActiveLevelTab(2)}
                  className={`px-3 py-1.5 font-semibold rounded-sm transition-colors ${activeLevelTab === 2 ? "bg-[#0B2545] text-white" : "text-slate-600 hover:text-slate-900"
                    }`}
                >
                  School & Dept Level
                </button>
                <button
                  onClick={() => setActiveLevelTab(3)}
                  className={`px-3 py-1.5 font-semibold rounded-sm transition-colors ${activeLevelTab === 3 ? "bg-[#0B2545] text-white" : "text-slate-600 hover:text-slate-900"
                    }`}
                >
                  Activity Level
                </button>
              </div>
            </div>

            {/* Level Content Display */}
            {activeLevelTab === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-700">
                <div className="border border-slate-200 p-4 rounded bg-slate-50">
                  <span className="font-bold text-[#0B2545] block uppercase tracking-wider text-[11px] mb-1">
                    Primary Mandate
                  </span>
                  <p className="leading-relaxed">
                    Monitoring overall institutional performance, strategic goals, statutory compliance, and College-wide accreditation benchmarks.
                  </p>
                </div>
                <div className="border border-slate-200 p-4 rounded bg-slate-50">
                  <span className="font-bold text-[#0B2545] block uppercase tracking-wider text-[11px] mb-1">
                    Governing Bodies
                  </span>
                  <p className="leading-relaxed">
                    Governing Council, College Management, Academic Board, and the Directorate of Quality Assurance (Director: Prof. / Dr.).
                  </p>
                </div>
                <div className="border border-slate-200 p-4 rounded bg-slate-50">
                  <span className="font-bold text-[#0B2545] block uppercase tracking-wider text-[11px] mb-1">
                    Core Output
                  </span>
                  <p className="leading-relaxed">
                    Institutional Self-Assessment Reports (ISAR), statutory regulatory filings, policy amendments, and resource allocations.
                  </p>
                </div>
              </div>
            )}

            {activeLevelTab === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-700">
                <div className="border border-slate-200 p-4 rounded bg-slate-50">
                  <span className="font-bold text-[#0B2545] block uppercase tracking-wider text-[11px] mb-1">
                    Primary Mandate
                  </span>
                  <p className="leading-relaxed">
                    Monitoring academic programme implementation, curriculum coverage, departmental staff appraisals, and administrative service efficiency.
                  </p>
                </div>
                <div className="border border-slate-200 p-4 rounded bg-slate-50">
                  <span className="font-bold text-[#0B2545] block uppercase tracking-wider text-[11px] mb-1">
                    Governing Bodies
                  </span>
                  <p className="leading-relaxed">
                    Deans of Schools, Heads of Departments (HODs), School QA Committees, and Directorate quality liaison officers.
                  </p>
                </div>
                <div className="border border-slate-200 p-4 rounded bg-slate-50">
                  <span className="font-bold text-[#0B2545] block uppercase tracking-wider text-[11px] mb-1">
                    Core Output
                  </span>
                  <p className="leading-relaxed">
                    Departmental self-evaluation reports, curriculum pacing reports, examination moderation minutes, and unit action plans.
                  </p>
                </div>
              </div>
            )}

            {activeLevelTab === 3 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-700">
                <div className="border border-slate-200 p-4 rounded bg-slate-50">
                  <span className="font-bold text-[#0B2545] block uppercase tracking-wider text-[11px] mb-1">
                    Primary Mandate
                  </span>
                  <p className="leading-relaxed">
                    Assessing direct teaching, student attendance, laboratory & workshop practicals, examination administration, marking, and student services.
                  </p>
                </div>
                <div className="border border-slate-200 p-4 rounded bg-slate-50">
                  <span className="font-bold text-[#0B2545] block uppercase tracking-wider text-[11px] mb-1">
                    Operational Actors
                  </span>
                  <p className="leading-relaxed">
                    Course Lecturers, Workshop Instructors, Laboratory Technologists, Invigilators, and Student Representatives.
                  </p>
                </div>
                <div className="border border-slate-200 p-4 rounded bg-slate-50">
                  <span className="font-bold text-[#0B2545] block uppercase tracking-wider text-[11px] mb-1">
                    Core Output
                  </span>
                  <p className="leading-relaxed">
                    Lecture attendance logs, marked examination scripts, continuous assessment dossiers, and student evaluation questionnaires.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Part B: Visual 5-Stage Cycle (Sequential Track) */}
          <div className="bg-white border border-slate-200 rounded p-6 sm:p-8 mb-12 shadow-sm">
            <div className="border-b border-slate-200 pb-4 mb-6">
              <h3 className="font-bold text-base text-[#0B2545]">
                The Five-Stage Quality Assurance Cycle (Section 2.2)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Connected, evidence-based loop linking planning to verifiable institutional improvements.
              </p>
            </div>

            {/* Horizontal Step Cards */}
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {[
                {
                  step: 1,
                  title: "Planning",
                  mandate: "Setting standards, targets, and annual quality calendars.",
                  action: "Define indicators, benchmark targets, and deploy QA calendars.",
                },
                {
                  step: 2,
                  title: "Implementation",
                  mandate: "Executing curricula, administrative duties, and workshops.",
                  action: "Deliver lectures, practical training, and student support services.",
                },
                {
                  step: 3,
                  title: "Monitoring & Evaluation",
                  mandate: "Assessing performance through audits and evaluations.",
                  action: "Deploy lecture checks, student appraisals, and internal audits.",
                },
                {
                  step: 4,
                  title: "Reporting",
                  mandate: "Documenting findings and presenting audit evidence.",
                  action: "Synthesize data into formal reports for the Academic Board.",
                },
                {
                  step: 5,
                  title: "Improvement",
                  mandate: "Applying corrective actions and closing quality gaps.",
                  action: "Execute Corrective Action Plans and monitor resolution status.",
                },
              ].map((stage) => {
                const isSelected = activeCycleStep === stage.step;
                return (
                  <div
                    key={stage.step}
                    onClick={() => setActiveCycleStep(stage.step)}
                    className={`cursor-pointer border p-4 rounded transition-all ${isSelected
                        ? "border-[#0B2545] bg-[#F8F9FA] shadow-sm ring-1 ring-[#0B2545]"
                        : "border-slate-200 bg-white hover:border-slate-400"
                      }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="w-6 h-6 rounded bg-[#0B2545] text-white flex items-center justify-center text-xs font-bold">
                        {stage.step}
                      </span>
                      <span className="text-[10px] text-slate-400 uppercase font-semibold">Stage</span>
                    </div>
                    <h4 className="font-bold text-xs sm:text-sm text-[#0B2545] mb-1">{stage.title}</h4>
                    <p className="text-[11px] text-slate-600 leading-normal">{stage.mandate}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Part C: Organogram Preview Block */}
          <div className="bg-[#0B2545] text-white p-6 sm:p-7 rounded border border-[#1E3A63] flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center md:text-left">
              <span className="text-xs font-bold text-[#C29B38] uppercase tracking-wider block">
                Statutory Reporting Line
              </span>
              <h4 className="font-bold text-base sm:text-lg">Institutional Quality Assurance Organogram</h4>
              <p className="text-xs text-slate-300 max-w-xl">
                The official governance chart connecting the Governing Council, Provost, Academic Board, QA Directorate, and School Committees.
              </p>
            </div>
            <button
              onClick={() => setIsOrganogramModalOpen(true)}
              className="inline-flex items-center gap-2 bg-[#C29B38] hover:bg-[#A9842C] text-[#0B2545] font-bold px-4 py-2.5 rounded text-xs uppercase tracking-wider transition-colors whitespace-nowrap"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>View Full Organogram Diagram</span>
            </button>
          </div>
        </div>
      </section>

      {/* ---------------- 8. KEY AREAS OF QUALITY ASSURANCE (ADMINISTRATIVE DOSSIER) ---------------- */}
      <section id="key-areas" className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Operational Scope
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight">
              Twelve Key Areas of Quality Assurance
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Statutory provisions detailed in Parts Three and Four of the ASCETA Policy.
            </p>
          </div>

          {/* Filter Bar & Search */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-8 pb-4 border-b border-slate-200">
            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { id: "all", label: "All Areas (12)" },
                { id: "academic", label: "Academic Delivery" },
                { id: "administrative", label: "Administration" },
                { id: "student", label: "Student Welfare" },
                { id: "infrastructure", label: "Infrastructure & ICT" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveAreaCategory(tab.id as any)}
                  className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors ${activeAreaCategory === tab.id
                      ? "bg-[#0B2545] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-60">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Filter areas by keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:border-[#0B2545]"
              />
            </div>
          </div>

          {/* 12 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredKeyAreas.map((area) => {
              const AreaIcon = area.icon;
              return (
                <div
                  key={area.id}
                  className="border border-slate-200 bg-white p-5 rounded hover:border-[#0B2545] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <div className="w-8 h-8 rounded bg-slate-100 text-[#0B2545] flex items-center justify-center flex-shrink-0">
                        <AreaIcon className="w-4 h-4" />
                      </div>
                      <h3 className="font-bold text-sm text-[#0B2545] leading-snug">{area.title}</h3>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed mb-4">{area.description}</p>
                  </div>
                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px]">
                    <span className="font-mono text-slate-500">{area.provision}</span>
                    <span className="text-[#C29B38] font-medium uppercase tracking-wider text-[10px]">
                      Mandated Standard
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- 9. MONITORING, EVALUATION & CONTINUOUS IMPROVEMENT ---------------- */}
      <section id="monitoring" className="py-14 bg-[#F8F9FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Audit & Verification Systems
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight">
              Monitoring, Evaluation and Continuous Improvement
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Part Five: Institutional Monitoring Mechanisms and Evidential Deliverables.
            </p>
          </div>

          {/* Mechanisms Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {MONITORING_MECHANISMS.map((mech) => {
              const MechIcon = mech.icon;
              return (
                <div
                  key={mech.id}
                  className="border border-slate-200 bg-white p-5 rounded shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="w-8 h-8 rounded bg-slate-100 text-[#0B2545] flex items-center justify-center">
                        <MechIcon className="w-4 h-4" />
                      </div>
                      <span className="text-[10px] font-bold text-[#0B2545] bg-blue-50 px-2 py-0.5 rounded">
                        {mech.frequency}
                      </span>
                    </div>
                    <h3 className="font-bold text-sm text-[#0B2545] mb-1">{mech.title}</h3>
                    <span className="text-[11px] font-semibold text-[#C29B38] block mb-2">{mech.focus}</span>
                    <p className="text-xs text-slate-600 leading-relaxed mb-3">{mech.description}</p>
                  </div>
                  <div className="pt-2.5 border-t border-slate-100 text-[11px] text-slate-500">
                    <span className="font-medium text-slate-700">Deliverable: </span>
                    {mech.deliverable}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Evidential Methodology Advisory */}
          <div className="border-l-4 border-[#0B2545] bg-white p-5 rounded shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-0.5">
              <h4 className="font-bold text-xs sm:text-sm text-[#0B2545]">
                Evidence-Based Quality Auditing (Zero Subjective Ratings)
              </h4>
              <p className="text-xs text-slate-600 max-w-2xl">
                All monitoring evaluations yield verifiable institutional evidence submitted to the Provost and
                Academic Board to generate time-bound Corrective Action Plans (CAP).
              </p>
            </div>
            <a
              href="#download"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2545] hover:underline whitespace-nowrap"
            >
              <span>Review Audit Regulations</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* ---------------- 10. INSTITUTIONAL COMMITMENT ---------------- */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
              Institutional Covenant
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight">
              Institutional Commitment to Standards
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Eight binding institutional commitments to uphold excellence, ethics, and community service.
            </p>
          </div>

          {/* 8 Commitments Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 max-w-4xl mx-auto mb-12">
            {[
              "Maintaining academic and professional standards across all approved curricula.",
              "Improving teaching and learning through modern instructional facilities and technology.",
              "Promoting institutional accountability and transparent administrative procedures.",
              "Strengthening student support services, healthcare, accommodation, and guidance.",
              "Encouraging research, technical ingenuity, and high-impact publications.",
              "Improving institutional facilities, workshop machinery, and information resources.",
              "Supporting staff professional development through training and conference grants.",
              "Promoting ethical conduct, examination integrity, and complete zero-victimisation.",
            ].map((text, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 p-3.5 border border-slate-200 bg-slate-50/60 rounded text-xs text-slate-700"
              >
                <CheckCircle2 className="w-4 h-4 text-[#C29B38] flex-shrink-0 mt-0.5" />
                <span>{text}</span>
              </div>
            ))}
          </div>

          {/* Provost's Official Excerpt */}
          <div className="max-w-3xl mx-auto border border-slate-200 bg-[#F8F9FA] p-6 rounded shadow-sm">
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              <img
                src="/images/provost_idowu.png"
                alt="Prof. Idowu O. Eluwa, Provost"
                className="w-16 h-16 rounded border border-slate-300 object-cover bg-white flex-shrink-0"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/images/provost.png";
                }}
              />
              <div className="space-y-1">
                <p className="italic text-slate-700 text-xs sm:text-sm leading-relaxed font-serif">
                  "Quality assurance is the shared responsibility of every faculty member, administrator, and student.
                  Abia State College of Education (Technical), Arochukwu, remains steadfast in fulfilling its mandate of
                  Knowledge, Service and Utility."
                </p>
                <div className="pt-1">
                  <span className="font-bold text-xs text-[#0B2545] block">Prof. Idowu O. Eluwa</span>
                  <span className="text-[11px] text-slate-500">
                    Provost, Abia State College of Education (Technical), Arochukwu
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 11. POLICY DOCUMENT DOWNLOAD SECTION (REPOSITORY VIEW) ---------------- */}
      <section id="download" className="py-14 bg-[#F8F9FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto bg-white border border-slate-300 rounded shadow-sm p-6 sm:p-10">
            {/* Header */}
            <div className="text-center pb-6 border-b border-slate-200">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-1">
                Official Document Repository
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B2545] tracking-tight">
                ACCESS THE INSTITUTIONAL QUALITY ASSURANCE POLICY
              </h2>
              <p className="mt-2 text-slate-600 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
                "Explore the Institutional Quality Assurance Policy of Abia State College of Education (Technical),
                Arochukwu. The document outlines the institution's quality standards, responsibilities, monitoring
                procedures and continuous improvement framework."
              </p>
            </div>

            {/* Official Metadata Grid */}
            <div className="py-6 border-b border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div>
                <span className="text-slate-400 uppercase text-[10px] font-semibold block">Document</span>
                <span className="font-bold text-slate-800">Quality Assurance Policy</span>
              </div>
              <div>
                <span className="text-slate-400 uppercase text-[10px] font-semibold block">Institution</span>
                <span className="font-bold text-slate-800">ASCETA Arochukwu</span>
              </div>
              <div>
                <span className="text-slate-400 uppercase text-[10px] font-semibold block">Edition</span>
                <span className="font-bold text-[#C29B38]">2026 Edition</span>
              </div>
              <div>
                <span className="text-slate-400 uppercase text-[10px] font-semibold block">Format & Size</span>
                <span className="font-bold text-slate-800">PDF • 34 Pages (190 KB)</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="py-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={pdfUrl}
                download="ASCETA-Institutional-Quality-Assurance-Policy-2026.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0B2545] hover:bg-[#133763] text-white font-bold px-6 py-3 rounded text-xs uppercase tracking-wider transition-colors"
              >
                <Download className="w-4 h-4 text-[#C29B38]" />
                <span>DOWNLOAD FULL POLICY (PDF)</span>
              </a>

              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold px-5 py-3 rounded text-xs uppercase tracking-wider transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                <span>Open in Browser Tab</span>
              </a>
            </div>

            {/* Table of Contents Accordion */}
            <div className="pt-6 border-t border-slate-200">
              <span className="text-xs font-bold text-[#0B2545] uppercase tracking-wider block mb-3">
                Complete Document Table of Contents (7 Parts)
              </span>

              <div className="border border-slate-200 divide-y divide-slate-200 rounded text-xs">
                {POLICY_SECTIONS_INDEX.map((item, idx) => {
                  const isOpen = activeTocAccordion === idx;
                  return (
                    <div key={idx} className="bg-white">
                      <button
                        onClick={() => setActiveTocAccordion(isOpen ? null : idx)}
                        className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-[#0B2545]">{item.part}:</span>
                          <span className="text-slate-800 font-medium">{item.title}</span>
                        </div>
                        <div className="flex items-center gap-3 text-slate-400">
                          <span className="text-[11px] hidden sm:inline">{item.sections}</span>
                          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                        </div>
                      </button>
                      {isOpen && (
                        <div className="px-4 py-3 bg-[#F8F9FA] border-t border-slate-200 text-slate-600 leading-relaxed text-xs">
                          <p>{item.desc}</p>
                          <span className="text-[11px] font-mono text-[#0B2545] block mt-1">
                            Included in full approved downloadable PDF.
                          </span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 12. PRIVACY AND CONFIDENTIALITY NOTICE ---------------- */}
      <section className="py-8 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="border border-slate-200 p-4 rounded bg-[#F8F9FA] flex items-start gap-3">
            <Info className="w-4 h-4 text-slate-500 flex-shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600 leading-relaxed">
              <strong className="text-slate-800 block mb-0.5">Privacy and Public Information Directive:</strong>
              This institutional portal publishes approved policy frameworks and regulatory standards for public
              guidance and accreditation reference. In strict compliance with privacy standards, private personnel
              files, individual student records, private signatures, and internal correspondence are strictly protected
              from public disclosure.
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 13. OFFICIAL INQUIRIES & CONTACT ---------------- */}
      <section id="contact" className="py-14 bg-[#F8F9FA] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
            {/* Secretariat Information */}
            <div className="lg:col-span-5 space-y-4">
              <div className="border-l-2 border-[#0B2545] pl-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Secretariat</span>
                <h3 className="text-xl font-bold text-[#0B2545] tracking-tight">Directorate of Quality Assurance</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                For official curriculum review proposals, accreditation inquiries, or quality assurance feedback,
                contact the coordinating institutional office.
              </p>

              <div className="space-y-3 pt-2 text-xs text-slate-700">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C29B38] flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#0B2545]">Physical Address:</strong>
                    <span>Administrative Complex, ASCETA Main Campus, Arochukwu, Abia State, Nigeria</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Globe className="w-4 h-4 text-[#C29B38] flex-shrink-0" />
                  <div>
                    <strong className="block text-[#0B2545]">Official Portal:</strong>
                    <a
                      href="https://www.asceta.edu.ng"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 hover:underline"
                    >
                      www.asceta.edu.ng
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Stakeholder Feedback Form */}
            <div className="lg:col-span-7 bg-white border border-slate-200 p-6 rounded shadow-sm">
              <h4 className="font-bold text-sm text-[#0B2545] mb-1">Stakeholder Quality Feedback & Inquiries</h4>
              <p className="text-xs text-slate-500 mb-4">
                Students, faculty, and institutional partners may submit observations regarding curriculum, examinations, or facilities.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you. Your inquiry has been submitted to the Directorate of Quality Assurance.");
                  (e.target as HTMLFormElement).reset();
                }}
                className="space-y-3 text-xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Dr. / Mr. / Ms."
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded text-xs focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">Stakeholder Category</label>
                    <select
                      required
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded text-xs focus:outline-none focus:border-[#0B2545]"
                    >
                      <option value="">Select affiliation</option>
                      <option value="student">Current Student</option>
                      <option value="academic">Academic Staff</option>
                      <option value="non-academic">Non-Teaching Staff</option>
                      <option value="alumni">Alumnus</option>
                      <option value="external">External Stakeholder</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Quality Assurance Area</label>
                  <select
                    required
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded text-xs focus:outline-none focus:border-[#0B2545]"
                  >
                    <option value="">Select area</option>
                    <option value="curriculum">Curriculum & Teaching</option>
                    <option value="exams">Examinations & Assessment</option>
                    <option value="facilities">Facilities & Labs</option>
                    <option value="welfare">Student Welfare</option>
                    <option value="general">General Institutional Quality</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Message / Observation</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Enter details of observation or inquiry..."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded text-xs focus:outline-none focus:border-[#0B2545]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="bg-[#0B2545] hover:bg-[#133763] text-white font-semibold px-5 py-2.5 rounded text-xs uppercase tracking-wider transition-colors"
                >
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 14. INSTITUTIONAL FOOTER ---------------- */}
      <footer className="bg-[#071B33] text-slate-400 border-t-2 border-[#C29B38] text-xs pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-10">
            {/* Identity Column */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src="/images/asceta-policy-logo.jpeg"
                  alt="ASCETA Crest"
                  className="w-10 h-10 rounded border border-slate-600 bg-white p-0.5 object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/images/logo.png";
                  }}
                />
                <div>
                  <h4 className="font-bold text-white text-sm uppercase">
                    Abia State College of Education (Technical)
                  </h4>
                  <span className="text-[#C29B38] font-semibold text-[11px] block">Arochukwu, Abia State</span>
                </div>
              </div>
              <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
                Established 1 April 1993 under Edict No. 8. Committed to excellence in teacher education, technical
                competence, and continuous institutional improvement.
              </p>
              <span className="italic font-serif text-[#C29B38] text-xs block">
                Motto: Knowledge, Service and Utility
              </span>
            </div>

            {/* Quick Links Column */}
            <div className="lg:col-span-3 space-y-2.5">
              <h5 className="font-bold text-white uppercase tracking-wider text-[11px]">Quick Navigation</h5>
              <ul className="space-y-1.5 text-xs">
                <li>
                  <a href="#hero" className="hover:text-white transition-colors">
                    Home / Overview
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About the Policy
                  </a>
                </li>
                <li>
                  <a href="#framework" className="hover:text-white transition-colors">
                    Quality Assurance Framework
                  </a>
                </li>
                <li>
                  <a href="#values" className="hover:text-white transition-colors">
                    Nine Core Values
                  </a>
                </li>
                <li>
                  <a href="#key-areas" className="hover:text-white transition-colors">
                    Key Areas of Assurance
                  </a>
                </li>
                <li>
                  <a href="#monitoring" className="hover:text-white transition-colors">
                    Monitoring & Evaluation
                  </a>
                </li>
              </ul>
            </div>

            {/* Document Column */}
            <div className="lg:col-span-4 space-y-3">
              <h5 className="font-bold text-white uppercase tracking-wider text-[11px]">Policy Document Access</h5>
              <p className="text-xs text-slate-400 leading-relaxed">
                The approved 2026 Institutional Quality Assurance Policy is available for official review, regulatory
                auditing, and public transparency.
              </p>
              <div>
                <a
                  href={pdfUrl}
                  download="ASCETA-Institutional-Quality-Assurance-Policy-2026.pdf"
                  className="inline-flex items-center gap-1.5 bg-[#C29B38] hover:bg-[#A9842C] text-[#0B2545] font-bold px-3.5 py-2 rounded text-xs uppercase tracking-wider transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Policy (PDF)</span>
                </a>
              </div>
              <div className="pt-1">
                <a
                  href="https://www.asceta.edu.ng"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-300 hover:text-white transition-colors flex items-center gap-1 text-xs"
                >
                  <Globe className="w-3 h-3 text-[#C29B38]" />
                  <span>Official College Website: www.asceta.edu.ng</span>
                </a>
              </div>
            </div>
          </div>

          {/* Copyright Line */}
          <div className="pt-6 border-t border-slate-800 text-[11px] text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p>© 2026 Abia State College of Education (Technical), Arochukwu. All Rights Reserved. Directorate of Quality Assurance.</p>
            <div className="flex items-center gap-3">
              <a href="#download" className="hover:text-slate-300 transition-colors">
                Quality Assurance Policy
              </a>
              <span>•</span>
              <a href="https://www.asceta.edu.ng" target="_blank" rel="noopener noreferrer" className="hover:text-slate-300 transition-colors">
                asceta.edu.ng
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* ---------------- ORGANOGRAM MODAL (ACCESSIBLE & CLEAN) ---------------- */}
      {isOrganogramModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60">
          <div className="bg-white rounded max-w-4xl w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto relative border border-slate-300">
            <button
              onClick={() => setIsOrganogramModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-slate-500 hover:text-slate-900 rounded hover:bg-slate-100"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4 pb-3 border-b border-slate-200 pr-8">
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Institutional Governance
              </span>
              <h3 className="text-lg font-bold text-[#0B2545]">
                ASCETA Institutional Quality Assurance Organogram
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Official governance and reporting hierarchy approved in the 2026 Policy Document.
              </p>
            </div>

            <div className="border border-slate-200 bg-slate-50 p-3 rounded flex items-center justify-center overflow-x-auto">
              <img
                src="/images/asceta-qa-organogram.png"
                alt="Institutional Quality Assurance Organogram"
                className="max-w-full h-auto"
              />
            </div>

            <div className="mt-4 pt-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
              <span>Coordinated by: Office of the Director, Quality Assurance Unit</span>
              <button
                onClick={() => setIsOrganogramModalOpen(false)}
                className="px-4 py-1.5 bg-[#0B2545] text-white font-semibold rounded hover:bg-[#133763] transition-colors"
              >
                Close Diagram
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
