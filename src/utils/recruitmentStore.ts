import api from "../services/api";

export type ApplicationStatus =
  | "pending"
  | "shortlisted"
  | "interview"
  | "approved"
  | "rejected";

export interface StoredDocumentMeta {
  name: string;
  type: string;
  size: number;
  dbKey?: string;
  url?: string;
}

export interface RecruitmentApplicationRecord {
  referenceId: string;
  positionId: string;
  positionTitle: string;
  salaryScale: string;
  cadre: "academic" | "non-teaching";
  specialization: string;
  surname: string;
  firstName: string;
  otherNames: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: string;
  maritalStatus: string;
  stateOfOrigin: string;
  lga: string;
  residentialAddress: string;
  highestQualification: string;
  institutionAttended: string;
  graduationYear: string;
  educationQualification: string;
  nyscStatus: string;
  nyscCertificateNo: string;
  yearsOfExperience: string;
  professionalBodyDetails: string;
  publicationsSummary: string;
  cvDocument?: StoredDocumentMeta;
  credentialsDocument?: StoredDocumentMeta;
  passportPhoto?: StoredDocumentMeta;
  status: ApplicationStatus;
  reviewerNotes: string;
  reviewedAt?: string;
  submittedAt: string;
  source?: "server" | "local";
}

const STORAGE_KEY = "asceta_recruitment_applications";
const DB_NAME = "asceta_recruitment_db";
const DB_STORE = "documents";
const DB_VERSION = 1;

function openRecruitmentDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("IndexedDB not supported"));
      return;
    }
    const req = window.indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(DB_STORE)) {
        db.createObjectStore(DB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error("Failed to open IndexedDB"));
  });
}

export async function saveDocumentBlob(key: string, file: File): Promise<void> {
  const db = await openRecruitmentDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(DB_STORE, "readwrite");
    const store = tx.objectStore(DB_STORE);
    store.put(file, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error("Failed to save document"));
  });
  db.close();
}

export async function getDocumentBlob(key: string): Promise<Blob | null> {
  try {
    const db = await openRecruitmentDb();
    const result = await new Promise<Blob | null>((resolve, reject) => {
      const tx = db.transaction(DB_STORE, "readonly");
      const store = tx.objectStore(DB_STORE);
      const req = store.get(key);
      req.onsuccess = () => resolve((req.result as Blob) || null);
      req.onerror = () => reject(req.error);
    });
    db.close();
    return result;
  } catch {
    return null;
  }
}

export async function deleteDocumentBlob(key: string): Promise<void> {
  try {
    const db = await openRecruitmentDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(DB_STORE, "readwrite");
      tx.objectStore(DB_STORE).delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
    db.close();
  } catch {
    // Ignore cleanup errors
  }
}

export function getLocalApplications(): RecruitmentApplicationRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => ({
      ...item,
      status: item.status || "pending",
      reviewerNotes: item.reviewerNotes || "",
      source: item.source || "local",
    }));
  } catch {
    return [];
  }
}

export async function saveLocalApplication(
  record: Omit<RecruitmentApplicationRecord, "cvDocument" | "credentialsDocument" | "passportPhoto" | "status" | "reviewerNotes" | "source">,
  files: {
    cvFile: File | null;
    credentialsFile: File | null;
    passportFile: File | null;
  }
): Promise<RecruitmentApplicationRecord> {
  let cvDocument: StoredDocumentMeta | undefined;
  let credentialsDocument: StoredDocumentMeta | undefined;
  let passportPhoto: StoredDocumentMeta | undefined;

  if (files.cvFile) {
    const dbKey = `${record.referenceId}__cv`;
    try {
      await saveDocumentBlob(dbKey, files.cvFile);
    } catch {
      // Fallback: metadata still recorded
    }
    cvDocument = {
      name: files.cvFile.name,
      type: files.cvFile.type || "application/pdf",
      size: files.cvFile.size,
      dbKey,
    };
  }

  if (files.credentialsFile) {
    const dbKey = `${record.referenceId}__credentials`;
    try {
      await saveDocumentBlob(dbKey, files.credentialsFile);
    } catch {
      // Fallback
    }
    credentialsDocument = {
      name: files.credentialsFile.name,
      type: files.credentialsFile.type || "application/pdf",
      size: files.credentialsFile.size,
      dbKey,
    };
  }

  if (files.passportFile) {
    const dbKey = `${record.referenceId}__passport`;
    try {
      await saveDocumentBlob(dbKey, files.passportFile);
    } catch {
      // Fallback
    }
    passportPhoto = {
      name: files.passportFile.name,
      type: files.passportFile.type || "image/jpeg",
      size: files.passportFile.size,
      dbKey,
    };
  }

  const fullRecord: RecruitmentApplicationRecord = {
    ...record,
    cvDocument,
    credentialsDocument,
    passportPhoto,
    status: "pending",
    reviewerNotes: "",
    source: "local",
  };

  const existing = getLocalApplications().filter((r) => r.referenceId !== fullRecord.referenceId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify([fullRecord, ...existing]));
  return fullRecord;
}

