import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { useAdControlSync } from "../../utils/adControlSync";
import api from "../../services/api";

// A tiny valid 1-page PDF fallback to ensure mock newsletters download a real PDF file
const MOCK_PDF_BASE64 = "data:application/pdf;base64,JVBERi0xLjQKJcFSX2VvZiAKMSAwIG9iagogIDw8IC9UeXBlIC9DYXRhbG9nIC9QYWdlcyAyIDAgUiA+PiBlbmRvYgoyIDAgb2JqCiAgPDwgL1R5cGUgL1BhZ2VzIC9LaWRzIFsgMyAwIFIgXSAvQ291bnQgMSA+PiBlbmRvYgozIDAgb2JqCiAgPDwgL1R5cGUgL1BhZ2UgL1BhcmVudCAyIDAgUiAvTWVkaWFCb3ggWyAwIDAgNTk1IDg0MiBdIC9SZXNvdXJjZXMgPDwgPj4gL0NvbnRlbnRzIDQgMCBSID4+IGVuZG9iCjQgMCBvYmoKICA8PCAvTGVuZ3RoIDU4ID4+IHN0cmVhbQogIDkgMCAwIDkgNTAgNzAwIFRtCiAgL0YxIDEyIFRmCiAgKGFzY2V0YSBuZXdzbGV0dGVyIGRvY3VtZW50KSBUagogIEVUCmVuZHN0cmVhbQplbmRvYgp4cmVmCjAgNQowMDAwMDAwMDAwIDY1NTM1IGYgCjAwMDAwMDAwMTkgMDAwMDAgbiAKMDAwMDAwMDA2OSAwMDAwMCBuIAowMDAwMDAwMTI3IDAwMDAwIGYgCjAwMDAwMDAyMzEgMDAwMDAgbiAKdHJhaWxlcgogIDw8IC9TaXplIDUgL1Jvb3QgMSAwIFIgPj4Kc3RhcnR4cmVmCjM0MAolJUVPRg==";

interface Publication {
  id: string;
  title: string;
  category: "Newsletter" | "Announcement" | "Press Release" | "Campus News";
  publishDate: string;
  summary: string;
  coverImage: string;
  pdfUrl?: string;
  pdfFileName?: string;
}

