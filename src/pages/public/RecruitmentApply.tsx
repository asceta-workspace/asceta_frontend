import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Check,
  CheckCircle2,
  FileText,
  Printer,
  ShieldCheck,
  Upload,
  AlertTriangle,
} from "lucide-react";
import api from "../../services/api";
import { saveLocalApplication } from "../../utils/recruitmentStore";
import {
  ACADEMIC_POSITIONS,
  NON_TEACHING_POSITIONS,
  ALL_RECRUITMENT_POSITIONS,
} from "../../data/recruitmentPositions";
import { NIGERIAN_STATES, NIGERIA_STATES_LGAS } from "../../data/nigeriaStatesLgas";

const HIGHEST_QUALIFICATIONS = [
  "Ph.D.",
  "Master's Degree",
  "Master's Degree in View / First Degree",
  "First Degree (B.Sc. / B.Ed. / B.A. / B.Eng. / B.Tech.)",
  "Higher National Diploma (HND)",
  "National Diploma (ND)",
  "Nigeria Certificate in Education (NCE)",
  "N.R.N. / N.R.M. Nursing Certificate",
  "Professional Accounting Intermediate (ICAN / ICMA)",
  "SSCE / NECO / GCE (O/Level)",
  "Trade Test Class III / City & Guilds Certificate",
  "JSS III Certificate",
  "First School Leaving Certificate (FSLC)",
];

const WIZARD_STEPS = [
  { step: 1, label: "Position", fullTitle: "Position & Specialization" },
  { step: 2, label: "Personal", fullTitle: "Personal & Contact Details" },
  { step: 3, label: "Qualifications", fullTitle: "Qualifications & Experience" },
  { step: 4, label: "Documents", fullTitle: "Upload Documents" },
  { step: 5, label: "Review", fullTitle: "Review & Submit" },
] as const;

interface SubmissionReceipt {
  referenceId: string;
  positionTitle: string;
  positionScale: string;
  specialization: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  submittedAt: string;
  savedLocallyOnly: boolean;
}

