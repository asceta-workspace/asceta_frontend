import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  AlertTriangle,
  Upload,
} from "lucide-react";
import api from "../../services/api";
import { NIGERIAN_STATES, NIGERIA_STATES_LGAS } from "../../data/nigeriaStatesLgas";

const QUALIFICATIONS = [
  { value: "hnd", label: "Higher National Diploma (HND)" },
  { value: "bachelor", label: "Bachelor's Degree (B.Sc. / B.A. / B.Eng. / B.Tech.)" },
  { value: "master", label: "Master's Degree" },
  { value: "doctorate", label: "Doctorate (Ph.D.)" },
  { value: "other", label: "Other" },
];

const CATEGORIES = [
  { value: "non_education_graduate", label: "Non-Education Graduate" },
  { value: "serving_teacher", label: "Serving Teacher (without teaching qualification)" },
  { value: "career_change", label: "Professional changing career into education" },
  { value: "technical_vocational", label: "Technical / Vocational Teacher" },
  { value: "other", label: "Other" },
];

const STUDY_MODES = [
  { value: "physical", label: "Physical Classes" },
  { value: "online", label: "Online Learning" },
  { value: "blended", label: "Blended Learning" },
];

const STEPS = [
  { step: 1, label: "Personal", fullTitle: "Personal Details" },
  { step: 2, label: "Qualification", fullTitle: "Entry Qualification" },
  { step: 3, label: "Preference", fullTitle: "Programme Preference" },
  { step: 4, label: "Documents", fullTitle: "Upload Documents" },
  { step: 5, label: "Review", fullTitle: "Review & Submit" },
] as const;

interface FormState {
  surname: string;
  first_name: string;
  other_names: string;
  sex: string;
  date_of_birth: string;
  marital_status: string;
  phone_number: string;
  email: string;
  state_of_origin: string;
  local_government_area: string;
  contact_address: string;
  next_of_kin_name: string;
  next_of_kin_relationship: string;
  next_of_kin_phone: string;
  highest_qualification: string;
  qualification_other: string;
  course_of_study: string;
  institution_attended: string;
  year_of_graduation: string;
  nysc_status: string;
  applicant_category: string;
  study_mode: string;
  study_centre: string;
  employer: string;
  teaching_subject_area: string;
}

const EMPTY_FORM: FormState = {
  surname: "",
  first_name: "",
  other_names: "",
  sex: "",
  date_of_birth: "",
  marital_status: "",
  phone_number: "",
  email: "",
  state_of_origin: "",
  local_government_area: "",
  contact_address: "",
  next_of_kin_name: "",
  next_of_kin_relationship: "",
  next_of_kin_phone: "",
  highest_qualification: "",
  qualification_other: "",
  course_of_study: "",
  institution_attended: "",
  year_of_graduation: "",
  nysc_status: "",
  applicant_category: "",
  study_mode: "",
  study_centre: "",
  employer: "",
  teaching_subject_area: "",
};

const REQUIRED_BY_STEP: Record<number, (keyof FormState)[]> = {
  1: [
    "surname",
    "first_name",
    "sex",
    "date_of_birth",
    "phone_number",
    "email",
    "state_of_origin",
    "local_government_area",
    "contact_address",
  ],
  2: ["highest_qualification", "course_of_study", "institution_attended", "year_of_graduation"],
  3: ["applicant_category", "study_mode"],
  4: [],
  5: [],
};

const inputClass =
  "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-800 focus:border-asceta-blue focus:outline-none focus:ring-2 focus:ring-asceta-blue/20";
const labelClass = "block text-xs font-semibold text-slate-600 mb-1.5";

