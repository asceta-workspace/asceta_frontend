import React, { useEffect, useState } from "react";
import { notifyAdControlUpdate } from "../../utils/adControlSync";
import api from "../../services/api";

export type AdControlTab = "slideshow" | "media" | "newsletter" | "admission" | "sug";

const DEFAULT_SLIDES = [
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

const DEFAULT_SUG_MEMBERS = [
  {
    name: "Comrade Nelson Chijioke",
    position: "SUG President",
    image: "/images/provost_image.png",
    bio: "Nelson is the active Student Union Government President representing all students.",
    email: "sug.president@asceta.edu.ng",
    category: "Sug",
  },
  {
    name: "Comrade Anita Benson",
    position: "SUG Vice President",
    image: "/images/director_library.png",
    bio: "Anita oversees student affairs and academic coordination on the SUG council.",
    email: "sug.vp@asceta.edu.ng",
    category: "Sug",
  },
];



export const compressImage = (
  base64Str: string,
  maxWidth = 1000,
  maxHeight = 1000,
  quality = 0.75
): Promise<string> => {
  return new Promise((resolve) => {
    if (!base64Str.startsWith("data:image/")) {
      resolve(base64Str);
      return;
    }
    const img = new Image();
    img.src = base64Str;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      let width = img.width;
      let height = img.height;

      if (width > height) {
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
      } else if (height > maxHeight) {
        width = Math.round((width * maxHeight) / height);
        height = maxHeight;
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      } else {
        resolve(base64Str);
      }
    };
    img.onerror = () => resolve(base64Str);
  });
};

