import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Briefcase,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileSpreadsheet,
  FileText,
  Filter,
  GraduationCap,
  Image as ImageIcon,
  Lock,
  Mail,
  RefreshCw,
  Search,
  ShieldCheck,
  Sliders,
  Trash2,
  Upload,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import api from "../../services/api";
import { ALL_RECRUITMENT_POSITIONS } from "../../data/recruitmentPositions";
import AdControlPanels, { AdControlTab } from "../../components/admin/AdControlPanels";
import {
  ApplicationStatus,
  RecruitmentApplicationRecord,
  StoredDocumentMeta,
  deleteRecruitmentApplication,
  fetchAllApplications,
  resolveDocumentDownloadUrl,
  updateApplicationReview,
} from "../../utils/recruitmentStore";

type AdminSidebarTab = "recruitment" | AdControlTab;

const STATUS_META: Record<
  ApplicationStatus,
  { label: string; badgeClass: string }
> = {
  pending: {
    label: "Pending Review",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-300",
  },
  shortlisted: {
    label: "Shortlisted (Assessment)",
    badgeClass: "bg-blue-50 text-blue-800 border-blue-200",
  },
  interview: {
    label: "Oral Interview",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-300",
  },
  approved: {
    label: "Recommended / Approved",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  rejected: {
    label: "Not Shortlisted",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
  },
};

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return "Uploaded file";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function getAgeAtCutoff(dobString: string): number | null {
  if (!dobString) return null;
  const dob = new Date(dobString);
  if (Number.isNaN(dob.getTime())) return null;
  const cutoff = new Date("2026-11-30");
  let age = cutoff.getFullYear() - dob.getFullYear();
  const m = cutoff.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && cutoff.getDate() < dob.getDate())) {
    age--;
  }
  return age;
}