export default function RecruitmentApply() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialPositionId = searchParams.get("position") || ALL_RECRUITMENT_POSITIONS[0].id;

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [recruitmentOpen, setRecruitmentOpen] = useState<boolean | null>(null);
  const [closedMessage, setClosedMessage] = useState<string>("");

  useEffect(() => {
    let cancelled = false;

    api
      .get("/recruitment/status")
      .then(({ data }) => {
        if (cancelled) return;
        setRecruitmentOpen(Boolean(data?.open));
        setClosedMessage(data?.message || "");
      })
      .catch(() => {
        // If the status check fails, let the form through — the submit
        // endpoint enforces the same rule server-side.
        if (!cancelled) setRecruitmentOpen(true);
      });

    return () => {
      cancelled = true;
    };
  }, []);
  const [selectedPositionId, setSelectedPositionId] = useState<string>(() => {
    const exists = ALL_RECRUITMENT_POSITIONS.some((p) => p.id === initialPositionId);
    return exists ? initialPositionId : ALL_RECRUITMENT_POSITIONS[0].id;
  });

  const selectedPosition =
    ALL_RECRUITMENT_POSITIONS.find((p) => p.id === selectedPositionId) || ALL_RECRUITMENT_POSITIONS[0];

  // Step 1
  const [specialization, setSpecialization] = useState("");

  // Step 2
  const [surname, setSurname] = useState("");
  const [firstName, setFirstName] = useState("");
  const [otherNames, setOtherNames] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [gender, setGender] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");
  const [stateOfOrigin, setStateOfOrigin] = useState("");
  const [lga, setLga] = useState("");
  const [residentialAddress, setResidentialAddress] = useState("");

  // Step 3
  const [highestQualification, setHighestQualification] = useState("");
  const [institutionAttended, setInstitutionAttended] = useState("");
  const [graduationYear, setGraduationYear] = useState("");
  const [educationQualification, setEducationQualification] = useState("");
  const [nyscStatus, setNyscStatus] = useState("discharged");
  const [nyscCertificateNo, setNyscCertificateNo] = useState("");
  const [yearsOfExperience, setYearsOfExperience] = useState("");
  const [professionalBodyDetails, setProfessionalBodyDetails] = useState("");
  const [publicationsSummary, setPublicationsSummary] = useState("");

  // Step 4
  const [passportFile, setPassportFile] = useState<File | null>(null);
  const [passportPreview, setPassportPreview] = useState<string>("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [credentialsFile, setCredentialsFile] = useState<File | null>(null);

  // Step 5
  const [attestationAccepted, setAttestationAccepted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<SubmissionReceipt | null>(null);

  useEffect(() => {
    document.title = `Step ${currentStep}: ${selectedPosition.title} | ASCETA Recruitment 2026`;
  }, [currentStep, selectedPosition.title]);

  // Reset specialization when switching positions
  useEffect(() => {
    if (selectedPosition.category === "academic" && selectedPosition.specializations?.length) {
      setSpecialization(selectedPosition.specializations[0]);
    } else {
      setSpecialization("");
    }
  }, [selectedPosition]);

  const handlePositionChange = (newId: string) => {
    setSelectedPositionId(newId);
    setSearchParams({ position: newId });
  };

  const activeLgas = stateOfOrigin ? NIGERIA_STATES_LGAS[stateOfOrigin] || [] : [];

  const handleStateOfOriginChange = (selectedState: string) => {
    setStateOfOrigin(selectedState);
    setLga("");
  };

  const handlePassportChange = (file: File | null) => {
    setPassportFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPassportPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      setPassportPreview("");
    }
  };

  // Validate age as at 30th November 2026 (must not be above 50 years)
  const getAgeAsAtCutoff = (dobString: string): number | null => {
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
  };

  const ageAtCutoff = getAgeAsAtCutoff(dateOfBirth);
  const isOverAgeLimit = ageAtCutoff !== null && ageAtCutoff > 50;

  const validateFileSize = (file: File | null, maxMb = 5): boolean => {
    if (!file) return true;
    return file.size <= maxMb * 1024 * 1024;
  };

  const validateStep = (step: number): string | null => {
    if (step === 1) {
      if (selectedPosition.category === "academic" && selectedPosition.specializations?.length && !specialization) {
        return "Please select your applicable area of specialization.";
      }
      return null;
    }

    if (step === 2) {
      if (
        !surname.trim() ||
        !firstName.trim() ||
        !email.trim() ||
        !phoneNumber.trim() ||
        !dateOfBirth ||
        !gender ||
        !stateOfOrigin ||
        !lga.trim() ||
        !residentialAddress.trim()
      ) {
        return "Please complete all required personal, origin, and contact fields marked with *.";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return "Please enter a valid email address.";
      }
      if (isOverAgeLimit) {
        return "Per College recruitment guidelines, applicants must not be above 50 years of age as at 30th November 2026.";
      }
      return null;
    }

    if (step === 3) {
      if (!highestQualification || !institutionAttended.trim() || !graduationYear || yearsOfExperience === "") {
        return "Please complete all required qualification and cognate experience fields marked with *.";
      }
      return null;
    }

    if (step === 4) {
      if (!cvFile || !credentialsFile) {
        return "Please upload both your Curriculum Vitae (CV) and Academic/Supporting Credentials.";
      }
      if (!validateFileSize(passportFile) || !validateFileSize(cvFile) || !validateFileSize(credentialsFile)) {
        return "Each uploaded file must not exceed 5MB.";
      }
      return null;
    }

    return null;
  };

  const goToStep = (targetStep: number) => {
    setError("");
    setCurrentStep(targetStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNextStep = () => {
    const validationError = validateStep(currentStep);
    if (validationError) {
      setError(validationError);
      return;
    }
    goToStep(Math.min(5, currentStep + 1));
  };

  const handlePrevStep = () => {
    goToStep(Math.max(1, currentStep - 1));
  };

  const handleStepClick = (targetStep: number) => {
    // Allow freely jumping back to earlier steps, or validate sequentially if jumping forward
    if (targetStep < currentStep) {
      goToStep(targetStep);
      return;
    }
    if (targetStep === currentStep) return;

    for (let s = currentStep; s < targetStep; s++) {
      const err = validateStep(s);
      if (err) {
        setError(err);
        return;
      }
    }
    goToStep(targetStep);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    for (let s = 1; s <= 4; s++) {
      const err = validateStep(s);
      if (err) {
        setError(err);
        setCurrentStep(s);
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
    }

    if (!attestationAccepted) {
      setError("You must confirm the authenticity attestation before submitting your application.");
      return;
    }

    setSubmitting(true);

    const generatedRef = `ASC-REC-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    const applicantFullName = [surname.trim().toUpperCase(), firstName.trim(), otherNames.trim()]
      .filter(Boolean)
      .join(" ");

    const formData = new FormData();
    formData.append("positionId", selectedPosition.id);
    formData.append("positionTitle", selectedPosition.title);
    formData.append("salaryScale", selectedPosition.scale);
    formData.append("cadre", selectedPosition.category);
    formData.append("specialization", specialization);
    formData.append("surname", surname.trim());
    formData.append("firstName", firstName.trim());
    formData.append("otherNames", otherNames.trim());
    formData.append("email", email.trim());
    formData.append("phoneNumber", phoneNumber.trim());
    formData.append("dateOfBirth", dateOfBirth);
    formData.append("gender", gender);
    formData.append("maritalStatus", maritalStatus);
    formData.append("stateOfOrigin", stateOfOrigin);
    formData.append("lga", lga.trim());
    formData.append("residentialAddress", residentialAddress.trim());
    formData.append("highestQualification", highestQualification);
    formData.append("institutionAttended", institutionAttended.trim());
    formData.append("graduationYear", graduationYear);
    formData.append("educationQualification", educationQualification.trim());
    formData.append("nyscStatus", nyscStatus);
    formData.append("nyscCertificateNo", nyscCertificateNo.trim());
    formData.append("yearsOfExperience", yearsOfExperience);
    formData.append("professionalBodyDetails", professionalBodyDetails.trim());
    formData.append("publicationsSummary", publicationsSummary.trim());
    if (passportFile) formData.append("passportPhoto", passportFile);
    if (cvFile) formData.append("cvDocument", cvFile);
    if (credentialsFile) formData.append("credentialsDocument", credentialsFile);

    let savedLocallyOnly = false;
    let finalReferenceId = generatedRef;

    try {
      const response = await api.post("/recruitment/apply", formData);
      if (response.data?.referenceId) {
        finalReferenceId = response.data.referenceId;
      }
    } catch {
      savedLocallyOnly = true;
      await saveLocalApplication(
        {
          referenceId: finalReferenceId,
          positionId: selectedPosition.id,
          positionTitle: selectedPosition.title,
          salaryScale: selectedPosition.scale,
          cadre: selectedPosition.category,
          specialization,
          surname: surname.trim(),
          firstName: firstName.trim(),
          otherNames: otherNames.trim(),
          fullName: applicantFullName,
          email: email.trim(),
          phoneNumber: phoneNumber.trim(),
          dateOfBirth,
          gender,
          maritalStatus,
          stateOfOrigin,
          lga: lga.trim(),
          residentialAddress: residentialAddress.trim(),
          highestQualification,
          institutionAttended: institutionAttended.trim(),
          graduationYear,
          educationQualification: educationQualification.trim(),
          nyscStatus,
          nyscCertificateNo: nyscCertificateNo.trim(),
          yearsOfExperience,
          professionalBodyDetails: professionalBodyDetails.trim(),
          publicationsSummary: publicationsSummary.trim(),
          submittedAt: new Date().toISOString(),
        },
        {
          cvFile,
          credentialsFile,
          passportFile,
        }
      );
    } finally {
      setSubmitting(false);
    }

    setReceipt({
      referenceId: finalReferenceId,
      positionTitle: selectedPosition.title,
      positionScale: selectedPosition.scale,
      specialization,
      fullName: applicantFullName,
      email: email.trim(),
      phoneNumber: phoneNumber.trim(),
      submittedAt: new Date().toLocaleString(),
      savedLocallyOnly,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (recruitmentOpen === false) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] py-16 px-4">
        <div className="max-w-2xl mx-auto bg-white border border-slate-300 rounded shadow-sm overflow-hidden">
          <div className="bg-[#0B2545] text-white px-6 py-6 border-b-4 border-[#C29B38] text-center">
            <AlertTriangle className="w-10 h-10 text-[#C29B38] mx-auto mb-2" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#C29B38] block">
              Supplementary Staff Recruitment – 2026
            </span>
            <h1 className="text-2xl font-bold mt-1">Recruitment Closed</h1>
          </div>
          <div className="p-6 sm:p-8 text-center space-y-6">
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
              {closedMessage || "Applications for this recruitment cycle are currently closed."}
            </p>
            <Link
              to="/recruitment"
              className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#123a63] text-white px-6 py-3 rounded font-bold text-sm transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to recruitment
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (receipt) {
    return (
      <div className="min-h-screen bg-[#F8F9FA] py-12 px-4">
        <div className="max-w-3xl mx-auto bg-white border border-slate-300 rounded shadow-sm overflow-hidden">
          <div className="bg-[#0B2545] text-white px-6 py-6 border-b-4 border-[#C29B38] text-center">
            <CheckCircle2 className="w-10 h-10 text-[#C29B38] mx-auto mb-2" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#C29B38] block">
              Supplementary Staff Recruitment – 2026
            </span>
            <h1 className="text-2xl font-bold mt-1">Application Confirmation Slip</h1>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="bg-[#F8F9FA] border border-slate-200 rounded p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[11px] uppercase tracking-wider font-bold text-slate-500 block">
                  Application Reference Number
                </span>
                <span className="text-lg font-mono font-bold text-[#0B2545]">{receipt.referenceId}</span>
              </div>
              <span className="inline-block px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded uppercase tracking-wider">
                {receipt.savedLocallyOnly ? "Recorded (Local Portal Draft)" : "Submitted Successfully"}
              </span>
            </div>

            {receipt.savedLocallyOnly && (
              <div className="p-3.5 bg-amber-50 border-l-4 border-[#C29B38] text-xs text-slate-700 leading-relaxed">
                <strong>Notice:</strong> Your application summary has been recorded on this device while the central
                recruitment API endpoint is offline/pending activation. Keep your Reference ID and uploaded credentials
                ready for online portal synchronization or verification by the Office of the Registrar.
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-y border-slate-200 py-5">
              <div>
                <span className="text-xs text-slate-500 uppercase font-semibold block">Applicant Name</span>
                <span className="font-bold text-[#0B2545]">{receipt.fullName}</span>
              </div>
              <div>
                <span className="text-xs text-slate-500 uppercase font-semibold block">Position Applied For</span>
                <span className="font-bold text-[#0B2545]">
                  {receipt.positionTitle} ({receipt.positionScale})
                </span>
              </div>
              {receipt.specialization && (
                <div>
                  <span className="text-xs text-slate-500 uppercase font-semibold block">Specialization</span>
                  <span className="font-semibold text-slate-800">{receipt.specialization}</span>
                </div>
              )}
              <div>
                <span className="text-xs text-slate-500 uppercase font-semibold block">Email & Phone</span>
                <span className="font-medium text-slate-800">
                  {receipt.email} • {receipt.phoneNumber}
                </span>
              </div>
              <div>
                <span className="text-xs text-slate-500 uppercase font-semibold block">Submission Timestamp</span>
                <span className="font-medium text-slate-800">{receipt.submittedAt}</span>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
              <p className="font-bold text-[#0B2545] uppercase tracking-wider">Next Steps (Selection Procedure):</p>
              <p>1. All applicants will be required to take an online assessment test as part of the recruitment process.</p>
              <p>2. Only candidates who successfully pass the assessment test will be shortlisted and invited for an oral interview.</p>
              <p>3. All submitted documents remain subject to verification by the College.</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 no-print">
              <Link
                to="/recruitment"
                className="inline-flex items-center gap-2 border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold px-4 py-2.5 rounded text-xs uppercase tracking-wider transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Recruitment Notice</span>
              </Link>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 bg-[#0B2545] hover:bg-[#133763] text-white font-bold px-5 py-2.5 rounded text-xs uppercase tracking-wider transition-colors"
              >
                <Printer className="w-3.5 h-3.5 text-[#C29B38]" />
                <span>Print Confirmation Slip</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const activeStepMeta = WIZARD_STEPS.find((s) => s.step === currentStep) || WIZARD_STEPS[0];

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-800 pb-16">
      {/* Top Banner */}
      <section className="bg-[#0B2545] text-white border-b-4 border-[#C29B38]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl py-10">
          <Link
            to="/recruitment"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white mb-4 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Recruitment Vacancies</span>
          </Link>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-[#C29B38] text-xs font-bold uppercase tracking-wider mb-1">
                <Briefcase className="w-3.5 h-3.5" />
                <span>ASCETA Supplementary Recruitment Portal</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Online Staff Application Form
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Abia State College of Education (Technical), Arochukwu • Deadline: 18th December, 2026
              </p>
            </div>

            <div className="bg-[#071B33] border border-[#1E3A63] px-4 py-3 rounded text-xs">
              <span className="text-slate-400 uppercase block text-[10px] font-bold">Applying For</span>
              <span className="font-bold text-white text-sm block">{selectedPosition.title}</span>
              <span className="text-[#C29B38] font-semibold">{selectedPosition.scale}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Step Progress Header */}
      <div className="bg-white border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl py-4">
          <div className="flex items-center justify-between md:hidden mb-2">
            <span className="text-xs font-bold text-[#0B2545] uppercase tracking-wider">
              Step {currentStep} of {WIZARD_STEPS.length}
            </span>
            <span className="text-xs font-semibold text-slate-600">{activeStepMeta.fullTitle}</span>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {WIZARD_STEPS.map((item) => {
              const isCompleted = item.step < currentStep;
              const isCurrent = item.step === currentStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => handleStepClick(item.step)}
                  className={`flex flex-col sm:flex-row items-center gap-2 p-2.5 rounded border text-left transition-colors ${
                    isCurrent
                      ? "bg-[#0B2545] border-[#0B2545] text-white"
                      : isCompleted
                      ? "bg-[#F8F9FA] border-[#C29B38] text-[#0B2545] hover:bg-amber-50/40"
                      : "bg-slate-50 border-slate-200 text-slate-400 hover:border-slate-300"
                  }`}
                >
                  <span
                    className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center flex-shrink-0 ${
                      isCurrent
                        ? "bg-[#C29B38] text-[#0B2545]"
                        : isCompleted
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {isCompleted ? <Check className="w-3.5 h-3.5" /> : item.step}
                  </span>
                  <div className="hidden md:block overflow-hidden">
                    <span className="text-[10px] uppercase tracking-wider opacity-75 block leading-none mb-0.5">
                      Step {item.step}
                    </span>
                    <span className="text-xs font-bold truncate block">{item.label}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Multi-Step Form Column */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-8 bg-white border border-slate-200 rounded shadow-sm p-6 sm:p-8 space-y-6"
          >
            {/* Step Page Header */}
            <div className="border-l-4 border-[#0B2545] pl-3 pb-2 border-b border-slate-100">
              <span className="text-[11px] font-bold text-[#C29B38] uppercase tracking-wider block">
                Step {currentStep} of {WIZARD_STEPS.length}
              </span>
              <h2 className="text-xl font-bold text-[#0B2545]">{activeStepMeta.fullTitle}</h2>
            </div>

            {/* STEP 1 PAGE: Position & Specialization */}
            {currentStep === 1 && (
              <div className="space-y-5">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Confirm the vacant position you are applying for and choose your applicable specialization or trade area.
                </p>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Position Applied For *
                  </label>
                  <select
                    value={selectedPositionId}
                    onChange={(e) => handlePositionChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#0B2545]"
                  >
                    <optgroup label="Section A: Academic Staff Positions (CONPCASS)">
                      {ACADEMIC_POSITIONS.map((pos) => (
                        <option key={pos.id} value={pos.id}>
                          {pos.title} ({pos.scale})
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label="Section B: Non-Teaching Staff Positions (CONTEDISS)">
                      {NON_TEACHING_POSITIONS.map((pos) => (
                        <option key={pos.id} value={pos.id}>
                          {pos.title} ({pos.scale})
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                {selectedPosition.category === "academic" && selectedPosition.specializations ? (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Applicable Specialization *
                    </label>
                    <select
                      value={specialization}
                      onChange={(e) => setSpecialization(e.target.value)}
                      required
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    >
                      {selectedPosition.specializations.map((spec) => (
                        <option key={spec} value={spec}>
                          {spec}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Discipline / Trade Area (Optional)
                    </label>
                    <input
                      type="text"
                      value={specialization}
                      onChange={(e) => setSpecialization(e.target.value)}
                      placeholder="e.g., Library Science, Accountancy, Architecture, Carpentry..."
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>
                )}

                <div className="bg-[#F8F9FA] border border-slate-200 rounded p-4 text-xs text-slate-700 space-y-1.5">
                  <span className="font-bold text-[#0B2545] uppercase tracking-wider block">
                    Eligibility Check Before Proceeding
                  </span>
                  <p>• Applicant must not be above 50 years of age as at 30th November 2026.</p>
                  <p>• Must possess NYSC discharge/exemption certificate, where applicable.</p>
                </div>
              </div>
            )}

            {/* STEP 2 PAGE: Personal & Contact Details */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Surname *
                    </label>
                    <input
                      type="text"
                      value={surname}
                      onChange={(e) => setSurname(e.target.value)}
                      placeholder="Surname"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      First Name *
                    </label>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First Name"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Other Names
                    </label>
                    <input
                      type="text"
                      value={otherNames}
                      onChange={(e) => setOtherNames(e.target.value)}
                      placeholder="Middle Name"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="applicant@example.com"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="080XXXXXXXX"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Date of Birth *
                    </label>
                    <input
                      type="date"
                      value={dateOfBirth}
                      onChange={(e) => setDateOfBirth(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    />
                    {isOverAgeLimit && (
                      <p className="text-[11px] text-rose-600 font-semibold mt-1">
                        Exceeds maximum age (50 yrs as at 30 Nov 2026).
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Gender *
                    </label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    >
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Marital Status
                    </label>
                    <select
                      value={maritalStatus}
                      onChange={(e) => setMaritalStatus(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    >
                      <option value="">Select</option>
                      <option value="Single">Single</option>
                      <option value="Married">Married</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      State of Origin *
                    </label>
                    <select
                      value={stateOfOrigin}
                      onChange={(e) => handleStateOfOriginChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    >
                      <option value="">Select State</option>
                      {NIGERIAN_STATES.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Local Government Area *
                    </label>
                    <select
                      value={lga}
                      onChange={(e) => setLga(e.target.value)}
                      disabled={!stateOfOrigin}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <option value="">
                        {stateOfOrigin ? `Select ${stateOfOrigin} L.G.A.` : "Select State of Origin first"}
                      </option>
                      {activeLgas.map((lgaName) => (
                        <option key={lgaName} value={lgaName}>
                          {lgaName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Residential Contact Address *
                  </label>
                  <input
                    type="text"
                    value={residentialAddress}
                    onChange={(e) => setResidentialAddress(e.target.value)}
                    placeholder="Full residential address"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                  />
                </div>
              </div>
            )}

            {/* STEP 3 PAGE: Qualifications, NYSC & Experience */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Highest Qualification Obtained *
                    </label>
                    <select
                      value={highestQualification}
                      onChange={(e) => setHighestQualification(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    >
                      <option value="">Select Highest Qualification</option>
                      {HIGHEST_QUALIFICATIONS.map((q) => (
                        <option key={q} value={q}>
                          {q}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Institution / Trade Body Attended *
                    </label>
                    <input
                      type="text"
                      value={institutionAttended}
                      onChange={(e) => setInstitutionAttended(e.target.value)}
                      placeholder="University / Polytechnic / College / School"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Year of Qualification *
                    </label>
                    <input
                      type="number"
                      min={1975}
                      max={2026}
                      value={graduationYear}
                      onChange={(e) => setGraduationYear(e.target.value)}
                      placeholder="e.g. 2018"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Years of Cognate Experience *
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={45}
                      value={yearsOfExperience}
                      onChange={(e) => setYearsOfExperience(e.target.value)}
                      placeholder="e.g. 4"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      NYSC Status *
                    </label>
                    <select
                      value={nyscStatus}
                      onChange={(e) => setNyscStatus(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    >
                      <option value="discharged">NYSC Discharge Certificate</option>
                      <option value="exempted">NYSC Exemption Certificate</option>
                      <option value="not-applicable">Not Applicable (Junior / Trade Cadre)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      NYSC Certificate No.
                    </label>
                    <input
                      type="text"
                      disabled={nyscStatus === "not-applicable"}
                      value={nyscCertificateNo}
                      onChange={(e) => setNyscCertificateNo(e.target.value)}
                      placeholder={nyscStatus === "not-applicable" ? "N/A" : "Certificate Number"}
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545] disabled:opacity-50"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Education / Teaching Certification (Added Advantage)
                    </label>
                    <input
                      type="text"
                      value={educationQualification}
                      onChange={(e) => setEducationQualification(e.target.value)}
                      placeholder="e.g., NCE, PGDE, TRCN Registration"
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Professional Body / License Details
                    </label>
                    <input
                      type="text"
                      value={professionalBodyDetails}
                      onChange={(e) => setProfessionalBodyDetails(e.target.value)}
                      placeholder="e.g., NMCN, COREN, NIA, ICAN, Driver License No."
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>
                </div>

                {selectedPosition.category === "academic" && (
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Journal Publications, Seminar Papers & Publication Points
                    </label>
                    <textarea
                      rows={3}
                      value={publicationsSummary}
                      onChange={(e) => setPublicationsSummary(e.target.value)}
                      placeholder="List your reputable/learned journal publications, conference/seminar papers, or research project supervision experience..."
                      className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded text-sm text-slate-800 focus:outline-none focus:border-[#0B2545]"
                    />
                  </div>
                )}
              </div>
            )}

            {/* STEP 4 PAGE: Document Uploads */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Upload clear, verifiable digital copies of your CV and relevant academic, professional, and NYSC
                  documents.
                </p>

                <div className="bg-[#F8F9FA] border border-slate-200 rounded p-4 space-y-2">
                  <label className="flex items-center gap-2 text-xs font-bold text-[#0B2545] uppercase tracking-wider">
                    <Upload className="w-3.5 h-3.5 text-[#C29B38]" />
                    <span>Curriculum Vitae (CV) *</span>
                  </label>
                  <p className="text-[11px] text-slate-500">PDF, DOC, or DOCX (Max 5MB)</p>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setCvFile(e.target.files?.[0] || null)}
                    className="w-full text-xs text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-[#0B2545] file:text-white hover:file:bg-[#133763] cursor-pointer"
                  />
                  {cvFile && (
                    <p className="text-xs font-semibold text-emerald-700">Selected: {cvFile.name}</p>
                  )}
                </div>

                <div className="bg-[#F8F9FA] border border-slate-200 rounded p-4 space-y-2">
                  <label className="flex items-center gap-2 text-xs font-bold text-[#0B2545] uppercase tracking-wider">
                    <FileText className="w-3.5 h-3.5 text-[#C29B38]" />
                    <span>Academic, Professional & NYSC Credentials (Combined File) *</span>
                  </label>
                  <p className="text-[11px] text-slate-500">
                    Upload combined PDF or clear scan of relevant certificates & licenses (PDF, JPG, PNG — Max 5MB)
                  </p>
                  <input
                    type="file"
                    accept=".pdf,image/*"
                    onChange={(e) => setCredentialsFile(e.target.files?.[0] || null)}
                    className="w-full text-xs text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-[#0B2545] file:text-white hover:file:bg-[#133763] cursor-pointer"
                  />
                  {credentialsFile && (
                    <p className="text-xs font-semibold text-emerald-700">Selected: {credentialsFile.name}</p>
                  )}
                </div>

                <div className="bg-[#F8F9FA] border border-slate-200 rounded p-4 space-y-2">
                  <label className="flex items-center gap-2 text-xs font-bold text-[#0B2545] uppercase tracking-wider">
                    <Upload className="w-3.5 h-3.5 text-[#C29B38]" />
                    <span>Passport Photograph (Optional)</span>
                  </label>
                  <p className="text-[11px] text-slate-500">JPG or PNG (Max 5MB)</p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handlePassportChange(e.target.files?.[0] || null)}
                    className="w-full text-xs text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-bold file:bg-slate-700 file:text-white hover:file:bg-slate-800 cursor-pointer"
                  />
                  {passportPreview && (
                    <div className="pt-2">
                      <img
                        src={passportPreview}
                        alt="Passport preview"
                        className="h-24 w-24 object-cover rounded border border-slate-300"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* STEP 5 PAGE: Review, Attestation & Submit */}
            {currentStep === 5 && (
              <div className="space-y-5">
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Review your application details carefully before final submission. Click <strong>Edit</strong> on any
                  section if you need to make changes.
                </p>

                {/* Review Summary Blocks */}
                <div className="space-y-4">
                  <div className="border border-slate-200 rounded p-4 bg-[#F8F9FA]">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2.5">
                      <span className="text-xs font-bold text-[#0B2545] uppercase tracking-wider">
                        1. Position Applied For
                      </span>
                      <button
                        type="button"
                        onClick={() => goToStep(1)}
                        className="text-xs font-bold text-[#0B2545] hover:underline"
                      >
                        Edit
                      </button>
                    </div>
                    <p className="text-sm font-bold text-slate-800">
                      {selectedPosition.title} ({selectedPosition.scale})
                    </p>
                    {specialization && (
                      <p className="text-xs text-slate-600 mt-0.5">Specialization: {specialization}</p>
                    )}
                  </div>

                  <div className="border border-slate-200 rounded p-4 bg-[#F8F9FA]">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2.5">
                      <span className="text-xs font-bold text-[#0B2545] uppercase tracking-wider">
                        2. Personal & Contact Details
                      </span>
                      <button
                        type="button"
                        onClick={() => goToStep(2)}
                        className="text-xs font-bold text-[#0B2545] hover:underline"
                      >
                        Edit
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                      <p>
                        <strong>Name:</strong> {surname.toUpperCase()} {firstName} {otherNames}
                      </p>
                      <p>
                        <strong>Email:</strong> {email}
                      </p>
                      <p>
                        <strong>Phone:</strong> {phoneNumber}
                      </p>
                      <p>
                        <strong>Date of Birth:</strong> {dateOfBirth}
                      </p>
                      <p>
                        <strong>Origin:</strong> {lga}, {stateOfOrigin}
                      </p>
                      <p>
                        <strong>Gender:</strong> {gender}
                      </p>
                    </div>
                  </div>

                  <div className="border border-slate-200 rounded p-4 bg-[#F8F9FA]">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2.5">
                      <span className="text-xs font-bold text-[#0B2545] uppercase tracking-wider">
                        3. Qualifications & Experience
                      </span>
                      <button
                        type="button"
                        onClick={() => goToStep(3)}
                        className="text-xs font-bold text-[#0B2545] hover:underline"
                      >
                        Edit
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                      <p>
                        <strong>Qualification:</strong> {highestQualification} ({graduationYear})
                      </p>
                      <p>
                        <strong>Institution:</strong> {institutionAttended}
                      </p>
                      <p>
                        <strong>Experience:</strong> {yearsOfExperience} year(s)
                      </p>
                      <p>
                        <strong>NYSC Status:</strong> {nyscStatus}
                        {nyscCertificateNo ? ` (${nyscCertificateNo})` : ""}
                      </p>
                    </div>
                  </div>

                  <div className="border border-slate-200 rounded p-4 bg-[#F8F9FA]">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-2.5">
                      <span className="text-xs font-bold text-[#0B2545] uppercase tracking-wider">
                        4. Uploaded Documents
                      </span>
                      <button
                        type="button"
                        onClick={() => goToStep(4)}
                        className="text-xs font-bold text-[#0B2545] hover:underline"
                      >
                        Edit
                      </button>
                    </div>
                    <ul className="text-xs text-slate-700 space-y-1">
                      <li>• <strong>CV:</strong> {cvFile?.name}</li>
                      <li>• <strong>Credentials:</strong> {credentialsFile?.name}</li>
                      {passportFile && <li>• <strong>Passport:</strong> {passportFile.name}</li>}
                    </ul>
                  </div>
                </div>

                {/* Attestation */}
                <label className="flex items-start gap-3 p-4 bg-amber-50/60 border border-[#C29B38] rounded cursor-pointer text-xs text-slate-800 leading-relaxed">
                  <input
                    type="checkbox"
                    checked={attestationAccepted}
                    onChange={(e) => setAttestationAccepted(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#0B2545]"
                  />
                  <span>
                    I solemnly attest that all information and supporting documents submitted in this application are{" "}
                    <strong className="text-[#0B2545]">authentic and verifiable</strong>. I understand that all candidates
                    are required to take an online assessment test before shortlisting for an oral interview, and that
                    any falsification will result in automatic disqualification.
                  </span>
                </label>
              </div>
            )}

            {/* Inline Error Banner */}
            {error && (
              <div className="p-3.5 bg-rose-50 border-l-4 border-rose-600 text-rose-800 text-xs font-semibold flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            {/* Wizard Step Navigation Footer */}
            <div className="pt-5 border-t border-slate-200 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
              {currentStep === 1 ? (
                <Link
                  to="/recruitment"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 border border-slate-300 rounded text-xs font-bold uppercase tracking-wider text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Back to Vacancies</span>
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handlePrevStep}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 border border-slate-300 rounded text-xs font-bold uppercase tracking-wider text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous (Step {currentStep - 1})</span>
                </button>
              )}

              {currentStep < 5 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#0B2545] hover:bg-[#133763] text-white font-bold px-7 py-3 rounded text-xs uppercase tracking-wider transition-colors"
                >
                  <span>Next: Step {currentStep + 1}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C29B38]" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={submitting || isOverAgeLimit}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#C29B38] hover:bg-[#A9842C] text-[#0B2545] font-bold px-8 py-3 rounded text-xs uppercase tracking-wider transition-colors disabled:opacity-50"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{submitting ? "Submitting Application..." : "Submit Recruitment Application"}</span>
                </button>
              )}
            </div>
          </form>

          {/* Right Sidebar: Selected Role Criteria */}
          <aside className="lg:col-span-4 space-y-5">
            <div className="bg-white border border-slate-200 rounded shadow-sm p-5 space-y-4">
              <div className="border-b border-slate-200 pb-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#C29B38] block">
                  Selected Role Summary
                </span>
                <h3 className="text-lg font-bold text-[#0B2545]">{selectedPosition.title}</h3>
                <span className="inline-block mt-1 px-2.5 py-0.5 bg-[#0B2545] text-[#C29B38] text-[11px] font-bold rounded uppercase">
                  {selectedPosition.scale}
                </span>
              </div>

              {selectedPosition.category === "academic" && selectedPosition.specializations && (
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                    Specializations
                  </span>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {selectedPosition.specializations.map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C29B38] mt-1.5 flex-shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block mb-1.5">
                  Advertised Requirements
                </span>
                <ul className="space-y-2 text-xs text-slate-700 leading-relaxed">
                  {selectedPosition.requirements.map((r, i) => (
                    <li key={i}>{r}</li>
                  ))}
                  {selectedPosition.category === "non-teaching" && selectedPosition.subList && (
                    <ul className="pl-3 space-y-1 text-slate-600 list-disc">
                      {selectedPosition.subList.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {selectedPosition.category === "non-teaching" &&
                    selectedPosition.footnote &&
                    selectedPosition.footnote.split(" | ").map((line, i) => <li key={`fn-${i}`}>{line}</li>)}
                </ul>
              </div>
            </div>

            <div className="bg-[#0B2545] text-white border border-[#1E3A63] rounded p-5 space-y-2 text-xs">
              <span className="font-bold uppercase tracking-wider text-[#C29B38] block">
                Important Reminders
              </span>
              <p className="text-slate-200 leading-relaxed">
                • Applicant must not be above 50 years of age as at 30th November 2026.
              </p>
              <p className="text-slate-200 leading-relaxed">
                • Registration closes on <strong>18th December, 2026</strong>.
              </p>
              <p className="text-slate-200 leading-relaxed">
                • All applicants will be required to take an online assessment test prior to shortlisting.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