export default function AdControlPanels({ activeTab }: { activeTab: AdControlTab }) {
  const [adSlides, setAdSlides] = useState<string[]>([]);
  const [adSlideSpeed, setAdSlideSpeed] = useState<number>(() => {
    const saved = localStorage.getItem("asceta_carousel_speed");
    return saved ? parseInt(saved, 10) : 6;
  });
  const [adAdmissionImage, setAdAdmissionImage] = useState("");
  const [admissionFlyerDraft, setAdmissionFlyerDraft] = useState("");
  const [adFormStatus, setAdFormStatus] = useState("open");

  const [newsletters, setNewsletters] = useState<any[]>([]);
  const [newNewsTitle, setNewNewsTitle] = useState("");
  const [newNewsCategory, setNewNewsCategory] = useState("Newsletter");
  const [newNewsDate, setNewNewsDate] = useState("");
  const [newNewsSummary, setNewNewsSummary] = useState("");
  const [newNewsCover, setNewNewsCover] = useState("");
  const [newNewsPdf, setNewNewsPdf] = useState("");
  const [newNewsPdfName, setNewNewsPdfName] = useState("");

  const [sugMembers, setSugMembers] = useState<any[]>([]);
  const [newSugName, setNewSugName] = useState("");
  const [newSugPosition, setNewSugPosition] = useState("");
  const [newSugImage, setNewSugImage] = useState("");

  const [uploadedImages, setUploadedImages] = useState<string[]>([]);

  useEffect(() => {
    const savedSlides = localStorage.getItem("asceta_carousel_images");
    if (savedSlides) {
      setAdSlides(JSON.parse(savedSlides));
    } else {
      setAdSlides(DEFAULT_SLIDES);
      localStorage.setItem("asceta_carousel_images", JSON.stringify(DEFAULT_SLIDES));
    }

    const savedAdmImage = localStorage.getItem("asceta_admission_image") || "/images/new_admission.png";
    setAdAdmissionImage(savedAdmImage);
    setAdmissionFlyerDraft(savedAdmImage);

    setAdFormStatus(localStorage.getItem("asceta_application_form_status") || "open");

    const savedSug = localStorage.getItem("asceta_sug_members");
    if (savedSug) {
      setSugMembers(JSON.parse(savedSug));
    } else {
      setSugMembers(DEFAULT_SUG_MEMBERS);
      localStorage.setItem("asceta_sug_members", JSON.stringify(DEFAULT_SUG_MEMBERS));
    }

    const savedUploads = localStorage.getItem("asceta_uploaded_images");
    setUploadedImages(savedUploads ? JSON.parse(savedUploads) : []);

    // Newsletters come from the backend (admin uploads); no demo data.
    api
      .get("/newsletter-publications")
      .then((response) => {
        const rows = response.data || [];
        setNewsletters(
          rows.map((row: any) => ({
            id: row.id,
            title: row.title,
            category: "Newsletter",
            publishDate: row.published_at
              ? new Date(row.published_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })
              : "",
            summary: row.description || "",
            coverImage: row.image_url || "/images/school_image.png",
            pdfUrl: row.pdf_url || "",
            pdfFileName: row.pdf_url ? row.pdf_url.split("/").pop() : "",
          }))
        );
      })
      .catch((err) => {
        console.error("Error loading newsletters:", err);
        setNewsletters([]);
      });
  }, []);

  const handleDeleteSlide = (index: number) => {
    if (window.confirm("Are you sure you want to delete this slide?")) {
      const updated = adSlides.filter((_, i) => i !== index);
      setAdSlides(updated);
      localStorage.setItem("asceta_carousel_images", JSON.stringify(updated));
      notifyAdControlUpdate("asceta_carousel_images");
    }
  };

  const handleMoveSlide = (index: number, direction: "up" | "down") => {
    const updated = [...adSlides];
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= updated.length) return;
    [updated[index], updated[targetIndex]] = [updated[targetIndex], updated[index]];
    setAdSlides(updated);
    localStorage.setItem("asceta_carousel_images", JSON.stringify(updated));
    notifyAdControlUpdate("asceta_carousel_images");
  };

  const handleSlideSpeedChange = (newSpeed: number) => {
    setAdSlideSpeed(newSpeed);
    localStorage.setItem("asceta_carousel_speed", String(newSpeed));
    notifyAdControlUpdate("asceta_carousel_speed");
  };

  const handleResetSlides = () => {
    if (window.confirm("Reset all slides to factory default?")) {
      setAdSlides(DEFAULT_SLIDES);
      localStorage.setItem("asceta_carousel_images", JSON.stringify(DEFAULT_SLIDES));
      notifyAdControlUpdate("asceta_carousel_images");
    }
  };

  const handleToggleFormStatus = (status: "open" | "closed") => {
    setAdFormStatus(status);
    localStorage.setItem("asceta_application_form_status", status);
    notifyAdControlUpdate("asceta_application_form_status");
    alert(`Application portal is now ${status.toUpperCase()}!`);
  };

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
      category: "Sug",
    };
    const updated = [...sugMembers, newMember];
    setSugMembers(updated);
    localStorage.setItem("asceta_sug_members", JSON.stringify(updated));
    notifyAdControlUpdate("asceta_sug_members");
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
      notifyAdControlUpdate("asceta_sug_members");
    }
  };

  const handleResetSugMembers = () => {
    if (window.confirm("Reset SUG executives to default system listing?")) {
      setSugMembers(DEFAULT_SUG_MEMBERS);
      localStorage.setItem("asceta_sug_members", JSON.stringify(DEFAULT_SUG_MEMBERS));
      notifyAdControlUpdate("asceta_sug_members");
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2.5 * 1024 * 1024) {
      alert("Image is too large. Please select an image under 2.5MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      try {
        const compressed = await compressImage(base64);
        const updated = [...uploadedImages, compressed];
        setUploadedImages(updated);
        localStorage.setItem("asceta_uploaded_images", JSON.stringify(updated));
        alert("Image uploaded successfully! You can now select it for the Hero Slides or Admissions Flyer.");
      } catch (err) {
        console.error("Local storage error:", err);
        alert("Failed to save the image. Local storage is full. Please delete some old uploaded images first.");
      }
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
    notifyAdControlUpdate("asceta_carousel_images");
    alert("Image successfully added to the Hero Slideshow list!");
  };

  const handleUseUploadedAsFlyer = (base64: string) => {
    try {
      localStorage.setItem("asceta_admission_image", base64);
      setAdAdmissionImage(base64);
      setAdmissionFlyerDraft(base64);
      notifyAdControlUpdate("asceta_admission_image");
      alert("Image successfully set as the main Admissions Flyer!");
    } catch (err) {
      console.error("Local storage error:", err);
      alert("Failed to set the flyer. Local storage is full.");
    }
  };

  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2.5 * 1024 * 1024) {
      alert("Cover image is too large. Please select an image under 2.5MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      try {
        const compressed = await compressImage(base64);
        setNewNewsCover(compressed);
      } catch {
        setNewNewsCover(base64);
      }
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

  const handleAddNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNewsTitle.trim() || !newNewsSummary.trim() || !newNewsDate) {
      alert("Please fill in the title, summary, and date fields.");
      return;
    }

    const dataUrlToFile = (dataUrl: string, fallbackName: string): File | null => {
      if (!dataUrl || !dataUrl.startsWith("data:")) return null;
      const [meta, base64] = dataUrl.split(",");
      const mime = meta.match(/data:([^;]+)/)?.[1] || "application/octet-stream";
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
      return new File([bytes], fallbackName, { type: mime });
    };

    const formData = new FormData();
    formData.append("title", newNewsTitle.trim());
    formData.append("description", newNewsSummary.trim());
    formData.append("status", "published");
    formData.append("published_at", newNewsDate);

    const pdfFile = dataUrlToFile(newNewsPdf, newNewsPdfName || "document.pdf");
    if (pdfFile) formData.append("pdf", pdfFile);

    const imageFile = dataUrlToFile(newNewsCover, "cover.jpg");
    if (imageFile) formData.append("image", imageFile);

    try {
      const response = await api.post("/newsletter-publications", formData);
      const row = response.data;
      setNewsletters((prev) => [
        {
          id: row.id,
          title: row.title,
          category: "Newsletter",
          publishDate: row.published_at
            ? new Date(row.published_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })
            : "",
          summary: row.description || "",
          coverImage: row.image_url || "/images/school_image.png",
          pdfUrl: row.pdf_url || "",
          pdfFileName: row.pdf_url ? row.pdf_url.split("/").pop() : "",
        },
        ...prev,
      ]);

      setNewNewsTitle("");
      setNewNewsCategory("Newsletter");
      setNewNewsDate("");
      setNewNewsSummary("");
      setNewNewsCover("");
      setNewNewsPdf("");
      setNewNewsPdfName("");
      alert("New publication added successfully! It is now live on the Newsletter page.");
    } catch (err) {
      console.error("Error adding newsletter:", err);
      alert("Could not publish the newsletter. Please make sure you are signed in as an admin.");
    }
  };

  const handleDeleteNewsletter = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this publication?")) return;

    try {
      await api.delete(`/newsletter-publications/${id}`);
      setNewsletters((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error("Error deleting newsletter:", err);
      alert("Could not delete the newsletter. Please make sure you are signed in as an admin.");
    }
  };

  return (
    <>
      {/* TAB: SLIDESHOW */}
      {activeTab === "slideshow" && (
        <div className="space-y-5">
          <div className="bg-white border border-slate-200 p-5 rounded shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <h3 className="text-sm font-bold text-[#0B2545] uppercase tracking-wider">Slide Speed Control</h3>
              <span className="ml-auto bg-blue-50 text-[#0B2545] text-[11px] font-bold px-3 py-1 rounded-full">
                {adSlideSpeed}s per slide
              </span>
            </div>
            <p className="text-slate-500 text-xs mb-4 leading-relaxed">
              Set how long each slide is displayed before automatically advancing. Changes take effect on the next page load.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-[10px] text-slate-400 font-bold w-6 text-center">2s</span>
              <input
                type="range"
                min={2}
                max={15}
                step={1}
                value={adSlideSpeed}
                onChange={(e) => handleSlideSpeedChange(parseInt(e.target.value, 10))}
                className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#0B2545]"
              />
              <span className="text-[10px] text-slate-400 font-bold w-7 text-center">15s</span>
            </div>
            <div className="flex gap-2 mt-4 flex-wrap">
              {[
                { label: "Fast (3s)", val: 3 },
                { label: "Normal (6s)", val: 6 },
                { label: "Slow (10s)", val: 10 },
                { label: "Very Slow (15s)", val: 15 },
              ].map(({ label, val }) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => handleSlideSpeedChange(val)}
                  className={`text-xs font-bold px-3 py-1.5 rounded border transition-all ${
                    adSlideSpeed === val
                      ? "bg-[#0B2545] text-white border-[#0B2545]"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:border-[#0B2545]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 p-5 rounded shadow-sm">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-[#0B2545] uppercase tracking-wider">Slide Order & Management</h3>
                <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {adSlides.length} slides
                </span>
              </div>
              <button
                type="button"
                onClick={handleResetSlides}
                className="text-[10px] font-bold text-rose-700 uppercase border border-rose-200 hover:bg-rose-50 px-2.5 py-1 rounded transition-colors"
              >
                Reset Defaults
              </button>
            </div>
            <p className="text-slate-500 text-xs mb-4 leading-relaxed">
              Use the arrows to reorder slides. Slide #1 is shown first on the home page hero banner.
            </p>

            <div className="space-y-2">
              {adSlides.map((slide, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-[#F8F9FA] border border-slate-200 rounded p-2 hover:border-[#0B2545]/40 transition-all"
                >
                  <div className="flex flex-col items-center gap-0.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleMoveSlide(index, "up")}
                      disabled={index === 0}
                      className="text-xs px-1.5 text-slate-500 hover:text-[#0B2545] disabled:opacity-30"
                      title="Move up"
                    >
                      ▲
                    </button>
                    <span className="bg-[#0B2545] text-white text-[10px] font-bold w-6 h-5 rounded flex items-center justify-center font-mono">
                      {index + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleMoveSlide(index, "down")}
                      disabled={index === adSlides.length - 1}
                      className="text-xs px-1.5 text-slate-500 hover:text-[#0B2545] disabled:opacity-30"
                      title="Move down"
                    >
                      ▼
                    </button>
                  </div>

                  <div className="w-16 h-12 rounded overflow-hidden border border-slate-200 shrink-0 bg-white">
                    <img
                      src={slide}
                      alt={`Slide ${index + 1}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "/images/school_image.png";
                      }}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-mono text-slate-600 truncate">
                      {slide.startsWith("data:") ? "Uploaded image (base64)" : slide}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      {index === 0
                        ? "First slide shown"
                        : index === adSlides.length - 1
                        ? "Last slide"
                        : `Slide ${index + 1} of ${adSlides.length}`}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDeleteSlide(index)}
                    className="shrink-0 px-2.5 py-1 text-xs font-bold text-rose-600 hover:bg-rose-50 rounded border border-rose-200"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-3 border-t border-slate-100 mt-4">
              <label className="bg-[#0B2545] hover:bg-[#133763] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded transition-all cursor-pointer">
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
                    reader.onload = async () => {
                      const base64 = reader.result as string;
                      try {
                        const compressed = await compressImage(base64);
                        const updated = [...adSlides, compressed];
                        setAdSlides(updated);
                        localStorage.setItem("asceta_carousel_images", JSON.stringify(updated));
                        notifyAdControlUpdate("asceta_carousel_images");
                        alert("New slide uploaded and added to the home page banner slideshow successfully!");
                      } catch (err) {
                        console.error("Local storage error:", err);
                        alert("Failed to save the new slide. Local storage is full.");
                      }
                    };
                    reader.readAsDataURL(file);
                  }}
                  className="hidden"
                />
              </label>
              <span className="text-xs text-slate-500">Accepts PNG, JPG, JPEG, WEBP (Max size: 2.5MB)</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB: MEDIA MANAGER */}
      {activeTab === "media" && (
        <div className="bg-white border border-slate-200 p-6 rounded shadow-sm space-y-6">
          <div>
            <h3 className="text-sm font-bold text-[#0B2545] uppercase tracking-wider">
              Media Manager (Upload & Manage Local Images)
            </h3>
            <p className="text-slate-500 text-xs mt-1 leading-relaxed">
              Upload image files to store locally and link them directly to Hero banner slides or set them as the main Admissions flyer.
            </p>
          </div>

          <div className="border-2 border-dashed border-slate-300 rounded p-6 bg-[#F8F9FA] flex flex-col items-center justify-center text-center hover:border-[#0B2545] transition-colors">
            <span className="text-xs font-bold text-slate-700 block mb-1">Select an image file</span>
            <span className="text-[11px] text-slate-500 block mb-3">Accepts PNG, JPG, JPEG, WEBP (Max size: 2.5MB)</span>
            <label className="bg-[#0B2545] hover:bg-[#133763] text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded transition-all cursor-pointer">
              Browse Local Files
              <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
            </label>
          </div>

          <div className="space-y-3">
            <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
              Uploaded Gallery ({uploadedImages.length} images)
            </span>

            {uploadedImages.length === 0 ? (
              <div className="bg-[#F8F9FA] border border-slate-200 rounded p-8 text-center text-xs text-slate-500 italic">
                No uploaded images yet. Upload your first image above.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {uploadedImages.map((base64, index) => (
                  <div key={index} className="bg-white border border-slate-200 rounded overflow-hidden shadow-sm flex flex-col relative">
                    <div className="aspect-[4/3] w-full bg-slate-50 overflow-hidden flex items-center justify-center border-b border-slate-100">
                      <img src={base64} alt={`Uploaded ${index}`} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-2.5 space-y-1.5 bg-white">
                      <button
                        type="button"
                        onClick={() => handleUseUploadedInSlideshow(base64)}
                        className="w-full bg-slate-100 hover:bg-[#0B2545] hover:text-white text-slate-800 text-[10px] font-bold uppercase py-1.5 rounded transition-colors"
                      >
                        Add to Slideshow
                      </button>
                      <button
                        type="button"
                        onClick={() => handleUseUploadedAsFlyer(base64)}
                        className="w-full bg-slate-100 hover:bg-[#C29B38] hover:text-[#0B2545] text-slate-800 text-[10px] font-bold uppercase py-1.5 rounded transition-colors"
                      >
                        Use as Admissions Flyer
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteUploadedImage(index)}
                        className="w-full bg-rose-50 hover:bg-rose-600 hover:text-white text-rose-700 text-[10px] font-bold uppercase py-1.5 rounded transition-colors"
                      >
                        Delete Image
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB: NEWSLETTER */}
      {activeTab === "newsletter" && (
        <div className="bg-white border border-slate-200 p-6 rounded shadow-sm space-y-6">
          <div>
            <h3 className="text-sm font-bold text-[#0B2545] uppercase tracking-wider">
              Newsletter & News Publications Manager
            </h3>
            <p className="text-slate-500 text-xs mt-1 leading-relaxed">
              Add and manage public newsletters, bulletins, and announcements shown on the public Newsletter Hub.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form onSubmit={handleAddNewsletter} className="lg:col-span-1 bg-[#F8F9FA] border border-slate-200 p-4 rounded space-y-4">
              <h4 className="text-xs font-bold text-[#0B2545] uppercase tracking-wider border-b border-slate-200 pb-2">
                Add New Publication
              </h4>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider">Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Academic Bulletin Vol. 5"
                  value={newNewsTitle}
                  onChange={(e) => setNewNewsTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs focus:outline-none focus:border-[#0B2545]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider">Category</label>
                  <select
                    value={newNewsCategory}
                    onChange={(e) => setNewNewsCategory(e.target.value)}
                    className="w-full px-2 py-2 bg-white border border-slate-300 rounded text-xs focus:outline-none focus:border-[#0B2545]"
                  >
                    <option value="Newsletter">Newsletter</option>
                    <option value="Announcement">Announcement</option>
                    <option value="Press Release">Press Release</option>
                    <option value="Campus News">Campus News</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider">Publish Date</label>
                  <input
                    type="date"
                    required
                    value={newNewsDate}
                    onChange={(e) => setNewNewsDate(e.target.value)}
                    className="w-full px-2 py-2 bg-white border border-slate-300 rounded text-xs focus:outline-none focus:border-[#0B2545]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider">Summary</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Brief summary..."
                  value={newNewsSummary}
                  onChange={(e) => setNewNewsSummary(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs focus:outline-none focus:border-[#0B2545]"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider">Cover Image</label>
                {newNewsCover ? (
                  <div className="relative rounded overflow-hidden border border-slate-200 aspect-[16/9] bg-white">
                    <img src={newNewsCover} alt="Cover Preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setNewNewsCover("")}
                      className="absolute top-1 right-1 bg-rose-600 text-white rounded px-2 py-0.5 text-[10px] font-bold"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <label className="border border-dashed border-slate-300 rounded p-3 bg-white flex flex-col items-center cursor-pointer hover:border-[#0B2545]">
                    <span className="text-[11px] text-slate-600 font-medium">Select cover image (Max 2.5MB)</span>
                    <input type="file" accept="image/*" onChange={handleCoverUpload} className="hidden" />
                  </label>
                )}
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider">PDF Document</label>
                {newNewsPdf ? (
                  <div className="flex items-center justify-between bg-blue-50 border border-blue-200 p-2 rounded">
                    <span className="text-[10px] text-blue-900 font-mono truncate">{newNewsPdfName}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setNewNewsPdf("");
                        setNewNewsPdfName("");
                      }}
                      className="text-[10px] text-rose-700 font-bold hover:underline shrink-0"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <label className="border border-dashed border-slate-300 rounded p-3 bg-white flex flex-col items-center cursor-pointer hover:border-[#0B2545]">
                    <span className="text-[11px] text-slate-600 font-medium">Select PDF document (Max 2.5MB)</span>
                    <input type="file" accept="application/pdf" onChange={handlePdfUpload} className="hidden" />
                  </label>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-[#0B2545] hover:bg-[#133763] text-white font-bold uppercase tracking-wider py-2.5 rounded text-xs"
              >
                Publish to Newsletter Hub
              </button>
            </form>

            <div className="lg:col-span-2 space-y-3">
              <span className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                Current Publications ({newsletters.length})
              </span>
              <div className="bg-white border border-slate-200 rounded divide-y divide-slate-200 max-h-[560px] overflow-y-auto">
                {newsletters.length === 0 ? (
                  <p className="text-slate-400 text-center py-12 text-xs italic">No publications uploaded yet.</p>
                ) : (
                  newsletters.map((item) => (
                    <div key={item.id} className="p-3.5 hover:bg-slate-50 flex items-start justify-between gap-4">
                      <div className="flex gap-3 min-w-0">
                        <img
                          src={item.coverImage}
                          alt={item.title}
                          className="w-16 h-12 object-cover rounded border border-slate-200 shrink-0 bg-slate-50"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = "/images/school_image.png";
                          }}
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className="bg-blue-50 text-[#0B2545] text-[10px] font-bold uppercase px-2 py-0.5 rounded">
                              {item.category}
                            </span>
                            <span className="text-[10px] text-slate-400">{item.publishDate}</span>
                          </div>
                          <h5 className="font-bold text-slate-800 text-xs truncate">{item.title}</h5>
                          <p className="text-[11px] text-slate-500 line-clamp-1">{item.summary}</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteNewsletter(item.id)}
                        className="text-rose-600 hover:bg-rose-50 px-2.5 py-1 rounded text-[11px] font-bold uppercase shrink-0 border border-rose-200"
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
      )}

      {/* TAB: ADMISSION */}
      {activeTab === "admission" && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 p-6 rounded shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-[#0B2545] uppercase tracking-wider">Admission Flyer Image</h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              Update the image URL/path or upload a poster shown on the public Admissions Page.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <div className="w-full sm:w-1/3 aspect-[4/3] rounded overflow-hidden border border-slate-200 bg-[#F8F9FA] flex items-center justify-center p-1">
                <img
                  src={admissionFlyerDraft || "/images/school_image.png"}
                  alt="Admissions Poster Preview"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "/images/school_image.png";
                  }}
                />
              </div>

              <div className="flex-grow flex flex-col justify-between gap-3">
                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Flyer Image URL / Path
                    </label>
                    <input
                      type="text"
                      placeholder="/images/new_admission.png"
                      value={admissionFlyerDraft}
                      onChange={(e) => setAdmissionFlyerDraft(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded text-xs font-mono focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <label className="bg-[#0B2545] hover:bg-[#133763] text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded cursor-pointer">
                      Upload Image File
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
                          reader.onload = async () => {
                            const base64 = reader.result as string;
                            try {
                              const compressed = await compressImage(base64);
                              setAdmissionFlyerDraft(compressed);
                            } catch {
                              setAdmissionFlyerDraft(base64);
                            }
                          };
                          reader.readAsDataURL(file);
                        }}
                        className="hidden"
                      />
                    </label>
                    <span className="text-[11px] text-slate-500">PNG, JPG, JPEG, WEBP (Max 2.5MB)</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-600">
                    {admissionFlyerDraft !== adAdmissionImage
                      ? "Unsaved flyer changes ready to publish."
                      : "Flyer is up to date and live."}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      try {
                        localStorage.setItem("asceta_admission_image", admissionFlyerDraft);
                        setAdAdmissionImage(admissionFlyerDraft);
                        notifyAdControlUpdate("asceta_admission_image");
                        alert("Admission flyer updated and published successfully!");
                      } catch {
                        alert("Failed to publish the flyer. Local storage is full.");
                      }
                    }}
                    disabled={admissionFlyerDraft === adAdmissionImage}
                    className="px-5 py-2 rounded text-xs font-bold uppercase tracking-wider bg-[#0B2545] hover:bg-[#133763] text-white disabled:opacity-50"
                  >
                    Submit Admission Flyer
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 p-6 rounded shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-[#0B2545] uppercase tracking-wider">
              Admission Application Form Status
            </h3>
            <p className="text-slate-500 text-xs leading-relaxed">
              Toggle whether the NCE Application Portal is accepting submissions.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleToggleFormStatus("open")}
                className={`px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-all ${
                  adFormStatus === "open"
                    ? "bg-emerald-600 text-white"
                    : "bg-[#F8F9FA] border border-slate-300 text-slate-700 hover:bg-slate-100"
                }`}
              >
                Portal Open / Enabled
              </button>
              <button
                type="button"
                onClick={() => handleToggleFormStatus("closed")}
                className={`px-5 py-2.5 rounded text-xs font-bold uppercase tracking-wider transition-all ${
                  adFormStatus === "closed"
                    ? "bg-rose-600 text-white"
                    : "bg-[#F8F9FA] border border-slate-300 text-slate-700 hover:bg-slate-100"
                }`}
              >
                Portal Closed / Disabled
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB: SUG CONTROLS */}
      {activeTab === "sug" && (
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 p-6 rounded shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-sm font-bold text-[#0B2545] uppercase tracking-wider">
                Active Student Union (SUG) Executives ({sugMembers.length})
              </h3>
              <button
                type="button"
                onClick={handleResetSugMembers}
                className="text-[10px] font-bold text-rose-700 uppercase border border-rose-200 hover:bg-rose-50 px-2.5 py-1 rounded"
              >
                Reset Registry
              </button>
            </div>
            <p className="text-slate-500 text-xs leading-relaxed">
              Add or remove student union leadership roles synced to the public Leadership directory.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {sugMembers.length === 0 ? (
                <div className="col-span-2 text-center py-8 text-xs text-slate-400 italic">
                  No SUG leaders found. Add one below.
                </div>
              ) : (
                sugMembers.map((member, index) => (
                  <div key={index} className="bg-[#F8F9FA] border border-slate-200 rounded p-4 flex gap-3 items-center justify-between">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-12 h-12 rounded-full object-cover border border-slate-200 bg-white shrink-0"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = "/images/provost_image.png";
                        }}
                      />
                      <div className="min-w-0">
                        <h4 className="text-xs font-bold text-[#0B2545] uppercase truncate">{member.name}</h4>
                        <p className="text-[11px] font-semibold text-[#C29B38] uppercase">{member.position}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteSugMember(index)}
                      className="text-rose-600 hover:bg-rose-50 px-2.5 py-1 rounded text-[11px] font-bold border border-rose-200 shrink-0"
                    >
                      Remove
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="bg-white border border-slate-200 p-6 rounded shadow-sm space-y-4">
            <h3 className="text-xs font-bold text-[#0B2545] uppercase tracking-wider">Add SUG Executive Member</h3>
            <form onSubmit={handleAddSugMember} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                  Executive Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Comrade Nelson Chijioke"
                  value={newSugName}
                  onChange={(e) => setNewSugName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:outline-none focus:border-[#0B2545]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                  Position / Role Title
                </label>
                <input
                  type="text"
                  required
                  placeholder="SUG President"
                  value={newSugPosition}
                  onChange={(e) => setNewSugPosition(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:outline-none focus:border-[#0B2545]"
                />
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                  Executive Profile Photo
                </label>
                <div className="flex items-center gap-3">
                  <label className="bg-[#0B2545] hover:bg-[#133763] text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded cursor-pointer">
                    Select Photo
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
                        reader.onload = async () => {
                          const base64 = reader.result as string;
                          try {
                            const compressed = await compressImage(base64);
                            setNewSugImage(compressed);
                          } catch {
                            setNewSugImage(base64);
                          }
                        };
                        reader.readAsDataURL(file);
                      }}
                      className="hidden"
                    />
                  </label>
                  {newSugImage ? (
                    <img src={newSugImage} alt="Preview" className="w-10 h-10 rounded-full object-cover border border-slate-200" />
                  ) : (
                    <span className="text-xs text-slate-400 italic">No image selected (uses fallback photo)</span>
                  )}
                </div>
              </div>

              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="bg-[#0B2545] hover:bg-[#133763] text-white text-xs font-bold uppercase tracking-wider px-6 py-2.5 rounded"
                >
                  Add Executive Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