const ASCETANews = () => {
  const [newsletters, setNewsletters] = useState<Publication[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedNews, setSelectedNews] = useState<Publication | null>(null);

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  // Load newsletters from the backend (admin uploads), falling back to defaults
  const loadNewsletters = useCallback(async () => {
    try {
      const response = await api.get("/newsletter-publications");
      const rows: Array<{
        id: string;
        title: string;
        description?: string | null;
        published_at?: string | null;
        created_at?: string | null;
        image_url?: string | null;
        pdf_url?: string | null;
      }> = response.data || [];

      if (rows.length > 0) {
        setNewsletters(
          rows.map((row) => ({
            id: row.id,
            title: row.title,
            category: "Newsletter",
            publishDate: new Date(row.published_at || row.created_at || Date.now()).toLocaleDateString(
              "en-US",
              { year: "numeric", month: "long", day: "numeric" }
            ),
            summary: row.description || "",
            coverImage: row.image_url || "/images/school_image.png",
            pdfUrl: row.pdf_url || "",
            pdfFileName: row.pdf_url
              ? row.pdf_url.split("/").pop()
              : `${row.title.replace(/\s+/g, "_").toLowerCase()}.pdf`,
          }))
        );
        return;
      }
    } catch (err) {
      console.error("Error loading newsletters:", err);
    }

    // Fallback: previously saved local data, then built-in defaults
    const savedNewsletters = localStorage.getItem("asceta_newsletters");
    if (savedNewsletters) {
      setNewsletters(JSON.parse(savedNewsletters));
      return;
    }

    const defaultNewsletters: Publication[] = [
      {
        id: "mock-news-1",
        title: "ASCETA Academic Bulletin Vol. 4",
        category: "Newsletter",
        publishDate: "2026-06-15",
        summary: "Comprehensive update on the 2025/2026 academic session, infrastructure developments, and upcoming research colloquium.",
        coverImage: "/images/News Image 20.png",
        pdfUrl: "",
        pdfFileName: "academic_bulletin_vol4.pdf"
      },
      {
        id: "mock-news-2",
        title: "Governor Alex Otti Inspects Digital Laboratory Facility",
        category: "Campus News",
        publishDate: "2026-05-20",
        summary: "His Excellency, Governor Alex Otti, inspected our state-of-the-art digital lab and commended the Provost's visionary leadership.",
        coverImage: "/images/News Image 22.png",
        pdfUrl: "",
        pdfFileName: "governor_visit.pdf"
      },
      {
        id: "mock-news-3",
        title: "Matriculation Ceremony Guidelines & Parking Rules",
        category: "Announcement",
        publishDate: "2026-06-01",
        summary: "Important information for all newly matriculated students, parents, and vehicles accessing campus during the event.",
        coverImage: "/images/News Image 25.png",
        pdfUrl: "",
        pdfFileName: "matriculation_guidelines.pdf"
      }
    ];
    setNewsletters(defaultNewsletters);
  }, []);

  useAdControlSync(loadNewsletters);

  useEffect(() => {
    loadNewsletters();
  }, [loadNewsletters]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      const currentSubs = localStorage.getItem("asceta_newsletter_subscribers");
      const subsArray = currentSubs ? JSON.parse(currentSubs) : [];
      if (!subsArray.includes(email)) {
        subsArray.push(email);
        localStorage.setItem("asceta_newsletter_subscribers", JSON.stringify(subsArray));
      }
      setStatus("Thank you for subscribing to our newsletter!");
      setEmail("");
      setTimeout(() => setStatus(null), 5000);
    } catch (err) {
      console.error(err);
    }
  };

  // Categories list
  const categories = ["All", "Newsletter", "Announcement", "Press Release", "Campus News"];

  // Filter items
  const filteredPublications = newsletters.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  // Category counts
  const getCategoryCount = (cat: string) => {
    if (cat === "All") return newsletters.length;
    return newsletters.filter((item) => item.category === cat).length;
  };

  // Style helper for category badges
  const getCategoryBadgeClass = (category: string) => {
    switch (category) {
      case "Newsletter":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "Announcement":
        return "bg-amber-50 text-amber-700 border-amber-100";
      case "Press Release":
        return "bg-purple-50 text-purple-700 border-purple-100";
      case "Campus News":
        return "bg-sky-50 text-sky-700 border-sky-100";
      default:
        return "bg-slate-50 text-slate-700 border-slate-100";
    }
  };

  return (
    <div className="bg-slate-50/50 min-h-screen pb-16">
      {/* Header / Hero Banner */}
      <div className="bg-gradient-to-r from-[#1e326b] to-[#122049] text-white py-16 px-4 relative overflow-hidden shadow-md">
        {/* Background abstract shapes */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 -left-16 w-96 h-96 rounded-full bg-white blur-3xl"></div>
          <div className="absolute bottom-0 -right-16 w-96 h-96 rounded-full bg-white blur-3xl"></div>
        </div>

        <div className="container mx-auto max-w-6xl relative z-10 text-center">
          <div className="mb-8 max-w-4xl mx-auto">
            <img
              src="/images/asceta_newsletter_logo.jpg"
              alt="ASCETA Newsletter Logo"
              className="mx-auto rounded-2xl shadow-xl border border-white/10 max-h-80 object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 text-white">
            NEWS & NEWSLETTERS HUB
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-sm md:text-base leading-relaxed mb-8">
            Stay fully updated with the latest bulletins, media press releases, official announcements, and academic publications of Abia State College of Education (Technical), Arochukwu.
          </p>

          {/* Large Hero Search Input */}
          <div className="max-w-xl mx-auto relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.0" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search news, topics, newsletters, announcements..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-12 pr-4 py-3.5 bg-white text-slate-850 placeholder-slate-400 text-sm rounded-2xl shadow-xl focus:outline-none focus:ring-2 focus:ring-asceta-gold border border-white/10"
            />
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container mx-auto max-w-6xl px-4 py-10">
        
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 border-b border-slate-200 pb-6">
          {categories.map((cat) => {
            const count = getCategoryCount(cat);
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-xl border transition-all ${
                  isActive
                    ? "bg-[#1e326b] text-white border-[#1e326b] shadow"
                    : "bg-white text-slate-650 border-slate-200 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {cat === "All" ? "All Posts" : `${cat}s`} ({count})
              </button>
            );
          })}
        </div>

        {/* Publications Grid */}
        {filteredPublications.length === 0 ? (
          <div className="text-center py-20 bg-white border border-slate-200 rounded-3xl shadow-sm max-w-md mx-auto">
            <svg className="w-12 h-12 text-slate-350 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
            <h3 className="font-bold text-slate-800 text-sm uppercase tracking-wide">No Publications Found</h3>
            <p className="text-slate-450 text-xs mt-1">Try modifying your search or choosing another category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPublications.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-slate-200/60 rounded-2xl overflow-hidden hover:shadow-xl hover:border-slate-300 transition-all flex flex-col group"
              >
                {/* Cover Image Container */}
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden relative border-b border-slate-100 shrink-0">
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "/images/school_image.png";
                    }}
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`border text-[9px] font-black uppercase px-2.5 py-1 rounded-full shadow-sm tracking-wide ${getCategoryBadgeClass(item.category)}`}>
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-1 text-[10px] text-slate-450 font-bold uppercase tracking-wider">
                      <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {item.publishDate}
                    </div>
                    <h3 className="font-extrabold text-slate-800 text-base md:text-lg group-hover:text-[#1e326b] transition-colors leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">
                      {item.summary}
                    </p>
                  </div>

                  {/* Actions Row */}
                  <div className="flex gap-2 pt-2 border-t border-slate-100 shrink-0">
                    <button
                      onClick={() => setSelectedNews(item)}
                      className="flex-grow bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs uppercase tracking-wider py-2.5 rounded-xl transition-all text-center"
                    >
                      Read Summary
                    </button>
                    
                    <a
                      href={item.pdfUrl || MOCK_PDF_BASE64}
                      download={item.pdfFileName || `${item.title.replace(/\s+/g, "_").toLowerCase()}.pdf`}
                      className="bg-[#1e326b]/10 hover:bg-[#1e326b]/20 text-[#1e326b] font-bold text-xs p-2.5 rounded-xl transition-all flex items-center justify-center"
                      title="Download PDF Bulletin"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2-8H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V9z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Subscription Newsletter Form Section */}
        <div className="mt-16 bg-gradient-to-br from-[#1e326b] to-[#122049] rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden shadow-xl max-w-4xl mx-auto">
          {/* Background circles */}
          <div className="absolute -top-10 -left-10 w-40 h-40 rounded-full bg-white/5"></div>
          <div className="absolute -bottom-10 -right-10 w-48 h-48 rounded-full bg-white/5"></div>

          <h2 className="text-2xl md:text-3xl font-extrabold mb-3 uppercase tracking-wide">Stay Connected via Email</h2>
          <p className="text-white/80 mb-6 text-sm max-w-xl mx-auto leading-relaxed">
            Join the ASCETA newsletter mailing list to receive immediate campus updates, press announcements, and academic bulletins directly in your inbox.
          </p>

          {status && (
            <div className="mb-4 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 py-2.5 px-4 rounded-xl text-xs max-w-md mx-auto animate-[fadeIn_0.2s_ease-out]">
              ✓ {status}
            </div>
          )}

          <form onSubmit={handleSubscribe} className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow px-4 py-2.5 rounded-xl text-slate-800 text-xs focus:outline-none focus:ring-2 focus:ring-asceta-gold"
                required
              />
              <button
                type="submit"
                className="bg-white hover:bg-slate-100 text-[#1e326b] px-6 py-2.5 rounded-xl font-bold uppercase tracking-wider text-xs transition-colors shrink-0 shadow-md"
              >
                Subscribe Now
              </button>
            </div>
          </form>
        </div>

        {/* Get in Touch Info */}
        <div className="mt-16 text-center border-t border-slate-200 pt-10">
          <h3 className="text-lg font-extrabold text-slate-800 uppercase tracking-wide mb-2">
            Media Relations Unit
          </h3>
          <p className="text-slate-500 text-xs max-w-md mx-auto leading-relaxed mb-6">
            Do you have press articles, student achievements, event photos, or official statements intended for public publication? Contact the Media Relations & Information Desk.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 bg-[#1e326b] text-white hover:bg-blue-900 px-6 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md"
          >
            Contact Media Relations
          </Link>
        </div>
      </div>

      {/* Glassmorphic Details Modal */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-[fadeIn_0.2s_ease-out]">
          <div className="bg-white rounded-3xl overflow-hidden shadow-2xl max-w-2xl w-full border border-slate-200 flex flex-col max-h-[90vh]">
            
            {/* Modal Header/Cover */}
            <div className="aspect-[21/9] bg-slate-100 relative shrink-0">
              <img
                src={selectedNews.coverImage}
                alt={selectedNews.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "/images/school_image.png";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute top-4 left-4">
                <span className={`border text-[9px] font-black uppercase px-2.5 py-1 rounded-full shadow-sm tracking-wide ${getCategoryBadgeClass(selectedNews.category)}`}>
                  {selectedNews.category}
                </span>
              </div>
              <button
                onClick={() => setSelectedNews(null)}
                className="absolute top-4 right-4 bg-white/90 hover:bg-white text-slate-800 rounded-full p-1.5 shadow transition-all"
                title="Close"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="absolute bottom-4 left-4 right-4">
                <span className="text-[10px] text-white/80 font-bold uppercase tracking-wider block mb-1">
                  Published: {selectedNews.publishDate}
                </span>
                <h4 className="text-white font-extrabold text-lg md:text-xl leading-tight">
                  {selectedNews.title}
                </h4>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-4 text-slate-700 leading-relaxed text-sm">
              <div className="space-y-3">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-wider block">
                  Summary & Context
                </span>
                <p className="whitespace-pre-line text-slate-650 bg-slate-50 p-4 border border-slate-150 rounded-xl font-medium">
                  {selectedNews.summary}
                </p>
              </div>

              {selectedNews.pdfFileName && (
                <div className="bg-blue-50/50 border border-blue-150 rounded-xl p-4 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <span className="text-[9px] font-bold text-blue-900/60 uppercase tracking-wider block mb-0.5">
                      Attached Document
                    </span>
                    <span className="text-xs font-extrabold text-blue-900 block truncate">
                      {selectedNews.pdfFileName}
                    </span>
                  </div>
                  <a
                    href={selectedNews.pdfUrl || MOCK_PDF_BASE64}
                    download={selectedNews.pdfFileName}
                    className="bg-[#1e326b] hover:bg-blue-900 text-white font-bold text-[10px] uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-sm shrink-0 flex items-center gap-1.5 transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2-8H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V9z" />
                    </svg>
                    Download PDF
                  </a>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 border-t border-slate-100 p-4 flex justify-end shrink-0">
              <button
                onClick={() => setSelectedNews(null)}
                className="bg-slate-200 hover:bg-slate-250 text-slate-800 font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl transition-all border border-slate-300/20"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ASCETANews;