export default function RecruitmentAdmin() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem("asceta_ad_authenticated") === "true";
  });
  const [adminRole, setAdminRole] = useState<string>(() => {
    return sessionStorage.getItem("asceta_ad_role") || "super_admin";
  });

  const [activeSidebarTab, setActiveSidebarTab] = useState<AdminSidebarTab>("recruitment");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [applications, setApplications] = useState<RecruitmentApplicationRecord[]>([]);
  const [loading, setLoading] = useState(false);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [cadreFilter, setCadreFilter] = useState<"all" | "academic" | "non-teaching">("all");
  const [positionFilter, setPositionFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | ApplicationStatus>("all");

  // Detail & Review modal
  const [selectedApp, setSelectedApp] = useState<RecruitmentApplicationRecord | null>(null);
  const [reviewStatus, setReviewStatus] = useState<ApplicationStatus>("pending");
  const [reviewNotes, setReviewNotes] = useState("");
  const [savingReview, setSavingReview] = useState(false);
  const [passportPreviewUrl, setPassportPreviewUrl] = useState<string | null>(null);
  const [previewDoc, setPreviewDoc] = useState<{ title: string; url: string; type: string; name: string } | null>(null);
  const [docFeedback, setDocFeedback] = useState("");

  useEffect(() => {
    document.title = "Recruitment & Portal Administration | ASCETA Arochukwu";
  }, []);

  const loadApplications = async () => {
    setLoading(true);
    try {
      const data = await fetchAllApplications();
      setApplications(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadApplications();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    let active = true;
    let currentBlobUrl: string | null = null;

    if (!selectedApp) {
      setPassportPreviewUrl(null);
      return;
    }

    setReviewStatus(selectedApp.status || "pending");
    setReviewNotes(selectedApp.reviewerNotes || "");
    setDocFeedback("");

    if (selectedApp.passportPhoto) {
      resolveDocumentDownloadUrl(selectedApp.passportPhoto).then((url) => {
        if (!active) {
          if (url && url.startsWith("blob:")) URL.revokeObjectURL(url);
          return;
        }
        currentBlobUrl = url;
        setPassportPreviewUrl(url);
      });
    } else {
      setPassportPreviewUrl(null);
    }

    return () => {
      active = false;
      if (currentBlobUrl && currentBlobUrl.startsWith("blob:")) {
        URL.revokeObjectURL(currentBlobUrl);
      }
    };
  }, [selectedApp]);

  const hasPermission = (tab: AdminSidebarTab): boolean => {
    if (adminRole === "super_admin" || adminRole === "recruitment_admin") return true;
    if (adminRole === "newsletter_editor") return tab === "newsletter" || tab === "media";
    if (adminRole === "admissions_officer") return tab === "admission" || tab === "media";
    if (adminRole === "sug_coordinator") return tab === "sug";
    return false;
  };

  const getRoleDisplayName = (roleStr: string): string => {
    switch (roleStr) {
      case "super_admin":
        return "Super Admin";
      case "recruitment_admin":
        return "Recruitment Admin";
      case "newsletter_editor":
        return "Newsletter Editor";
      case "admissions_officer":
        return "Admissions Officer";
      case "sug_coordinator":
        return "SUG Coordinator";
      default:
        return "Admin";
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);

    const emailNormalized = loginEmail.trim().toLowerCase();

    try {
      try {
        const res = await api.post("/auth/login", {
          email: emailNormalized,
          password: loginPassword,
        });
        if (res.data?.user?.role === "admin") {
          if (res.data.token) localStorage.setItem("token", res.data.token);
          sessionStorage.setItem("asceta_ad_authenticated", "true");
          sessionStorage.setItem("asceta_ad_role", "super_admin");
          setAdminRole("super_admin");
          setIsAuthenticated(true);
          setActiveSidebarTab("recruitment");
          return;
        }
      } catch {
        // Fallback to local role credentials
      }

      let matchedRole = "";
      let defaultTab: AdminSidebarTab = "recruitment";

      if (emailNormalized === "admin@asceta.edu.ng" && loginPassword === "adminpassword") {
        matchedRole = "super_admin";
        defaultTab = "recruitment";
      } else if (emailNormalized === "recruitment@asceta.edu.ng" && loginPassword === "recruitmentpassword") {
        matchedRole = "recruitment_admin";
        defaultTab = "recruitment";
      } else if (emailNormalized === "editor@asceta.edu.ng" && loginPassword === "editorpassword") {
        matchedRole = "newsletter_editor";
        defaultTab = "newsletter";
      } else if (emailNormalized === "admissions@asceta.edu.ng" && loginPassword === "admissionspassword") {
        matchedRole = "admissions_officer";
        defaultTab = "admission";
      } else if (emailNormalized === "sug@asceta.edu.ng" && loginPassword === "sugpassword") {
        matchedRole = "sug_coordinator";
        defaultTab = "sug";
      }

      if (matchedRole) {
        sessionStorage.setItem("asceta_ad_authenticated", "true");
        sessionStorage.setItem("asceta_ad_role", matchedRole);
        setAdminRole(matchedRole);
        setIsAuthenticated(true);
        setActiveSidebarTab(defaultTab);
        setLoginEmail("");
        setLoginPassword("");
      } else {
        setLoginError("Invalid administrator credentials.");
      }
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLock = () => {
    sessionStorage.removeItem("asceta_ad_authenticated");
    sessionStorage.removeItem("asceta_ad_role");
    setIsAuthenticated(false);
    setSelectedApp(null);
  };

  const handleDownloadDocument = async (doc?: StoredDocumentMeta, fallbackLabel = "document") => {
    if (!doc) {
      setDocFeedback(`No ${fallbackLabel} file was attached to this application.`);
      return;
    }
    setDocFeedback("");
    const url = await resolveDocumentDownloadUrl(doc);
    if (!url) {
      setDocFeedback(
        `Unable to locate binary file for "${doc.name}". If submitted from another browser without backend sync, re-submit or sync via backend API.`
      );
      return;
    }

    const link = document.createElement("a");
    link.href = url;
    link.download = doc.name || `${fallbackLabel}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (url.startsWith("blob:")) {
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    }
  };

  const handlePreviewDocument = async (title: string, doc?: StoredDocumentMeta) => {
    if (!doc) return;
    setDocFeedback("");
    const url = await resolveDocumentDownloadUrl(doc);
    if (!url) {
      setDocFeedback(`Unable to preview "${doc.name}" locally.`);
      return;
    }
    setPreviewDoc({
      title,
      url,
      type: doc.type || "application/pdf",
      name: doc.name,
    });
  };

  const closePreviewModal = () => {
    if (previewDoc?.url.startsWith("blob:")) {
      URL.revokeObjectURL(previewDoc.url);
    }
    setPreviewDoc(null);
  };

  const handleSaveReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedApp) return;
    setSavingReview(true);
    try {
      const updatedList = await updateApplicationReview(
        selectedApp.referenceId,
        reviewStatus,
        reviewNotes
      );
      setApplications(updatedList);
      const refreshed = updatedList.find((a) => a.referenceId === selectedApp.referenceId);
      if (refreshed) setSelectedApp(refreshed);
      setDocFeedback("Review decision saved successfully.");
    } finally {
      setSavingReview(false);
    }
  };

  const handleDeleteApplication = async (referenceId: string) => {
    if (!window.confirm(`Delete application ${referenceId}? This action cannot be undone.`)) {
      return;
    }
    const updatedList = await deleteRecruitmentApplication(referenceId);
    setApplications(updatedList);
    if (selectedApp?.referenceId === referenceId) {
      setSelectedApp(null);
    }
  };

  const filteredApplications = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return applications.filter((app) => {
      if (cadreFilter !== "all" && app.cadre !== cadreFilter) return false;
      if (positionFilter !== "all" && app.positionId !== positionFilter) return false;
      if (statusFilter !== "all" && app.status !== statusFilter) return false;
      if (!q) return true;
      return (
        app.referenceId.toLowerCase().includes(q) ||
        app.fullName.toLowerCase().includes(q) ||
        app.email.toLowerCase().includes(q) ||
        app.phoneNumber.toLowerCase().includes(q) ||
        app.positionTitle.toLowerCase().includes(q) ||
        (app.specialization && app.specialization.toLowerCase().includes(q)) ||
        (app.stateOfOrigin && app.stateOfOrigin.toLowerCase().includes(q)) ||
        (app.lga && app.lga.toLowerCase().includes(q)) ||
        (app.highestQualification && app.highestQualification.toLowerCase().includes(q))
      );
    });
  }, [applications, searchQuery, cadreFilter, positionFilter, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: applications.length,
      academic: applications.filter((a) => a.cadre === "academic").length,
      nonTeaching: applications.filter((a) => a.cadre === "non-teaching").length,
      pending: applications.filter((a) => a.status === "pending").length,
      shortlistedOrHigher: applications.filter(
        (a) => a.status === "shortlisted" || a.status === "interview" || a.status === "approved"
      ).length,
    };
  }, [applications]);

  const handleExportCsv = () => {
    const headers = [
      "Reference ID",
      "Full Name",
      "Email",
      "Phone",
      "Cadre",
      "Position",
      "Salary Scale",
      "Specialization",
      "State of Origin",
      "LGA",
      "Highest Qualification",
      "Institution",
      "Year",
      "Experience (Yrs)",
      "NYSC Status",
      "Status",
      "Reviewer Notes",
      "Submitted At",
    ];
    const escapeCsv = (val: unknown) => `"${String(val ?? "").replace(/"/g, '""')}"`;
    const rows = filteredApplications.map((a) =>
      [
        a.referenceId,
        a.fullName,
        a.email,
        a.phoneNumber,
        a.cadre,
        a.positionTitle,
        a.salaryScale,
        a.specialization,
        a.stateOfOrigin,
        a.lga,
        a.highestQualification,
        a.institutionAttended,
        a.graduationYear,
        a.yearsOfExperience,
        a.nyscStatus,
        STATUS_META[a.status]?.label || a.status,
        a.reviewerNotes,
        a.submittedAt,
      ]
        .map(escapeCsv)
        .join(",")
    );

    const csv = [headers.map(escapeCsv).join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ASCETA-Recruitment-Applications-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full bg-white border border-slate-200 rounded shadow-lg overflow-hidden">
          <div className="bg-[#0B2545] text-white px-6 py-6 border-b-4 border-[#C29B38] text-center">
            <div className="w-12 h-12 rounded-full bg-white/10 border border-[#C29B38]/50 flex items-center justify-center mx-auto mb-3">
              <Lock className="w-5 h-5 text-[#C29B38]" />
            </div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#C29B38] block">
              ASCETA Registry & Portal Administration
            </span>
            <h1 className="text-xl font-bold mt-1">Recruitment & Admin Portal</h1>
            <p className="text-xs text-slate-300 mt-1">
              Sign in to review recruitment applications, download documents, and manage portal controls.
            </p>
          </div>

          <form onSubmit={handleLogin} className="p-6 sm:p-8 space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Administrator Email
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="recruitment@asceta.edu.ng"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                Access Password
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
              />
            </div>

            {loginError && (
              <div className="p-3 bg-rose-50 border-l-4 border-rose-600 text-rose-700 text-xs font-semibold">
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full bg-[#0B2545] hover:bg-[#133763] text-white font-bold py-3 rounded text-xs uppercase tracking-wider transition-colors disabled:opacity-50"
            >
              {loggingIn ? "Authenticating..." : "Sign In to Admin Portal"}
            </button>

            <div className="pt-2 text-center">
              <Link
                to="/recruitment"
                className="text-xs font-semibold text-slate-600 hover:text-[#0B2545] hover:underline"
              >
                Return to Public Recruitment Portal
              </Link>
            </div>
          </form>
        </div>
      </div>
    );
  }

  const sidebarItems: Array<{
    id: AdminSidebarTab;
    label: string;
    icon: React.ElementType;
    badge?: number;
  }> = [
    { id: "recruitment", label: "Recruitment", icon: Briefcase, badge: stats.total },
    { id: "slideshow", label: "Slideshow", icon: ImageIcon },
    { id: "media", label: "Media Manager", icon: Upload },
    { id: "newsletter", label: "Newsletter", icon: Mail },
    { id: "admission", label: "Admission", icon: Sliders },
    { id: "sug", label: "SUG Controls", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-800 pb-16">
      {/* Admin Top Banner */}
      <section className="bg-[#0B2545] text-white border-b-4 border-[#C29B38]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[#C29B38] text-xs font-bold uppercase tracking-wider mb-1">
                <ShieldCheck className="w-4 h-4" />
                <span>Registry & Portal Administration • {getRoleDisplayName(adminRole)}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Recruitment & Portal Administration
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Review staff recruitment applications, download candidate credentials, and manage portal media, newsletters, admissions, and SUG executives.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to="/recruitment"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded text-xs font-semibold text-white transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#C29B38]" />
                <span>Public Recruitment</span>
              </Link>
              <button
                onClick={handleLock}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-rose-600 hover:bg-rose-700 rounded text-xs font-bold uppercase tracking-wider text-white transition-colors"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Lock Portal</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Sidebar + Content Layout */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT SIDEBAR NAVIGATION */}
          <aside className="lg:col-span-3">
            <div className="bg-white border border-slate-200 rounded p-4 shadow-sm lg:sticky lg:top-6 space-y-3">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block px-2 pb-2 border-b border-slate-100">
                Administration Panels
              </span>

              <nav className="space-y-1.5">
                {sidebarItems
                  .filter((item) => hasPermission(item.id))
                  .map((item) => {
                    const Icon = item.icon;
                    const active = activeSidebarTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setActiveSidebarTab(item.id)}
                        className={`w-full text-left px-3.5 py-3 rounded text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-between gap-2 ${
                          active
                            ? "bg-[#0B2545] text-white shadow-sm"
                            : "text-slate-700 hover:bg-slate-100 hover:text-[#0B2545]"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className={`w-4 h-4 shrink-0 ${active ? "text-[#C29B38]" : "text-slate-500"}`} />
                          <span>{item.label}</span>
                        </span>
                        {typeof item.badge === "number" && (
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              active ? "bg-[#C29B38] text-[#0B2545]" : "bg-slate-200 text-slate-700"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
              </nav>
            </div>
          </aside>

          {/* RIGHT MAIN PANEL CONTENT */}
          <main className="lg:col-span-9 space-y-6">
            {activeSidebarTab === "recruitment" && hasPermission("recruitment") && (
              <>
                {/* Metrics Summary Row */}
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
                  <div className="bg-white border border-slate-200 rounded p-4 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 text-[11px] font-semibold uppercase tracking-wider">
                      <span>Total Applicants</span>
                      <Users className="w-4 h-4 text-[#0B2545]" />
                    </div>
                    <p className="text-2xl font-bold text-[#0B2545] mt-1">{stats.total}</p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded p-4 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 text-[11px] font-semibold uppercase tracking-wider">
                      <span>Academic</span>
                      <GraduationCap className="w-4 h-4 text-[#C29B38]" />
                    </div>
                    <p className="text-2xl font-bold text-[#0B2545] mt-1">{stats.academic}</p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded p-4 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 text-[11px] font-semibold uppercase tracking-wider">
                      <span>Non-Teaching</span>
                      <Briefcase className="w-4 h-4 text-[#0B2545]" />
                    </div>
                    <p className="text-2xl font-bold text-[#0B2545] mt-1">{stats.nonTeaching}</p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded p-4 shadow-sm">
                    <div className="flex items-center justify-between text-slate-500 text-[11px] font-semibold uppercase tracking-wider">
                      <span>Pending</span>
                      <FileText className="w-4 h-4 text-slate-500" />
                    </div>
                    <p className="text-2xl font-bold text-slate-800 mt-1">{stats.pending}</p>
                  </div>
                  <div className="bg-white border border-slate-200 rounded p-4 shadow-sm col-span-2 sm:col-span-1">
                    <div className="flex items-center justify-between text-slate-500 text-[11px] font-semibold uppercase tracking-wider">
                      <span>Shortlisted</span>
                      <UserCheck className="w-4 h-4 text-emerald-600" />
                    </div>
                    <p className="text-2xl font-bold text-emerald-700 mt-1">{stats.shortlistedOrHigher}</p>
                  </div>
                </div>

                {/* Filters & Actions Toolbar */}
                <div className="bg-white border border-slate-200 rounded p-4 sm:p-5 shadow-sm space-y-4">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search by Reference ID, applicant name, email, qualification, specialization, or LGA..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-300 rounded text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        onClick={loadApplications}
                        disabled={loading}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-slate-300 hover:bg-slate-50 rounded text-xs font-bold text-slate-700 uppercase tracking-wider transition-colors"
                      >
                        <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
                        <span>Refresh</span>
                      </button>
                      <button
                        onClick={handleExportCsv}
                        disabled={filteredApplications.length === 0}
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B2545] hover:bg-[#133763] text-white rounded text-xs font-bold uppercase tracking-wider transition-colors disabled:opacity-50"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5 text-[#C29B38]" />
                        <span>Export CSV</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <Filter className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                      <select
                        value={cadreFilter}
                        onChange={(e) => setCadreFilter(e.target.value as any)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#0B2545]"
                      >
                        <option value="all">All Cadres</option>
                        <option value="academic">Academic Staff (CONPCASS)</option>
                        <option value="non-teaching">Non-Teaching Staff (CONTEDISS)</option>
                      </select>
                    </div>

                    <select
                      value={positionFilter}
                      onChange={(e) => setPositionFilter(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#0B2545]"
                    >
                      <option value="all">All Positions</option>
                      {ALL_RECRUITMENT_POSITIONS.map((pos) => (
                        <option key={pos.id} value={pos.id}>
                          {pos.title} ({pos.scale})
                        </option>
                      ))}
                    </select>

                    <select
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value as any)}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#0B2545]"
                    >
                      <option value="all">All Review Statuses</option>
                      {(Object.keys(STATUS_META) as ApplicationStatus[]).map((st) => (
                        <option key={st} value={st}>
                          {STATUS_META[st].label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Applicants Table */}
                <div className="bg-white border border-slate-200 rounded shadow-sm overflow-hidden">
                  {filteredApplications.length === 0 ? (
                    <div className="p-12 text-center space-y-3">
                      <Users className="w-10 h-10 text-slate-300 mx-auto" />
                      <h3 className="text-base font-bold text-[#0B2545]">No Applications Found</h3>
                      <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
                        {applications.length === 0
                          ? "No recruitment applications have been submitted yet. Applications submitted via /recruitment/apply will appear here for review and document download."
                          : "No applications match your current search or filter criteria."}
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="bg-[#F8F9FA] border-b border-slate-200 text-slate-600 uppercase tracking-wider text-[11px]">
                            <th className="py-3.5 px-4 font-bold">Ref ID</th>
                            <th className="py-3.5 px-4 font-bold">Applicant</th>
                            <th className="py-3.5 px-4 font-bold">Position & Specialty</th>
                            <th className="py-3.5 px-4 font-bold">Qualification & Exp.</th>
                            <th className="py-3.5 px-4 font-bold">Documents</th>
                            <th className="py-3.5 px-4 font-bold">Status</th>
                            <th className="py-3.5 px-4 font-bold text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                          {filteredApplications.map((app) => {
                            const meta = STATUS_META[app.status] || STATUS_META.pending;
                            return (
                              <tr key={app.referenceId} className="hover:bg-slate-50/80 transition-colors">
                                <td className="py-3.5 px-4 font-mono font-bold text-[#0B2545] whitespace-nowrap">
                                  {app.referenceId}
                                  <span className="block text-[10px] font-sans font-normal text-slate-400 mt-0.5">
                                    {new Date(app.submittedAt).toLocaleDateString()}
                                  </span>
                                </td>
                                <td className="py-3.5 px-4">
                                  <div className="font-bold text-slate-800 text-sm">{app.fullName}</div>
                                  <div className="text-slate-500">{app.email}</div>
                                  <div className="text-slate-500">
                                    {app.phoneNumber} {app.stateOfOrigin ? `• ${app.lga}, ${app.stateOfOrigin}` : ""}
                                  </div>
                                </td>
                                <td className="py-3.5 px-4">
                                  <div className="font-bold text-[#0B2545]">{app.positionTitle}</div>
                                  <span className="inline-block px-1.5 py-0.5 bg-slate-100 border border-slate-200 rounded text-[10px] font-bold text-slate-700 mt-0.5">
                                    {app.salaryScale}
                                  </span>
                                  {app.specialization && (
                                    <div className="text-slate-600 mt-1">{app.specialization}</div>
                                  )}
                                </td>
                                <td className="py-3.5 px-4">
                                  <div className="font-semibold text-slate-800">
                                    {app.highestQualification || "—"}
                                  </div>
                                  <div className="text-slate-500">
                                    {app.yearsOfExperience ? `${app.yearsOfExperience} yrs exp` : "Experience N/A"}
                                    {app.nyscStatus ? ` • NYSC: ${app.nyscStatus}` : ""}
                                  </div>
                                </td>
                                <td className="py-3.5 px-4">
                                  <div className="flex flex-wrap gap-1.5">
                                    {app.cvDocument && (
                                      <button
                                        onClick={() => handleDownloadDocument(app.cvDocument, "CV")}
                                        title={`Download ${app.cvDocument.name}`}
                                        className="inline-flex items-center gap-1 px-2 py-1 bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800 rounded text-[11px] font-bold transition-colors"
                                      >
                                        <Download className="w-3 h-3" />
                                        <span>CV</span>
                                      </button>
                                    )}
                                    {app.credentialsDocument && (
                                      <button
                                        onClick={() => handleDownloadDocument(app.credentialsDocument, "Credentials")}
                                        title={`Download ${app.credentialsDocument.name}`}
                                        className="inline-flex items-center gap-1 px-2 py-1 bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 rounded text-[11px] font-bold transition-colors"
                                      >
                                        <Download className="w-3 h-3" />
                                        <span>Credentials</span>
                                      </button>
                                    )}
                                    {!app.cvDocument && !app.credentialsDocument && (
                                      <span className="text-slate-400 italic">No files</span>
                                    )}
                                  </div>
                                </td>
                                <td className="py-3.5 px-4 whitespace-nowrap">
                                  <span
                                    className={`inline-block px-2.5 py-1 border rounded text-[11px] font-bold ${meta.badgeClass}`}
                                  >
                                    {meta.label}
                                  </span>
                                </td>
                                <td className="py-3.5 px-4 text-right whitespace-nowrap">
                                  <button
                                    onClick={() => setSelectedApp(app)}
                                    className="inline-flex items-center gap-1.5 bg-[#0B2545] hover:bg-[#133763] text-white font-bold px-3 py-1.5 rounded text-xs transition-colors"
                                  >
                                    <Eye className="w-3.5 h-3.5 text-[#C29B38]" />
                                    <span>Review</span>
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* AD CONTROLS TABS MOVED INTO RECRUITMENT ADMIN */}
            {activeSidebarTab !== "recruitment" && hasPermission(activeSidebarTab) && (
              <AdControlPanels activeTab={activeSidebarTab} />
            )}

            {!hasPermission(activeSidebarTab) && (
              <div className="bg-rose-50 border border-rose-200 p-8 rounded text-center text-rose-700 space-y-2">
                <Lock className="w-8 h-8 text-rose-600 mx-auto" />
                <h3 className="font-bold uppercase tracking-wider text-sm">Access Denied</h3>
                <p className="text-xs">
                  Your role ({getRoleDisplayName(adminRole)}) does not have permissions for this panel.
                </p>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* APPLICANT REVIEW & DOCUMENTS MODAL */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white border border-slate-300 rounded max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl">
            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-[#0B2545] text-white px-6 py-4 border-b-2 border-[#C29B38] flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-mono text-[#C29B38] block">
                  {selectedApp.referenceId} • Submitted {new Date(selectedApp.submittedAt).toLocaleString()}
                </span>
                <h2 className="text-lg sm:text-xl font-bold">{selectedApp.fullName}</h2>
              </div>
              <button
                onClick={() => setSelectedApp(null)}
                className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-white transition-colors"
                aria-label="Close applicant review"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Top Dossier Card */}
              <div className="flex flex-col sm:flex-row gap-5 bg-[#F8F9FA] border border-slate-200 rounded p-4">
                {passportPreviewUrl ? (
                  <img
                    src={passportPreviewUrl}
                    alt={selectedApp.fullName}
                    className="w-24 h-28 object-cover rounded border border-slate-300 bg-white flex-shrink-0"
                  />
                ) : (
                  <div className="w-24 h-28 rounded border border-slate-300 bg-slate-100 flex items-center justify-center text-xs text-slate-400 flex-shrink-0 text-center p-2">
                    No Passport
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1 text-xs">
                  <div>
                    <span className="text-slate-500 uppercase text-[10px] font-bold block">Position Applied For</span>
                    <span className="font-bold text-sm text-[#0B2545]">
                      {selectedApp.positionTitle} ({selectedApp.salaryScale})
                    </span>
                    {selectedApp.specialization && (
                      <span className="block text-slate-600 mt-0.5">
                        Specialization: <strong>{selectedApp.specialization}</strong>
                      </span>
                    )}
                  </div>
                  <div>
                    <span className="text-slate-500 uppercase text-[10px] font-bold block">Contact Details</span>
                    <span className="block font-semibold text-slate-800">{selectedApp.email}</span>
                    <span className="block text-slate-600">{selectedApp.phoneNumber}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 uppercase text-[10px] font-bold block">Origin & Address</span>
                    <span className="block font-semibold text-slate-800">
                      {selectedApp.lga ? `${selectedApp.lga}, ` : ""}
                      {selectedApp.stateOfOrigin || "N/A"}
                    </span>
                    <span className="block text-slate-600">{selectedApp.residentialAddress || "N/A"}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 uppercase text-[10px] font-bold block">
                      Date of Birth & Age Check
                    </span>
                    <span className="block font-semibold text-slate-800">
                      {selectedApp.dateOfBirth || "N/A"} • {selectedApp.gender || "—"}
                    </span>
                    {(() => {
                      const age = getAgeAtCutoff(selectedApp.dateOfBirth);
                      if (age === null) return null;
                      return (
                        <span
                          className={`inline-block mt-0.5 text-[11px] font-bold ${
                            age <= 50 ? "text-emerald-700" : "text-rose-600"
                          }`}
                        >
                          Age on 30 Nov 2026: {age} yrs ({age <= 50 ? "Eligible" : "Exceeds 50 yrs limit"})
                        </span>
                      );
                    })()}
                  </div>
                </div>
              </div>

              {/* Qualifications & Experience */}
              <div className="border border-slate-200 rounded p-5 space-y-3 text-xs">
                <h3 className="font-bold text-sm text-[#0B2545] uppercase tracking-wider border-b border-slate-200 pb-2">
                  Academic & Professional Qualifications
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <span className="text-slate-500 uppercase text-[10px] font-bold block">Highest Qualification</span>
                    <span className="font-semibold text-slate-800">
                      {selectedApp.highestQualification || "N/A"} ({selectedApp.graduationYear || "—"})
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 uppercase text-[10px] font-bold block">Institution Attended</span>
                    <span className="font-semibold text-slate-800">{selectedApp.institutionAttended || "N/A"}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 uppercase text-[10px] font-bold block">Cognate Experience</span>
                    <span className="font-semibold text-slate-800">
                      {selectedApp.yearsOfExperience ? `${selectedApp.yearsOfExperience} Year(s)` : "N/A"}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 uppercase text-[10px] font-bold block">NYSC Status</span>
                    <span className="font-semibold text-slate-800">
                      {selectedApp.nyscStatus || "N/A"}
                      {selectedApp.nyscCertificateNo ? ` (${selectedApp.nyscCertificateNo})` : ""}
                    </span>
                  </div>
                  {selectedApp.educationQualification && (
                    <div>
                      <span className="text-slate-500 uppercase text-[10px] font-bold block">
                        Education / Teaching Certification
                      </span>
                      <span className="font-semibold text-slate-800">{selectedApp.educationQualification}</span>
                    </div>
                  )}
                  {selectedApp.professionalBodyDetails && (
                    <div>
                      <span className="text-slate-500 uppercase text-[10px] font-bold block">
                        Professional Body / License
                      </span>
                      <span className="font-semibold text-slate-800">{selectedApp.professionalBodyDetails}</span>
                    </div>
                  )}
                </div>
                {selectedApp.publicationsSummary && (
                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-slate-500 uppercase text-[10px] font-bold block mb-1">
                      Publications & Seminar Papers Summary
                    </span>
                    <p className="text-slate-700 leading-relaxed whitespace-pre-line">
                      {selectedApp.publicationsSummary}
                    </p>
                  </div>
                )}
              </div>

              {/* Uploaded Documents Section */}
              <div className="border border-slate-200 rounded p-5 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200 pb-2">
                  <h3 className="font-bold text-sm text-[#0B2545] uppercase tracking-wider">
                    Uploaded Candidate Documents
                  </h3>
                  {(selectedApp.cvDocument || selectedApp.credentialsDocument || selectedApp.passportPhoto) && (
                    <button
                      type="button"
                      onClick={async () => {
                        if (selectedApp.cvDocument) await handleDownloadDocument(selectedApp.cvDocument, "CV");
                        if (selectedApp.credentialsDocument)
                          await handleDownloadDocument(selectedApp.credentialsDocument, "Credentials");
                        if (selectedApp.passportPhoto)
                          await handleDownloadDocument(selectedApp.passportPhoto, "Passport");
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2545] hover:underline"
                    >
                      <Download className="w-3.5 h-3.5 text-[#C29B38]" />
                      <span>Download All Uploaded Files</span>
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  {[
                    { key: "cv", title: "Curriculum Vitae (CV)", doc: selectedApp.cvDocument },
                    { key: "creds", title: "Academic & NYSC Credentials", doc: selectedApp.credentialsDocument },
                    { key: "pass", title: "Passport Photograph", doc: selectedApp.passportPhoto },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="border border-slate-200 bg-[#F8F9FA] rounded p-3.5 flex flex-col justify-between gap-3"
                    >
                      <div>
                        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                          {item.title}
                        </span>
                        {item.doc ? (
                          <>
                            <p className="font-bold text-[#0B2545] truncate mt-1" title={item.doc.name}>
                              {item.doc.name}
                            </p>
                            <span className="text-[11px] text-slate-500">{formatBytes(item.doc.size)}</span>
                          </>
                        ) : (
                          <p className="text-slate-400 italic mt-1">Not uploaded</p>
                        )}
                      </div>

                      {item.doc && (
                        <div className="flex items-center gap-2 pt-2 border-t border-slate-200">
                          <button
                            type="button"
                            onClick={() => handlePreviewDocument(item.title, item.doc)}
                            className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 bg-white hover:bg-slate-100 border border-slate-300 rounded font-semibold text-slate-700 transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Preview</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDownloadDocument(item.doc, item.title)}
                            className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 bg-[#0B2545] hover:bg-[#133763] text-white rounded font-bold transition-colors"
                          >
                            <Download className="w-3.5 h-3.5 text-[#C29B38]" />
                            <span>Download</span>
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {docFeedback && (
                  <div className="p-3 bg-blue-50 border-l-4 border-[#0B2545] text-xs text-[#0B2545] font-semibold">
                    {docFeedback}
                  </div>
                )}
              </div>

              {/* Admin Review Decision Form */}
              <form
                onSubmit={handleSaveReview}
                className="border border-slate-200 bg-[#F8F9FA] rounded p-5 space-y-4 text-xs"
              >
                <h3 className="font-bold text-sm text-[#0B2545] uppercase tracking-wider border-b border-slate-200 pb-2">
                  Recruitment Committee Review Decision
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Application Status
                    </label>
                    <select
                      value={reviewStatus}
                      onChange={(e) => setReviewStatus(e.target.value as ApplicationStatus)}
                      className="w-full px-3 py-2.5 bg-white border border-slate-300 rounded text-xs sm:text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    >
                      {(Object.keys(STATUS_META) as ApplicationStatus[]).map((st) => (
                        <option key={st} value={st}>
                          {STATUS_META[st].label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end">
                    {selectedApp.reviewedAt && (
                      <span className="text-[11px] text-slate-500">
                        Last reviewed: {new Date(selectedApp.reviewedAt).toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Reviewer / Registry Notes
                  </label>
                  <textarea
                    rows={3}
                    value={reviewNotes}
                    onChange={(e) => setReviewNotes(e.target.value)}
                    placeholder="Record verification remarks, publication points assessment, or shortlisting notes..."
                    className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => handleDeleteApplication(selectedApp.referenceId)}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-rose-300 text-rose-700 hover:bg-rose-50 rounded font-bold uppercase tracking-wider transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete Application</span>
                  </button>

                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <button
                      type="button"
                      onClick={() => setSelectedApp(null)}
                      className="px-4 py-2.5 border border-slate-300 bg-white hover:bg-slate-50 rounded font-bold text-slate-700 uppercase tracking-wider transition-colors"
                    >
                      Close
                    </button>
                    <button
                      type="submit"
                      disabled={savingReview}
                      className="inline-flex items-center gap-2 bg-[#C29B38] hover:bg-[#A9842C] text-[#0B2545] font-bold px-6 py-2.5 rounded uppercase tracking-wider transition-colors disabled:opacity-50"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{savingReview ? "Saving..." : "Save Review Decision"}</span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* INLINE DOCUMENT PREVIEW MODAL */}
      {previewDoc && (
        <div className="fixed inset-0 z-[60] bg-black/75 flex items-center justify-center p-4">
          <div className="bg-white rounded max-w-5xl w-full h-[88vh] flex flex-col overflow-hidden shadow-2xl border border-slate-300">
            <div className="bg-[#0B2545] text-white px-5 py-3.5 flex items-center justify-between gap-4 border-b border-[#1E3A63]">
              <div className="truncate">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C29B38] block">
                  {previewDoc.title}
                </span>
                <h4 className="text-sm font-bold truncate">{previewDoc.name}</h4>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <a
                  href={previewDoc.url}
                  download={previewDoc.name}
                  className="inline-flex items-center gap-1.5 bg-[#C29B38] hover:bg-[#A9842C] text-[#0B2545] font-bold px-3.5 py-1.5 rounded text-xs uppercase tracking-wider transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download</span>
                </a>
                <button
                  onClick={closePreviewModal}
                  className="p-1.5 rounded hover:bg-white/10 text-slate-300 hover:text-white"
                  aria-label="Close document preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-100 p-2 overflow-auto flex items-center justify-center">
              {previewDoc.type.startsWith("image/") ? (
                <img
                  src={previewDoc.url}
                  alt={previewDoc.name}
                  className="max-w-full max-h-full object-contain rounded shadow"
                />
              ) : previewDoc.type === "application/pdf" || previewDoc.name.toLowerCase().endsWith(".pdf") ? (
                <iframe
                  src={previewDoc.url}
                  title={previewDoc.name}
                  className="w-full h-full rounded border border-slate-300 bg-white"
                />
              ) : (
                <div className="text-center p-8 space-y-3 bg-white rounded border border-slate-200 max-w-md">
                  <FileText className="w-10 h-10 text-[#0B2545] mx-auto" />
                  <p className="text-sm font-bold text-[#0B2545]">{previewDoc.name}</p>
                  <p className="text-xs text-slate-600">
                    This document format ({previewDoc.type || "Word Document"}) cannot be previewed directly inline.
                    Click below to download and open it locally.
                  </p>
                  <a
                    href={previewDoc.url}
                    download={previewDoc.name}
                    className="inline-flex items-center gap-2 bg-[#0B2545] text-white font-bold px-5 py-2.5 rounded text-xs uppercase tracking-wider"
                  >
                    <Download className="w-4 h-4 text-[#C29B38]" />
                    <span>Download Document</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
