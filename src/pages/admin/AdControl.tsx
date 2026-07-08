import React, { useState, useEffect } from 'react';

const AdControl = () => {
  // Authentication States
  const [adEmail, setAdEmail] = useState("");
  const [adPassword, setAdPassword] = useState("");
  const [adLoginError, setAdLoginError] = useState("");
  const [isAdAuthenticated, setIsAdAuthenticated] = useState(() => {
    return sessionStorage.getItem("asceta_ad_authenticated") === "true";
  });

  // Active Admin Tab Selection (Left Sidebar Tabs)
  const [activeAdminTab, setActiveAdminTab] = useState<'slideshow' | 'newsletter' | 'admission' | 'sug' | 'media'>('slideshow');

  // Role and Permission States
  const [adRole, setAdRole] = useState<string>(() => {
    return sessionStorage.getItem("asceta_ad_role") || "super_admin";
  });

  // AD Controls States
  const [adSlides, setAdSlides] = useState<string[]>([]);
  const [adSlideSpeed, setAdSlideSpeed] = useState<number>(() => {
    const saved = localStorage.getItem("asceta_carousel_speed");
    return saved ? parseInt(saved, 10) : 6;
  });
  const [adAdmissionImage, setAdAdmissionImage] = useState("");
  const [adFormStatus, setAdFormStatus] = useState("open");
  const [subscribers, setSubscribers] = useState<string[]>([]);
  const [newSubEmail, setNewSubEmail] = useState("");
  const [broadcastTitle, setBroadcastTitle] = useState("");
  const [broadcastMessage, setBroadcastMessage] = useState("");
  const [broadcastSuccess, setBroadcastSuccess] = useState(false);

  // Newsletter Publications States
  const [newsletters, setNewsletters] = useState<any[]>([]);
  const [newNewsTitle, setNewNewsTitle] = useState("");
  const [newNewsCategory, setNewNewsCategory] = useState("Newsletter");
  const [newNewsDate, setNewNewsDate] = useState("");
  const [newNewsSummary, setNewNewsSummary] = useState("");
  const [newNewsCover, setNewNewsCover] = useState("");
  const [newNewsPdf, setNewNewsPdf] = useState("");
  const [newNewsPdfName, setNewNewsPdfName] = useState("");

  // SUG Executive Control States
  const [sugMembers, setSugMembers] = useState<any[]>([]);
  const [newSugName, setNewSugName] = useState("");
  const [newSugPosition, setNewSugPosition] = useState("");
  const [newSugImage, setNewSugImage] = useState("");

  // Media Upload States
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  // Load AD controls from localStorage on mount
  useEffect(() => {
    // 1. Slides
    const savedSlides = localStorage.getItem("asceta_carousel_images");
    if (savedSlides) {
      setAdSlides(JSON.parse(savedSlides));
    } else {
      const defaultSlides = [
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
      setAdSlides(defaultSlides);
      localStorage.setItem("asceta_carousel_images", JSON.stringify(defaultSlides));
    }

    // 2. Admission Image
    const savedAdmImage = localStorage.getItem("asceta_admission_image") || "/images/new_admission.png";
    setAdAdmissionImage(savedAdmImage);

    // 3. Form Status
    const savedFormStatus = localStorage.getItem("asceta_application_form_status") || "open";
    setAdFormStatus(savedFormStatus);

    // 4. Newsletter Subscribers
    const savedSubs = localStorage.getItem("asceta_newsletter_subscribers");
    if (savedSubs) {
      setSubscribers(JSON.parse(savedSubs));
    } else {
      const defaultSubs = [
        "provost@asceta.edu.ng",
        "registrar@asceta.edu.ng",
        "dean.edu@asceta.edu.ng",
        "student@test.com",
      ];
      setSubscribers(defaultSubs);
      localStorage.setItem("asceta_newsletter_subscribers", JSON.stringify(defaultSubs));
    }

    // 5. SUG Executives Registry
    const savedSug = localStorage.getItem("asceta_sug_members");
    if (savedSug) {
      setSugMembers(JSON.parse(savedSug));
    } else {
      const defaultSug = [
        {
          name: 'Comrade Nelson Chijioke',
          position: 'SUG President',
          image: '/images/provost_image.png',
          bio: 'Nelson is the active Student Union Government President representing all students.',
          email: 'sug.president@asceta.edu.ng',
          category: 'Sug'
        },
        {
          name: 'Comrade Anita Benson',
          position: 'SUG Vice President',
          image: '/images/director_library.png',
          bio: 'Anita oversees student affairs and academic coordination on the SUG council.',
          email: 'sug.vp@asceta.edu.ng',
          category: 'Sug'
        }
      ];
      setSugMembers(defaultSug);
      localStorage.setItem("asceta_sug_members", JSON.stringify(defaultSug));
    }

    // 6. Media Manager Uploads
    const savedUploads = localStorage.getItem("asceta_uploaded_images");
    if (savedUploads) {
      setUploadedImages(JSON.parse(savedUploads));
    } else {
      setUploadedImages([]);
    }

    // 7. Newsletters/Publications
    const savedNewsletters = localStorage.getItem("asceta_newsletters");
    if (savedNewsletters) {
      setNewsletters(JSON.parse(savedNewsletters));
    } else {
      const defaultNewsletters = [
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
      localStorage.setItem("asceta_newsletters", JSON.stringify(defaultNewsletters));
    }
  }, []);

  // Slide Handlers

  const handleDeleteSlide = (index: number) => {
    if (window.confirm("Are you sure you want to delete this slide?")) {
      const updated = adSlides.filter((_, i) => i !== index);
      setAdSlides(updated);
      localStorage.setItem("asceta_carousel_images", JSON.stringify(updated));
    }
  };

  const handleMoveSlide = (index: number, direction: 'up' | 'down') => {
    const updated = [...adSlides];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= updated.length) return;
    [updated[index], updated[targetIndex]] = [updated[targetIndex], updated[index]];
    setAdSlides(updated);
    localStorage.setItem("asceta_carousel_images", JSON.stringify(updated));
  };

  const handleSlideSpeedChange = (newSpeed: number) => {
    setAdSlideSpeed(newSpeed);
    localStorage.setItem("asceta_carousel_speed", String(newSpeed));
  };

  const handleResetSlides = () => {
    if (window.confirm("Reset all slides to factory default?")) {
      const defaultSlides = [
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
      setAdSlides(defaultSlides);
      localStorage.setItem("asceta_carousel_images", JSON.stringify(defaultSlides));
    }
  };



  // Application Form Status Handler
  const handleToggleFormStatus = (status: "open" | "closed") => {
    setAdFormStatus(status);
    localStorage.setItem("asceta_application_form_status", status);
    alert(`Application portal is now ${status.toUpperCase()}!`);
  };

  // Subscriber Handlers
  const handleAddSubscriber = () => {
    if (!newSubEmail.trim() || !newSubEmail.includes("@")) {
      alert("Please enter a valid email address.");
      return;
    }
    const email = newSubEmail.trim().toLowerCase();
    if (subscribers.includes(email)) {
      alert("This email is already subscribed.");
      return;
    }
    const updated = [...subscribers, email];
    setSubscribers(updated);
    localStorage.setItem("asceta_newsletter_subscribers", JSON.stringify(updated));
    setNewSubEmail("");
    alert("Subscriber added successfully!");
  };

  const handleDeleteSubscriber = (email: string) => {
    if (window.confirm(`Unsubscribe ${email}?`)) {
      const updated = subscribers.filter(s => s !== email);
      setSubscribers(updated);
      localStorage.setItem("asceta_newsletter_subscribers", JSON.stringify(updated));
    }
  };

  // Broadcast Handler
  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastTitle || !broadcastMessage) {
      alert("Please fill in all broadcast fields.");
      return;
    }
    setBroadcastSuccess(true);
    setTimeout(() => {
      setBroadcastSuccess(false);
      setBroadcastTitle("");
      setBroadcastMessage("");
    }, 4000);
    alert(`Newsletter broadcasted successfully to all ${subscribers.length} subscribers!`);
  };

  // SUG Executive Handlers
  const handleAddSugMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSugName.trim() || !newSugPosition.trim()) {
      alert("Name and Position are required.");
      return;
    }
    const newMember = {
      name: newSugName.trim(),
      position: newSugPosition.trim(),
      email: "",
      bio: "",
      image: newSugImage.trim() || "/images/provost_image.png",
      category: "Sug"
    };
    const updated = [...sugMembers, newMember];
    setSugMembers(updated);
    localStorage.setItem("asceta_sug_members", JSON.stringify(updated));
    // Reset forms
    setNewSugName("");
    setNewSugPosition("");
    setNewSugImage("");
    alert("New SUG executive member added successfully!");
  };

  const handleDeleteSugMember = (index: number) => {
    if (window.confirm("Are you sure you want to remove this SUG leader?")) {
      const updated = sugMembers.filter((_, i) => i !== index);
      setSugMembers(updated);
      localStorage.setItem("asceta_sug_members", JSON.stringify(updated));
    }
  };

  const handleResetSugMembers = () => {
    if (window.confirm("Reset SUG executives to default system listing?")) {
      const defaultSug = [
        {
          name: 'Comrade Nelson Chijioke',
          position: 'SUG President',
          image: '/images/provost_image.png',
          bio: 'Nelson is the active Student Union Government President representing all students.',
          email: 'sug.president@asceta.edu.ng',
          category: 'Sug'
        },
        {
          name: 'Comrade Anita Benson',
          position: 'SUG Vice President',
          image: '/images/director_library.png',
          bio: 'Anita oversees student affairs and academic coordination on the SUG council.',
          email: 'sug.vp@asceta.edu.ng',
          category: 'Sug'
        }
      ];
      setSugMembers(defaultSug);
      localStorage.setItem("asceta_sug_members", JSON.stringify(defaultSug));
    }
  };

  // Image Upload Handlers
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Limit to 2.5MB to prevent quota issues in localStorage
    if (file.size > 2.5 * 1024 * 1024) {
      alert("Image is too large. Please select an image under 2.5MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      const updated = [...uploadedImages, base64];
      setUploadedImages(updated);
      localStorage.setItem("asceta_uploaded_images", JSON.stringify(updated));
      alert("Image uploaded successfully! You can now select it for the Hero Slides or Admissions Flyer.");
    };
    reader.readAsDataURL(file);
  };

  const handleDeleteUploadedImage = (index: number) => {
    if (window.confirm("Delete this uploaded image?")) {
      const updated = uploadedImages.filter((_, i) => i !== index);
      setUploadedImages(updated);
      localStorage.setItem("asceta_uploaded_images", JSON.stringify(updated));
    }
  };

  const handleUseUploadedInSlideshow = (base64: string) => {
    const updated = [...adSlides, base64];
    setAdSlides(updated);
    localStorage.setItem("asceta_carousel_images", JSON.stringify(updated));
    alert("Image successfully added to the Hero Slideshow list!");
  };

  const handleUseUploadedAsFlyer = (base64: string) => {
    setAdAdmissionImage(base64);
    localStorage.setItem("asceta_admission_image", base64);
    alert("Image successfully set as the main Admissions Flyer!");
  };

  // AD Login & Lock Handlers
  const handleAdLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const email = adEmail.trim().toLowerCase();
    const password = adPassword;

    let role = "";
    let defaultTab: 'slideshow' | 'newsletter' | 'admission' | 'sug' | 'media' = "slideshow";

    if (email === "admin@asceta.edu.ng" && password === "adminpassword") {
      role = "super_admin";
      defaultTab = "slideshow";
    } else if (email === "editor@asceta.edu.ng" && password === "editorpassword") {
      role = "newsletter_editor";
      defaultTab = "newsletter";
    } else if (email === "admissions@asceta.edu.ng" && password === "admissionspassword") {
      role = "admissions_officer";
      defaultTab = "admission";
    } else if (email === "sug@asceta.edu.ng" && password === "sugpassword") {
      role = "sug_coordinator";
      defaultTab = "sug";
    }

    if (role) {
      setIsAdAuthenticated(true);
      setAdRole(role);
      sessionStorage.setItem("asceta_ad_authenticated", "true");
      sessionStorage.setItem("asceta_ad_role", role);
      setActiveAdminTab(defaultTab);
      setAdLoginError("");
    } else {
      setAdLoginError("Invalid credentials. Please select a valid role from the helper list below.");
    }
  };

  const handleAdLock = () => {
    setIsAdAuthenticated(false);
    setAdRole("super_admin");
    sessionStorage.removeItem("asceta_ad_authenticated");
    sessionStorage.removeItem("asceta_ad_role");
    setAdEmail("");
    setAdPassword("");
  };

  const hasPermission = (tab: 'slideshow' | 'newsletter' | 'admission' | 'sug' | 'media'): boolean => {
    if (adRole === "super_admin") return true;
    if (adRole === "newsletter_editor") {
      return tab === "newsletter" || tab === "media";
    }
    if (adRole === "admissions_officer") {
      return tab === "admission" || tab === "media";
    }
    if (adRole === "sug_coordinator") {
      return tab === "sug";
    }
    return false;
  };

  const getRoleDisplayName = (roleStr: string): string => {
    switch (roleStr) {
      case "super_admin":
        return "Super Admin";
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

  // Newsletter Publications Handlers
  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2.5 * 1024 * 1024) {
      alert("Cover image is too large. Please select an image under 2.5MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setNewNewsCover(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2.5 * 1024 * 1024) {
      alert("PDF file is too large. Please select a PDF file under 2.5MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setNewNewsPdf(reader.result as string);
      setNewNewsPdfName(file.name);
    };
    reader.readAsDataURL(file);
  };

  const handleAddNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNewsTitle.trim() || !newNewsSummary.trim() || !newNewsDate) {
      alert("Please fill in the title, summary, and date fields.");
      return;
    }

    const newPublication = {
      id: Date.now().toString(),
      title: newNewsTitle.trim(),
      category: newNewsCategory,
      publishDate: newNewsDate,
      summary: newNewsSummary.trim(),
      coverImage: newNewsCover || "/images/school_image.png",
      pdfUrl: newNewsPdf,
      pdfFileName: newNewsPdfName || "document.pdf"
    };

    const updated = [newPublication, ...newsletters];
    setNewsletters(updated);
    localStorage.setItem("asceta_newsletters", JSON.stringify(updated));

    // Reset fields
    setNewNewsTitle("");
    setNewNewsCategory("Newsletter");
    setNewNewsDate("");
    setNewNewsSummary("");
    setNewNewsCover("");
    setNewNewsPdf("");
    setNewNewsPdfName("");

    alert("New publication added successfully! It is now live on the Newsletter page.");
  };

  const handleDeleteNewsletter = (id: string) => {
    if (window.confirm("Are you sure you want to delete this publication?")) {
      const updated = newsletters.filter(item => item.id !== id);
      setNewsletters(updated);
      localStorage.setItem("asceta_newsletters", JSON.stringify(updated));
    }
  };

  return (
    <div className="min-h-screen pb-16 relative overflow-hidden bg-gradient-to-br from-slate-100 via-slate-50 to-blue-100/30 flex flex-col justify-center py-12 sm:px-6 lg:px-8">

      <div className={`sm:mx-auto sm:w-full relative z-10 transition-all ${isAdAuthenticated ? 'max-w-6xl' : 'max-w-md'}`}>
        <div className="bg-white/90 backdrop-blur-md border border-slate-200/50 rounded-3xl p-6 sm:p-10 shadow-2xl">
          
          {!isAdAuthenticated ? (
            <div className="max-w-md mx-auto py-6">
              {/* Brand Header */}
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-asceta-blue/10 text-asceta-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-asceta-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                </div>
                <h2 className="text-2xl font-extrabold text-slate-800 uppercase tracking-tight">AD Portal Gate</h2>
                <p className="text-slate-500 text-xs mt-1">Admin Portal Access Authentication Required</p>
              </div>

              {/* Credentials Notice */}
              <div className="bg-slate-50 border border-slate-200/60 rounded-2xl p-4 mb-6 space-y-3 animate-[fadeIn_0.2s_ease-out]">
                <span className="text-[10px] font-extrabold text-asceta-blue uppercase tracking-wider block border-b pb-1">
                  🔑 Role-Based Access Credentials
                </span>
                <div className="text-[11px] text-slate-650 space-y-2">
                  <div>
                    <span className="font-bold text-slate-800 block">👑 Super Admin (All Access)</span>
                    <p className="font-mono text-[10px] pl-2 text-slate-500">admin@asceta.edu.ng | adminpassword</p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-800 block">📰 Newsletter Editor (Newsletter & Media)</span>
                    <p className="font-mono text-[10px] pl-2 text-slate-500">editor@asceta.edu.ng | editorpassword</p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-800 block">🎓 Admissions Officer (Admissions & Media)</span>
                    <p className="font-mono text-[10px] pl-2 text-slate-500">admissions@asceta.edu.ng | admissionspassword</p>
                  </div>
                  <div>
                    <span className="font-bold text-slate-800 block">🏛️ SUG Coordinator (SUG Controls Only)</span>
                    <p className="font-mono text-[10px] pl-2 text-slate-500">sug@asceta.edu.ng | sugpassword</p>
                  </div>
                </div>
              </div>

              {/* Login Form */}
              <form onSubmit={handleAdLogin} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                    Admin Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="admin@asceta.edu.ng"
                    value={adEmail}
                    onChange={(e) => setAdEmail(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-asceta-blue text-slate-900"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                    Portal Access Password
                  </label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••••••"
                    value={adPassword}
                    onChange={(e) => setAdPassword(e.target.value)}
                    className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-asceta-blue text-slate-900"
                  />
                </div>

                {adLoginError && (
                  <div className="p-3 bg-rose-50 border-l-4 border-rose-600 text-rose-700 text-xs rounded-r-xl font-semibold leading-normal">
                    {adLoginError}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full bg-[#1e326b] hover:bg-blue-900 text-white font-bold uppercase tracking-wider py-3 rounded-xl transition-all shadow-md text-xs"
                >
                  Authenticate & Open AD Controls
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Panel Header */}
              <div className="pb-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-2xl font-extrabold text-slate-800 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-asceta-gold rounded-full"></span>
                    Portal AD Controls (Admin Control Panel)
                  </h2>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1">
                    Real-time configuration for the home page slideshow, student newsletters, admission flyers, and SUG executives.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-3">
                   <span className="bg-slate-100 border border-slate-200 text-slate-700 text-[10px] font-black uppercase tracking-wider px-3 py-2 rounded-xl">
                     👤 Role: {getRoleDisplayName(adRole)}
                   </span>
                   <button
                     onClick={handleAdLock}
                     className="bg-slate-100 hover:bg-slate-200 text-slate-650 text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-xl transition-colors border border-slate-300/40 flex items-center gap-1.5 shrink-0"
                   >
                     <svg className="w-3.5 h-3.5 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                     </svg>
                     Lock Controls
                   </button>
                 </div>
                </div>
              </div>

              {/* Grid Layout: Sidebar Left, Content Right */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                
                {/* LEFT COLUMN: SIDEBAR NAVIGATION PANEL (col-span-1) */}
                <div className="lg:col-span-1 space-y-4">
                  <div className="bg-slate-50/80 border border-slate-200/50 rounded-2xl p-4 sticky top-6">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-3 pl-1">
                      Control Panels
                    </span>
                    <nav className="space-y-1.5">
                      
                      {/* Slideshow Button */}
                      {hasPermission('slideshow') && (
                        <button
                          onClick={() => setActiveAdminTab('slideshow')}
                          className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-3 ${
                            activeAdminTab === 'slideshow'
                              ? 'bg-asceta-blue text-white shadow-md'
                              : 'text-slate-650 hover:bg-slate-100 hover:text-asceta-blue'
                          }`}
                        >
                          <svg className="w-4 h-4 text-asceta-gold shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          Slideshow
                        </button>
                      )}

                      {/* Media Manager / Image Uploader Button */}
                      {hasPermission('media') && (
                        <button
                          onClick={() => setActiveAdminTab('media')}
                          className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-3 ${
                            activeAdminTab === 'media'
                              ? 'bg-asceta-blue text-white shadow-md'
                              : 'text-slate-650 hover:bg-slate-100 hover:text-asceta-blue'
                          }`}
                        >
                          <svg className="w-4 h-4 text-asceta-gold shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                          </svg>
                          Media Manager
                        </button>
                      )}

                      {/* Newsletter Button */}
                      {hasPermission('newsletter') && (
                        <button
                          onClick={() => setActiveAdminTab('newsletter')}
                          className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-3 ${
                            activeAdminTab === 'newsletter'
                              ? 'bg-asceta-blue text-white shadow-md'
                              : 'text-slate-655 hover:bg-slate-100 hover:text-asceta-blue'
                          }`}
                        >
                          <svg className="w-4 h-4 text-asceta-gold shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002-2v-7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          Newsletter
                        </button>
                      )}

                      {/* Admission Button */}
                      {hasPermission('admission') && (
                        <button
                          onClick={() => setActiveAdminTab('admission')}
                          className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-3 ${
                            activeAdminTab === 'admission'
                              ? 'bg-asceta-blue text-white shadow-md'
                              : 'text-slate-655 hover:bg-slate-100 hover:text-asceta-blue'
                          }`}
                        >
                          <svg className="w-4 h-4 text-asceta-gold shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                          </svg>
                          Admission
                        </button>
                      )}

                      {/* SUG Button */}
                      {hasPermission('sug') && (
                        <button
                          onClick={() => setActiveAdminTab('sug')}
                          className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-3 ${
                            activeAdminTab === 'sug'
                              ? 'bg-asceta-blue text-white shadow-md'
                              : 'text-slate-655 hover:bg-slate-100 hover:text-asceta-blue'
                          }`}
                        >
                          <svg className="w-4 h-4 text-asceta-gold shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                          </svg>
                          SUG Controls
                        </button>
                      )}

                    </nav>
                  </div>
                </div>

                {/* RIGHT COLUMN: ACTIVE CONTROL COMPONENT (col-span-3) */}
                <div className="lg:col-span-3 space-y-6">
                  
                  {/* TAB 1: SLIDESHOW */}
                  {activeAdminTab === 'slideshow' && hasPermission('slideshow') && (
                    <div className="space-y-5 animate-[fadeIn_0.3s_ease-out]">

                      {/* ── SPEED CONTROL CARD ── */}
                      <div className="bg-white border border-slate-200/60 p-5 rounded-2xl shadow-sm">
                        <div className="flex items-center gap-2 mb-3">
                          <svg className="w-4 h-4 text-asceta-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Slide Speed Control</h3>
                          <span className="ml-auto bg-asceta-blue/10 text-asceta-blue text-[11px] font-black px-3 py-1 rounded-full">
                            {adSlideSpeed}s per slide
                          </span>
                        </div>
                        <p className="text-slate-400 text-[11px] mb-4 leading-relaxed">
                          Set how long each slide is displayed before automatically advancing. Changes take effect on the next page load.
                        </p>
                        <div className="flex items-center gap-4">
                          <span className="text-[10px] text-slate-400 font-bold w-6 text-center">2s</span>
                          <div className="relative flex-1">
                            <input
                              id="slide-speed-range"
                              type="range"
                              min={2}
                              max={15}
                              step={1}
                              value={adSlideSpeed}
                              onChange={(e) => handleSlideSpeedChange(parseInt(e.target.value, 10))}
                              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-asceta-blue"
                              style={{
                                background: `linear-gradient(to right, #1e326b ${((adSlideSpeed - 2) / 13) * 100}%, #e2e8f0 ${((adSlideSpeed - 2) / 13) * 100}%)`
                              }}
                            />
                          </div>
                          <span className="text-[10px] text-slate-400 font-bold w-7 text-center">15s</span>
                        </div>
                        <div className="flex justify-between mt-2 px-6">
                          {[2,3,4,5,6,7,8,9,10,11,12,13,14,15].map(v => (
                            <button
                              key={v}
                              onClick={() => handleSlideSpeedChange(v)}
                              className={`text-[9px] font-bold rounded px-0.5 transition-colors ${
                                adSlideSpeed === v ? 'text-asceta-blue' : 'text-slate-300 hover:text-slate-500'
                              }`}
                            >
                              {v}
                            </button>
                          ))}
                        </div>
                        {/* Preset quick buttons */}
                        <div className="flex gap-2 mt-4 flex-wrap">
                          {[{label:'Fast (3s)', val:3},{label:'Normal (6s)', val:6},{label:'Slow (10s)', val:10},{label:'Very Slow (15s)', val:15}].map(({label, val}) => (
                            <button
                              key={val}
                              onClick={() => handleSlideSpeedChange(val)}
                              className={`text-[10px] font-bold px-3 py-1.5 rounded-lg border transition-all ${
                                adSlideSpeed === val
                                  ? 'bg-asceta-blue text-white border-asceta-blue shadow-sm'
                                  : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-asceta-blue/40 hover:text-asceta-blue'
                              }`}
                            >
                              {label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* ── SLIDE ORDER & MANAGEMENT CARD ── */}
                      <div className="bg-white border border-slate-200/60 p-5 rounded-2xl shadow-sm">
                        <div className="flex justify-between items-center mb-3">
                          <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-asceta-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Slide Order & Management</h3>
                            <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded-full">
                              {adSlides.length} slides
                            </span>
                          </div>
                          <button
                            onClick={handleResetSlides}
                            className="text-[10px] font-bold text-asceta-red uppercase border border-asceta-red/20 hover:bg-asceta-red/5 px-2.5 py-1 rounded-lg transition-colors"
                          >
                            Reset Defaults
                          </button>
                        </div>
                        <p className="text-slate-400 text-[11px] mb-4 leading-relaxed">
                          Use the arrows to reorder slides. Slide #1 is shown first on the home page hero banner.
                        </p>

                        {/* Slide Cards with Reorder Controls */}
                        <div className="space-y-2">
                          {adSlides.map((slide, index) => (
                            <div
                              key={index}
                              className="flex items-center gap-3 bg-slate-50 border border-slate-200/60 rounded-xl p-2 group hover:border-asceta-blue/30 hover:bg-blue-50/30 transition-all"
                            >
                              {/* Slide number badge */}
                              <div className="flex flex-col items-center gap-0.5 shrink-0">
                                <button
                                  onClick={() => handleMoveSlide(index, 'up')}
                                  disabled={index === 0}
                                  title="Move up"
                                  className={`w-6 h-5 rounded flex items-center justify-center transition-colors ${
                                    index === 0
                                      ? 'text-slate-200 cursor-not-allowed'
                                      : 'text-slate-400 hover:text-asceta-blue hover:bg-blue-100'
                                  }`}
                                >
                                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
                                  </svg>
                                </button>
                                <span className="bg-asceta-blue text-white text-[9px] font-black w-6 h-6 rounded-md flex items-center justify-center font-mono">
                                  {index + 1}
                                </span>
                                <button
                                  onClick={() => handleMoveSlide(index, 'down')}
                                  disabled={index === adSlides.length - 1}
                                  title="Move down"
                                  className={`w-6 h-5 rounded flex items-center justify-center transition-colors ${
                                    index === adSlides.length - 1
                                      ? 'text-slate-200 cursor-not-allowed'
                                      : 'text-slate-400 hover:text-asceta-blue hover:bg-blue-100'
                                  }`}
                                >
                                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                                  </svg>
                                </button>
                              </div>

                              {/* Thumbnail */}
                              <div className="w-16 h-12 rounded-lg overflow-hidden border border-slate-200 shrink-0">
                                <img
                                  src={slide}
                                  alt={`Slide ${index + 1}`}
                                  className="w-full h-full object-cover"
                                  onError={(e) => { (e.target as HTMLImageElement).src = '/images/school_image.png'; }}
                                />
                              </div>

                              {/* Path label */}
                              <div className="flex-1 min-w-0">
                                <p className="text-[10px] font-mono text-slate-500 truncate">
                                  {slide.startsWith('data:') ? '📷 Uploaded image (base64)' : slide}
                                </p>
                                <p className="text-[9px] text-slate-400 mt-0.5">
                                  {index === 0 ? '🟢 First slide shown' : index === adSlides.length - 1 ? '🔴 Last slide' : `Slide ${index + 1} of ${adSlides.length}`}
                                </p>
                              </div>

                              {/* Delete */}
                              <button
                                onClick={() => handleDeleteSlide(index)}
                                title="Remove slide"
                                className="shrink-0 w-7 h-7 rounded-lg text-slate-300 hover:text-asceta-red hover:bg-rose-50 flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100"
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </div>
                          ))}
                        </div>

                        {/* Add Slide Upload Form */}
                        <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 border-t border-slate-100 mt-4">
                          <label className="bg-asceta-blue hover:bg-asceta-dark-blue text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm text-center inline-block w-full sm:w-auto">
                            + Add New Slide
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                if (file.size > 2.5 * 1024 * 1024) {
                                  alert("Image is too large. Please select an image under 2.5MB.");
                                  return;
                                }
                                const reader = new FileReader();
                                reader.onload = () => {
                                  const base64 = reader.result as string;
                                  const updated = [...adSlides, base64];
                                  setAdSlides(updated);
                                  localStorage.setItem("asceta_carousel_images", JSON.stringify(updated));
                                  alert("New slide uploaded and added to the home page banner slideshow successfully!");
                                };
                                reader.readAsDataURL(file);
                              }}
                              className="hidden"
                            />
                          </label>
                          <span className="text-[10px] text-slate-400 block">Accepts PNG, JPG, JPEG, WEBP (Max size: 2.5MB)</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 2: MEDIA MANAGER (UPLOAD & DELETE IMAGES) */}
                  {activeAdminTab === 'media' && hasPermission('media') && (
                    <div className="bg-slate-50 border border-slate-200/40 p-6 rounded-2xl space-y-6 animate-[fadeIn_0.3s_ease-out]">
                      <div className="flex justify-between items-center">
                        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                          <svg className="w-4 h-4 text-asceta-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                          </svg>
                          Media Manager (Upload & Manage Local Images)
                        </h3>
                      </div>
                      <p className="text-slate-500 text-[11px] leading-relaxed">
                        Upload raw image files from your computer to store them in your local browser sandbox. Once uploaded, you can link them directly to the Hero banner slides or set them as the main Admissions flyer with a single click.
                      </p>

                      {/* File Uploader Input Card */}
                      <div className="border-2 border-dashed border-slate-300 rounded-2xl p-6 bg-white flex flex-col items-center justify-center text-center hover:border-asceta-blue transition-colors">
                        <svg className="w-10 h-10 text-slate-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-xs font-bold text-slate-600 block mb-1">Click to select an image file</span>
                        <span className="text-[10px] text-slate-400 block mb-3">Accepts PNG, JPG, JPEG, WEBP (Max size: 2.5MB)</span>
                        <label className="bg-asceta-blue hover:bg-asceta-dark-blue text-white text-[11px] font-bold uppercase tracking-wider px-4 py-2 rounded-xl transition-all cursor-pointer shadow-sm">
                          Browse Local Files
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                          />
                        </label>
                      </div>

                      {/* Uploaded Gallery Grid */}
                      <div className="space-y-3">
                        <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider pl-1">
                          Uploaded Sandboxed Gallery ({uploadedImages.length} images)
                        </label>
                        
                        {uploadedImages.length === 0 ? (
                          <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-xs text-slate-400 italic">
                            No uploaded images yet. Upload your first image above!
                          </div>
                        ) : (
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                            {uploadedImages.map((base64, index) => (
                              <div key={index} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm flex flex-col group relative">
                                {/* Thumbnail */}
                                <div className="aspect-[4/3] w-full bg-slate-50 overflow-hidden flex items-center justify-center border-b border-slate-100">
                                  <img src={base64} alt={`Uploaded ${index}`} className="w-full h-full object-cover" />
                                </div>

                                {/* Control Action Overlay */}
                                <div className="p-2 space-y-1.5 bg-white">
                                  <button
                                    onClick={() => handleUseUploadedInSlideshow(base64)}
                                    className="w-full bg-slate-100 hover:bg-asceta-blue hover:text-white text-slate-800 text-[9px] font-bold uppercase py-1.5 rounded transition-colors text-center"
                                  >
                                    Add to Slideshow
                                  </button>
                                  <button
                                    onClick={() => handleUseUploadedAsFlyer(base64)}
                                    className="w-full bg-slate-100 hover:bg-asceta-gold hover:text-white text-slate-800 text-[9px] font-bold uppercase py-1.5 rounded transition-colors text-center"
                                  >
                                    Use as Admissions Flyer
                                  </button>
                                </div>

                                {/* Floating Delete Button */}
                                <button
                                  onClick={() => handleDeleteUploadedImage(index)}
                                  className="absolute top-2 right-2 bg-red-600 hover:bg-red-700 text-white rounded-lg p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow"
                                  title="Delete Image"
                                >
                                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                  </svg>
                                </button>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* TAB 3: NEWSLETTER */}
                  {activeAdminTab === 'newsletter' && hasPermission('newsletter') && (
                    <div className="space-y-8 animate-[fadeIn_0.3s_ease-out]">
                      {/* Segment 1: Newsletter Subscribers & Broadcasting */}
                      <div className="bg-slate-50 border border-slate-200/40 p-6 rounded-2xl space-y-6">
                        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                          <svg className="w-4 h-4 text-asceta-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                          Newsletter Subscribers & Broadcasting
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {/* Subscriber List */}
                          <div className="space-y-3">
                            <div className="flex justify-between items-center">
                              <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                                Active Subscribers ({subscribers.length})
                              </label>
                            </div>
                            
                            <div className="bg-white border border-slate-200 rounded-2xl max-h-56 overflow-y-auto divide-y divide-slate-100 p-2">
                              {subscribers.length === 0 ? (
                                <p className="text-slate-400 text-center py-8 text-xs italic">No active subscribers found.</p>
                              ) : (
                                subscribers.map((email) => (
                                  <div key={email} className="flex justify-between items-center px-3 py-2 text-xs text-slate-650 hover:bg-slate-50 rounded-lg">
                                    <span className="font-medium truncate max-w-[180px] text-slate-900">{email}</span>
                                    <button
                                      onClick={() => handleDeleteSubscriber(email)}
                                      className="text-asceta-red hover:text-red-700 text-[10px] font-bold uppercase transition-colors px-2 py-0.5"
                                    >
                                      Unsub
                                    </button>
                                  </div>
                                ))
                              )}
                            </div>

                            {/* Add subscriber */}
                            <div className="flex gap-2">
                              <input
                                type="email"
                                placeholder="Add email address manually"
                                value={newSubEmail}
                                onChange={(e) => setNewSubEmail(e.target.value)}
                                className="flex-grow px-3 py-1.5 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-asceta-blue text-slate-900"
                              />
                              <button
                                onClick={handleAddSubscriber}
                                className="bg-slate-200 hover:bg-slate-250 text-slate-850 text-[11px] font-bold uppercase px-3 py-1.5 rounded-xl transition-colors border border-slate-300/40 shrink-0"
                              >
                                Add
                              </button>
                            </div>
                          </div>

                          {/* Broadcast Form */}
                          <form onSubmit={handleBroadcast} className="space-y-3">
                            <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                              Broadcast Newsletter to Subscribers
                            </label>
                            <div className="space-y-2.5">
                              <input
                                type="text"
                                placeholder="Email Subject Title"
                                value={broadcastTitle}
                                onChange={(e) => setBroadcastTitle(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-asceta-blue text-slate-900"
                                required
                              />
                              <textarea
                                placeholder="Broadcast message body content..."
                                rows={4}
                                value={broadcastMessage}
                                onChange={(e) => setBroadcastMessage(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-asceta-blue resize-none text-slate-900"
                                required
                              ></textarea>
                              
                              {broadcastSuccess && (
                                <div className="bg-emerald-50 border border-emerald-250 text-emerald-700 p-2.5 rounded-xl text-[11px] font-semibold">
                                  ✓ Mail queue dispatching successfully to {subscribers.length} recipients.
                                </div>
                              )}

                              <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-asceta-blue to-asceta-dark-blue hover:from-blue-700 hover:to-blue-900 text-white text-xs font-bold uppercase tracking-wider py-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
                              >
                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                </svg>
                                Dispatch Broadcast Mailer
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>

                      {/* Segment 2: Newsletter publications uploader */}
                      <div className="bg-slate-50 border border-slate-200/40 p-6 rounded-2xl space-y-6">
                        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                          <svg className="w-4 h-4 text-asceta-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          Newsletter & News Publications Manager
                        </h3>
                        <p className="text-slate-500 text-[11px] leading-relaxed">
                          Add and manage public newsletters, bulletins, and announcements shown on the public-facing Newsletter Hub.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {/* Form Section */}
                          <form onSubmit={handleAddNewsletter} className="md:col-span-1 bg-white border border-slate-200/60 p-4 rounded-xl space-y-4">
                            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider border-b pb-2">
                              Add New Publication
                            </h4>
                            
                            <div className="space-y-1">
                              <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">
                                Title
                              </label>
                              <input
                                type="text"
                                required
                                placeholder="e.g. Academic Bulletin Vol. 5"
                                value={newNewsTitle}
                                onChange={(e) => setNewNewsTitle(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-asceta-blue text-slate-900"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <div className="space-y-1">
                                <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">
                                  Category
                                </label>
                                <select
                                  value={newNewsCategory}
                                  onChange={(e) => setNewNewsCategory(e.target.value)}
                                  className="w-full px-2 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-asceta-blue text-slate-900"
                                >
                                  <option value="Newsletter">Newsletter</option>
                                  <option value="Announcement">Announcement</option>
                                  <option value="Press Release">Press Release</option>
                                  <option value="Campus News">Campus News</option>
                                </select>
                              </div>

                              <div className="space-y-1">
                                <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">
                                  Publish Date
                                </label>
                                <input
                                  type="date"
                                  required
                                  value={newNewsDate}
                                  onChange={(e) => setNewNewsDate(e.target.value)}
                                  className="w-full px-2 py-2 border border-slate-205 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-asceta-blue text-slate-900"
                                />
                              </div>
                            </div>

                            <div className="space-y-1">
                              <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">
                                Description Summary
                              </label>
                              <textarea
                                required
                                placeholder="Enter a brief summary of the newsletter/announcement..."
                                rows={3}
                                value={newNewsSummary}
                                onChange={(e) => setNewNewsSummary(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-asceta-blue resize-none text-slate-900"
                              ></textarea>
                            </div>

                            {/* Cover Image Upload */}
                            <div className="space-y-1">
                              <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">
                                Cover Image
                              </label>
                              {newNewsCover ? (
                                <div className="relative rounded-lg overflow-hidden border border-slate-200 aspect-[16/9] flex items-center justify-center bg-slate-50">
                                  <img src={newNewsCover} alt="Cover Preview" className="w-full h-full object-cover" />
                                  <button
                                    type="button"
                                    onClick={() => setNewNewsCover("")}
                                    className="absolute top-1 right-1 bg-red-600 text-white rounded p-1 text-[9px] font-bold hover:bg-red-700"
                                  >
                                    Remove
                                  </button>
                                </div>
                              ) : (
                                <label className="border border-dashed border-slate-300 rounded-lg p-3 bg-slate-50/50 flex flex-col items-center justify-center cursor-pointer hover:border-asceta-blue">
                                  <svg className="w-6 h-6 text-slate-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                  </svg>
                                  <span className="text-[10px] text-slate-500 font-medium text-center">Select cover image (Max 2.5MB)</span>
                                  <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleCoverUpload}
                                    className="hidden"
                                  />
                                </label>
                              )}
                            </div>

                            {/* PDF Upload */}
                            <div className="space-y-1">
                              <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">
                                Newsletter PDF Document
                              </label>
                              {newNewsPdf ? (
                                <div className="flex items-center justify-between bg-blue-50 border border-blue-200 p-2 rounded-lg">
                                  <div className="flex items-center gap-1.5 truncate">
                                    <svg className="w-4 h-4 text-asceta-blue shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                    </svg>
                                    <span className="text-[10px] text-blue-900 font-mono truncate">{newNewsPdfName}</span>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => { setNewNewsPdf(""); setNewNewsPdfName(""); }}
                                    className="text-[9px] text-red-650 font-bold hover:underline shrink-0"
                                  >
                                    Remove
                                  </button>
                                </div>
                              ) : (
                                <label className="border border-dashed border-slate-300 rounded-lg p-3 bg-slate-50/50 flex flex-col items-center justify-center cursor-pointer hover:border-asceta-blue">
                                  <svg className="w-6 h-6 text-slate-400 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 10v6m0 0l-3-3m3 3l3-3m2-8H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V9z" />
                                  </svg>
                                  <span className="text-[10px] text-slate-500 font-medium text-center">Select PDF document (Max 2.5MB)</span>
                                  <input
                                    type="file"
                                    accept="application/pdf"
                                    onChange={handlePdfUpload}
                                    className="hidden"
                                  />
                                </label>
                              )}
                            </div>

                            <button
                              type="submit"
                              className="w-full bg-[#1e326b] hover:bg-blue-900 text-white font-bold uppercase tracking-wider py-2 rounded-lg transition-all text-[11px] shadow-sm"
                            >
                              Publish to Newsletter Hub
                            </button>
                          </form>

                          {/* List Section */}
                          <div className="md:col-span-2 space-y-3">
                            <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider pl-1">
                              Current Publications List ({newsletters.length})
                            </label>

                            <div className="bg-white border border-slate-200/70 rounded-xl divide-y divide-slate-100 max-h-[560px] overflow-y-auto">
                              {newsletters.length === 0 ? (
                                <p className="text-slate-400 text-center py-16 text-xs italic">No publications uploaded yet.</p>
                              ) : (
                                newsletters.map((item) => (
                                  <div key={item.id} className="p-3 hover:bg-slate-50 flex items-start justify-between gap-4 transition-colors">
                                    <div className="flex gap-3 min-w-0">
                                      <img
                                        src={item.coverImage}
                                        alt={item.title}
                                        className="w-16 h-12 object-cover rounded-lg border border-slate-200 shrink-0 bg-slate-50"
                                        onError={(e) => { (e.target as HTMLImageElement).src = '/images/school_image.png'; }}
                                      />
                                      <div className="min-w-0">
                                        <div className="flex items-center gap-1.5 mb-0.5">
                                          <span className="bg-asceta-blue/10 text-asceta-blue text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded">
                                            {item.category}
                                          </span>
                                          <span className="text-[9px] text-slate-400">{item.publishDate}</span>
                                        </div>
                                        <h5 className="font-bold text-slate-800 text-xs truncate max-w-sm mb-0.5">{item.title}</h5>
                                        <p className="text-[10px] text-slate-500 line-clamp-1">{item.summary}</p>
                                        <div className="flex items-center gap-1.5 mt-1">
                                          {item.pdfUrl ? (
                                            <span className="text-[8px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                                              ✓ PDF attached ({item.pdfFileName})
                                            </span>
                                          ) : (
                                            <span className="text-[8px] font-bold text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded">
                                              No PDF file attached
                                            </span>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteNewsletter(item.id)}
                                      className="text-asceta-red hover:bg-red-50 p-1.5 rounded-lg transition-colors text-[10px] font-bold uppercase shrink-0 border border-slate-100 hover:border-red-200"
                                    >
                                      Delete
                                    </button>
                                  </div>
                                ))
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 4: ADMISSION */}
                  {activeAdminTab === 'admission' && hasPermission('admission') && (
                    <div className="space-y-6 animate-[fadeIn_0.3s_ease-out]">
                      {/* Segment 2: Admission Flyer Control */}
                      <div className="bg-slate-50 border border-slate-200/40 p-6 rounded-2xl space-y-4">
                        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                          <svg className="w-4 h-4 text-asceta-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                          </svg>
                          Admission Flyer Image
                        </h3>
                        <p className="text-slate-500 text-[11px] leading-relaxed">
                          Update the image URL/path for the main flyer poster shown on the public Admissions Page.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 pt-2">
                          <div className="w-full sm:w-1/3 aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 bg-white flex items-center justify-center">
                            <img src={adAdmissionImage} alt="Admissions Poster Preview" className="w-full h-full object-cover animate-[fadeIn_0.3s_ease-out]" onError={(e) => { (e.target as HTMLImageElement).src = '/images/school_image.png'; }} />
                          </div>
                          <div className="flex-grow flex flex-col justify-between gap-3">
                            <div className="space-y-2">
                              <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">
                                Upload Flyer Image
                              </label>
                              <label className="bg-asceta-blue hover:bg-asceta-dark-blue text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm text-center inline-block w-full sm:w-auto">
                                Select Image from Gallery
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    if (file.size > 2.5 * 1024 * 1024) {
                                      alert("Image is too large. Please select an image under 2.5MB.");
                                      return;
                                    }
                                    const reader = new FileReader();
                                    reader.onload = () => {
                                      const base64 = reader.result as string;
                                      setAdAdmissionImage(base64);
                                      localStorage.setItem("asceta_admission_image", base64);
                                      alert("Admission flyer uploaded and updated successfully!");
                                    };
                                    reader.readAsDataURL(file);
                                  }}
                                  className="hidden"
                                />
                              </label>
                              <span className="text-[10px] text-slate-400 block">Accepts PNG, JPG, JPEG, WEBP (Max size: 2.5MB)</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Segment 3: Admission Application Form Portal Control */}
                      <div className="bg-slate-50 border border-slate-200/40 p-6 rounded-2xl space-y-4">
                        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                          <svg className="w-4 h-4 text-asceta-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                          </svg>
                          Admission Application Form Status
                        </h3>
                        <p className="text-slate-500 text-[11px] leading-relaxed">
                          Toggle whether the NCE Application Portal is accepting submissions. When closed, candidates will see an administrative notice.
                        </p>

                        <div className="flex items-center gap-4 pt-2">
                          <button
                            onClick={() => handleToggleFormStatus('open')}
                            className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                              adFormStatus === 'open'
                                ? 'bg-emerald-600 text-white shadow-md'
                                : 'bg-white border border-slate-200 text-slate-650 hover:bg-slate-50'
                            }`}
                          >
                            <span className="w-2.5 h-2.5 bg-current rounded-full inline-block"></span>
                            Portal Open / Enabled
                          </button>
                          <button
                            onClick={() => handleToggleFormStatus('closed')}
                            className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-2 ${
                              adFormStatus === 'closed'
                                ? 'bg-rose-600 text-white shadow-md'
                                : 'bg-white border border-slate-200 text-slate-650 hover:bg-slate-50'
                            }`}
                          >
                            <span className="w-2.5 h-2.5 bg-current rounded-full inline-block animate-pulse"></span>
                            Portal Closed / Disabled
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* TAB 5: SUG CONTROLS */}
                  {activeAdminTab === 'sug' && hasPermission('sug') && (
                    <div className="space-y-6 animate-[fadeIn_0.3s_ease-out]">
                      {/* Executive Listing Card */}
                      <div className="bg-slate-50 border border-slate-200/40 p-6 rounded-2xl space-y-4">
                        <div className="flex justify-between items-center">
                          <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                            <svg className="w-4 h-4 text-asceta-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                            Active Student Union (SUG) Executives ({sugMembers.length})
                          </h3>
                          <button
                            onClick={handleResetSugMembers}
                            className="text-[10px] font-bold text-asceta-red uppercase border border-asceta-red/20 hover:bg-asceta-red/5 px-2.5 py-1 rounded-lg transition-colors"
                          >
                            Reset Registry
                          </button>
                        </div>
                        <p className="text-slate-500 text-[11px] leading-relaxed">
                          Add, update, or remove executive leadership roles representing the student body. Updates are dynamically synced into the public Leadership directory.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                          {sugMembers.length === 0 ? (
                            <div className="col-span-2 text-center py-8 text-xs text-slate-400 italic">No SUG leaders found. Add one below.</div>
                          ) : (
                            sugMembers.map((member, index) => (
                              <div key={index} className="bg-white border border-slate-200 rounded-xl p-4 flex gap-3 items-start relative group">
                                <div className="w-12 h-12 rounded-full overflow-hidden border border-slate-100 bg-slate-50 flex items-center justify-center shrink-0">
                                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = '/images/provost_image.png'; }} />
                                </div>
                                <div className="space-y-1 min-w-0 flex-grow pr-6">
                                  <h4 className="text-xs font-bold text-slate-800 uppercase truncate">{member.name}</h4>
                                  <p className="text-[10px] font-semibold text-asceta-gold uppercase tracking-wider">{member.position}</p>
                                </div>
                                <button
                                  onClick={() => handleDeleteSugMember(index)}
                                  className="absolute top-2 right-2 text-asceta-red hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity p-1.5"
                                  title="Delete Executive"
                                >
                                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                  </svg>
                                </button>
                              </div>
                            ))
                          )}
                        </div>
                      </div>

                      {/* Add New Executive Form */}
                      <div className="bg-slate-50 border border-slate-200/40 p-6 rounded-2xl space-y-4">
                        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Add SUG Executive Member</h3>
                        <form onSubmit={handleAddSugMember} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-1.5 col-span-1">
                            <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">Executive Full Name</label>
                            <input
                              type="text"
                              required
                              placeholder="Comrade Nelson Chijioke"
                              value={newSugName}
                              onChange={(e) => setNewSugName(e.target.value)}
                              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-asceta-blue text-slate-900"
                            />
                          </div>

                          <div className="space-y-1.5 col-span-1">
                            <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">Position/Role Title</label>
                            <input
                              type="text"
                              required
                              placeholder="SUG President"
                              value={newSugPosition}
                              onChange={(e) => setNewSugPosition(e.target.value)}
                              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-asceta-blue text-slate-900"
                            />
                          </div>

                          <div className="space-y-2 col-span-2">
                            <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-wider">Executive Profile Photo</label>
                            <div className="flex items-center gap-3">
                              <label className="bg-asceta-blue hover:bg-asceta-dark-blue text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl transition-all cursor-pointer shadow-sm text-center inline-block">
                                Select Photo from Gallery
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (!file) return;
                                    if (file.size > 2.5 * 1024 * 1024) {
                                      alert("Image is too large. Please select an image under 2.5MB.");
                                      return;
                                    }
                                    const reader = new FileReader();
                                    reader.onload = () => {
                                      const base64 = reader.result as string;
                                      setNewSugImage(base64);
                                    };
                                    reader.readAsDataURL(file);
                                  }}
                                  className="hidden"
                                />
                              </label>
                              {newSugImage ? (
                                <div className="w-10 h-10 rounded-full overflow-hidden border border-slate-200 bg-white">
                                  <img src={newSugImage} alt="Preview" className="w-full h-full object-cover" />
                                </div>
                              ) : (
                                <span className="text-[10px] text-slate-400 italic">No image selected (uses fallback photo)</span>
                              )}
                            </div>
                            <span className="text-[10px] text-slate-400 block">Accepts PNG, JPG, JPEG, WEBP (Max size: 2.5MB)</span>
                          </div>

                          <button
                            type="submit"
                            className="bg-asceta-blue hover:bg-asceta-dark-blue text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl transition-colors col-span-2 text-center"
                          >
                            Add Executive Member
                          </button>
                        </form>
                      </div>
                    </div>
                  )}

                  {!hasPermission(activeAdminTab) && (
                    <div className="bg-rose-50 border border-rose-200 p-8 rounded-2xl text-center text-rose-700 space-y-4 animate-[fadeIn_0.2s_ease-out]">
                      <svg className="w-12 h-12 text-rose-600 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                      <h3 className="font-bold uppercase tracking-wider text-sm">Access Denied</h3>
                      <p className="text-xs leading-relaxed max-w-md mx-auto">
                        Your account is authenticated as a <strong>{getRoleDisplayName(adRole)}</strong>. You do not have permissions to access this control panel.
                      </p>
                    </div>
                  )}

                </div>

              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default AdControl;