export async function fetchAllApplications(): Promise<RecruitmentApplicationRecord[]> {
  const localApps = getLocalApplications();

  try {
    const res = await api.get("/recruitment/applications");
    const serverList: any[] = Array.isArray(res.data)
      ? res.data
      : Array.isArray(res.data?.applications)
      ? res.data.applications
      : [];

    const normalizedServer: RecruitmentApplicationRecord[] = serverList.map((item) => ({
      referenceId: item.referenceId || item.reference_id || String(item.id),
      positionId: item.positionId || item.position_id || "",
      positionTitle: item.positionTitle || item.position_title || "",
      salaryScale: item.salaryScale || item.salary_scale || "",
      cadre: item.cadre || "academic",
      specialization: item.specialization || "",
      surname: item.surname || "",
      firstName: item.firstName || item.first_name || "",
      otherNames: item.otherNames || item.other_names || "",
      fullName: item.fullName || item.full_name || `${item.surname || ""} ${item.firstName || ""}`.trim(),
      email: item.email || "",
      phoneNumber: item.phoneNumber || item.phone_number || "",
      dateOfBirth: item.dateOfBirth || item.date_of_birth || "",
      gender: item.gender || "",
      maritalStatus: item.maritalStatus || item.marital_status || "",
      stateOfOrigin: item.stateOfOrigin || item.state_of_origin || "",
      lga: item.lga || "",
      residentialAddress: item.residentialAddress || item.residential_address || "",
      highestQualification: item.highestQualification || item.highest_qualification || "",
      institutionAttended: item.institutionAttended || item.institution_attended || "",
      graduationYear: String(item.graduationYear || item.graduation_year || ""),
      educationQualification: item.educationQualification || item.education_qualification || "",
      nyscStatus: item.nyscStatus || item.nysc_status || "",
      nyscCertificateNo: item.nyscCertificateNo || item.nysc_certificate_no || "",
      yearsOfExperience: String(item.yearsOfExperience ?? item.years_of_experience ?? ""),
      professionalBodyDetails: item.professionalBodyDetails || item.professional_body_details || "",
      publicationsSummary: item.publicationsSummary || item.publications_summary || "",
      cvDocument: item.cvDocument || (item.cv_url ? { name: item.cv_name || "CV.pdf", type: "application/pdf", size: 0, url: item.cv_url } : undefined),
      credentialsDocument:
        item.credentialsDocument ||
        (item.credentials_url ? { name: item.credentials_name || "Credentials.pdf", type: "application/pdf", size: 0, url: item.credentials_url } : undefined),
      passportPhoto:
        item.passportPhoto ||
        (item.passport_url ? { name: item.passport_name || "Passport.jpg", type: "image/jpeg", size: 0, url: item.passport_url } : undefined),
      status: (item.status as ApplicationStatus) || "pending",
      reviewerNotes: item.reviewerNotes || item.reviewer_notes || "",
      reviewedAt: item.reviewedAt || item.reviewed_at,
      submittedAt: item.submittedAt || item.created_at || new Date().toISOString(),
      source: "server",
    }));

    const serverIds = new Set(normalizedServer.map((a) => a.referenceId));
    const merged = [...normalizedServer, ...localApps.filter((a) => !serverIds.has(a.referenceId))];
    return merged.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
  } catch {
    return localApps.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime());
  }
}

export async function updateApplicationReview(
  referenceId: string,
  status: ApplicationStatus,
  reviewerNotes: string
): Promise<RecruitmentApplicationRecord[]> {
  const reviewedAt = new Date().toISOString();
  try {
    await api.patch(`/recruitment/applications/${encodeURIComponent(referenceId)}`, {
      status,
      reviewerNotes,
      reviewedAt,
    });
  } catch {
    // Offline fallback updates localStorage
  }

  const existing = getLocalApplications();
  const updated = existing.map((app) =>
    app.referenceId === referenceId
      ? { ...app, status, reviewerNotes, reviewedAt }
      : app
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return fetchAllApplications();
}

export async function deleteRecruitmentApplication(referenceId: string): Promise<RecruitmentApplicationRecord[]> {
  try {
    await api.delete(`/recruitment/applications/${encodeURIComponent(referenceId)}`);
  } catch {
    // Offline fallback updates localStorage
  }

  const existing = getLocalApplications();
  const target = existing.find((a) => a.referenceId === referenceId);
  if (target?.cvDocument?.dbKey) await deleteDocumentBlob(target.cvDocument.dbKey);
  if (target?.credentialsDocument?.dbKey) await deleteDocumentBlob(target.credentialsDocument.dbKey);
  if (target?.passportPhoto?.dbKey) await deleteDocumentBlob(target.passportPhoto.dbKey);

  const filtered = existing.filter((a) => a.referenceId !== referenceId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  return fetchAllApplications();
}

export async function resolveDocumentDownloadUrl(doc: StoredDocumentMeta): Promise<string | null> {
  if (doc.dbKey) {
    const blob = await getDocumentBlob(doc.dbKey);
    if (blob) {
      return URL.createObjectURL(blob);
    }
  }
  if (doc.url) {
    const backendBase = import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:8000";
    if (doc.url.startsWith("http://") || doc.url.startsWith("https://") || doc.url.startsWith("blob:") || doc.url.startsWith("data:")) {
      return doc.url;
    }
    return `${backendBase}${doc.url.startsWith("/") ? "" : "/"}${doc.url}`;
  }
  return null;
}