export default function PDEApply() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [files, setFiles] = useState<Record<string, File | null>>({
    passport_photo: null,
    degree_certificate: null,
    transcript: null,
    lga_identification: null,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [receipt, setReceipt] = useState<{ referenceId: string; fullName: string; email: string } | null>(null);
  const [portal, setPortal] = useState<{ open: boolean; message: string; deadline: string } | null>(null);

  useEffect(() => {
    api
      .get("/pde/status")
      .then((res) => setPortal(res.data))
      .catch(() => setPortal({ open: true, message: "", deadline: "" }));
  }, []);

  const set = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const validateStep = (current: number): boolean => {
    const next: Record<string, string> = {};

    for (const key of REQUIRED_BY_STEP[current] ?? []) {
      if (!String(form[key] ?? "").trim()) {
        next[key] = "This field is required";
      }
    }

    if (current === 1 && form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email address";
    }

    if (current === 2 && form.highest_qualification === "other" && !form.qualification_other.trim()) {
      next.qualification_other = "Please specify your qualification";
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goNext = () => {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(s + 1, STEPS.length));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goBack = () => {
    setStep((s) => Math.max(s - 1, 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async () => {
    for (let s = 1; s <= 3; s += 1) {
      if (!validateStep(s)) {
        setStep(s);
        return;
      }
    }

    setSubmitting(true);
    setSubmitError("");

    try {
      const data = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (value) data.append(key, value);
      });
      Object.entries(files).forEach(([key, file]) => {
        if (file) data.append(key, file);
      });

      const res = await api.post("/pde/apply", data);
      setReceipt({
        referenceId: res.data.referenceId,
        fullName: `${form.surname} ${form.first_name}`.trim(),
        email: form.email,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string; errors?: Record<string, string[]> } } };
      const fieldErrors = error.response?.data?.errors;
      if (fieldErrors) {
        const flat: Record<string, string> = {};
        Object.entries(fieldErrors).forEach(([key, messages]) => {
          flat[key] = messages[0];
        });
        setErrors(flat);
      }
      setSubmitError(
        error.response?.data?.message ||
          "We could not submit your application. Please check your details and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (portal && !portal.open) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-20">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-md p-8 text-center">
          <AlertTriangle className="h-12 w-12 text-asceta-gold mx-auto" />
          <h1 className="mt-4 text-2xl font-bold text-slate-800">Applications Closed</h1>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            {portal.message ||
              "Applications for the Professional Diploma in Education programme are currently closed. Please check back later."}
          </p>
          <Link
            to="/pde"
            className="mt-6 inline-block bg-asceta-blue hover:bg-asceta-dark-blue text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
          >
            Back to the PDE page
          </Link>
        </div>
      </div>
    );
  }

  if (receipt) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-20">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-md p-8 text-center">
          <CheckCircle2 className="h-14 w-14 text-green-600 mx-auto" />
          <h1 className="mt-4 text-2xl font-bold text-slate-800">Application Submitted</h1>
          <p className="mt-2 text-sm text-slate-600">
            Thank you, {receipt.fullName}. Your PDE application has been received.
          </p>
          <div className="mt-6 bg-blue-50 border border-blue-100 rounded-xl p-5">
            <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Your reference</p>
            <p className="mt-1 text-xl font-bold text-asceta-blue tracking-wide">{receipt.referenceId}</p>
          </div>
          <p className="mt-4 text-xs text-slate-500 leading-relaxed">
            Keep this reference. A confirmation will be sent to {receipt.email}. You can check your
            application status at any time using your reference number.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <Link
              to="/pde"
              className="bg-asceta-blue hover:bg-asceta-dark-blue text-white font-semibold px-6 py-2.5 rounded-lg transition-colors"
            >
              Back to the PDE page
            </Link>
            <Link
              to="/contact"
              className="border border-slate-300 text-slate-700 font-semibold px-6 py-2.5 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Contact the School of PDE
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const lgas = form.state_of_origin ? NIGERIA_STATES_LGAS[form.state_of_origin] ?? [] : [];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-asceta-blue text-white py-10 px-6">
        <div className="max-w-3xl mx-auto">
          <Link to="/pde" className="inline-flex items-center gap-2 text-sm text-blue-100 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back to the PDE page
          </Link>
          <h1 className="mt-3 text-2xl md:text-3xl font-bold">PDE Application Form</h1>
          <p className="mt-2 text-sm text-blue-100">
            Professional Diploma in Education &middot; Abia State College of Education (Technical), Arochukwu
          </p>
        </div>
      </div>

      {/* Step indicator */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center gap-2 overflow-x-auto">
          {STEPS.map((s) => (
            <div key={s.step} className="flex items-center gap-2 shrink-0">
              <div
                className={`flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${
                  step > s.step
                    ? "bg-green-600 text-white"
                    : step === s.step
                    ? "bg-asceta-blue text-white"
                    : "bg-slate-200 text-slate-500"
                }`}
              >
                {step > s.step ? <Check className="h-4 w-4" /> : s.step}
              </div>
              <span
                className={`text-xs font-semibold ${
                  step === s.step ? "text-asceta-blue" : "text-slate-500"
                }`}
              >
                {s.label}
              </span>
              {s.step < STEPS.length && <div className="w-6 h-px bg-slate-300" />}
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8">
          <h2 className="text-lg font-bold text-slate-800 mb-6">{STEPS[step - 1].fullTitle}</h2>

          {step === 1 && (
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Surname" error={errors.surname}>
                <input className={inputClass} value={form.surname} onChange={(e) => set("surname", e.target.value)} />
              </Field>
              <Field label="First Name" error={errors.first_name}>
                <input className={inputClass} value={form.first_name} onChange={(e) => set("first_name", e.target.value)} />
              </Field>
              <Field label="Other Names">
                <input className={inputClass} value={form.other_names} onChange={(e) => set("other_names", e.target.value)} />
              </Field>
              <Field label="Sex" error={errors.sex}>
                <select className={inputClass} value={form.sex} onChange={(e) => set("sex", e.target.value)}>
                  <option value="">Select...</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </Field>
              <Field label="Date of Birth" error={errors.date_of_birth}>
                <input type="date" className={inputClass} value={form.date_of_birth} onChange={(e) => set("date_of_birth", e.target.value)} />
              </Field>
              <Field label="Marital Status">
                <select className={inputClass} value={form.marital_status} onChange={(e) => set("marital_status", e.target.value)}>
                  <option value="">Select...</option>
                  <option value="single">Single</option>
                  <option value="married">Married</option>
                  <option value="divorced">Divorced</option>
                  <option value="widowed">Widowed</option>
                </select>
              </Field>
              <Field label="Phone Number" error={errors.phone_number}>
                <input className={inputClass} value={form.phone_number} onChange={(e) => set("phone_number", e.target.value)} />
              </Field>
              <Field label="Email Address" error={errors.email}>
                <input type="email" className={inputClass} value={form.email} onChange={(e) => set("email", e.target.value)} />
              </Field>
              <Field label="State of Origin" error={errors.state_of_origin}>
                <select
                  className={inputClass}
                  value={form.state_of_origin}
                  onChange={(e) => {
                    set("state_of_origin", e.target.value);
                    set("local_government_area", "");
                  }}
                >
                  <option value="">Select...</option>
                  {NIGERIAN_STATES.map((state) => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </Field>
              <Field label="Local Government Area" error={errors.local_government_area}>
                <select
                  className={inputClass}
                  value={form.local_government_area}
                  onChange={(e) => set("local_government_area", e.target.value)}
                  disabled={!lgas.length}
                >
                  <option value="">Select...</option>
                  {lgas.map((lga) => (
                    <option key={lga} value={lga}>{lga}</option>
                  ))}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field label="Contact Address" error={errors.contact_address}>
                  <textarea rows={2} className={inputClass} value={form.contact_address} onChange={(e) => set("contact_address", e.target.value)} />
                </Field>
              </div>
              <Field label="Next of Kin Name">
                <input className={inputClass} value={form.next_of_kin_name} onChange={(e) => set("next_of_kin_name", e.target.value)} />
              </Field>
              <Field label="Next of Kin Relationship">
                <input className={inputClass} value={form.next_of_kin_relationship} onChange={(e) => set("next_of_kin_relationship", e.target.value)} />
              </Field>
              <Field label="Next of Kin Phone">
                <input className={inputClass} value={form.next_of_kin_phone} onChange={(e) => set("next_of_kin_phone", e.target.value)} />
              </Field>
            </div>
          )}

          {step === 2 && (
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Highest Qualification" error={errors.highest_qualification}>
                <select className={inputClass} value={form.highest_qualification} onChange={(e) => set("highest_qualification", e.target.value)}>
                  <option value="">Select...</option>
                  {QUALIFICATIONS.map((q) => (
                    <option key={q.value} value={q.value}>{q.label}</option>
                  ))}
                </select>
              </Field>
              {form.highest_qualification === "other" && (
                <Field label="If other, specify" error={errors.qualification_other}>
                  <input className={inputClass} value={form.qualification_other} onChange={(e) => set("qualification_other", e.target.value)} />
                </Field>
              )}
              <Field label="Course of Study" error={errors.course_of_study}>
                <input className={inputClass} value={form.course_of_study} onChange={(e) => set("course_of_study", e.target.value)} />
              </Field>
              <Field label="Institution Attended" error={errors.institution_attended}>
                <input className={inputClass} value={form.institution_attended} onChange={(e) => set("institution_attended", e.target.value)} />
              </Field>
              <Field label="Year of Graduation" error={errors.year_of_graduation}>
                <input className={inputClass} value={form.year_of_graduation} onChange={(e) => set("year_of_graduation", e.target.value)} placeholder="e.g. 2019" />
              </Field>
              <Field label="NYSC Status">
                <select className={inputClass} value={form.nysc_status} onChange={(e) => set("nysc_status", e.target.value)}>
                  <option value="">Select...</option>
                  <option value="completed">Completed</option>
                  <option value="exempted">Exempted</option>
                  <option value="not_applicable">Not Applicable</option>
                  <option value="pending">Pending</option>
                </select>
              </Field>
            </div>
          )}

          {step === 3 && (
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Applicant Category" error={errors.applicant_category}>
                <select className={inputClass} value={form.applicant_category} onChange={(e) => set("applicant_category", e.target.value)}>
                  <option value="">Select...</option>
                  {CATEGORIES.map((c) => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </Field>
              <Field label="Preferred Study Mode" error={errors.study_mode}>
                <select className={inputClass} value={form.study_mode} onChange={(e) => set("study_mode", e.target.value)}>
                  <option value="">Select...</option>
                  {STUDY_MODES.map((m) => (
                    <option key={m.value} value={m.value}>{m.label}</option>
                  ))}
                </select>
              </Field>
              <Field label="Preferred Study Centre">
                <input className={inputClass} value={form.study_centre} onChange={(e) => set("study_centre", e.target.value)} />
              </Field>
              <Field label="Employer (serving teachers)">
                <input className={inputClass} value={form.employer} onChange={(e) => set("employer", e.target.value)} />
              </Field>
              <Field label="Teaching Subject Area">
                <input className={inputClass} value={form.teaching_subject_area} onChange={(e) => set("teaching_subject_area", e.target.value)} />
              </Field>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <p className="text-sm text-slate-600">
                Upload clear copies of your documents. PDF, JPG or PNG. Passport photo must be an image.
              </p>
              {[
                { key: "passport_photo", label: "Passport Photograph", accept: "image/*" },
                { key: "degree_certificate", label: "Degree / HND Certificate", accept: ".pdf,image/*" },
                { key: "transcript", label: "Academic Transcript", accept: ".pdf,image/*" },
                { key: "lga_identification", label: "LGA Identification", accept: ".pdf,image/*" },
              ].map((doc) => (
                <div key={doc.key} className="border border-slate-200 rounded-lg p-4">
                  <label className={labelClass}>{doc.label}</label>
                  <div className="flex items-center gap-3">
                    <Upload className="h-4 w-4 text-slate-400" />
                    <input
                      type="file"
                      accept={doc.accept}
                      onChange={(e) =>
                        setFiles((prev) => ({ ...prev, [doc.key]: e.target.files?.[0] ?? null }))
                      }
                      className="text-sm text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-asceta-blue file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
                    />
                  </div>
                  {files[doc.key] && (
                    <p className="mt-2 text-xs text-green-700">Selected: {files[doc.key]?.name}</p>
                  )}
                </div>
              ))}
            </div>
          )}

          {step === 5 && (
            <div className="space-y-5">
              <ReviewBlock title="Personal Details">
                <ReviewRow label="Name" value={`${form.surname} ${form.first_name} ${form.other_names}`.trim()} />
                <ReviewRow label="Sex" value={form.sex} />
                <ReviewRow label="Date of Birth" value={form.date_of_birth} />
                <ReviewRow label="Phone" value={form.phone_number} />
                <ReviewRow label="Email" value={form.email} />
                <ReviewRow label="State / LGA" value={`${form.state_of_origin} / ${form.local_government_area}`} />
                <ReviewRow label="Address" value={form.contact_address} />
              </ReviewBlock>
              <ReviewBlock title="Entry Qualification">
                <ReviewRow
                  label="Qualification"
                  value={
                    QUALIFICATIONS.find((q) => q.value === form.highest_qualification)?.label ??
                    form.highest_qualification
                  }
                />
                <ReviewRow label="Course of Study" value={form.course_of_study} />
                <ReviewRow label="Institution" value={form.institution_attended} />
                <ReviewRow label="Year of Graduation" value={form.year_of_graduation} />
              </ReviewBlock>
              <ReviewBlock title="Programme Preference">
                <ReviewRow
                  label="Category"
                  value={CATEGORIES.find((c) => c.value === form.applicant_category)?.label ?? form.applicant_category}
                />
                <ReviewRow
                  label="Study Mode"
                  value={STUDY_MODES.find((m) => m.value === form.study_mode)?.label ?? form.study_mode}
                />
                <ReviewRow label="Study Centre" value={form.study_centre || "-"} />
              </ReviewBlock>
              <ReviewBlock title="Documents">
                {Object.entries(files).map(([key, file]) => (
                  <ReviewRow key={key} label={key.replace(/_/g, " ")} value={file?.name ?? "Not uploaded"} />
                ))}
              </ReviewBlock>

              {submitError && (
                <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg p-3">
                  <AlertTriangle className="h-4 w-4 text-red-600 mt-0.5 shrink-0" />
                  <p className="text-sm text-red-700">{submitError}</p>
                </div>
              )}
            </div>
          )}

          <div className="mt-8 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={goBack}
              disabled={step === 1}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="h-4 w-4" /> Back
            </button>

            {step < STEPS.length ? (
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-asceta-blue hover:bg-asceta-dark-blue text-white text-sm font-semibold transition-colors"
              >
                Continue <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                disabled={submitting}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-asceta-gold hover:bg-asceta-gold-dark text-white text-sm font-semibold transition-colors disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit Application"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className={labelClass}>{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function ReviewBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden">
      <div className="bg-slate-50 px-4 py-2 border-b border-slate-200">
        <h3 className="text-sm font-bold text-slate-700">{title}</h3>
      </div>
      <div className="px-4 py-3 space-y-1.5">{children}</div>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 text-sm">
      <span className="text-slate-500 capitalize">{label}</span>
      <span className="text-slate-800 font-medium text-right break-words">{value || "-"}</span>
    </div>
  );
}
