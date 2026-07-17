import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';
import NewsCard from '../../components/NewsCard';

interface News {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  publishDate?: string;
  category?: string;
}

interface Course {
  code: string;
  title: string;
  units: number;
  category: 'core' | 'elective' | 'general';
}

interface TranscriptRecord {
  code: string;
  title: string;
  units: number;
  grade: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  gradePoint: number;
  semester: string;
  level: string;
}

interface FeeItem {
  id: string;
  name: string;
  amount: number;
  category: string;
  description: string;
}

interface BookResource {
  id: string;
  title: string;
  author: string;
  category: string;
  year: string;
  fileSize: string;
}

// 1. Static list of NCE Courses
const staticCourses: Record<string, Course[]> = {
  "Computer Education_100 Level": [
    { code: "CSC 111", title: "Introduction to Computer Science", units: 2, category: "core" },
    { code: "CSC 112", title: "Computer Operations & Packages", units: 2, category: "core" },
    { code: "MAT 111", title: "College Algebra", units: 2, category: "core" },
    { code: "GST 111", title: "Communication in English I", units: 2, category: "general" },
    { code: "GSE 111", title: "General Science I", units: 2, category: "general" },
    { code: "EDU 111", title: "Introduction to Teacher Education", units: 2, category: "core" },
    { code: "EDU 112", title: "Educational Technology", units: 2, category: "core" },
  ],
  "Computer Education_200 Level": [
    { code: "CSC 211", title: "Programming in QBasic", units: 3, category: "core" },
    { code: "CSC 212", title: "Data Structures & Algorithms", units: 2, category: "core" },
    { code: "MAT 211", title: "Calculus I", units: 2, category: "core" },
    { code: "GST 211", title: "Philosophy & Logic", units: 2, category: "general" },
    { code: "GSE 211", title: "Basic Electronics", units: 2, category: "core" },
    { code: "EDU 211", title: "Educational Psychology", units: 2, category: "core" },
    { code: "EDU 212", title: "Curriculum & Instruction", units: 2, category: "core" },
  ],
  "Computer Education_300 Level": [
    { code: "CSC 311", title: "Object Oriented Programming (Java)", units: 3, category: "core" },
    { code: "CSC 312", title: "Database Management Systems", units: 2, category: "core" },
    { code: "CSC 313", title: "System Analysis & Design", units: 2, category: "core" },
    { code: "GST 311", title: "Entrepreneurship Education", units: 2, category: "general" },
    { code: "EDU 311", title: "Test, Measurement & Evaluation", units: 2, category: "core" },
    { code: "EDU 312", title: "Special Education & Guidance", units: 2, category: "core" },
  ],
  "default_100 Level": [
    { code: "GST 111", title: "Communication in English I", units: 2, category: "general" },
    { code: "GST 112", title: "Use of Library & Study Skills", units: 1, category: "general" },
    { code: "GSE 111", title: "General Science I", units: 2, category: "general" },
    { code: "EDU 111", title: "Introduction to Teacher Education", units: 2, category: "core" },
    { code: "DEP 111", title: "Departmental Foundation Course I", units: 3, category: "core" },
    { code: "DEP 112", title: "Introduction to Subject Matter", units: 3, category: "core" },
    { code: "DEP 113", title: "Practical Methods", units: 2, category: "core" },
  ],
  "default_200 Level": [
    { code: "GST 211", title: "Philosophy & Logic", units: 2, category: "general" },
    { code: "GST 212", title: "Information Communication Tech", units: 2, category: "general" },
    { code: "EDU 211", title: "Educational Psychology", units: 2, category: "core" },
    { code: "EDU 212", title: "Curriculum Studies & Instruction", units: 2, category: "core" },
    { code: "DEP 211", title: "Intermediate Subject Studies", units: 3, category: "core" },
    { code: "DEP 212", title: "Subject Research Methods", units: 3, category: "core" },
  ],
  "default_300 Level": [
    { code: "GST 311", title: "Entrepreneurship Studies", units: 2, category: "general" },
    { code: "EDU 311", title: "Teaching Practice Orientation", units: 3, category: "core" },
    { code: "EDU 312", title: "Educational Administration & Planning", units: 2, category: "core" },
    { code: "DEP 311", title: "Advanced Subject Studies I", units: 3, category: "core" },
    { code: "DEP 312", title: "Subject Seminar & Presentation", units: 2, category: "core" },
    { code: "DEP 313", title: "Special Projects", units: 4, category: "core" },
  ],
  "default_400 Level": [
    { code: "GST 411", title: "Peace & Conflict Resolution", units: 2, category: "general" },
    { code: "EDU 411", title: "Advanced Pedagogy & Practicum", units: 3, category: "core" },
    { code: "DEP 411", title: "Specialized Subject Seminar", units: 3, category: "core" },
    { code: "DEP 412", title: "Vocational Elective", units: 3, category: "elective" },
  ],
  "default_500 Level": [
    { code: "GST 511", title: "Global Educational Issues", units: 2, category: "general" },
    { code: "EDU 511", title: "Final Year Thesis Project", units: 6, category: "core" },
    { code: "DEP 511", title: "Industrial Training / Practicum II", units: 4, category: "core" },
  ],
};

const getCoursesForStudent = (department: string, level: string) => {
  const key = `${department}_${level}`;
  if (staticCourses[key]) {
    return staticCourses[key];
  }
  
  const levelNum = level.replace(/[^0-9]/g, '');
  const keyDefault = `default_${level}`;
  if (staticCourses[keyDefault]) {
    return staticCourses[keyDefault];
  }
  
  // Custom dynamic fallback
  const deptCode = department ? department.split(' ').map(w => w[0]).join('').toUpperCase().substring(0, 4) : 'NCE';
  const displayLevel = levelNum || '100';
  return [
    { code: `${deptCode} ${displayLevel}1`, title: `${department || 'Core'} Methods & Practice I`, units: 3, category: 'core' as const },
    { code: `${deptCode} ${displayLevel}2`, title: `Introduction to ${department || 'Subject'} Studies`, units: 3, category: 'core' as const },
    { code: `GST ${displayLevel}1`, title: displayLevel === '100' ? "Communication in English I" : displayLevel === '200' ? "Philosophy & Logic" : "Entrepreneurship Studies", units: 2, category: 'general' as const },
    { code: `EDU ${displayLevel}1`, title: displayLevel === '100' ? "Introduction to Teacher Education" : displayLevel === '200' ? "Educational Psychology" : "Educational Administration", units: 2, category: 'core' as const },
    { code: `EDU ${displayLevel}2`, title: "Curriculum Studies & Instruction", units: 2, category: 'core' as const },
  ];
};

// 2. Transcript records mapping generator
const getTranscriptForLevel = (studentLevel: string) => {
  const levelsOrder = ["100 Level", "200 Level", "300 Level", "400 Level", "500 Level"];
  const studentLevelIndex = levelsOrder.indexOf(studentLevel);

  const records: TranscriptRecord[] = [];

  // 100 Level 1st Semester
  records.push(
    { code: "GST 111", title: "Communication in English I", units: 2, grade: "A", gradePoint: 5, semester: "1st Semester", level: "100 Level" },
    { code: "GST 112", title: "Use of Library & Study Skills", units: 1, grade: "B", gradePoint: 4, semester: "1st Semester", level: "100 Level" },
    { code: "EDU 111", title: "Introduction to Teacher Education", units: 2, grade: "A", gradePoint: 5, semester: "1st Semester", level: "100 Level" },
    { code: "MAT 111", title: "Basic College Mathematics", units: 3, grade: "B", gradePoint: 4, semester: "1st Semester", level: "100 Level" },
    { code: "DEP 111", title: "Departmental Foundation Course I", units: 3, grade: "C", gradePoint: 3, semester: "1st Semester", level: "100 Level" }
  );

  if (studentLevelIndex >= 1) { // 200 Level or higher
    records.push(
      { code: "GST 121", title: "Communication in English II", units: 2, grade: "A", gradePoint: 5, semester: "2nd Semester", level: "100 Level" },
      { code: "EDU 121", title: "History of Education in Nigeria", units: 2, grade: "A", gradePoint: 5, semester: "2nd Semester", level: "100 Level" },
      { code: "DEP 121", title: "Departmental Foundation Course II", units: 3, grade: "B", gradePoint: 4, semester: "2nd Semester", level: "100 Level" },
      { code: "DEP 122", title: "Practical Subject Work I", units: 2, grade: "A", gradePoint: 5, semester: "2nd Semester", level: "100 Level" }
    );
  }

  if (studentLevelIndex >= 2) { // 300 Level or higher
    records.push(
      { code: "GST 211", title: "Philosophy & Logic", units: 2, grade: "A", gradePoint: 5, semester: "1st Semester", level: "200 Level" },
      { code: "GST 212", title: "Information Communication Tech", units: 2, grade: "B", gradePoint: 4, semester: "1st Semester", level: "200 Level" },
      { code: "EDU 211", title: "Educational Psychology", units: 2, grade: "A", gradePoint: 5, semester: "1st Semester", level: "200 Level" },
      { code: "DEP 211", title: "Intermediate Subject Studies", units: 3, grade: "B", gradePoint: 4, semester: "1st Semester", level: "200 Level" },
      { code: "DEP 212", title: "Subject Research Methods", units: 3, grade: "C", gradePoint: 3, semester: "1st Semester", level: "200 Level" }
    );
  }

  if (studentLevelIndex >= 3) { // 400 Level or higher
    records.push(
      { code: "GST 221", title: "Peace & Conflict Resolution", units: 2, grade: "A", gradePoint: 5, semester: "2nd Semester", level: "200 Level" },
      { code: "EDU 221", title: "Curriculum Studies & Instruction", units: 2, grade: "B", gradePoint: 4, semester: "2nd Semester", level: "200 Level" },
      { code: "DEP 221", title: "Practical Subject Work II", units: 3, grade: "A", gradePoint: 5, semester: "2nd Semester", level: "200 Level" }
    );
  }

  return records;
};

// 3. Fee items schedule
const feeSchedule: FeeItem[] = [
  { id: "tuition", name: "School Tuition Fees", amount: 45000, category: "Compulsory", description: "Standard academic school tuition fee for the current semester." },
  { id: "exam", name: "Semester Examination Fees", amount: 5000, category: "Compulsory", description: "Charges for printing exam papers, grading sheets, and booklets." },
  { id: "library", name: "E-Library & Resource Fee", amount: 2500, category: "Compulsory", description: "Maintenance charges for library systems and digital journal portals." },
  { id: "sug", name: "SUG Development Levy", amount: 1500, category: "Levy", description: "Student Union Government dues for campus services and student programs." },
];

// 4. Library mock resources
const libraryResources: BookResource[] = [
  { id: "bk1", title: "Principles of Technical & Vocational Education", author: "Dr. O. A. Aro", category: "Education", year: "2023", fileSize: "4.8 MB" },
  { id: "bk2", title: "Introduction to Computer Hardware & Logic Gates", author: "Engr. N. K. Kanu", category: "Computer Science", year: "2024", fileSize: "8.1 MB" },
  { id: "bk3", title: "A Historical Survey of Education in Nigeria", author: "Prof. E. U. Eme", category: "General Education", year: "2022", fileSize: "5.2 MB" },
  { id: "bk4", title: "Introduction to Igbo Linguistics & Phonology", author: "Mrs. C. O. Okoro", category: "Languages", year: "2021", fileSize: "3.7 MB" },
  { id: "bk5", title: "College Algebra & Trigonometry for Science Students", author: "Dr. A. E. Otti", category: "Mathematics", year: "2023", fileSize: "6.4 MB" },
  { id: "bk6", title: "Educational Psychology: Learner Development & Classroom Practices", author: "Dr. L. C. Nwosu", category: "Education", year: "2023", fileSize: "7.0 MB" },
];

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'overview' | 'courses' | 'records' | 'finance' | 'elibrary' | 'profile' | 'idrequest' | 'receipt' | 'oldreg' | 'studentreg'>('overview');

  const [news, setNews] = useState<News[]>([]);
  const [loadingNews, setLoadingNews] = useState(true);

  // Department & Level variables
  const studentLevel = user?.level || '100 Level';
  const studentDept = (user as any)?.department || 'Computer Education';
  const studentSchool = (user as any)?.school || 'School of Sciences';

  // 5. Registration States
  const [availableCourses, setAvailableCourses] = useState<Course[]>([]);
  const [selectedCourseCodes, setSelectedCourseCodes] = useState<string[]>([]);
  const [registeredCourses, setRegisteredCourses] = useState<Course[]>([]);
  const [isRegistered, setIsRegistered] = useState(false);
  const [regSemester, setRegSemester] = useState<'1st Semester' | '2nd Semester'>('1st Semester');
  const [showRegSlipPreview, setShowRegSlipPreview] = useState(false);

  // 6. Financial States
  const [paidFeeIds, setPaidFeeIds] = useState<string[]>([]);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentTarget, setPaymentTarget] = useState<FeeItem | null>(null);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [showReceiptPreview, setShowReceiptPreview] = useState(false);
  const [receiptData, setReceiptData] = useState<{ feeItem: FeeItem; txnRef: string; dateStr: string } | null>(null);

  // 7. E-Library States
  const [searchQuery, setSearchQuery] = useState('');
  const [downloadingBookId, setDownloadingBookId] = useState<string | null>(null);

  // 8. Profile States
  const [profileMsg, setProfileMsg] = useState('');

  // 8.5 Student Quick Actions States
  const [isStudentRegOpen, setIsStudentRegOpen] = useState(true);
  const [idRequestStatus, setIdRequestStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [idPhoto, setIdPhoto] = useState<string>('');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [emergencyPhone, setEmergencyPhone] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [showOldRegSlipPreview, setShowOldRegSlipPreview] = useState(false);
  const [oldRegSemester, setOldRegSemester] = useState('1st Semester 2024/2025');
  const [oldRegCourses, setOldRegCourses] = useState<Course[]>([]);

  // 9. Load API News on mount
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await api.get('/news?limit=3');
        setNews(response.data.news || []);
      } catch (error) {
        console.error('Error fetching news:', error);
      } finally {
        setLoadingNews(false);
      }
    };
    fetchNews();
  }, []);

  // 10. Load local storage states
  useEffect(() => {
    if (user?.studentId) {
      // Course Registration Storage Load
      const regKey = `asceta_reg_courses_${user.studentId}_${studentLevel}`;
      const savedReg = localStorage.getItem(regKey);
      if (savedReg) {
        const parsed = JSON.parse(savedReg);
        setRegisteredCourses(parsed);
        setIsRegistered(true);
      } else {
        setRegisteredCourses([]);
        setIsRegistered(false);
      }

      // Payments Storage Load
      const payKey = `asceta_paid_fees_${user.studentId}`;
      const savedPays = localStorage.getItem(payKey);
      if (savedPays) {
        setPaidFeeIds(JSON.parse(savedPays));
      } else {
        setPaidFeeIds([]);
      }

      // Load ID Request States
      const savedStatus = localStorage.getItem(`asceta_id_status_${user.studentId}`);
      if (savedStatus) setIdRequestStatus(savedStatus as any);
      const savedPhoto = localStorage.getItem(`asceta_id_photo_${user.studentId}`);
      if (savedPhoto) setIdPhoto(savedPhoto);
      const savedBlood = localStorage.getItem(`asceta_id_blood_${user.studentId}`);
      if (savedBlood) setBloodGroup(savedBlood);
      const savedPhone = localStorage.getItem(`asceta_id_phone_${user.studentId}`);
      if (savedPhone) setStudentPhone(savedPhone);
      const savedEmerg = localStorage.getItem(`asceta_id_emerg_${user.studentId}`);
      if (savedEmerg) setEmergencyPhone(savedEmerg);
    }
  }, [user?.studentId, studentLevel]);

  // Synchronize print preview states with activeTab selection
  useEffect(() => {
    if (activeTab === 'studentreg') {
      setShowRegSlipPreview(isRegistered);
    } else {
      setShowRegSlipPreview(false);
    }
  }, [activeTab, isRegistered]);

  useEffect(() => {
    if (activeTab === 'receipt') {
      setShowReceiptPreview(true);
      // Auto-select first paid fee if receiptData is not set
      if (!receiptData && paidFeeIds.length > 0) {
        const firstPaid = feeSchedule.find(f => paidFeeIds.includes(f.id));
        if (firstPaid && user?.studentId) {
          const ref = `TXN_ASCETA_${Math.floor(10000000 + Math.random() * 90000000)}`;
          const dateStr = new Date().toLocaleDateString();
          setReceiptData({ feeItem: firstPaid, txnRef: ref, dateStr });
        }
      }
    } else {
      setShowReceiptPreview(false);
    }
  }, [activeTab, paidFeeIds, receiptData, user?.studentId]);

  useEffect(() => {
    if (activeTab === 'oldreg') {
      setShowOldRegSlipPreview(true);
      // Initialize oldRegCourses if not set
      if (oldRegCourses.length === 0) {
        setOldRegCourses(getOldSemesterCourses(oldRegSemester));
      }
    } else {
      setShowOldRegSlipPreview(false);
    }
  }, [activeTab, oldRegSemester, oldRegCourses.length]);

  // 11. Generate courses list when level/dept change
  useEffect(() => {
    const courses = getCoursesForStudent(studentDept, studentLevel);
    setAvailableCourses(courses);
    // Select core/general by default
    setSelectedCourseCodes(courses.map(c => c.code));
  }, [studentDept, studentLevel]);

  // Total Course units calculation
  const totalUnits = availableCourses
    .filter(c => selectedCourseCodes.includes(c.code))
    .reduce((sum, c) => sum + c.units, 0);

  // Course select toggle handler
  const handleToggleCourse = (code: string) => {
    if (isRegistered) return;
    if (selectedCourseCodes.includes(code)) {
      setSelectedCourseCodes(selectedCourseCodes.filter(c => c !== code));
    } else {
      setSelectedCourseCodes([...selectedCourseCodes, code]);
    }
  };

  // Submit Course Registration
  const handleSubmitRegistration = () => {
    if (selectedCourseCodes.length === 0) {
      alert("Please select at least one course to register.");
      return;
    }
    const coursesToRegister = availableCourses.filter(c => selectedCourseCodes.includes(c.code));
    setRegisteredCourses(coursesToRegister);
    setIsRegistered(true);

    if (user?.studentId) {
      const regKey = `asceta_reg_courses_${user.studentId}_${studentLevel}`;
      localStorage.setItem(regKey, JSON.stringify(coursesToRegister));
    }
    alert("Course registration submitted successfully! You can now print your course registration slip.");
  };

  // Reset/Change Registration
  const handleResetRegistration = () => {
    if (window.confirm("Are you sure you want to reset your registered courses for this semester?")) {
      setIsRegistered(false);
      setRegisteredCourses([]);
      if (user?.studentId) {
        const regKey = `asceta_reg_courses_${user.studentId}_${studentLevel}`;
        localStorage.removeItem(regKey);
      }
    }
  };

  // 12. Checkout logic
  const handlePayClick = (item: FeeItem) => {
    setPaymentTarget(item);
    setCardName(`${user?.firstName || ''} ${user?.lastName || ''}`);
    setCardNumber('');
    setCardExpiry('');
    setCardCvv('');
    setShowPaymentModal(true);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!paymentTarget || !user?.studentId) return;

    if (!cardNumber || cardNumber.length < 12) {
      alert("Please enter a valid credit card number.");
      return;
    }
    if (!cardExpiry || !cardExpiry.includes('/')) {
      alert("Please enter expiry in MM/YY format.");
      return;
    }
    if (!cardCvv || cardCvv.length < 3) {
      alert("Please enter CVV code.");
      return;
    }

    setProcessingPayment(true);
    setTimeout(() => {
      // Save payment state in local storage
      const newPaidList = [...paidFeeIds, paymentTarget.id];
      setPaidFeeIds(newPaidList);
      const payKey = `asceta_paid_fees_${user.studentId}`;
      localStorage.setItem(payKey, JSON.stringify(newPaidList));

      // Build receipt structure
      const ref = `TXN_ASCETA_${Math.floor(10000000 + Math.random() * 90000000)}`;
      const dateStr = new Date().toLocaleString();
      setReceiptData({ feeItem: paymentTarget, txnRef: ref, dateStr });

      setProcessingPayment(false);
      setShowPaymentModal(false);
      alert(`Payment of ₦${paymentTarget.amount.toLocaleString()} for ${paymentTarget.name} was completed successfully!`);
    }, 1500);
  };

  const handlePrintReceipt = (item: FeeItem) => {
    if (!user?.studentId) return;
    const ref = `TXN_ASCETA_${Math.floor(10000000 + Math.random() * 90000000)}`;
    const dateStr = new Date().toLocaleDateString();
    setReceiptData({ feeItem: item, txnRef: ref, dateStr });
    setShowReceiptPreview(true);
  };

  const triggerPrint = () => {
    window.print();
  };

  // 13. E-Library logic
  const handleDownloadBook = (bookId: string, title: string) => {
    setDownloadingBookId(bookId);
    setTimeout(() => {
      setDownloadingBookId(null);
      alert(`Download complete: ${title}.pdf`);
    }, 1500);
  };

  const filteredBooks = libraryResources.filter(book =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 14. Academic records logic
  const transcriptRecords = getTranscriptForLevel(studentLevel);
  const totalCredits = transcriptRecords.reduce((sum, r) => sum + r.units, 0);
  const totalGradePoints = transcriptRecords.reduce((sum, r) => sum + (r.units * r.gradePoint), 0);
  const cgpa = totalCredits > 0 ? (totalGradePoints / totalCredits).toFixed(2) : '0.00';

  const handleSelectReceipt = (fee: FeeItem) => {
    if (!user?.studentId) return;
    const ref = `TXN_ASCETA_${Math.floor(10000000 + Math.random() * 90000000)}`;
    const dateStr = new Date().toLocaleDateString();
    setReceiptData({ feeItem: fee, txnRef: ref, dateStr });
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setIdPhoto(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleIdRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIdRequestStatus('submitting');
    setTimeout(() => {
      setIdRequestStatus('success');
      if (user?.studentId) {
        localStorage.setItem(`asceta_id_status_${user.studentId}`, 'success');
        localStorage.setItem(`asceta_id_blood_${user.studentId}`, bloodGroup);
        localStorage.setItem(`asceta_id_phone_${user.studentId}`, studentPhone);
        localStorage.setItem(`asceta_id_emerg_${user.studentId}`, emergencyPhone);
        if (idPhoto) {
          localStorage.setItem(`asceta_id_photo_${user.studentId}`, idPhoto);
        }
      }
    }, 2000);
  };

  const handleResetIdRequest = () => {
    if (window.confirm("Are you sure you want to cancel and reset this student ID request?")) {
      setIdRequestStatus('idle');
      setIdPhoto('');
      setBloodGroup('O+');
      setStudentPhone('');
      setEmergencyPhone('');
      if (user?.studentId) {
        localStorage.removeItem(`asceta_id_status_${user.studentId}`);
        localStorage.removeItem(`asceta_id_blood_${user.studentId}`);
        localStorage.removeItem(`asceta_id_photo_${user.studentId}`);
        localStorage.removeItem(`asceta_id_phone_${user.studentId}`);
        localStorage.removeItem(`asceta_id_emerg_${user.studentId}`);
      }
    }
  };

  const getOldSemesterCourses = (semester: string) => {
    if (semester.includes('1st Semester')) {
      return [
        { code: "CSC 111", title: "Introduction to Computer Science", units: 2, category: "core" as const },
        { code: "CSC 112", title: "Computer Operations & Packages", units: 2, category: "core" as const },
        { code: "MAT 111", title: "College Algebra", units: 2, category: "core" as const },
        { code: "GST 111", title: "Communication in English I", units: 2, category: "general" as const },
        { code: "EDU 111", title: "Introduction to Teacher Education", units: 2, category: "core" as const },
      ];
    } else {
      return [
        { code: "CSC 121", title: "Structured Programming", units: 3, category: "core" as const },
        { code: "CSC 122", title: "Introduction to Internet Technologies", units: 2, category: "core" as const },
        { code: "GST 121", title: "Communication in English II", units: 2, category: "general" as const },
        { code: "EDU 121", title: "History of Education in Nigeria", units: 2, category: "core" as const },
      ];
    }
  };

  return (
    <>
      {/* Styles overlay for print layouts */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body {
            background: white !important;
            color: black !important;
            font-family: 'Times New Roman', Times, serif !important;
          }
          .no-print {
            display: none !important;
          }
          #printable-area {
            display: block !important;
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0;
            padding: 12px;
          }
          .print-header {
            border-bottom: 2px solid #000;
            padding-bottom: 12px;
            margin-bottom: 20px;
            text-align: center;
          }
        }
      `}} />

      <div className="no-print min-h-screen bg-transparent py-8 relative z-10">
        <div className="container mx-auto px-4 max-w-7xl">
          
          {/* Header Dashboard Info Panel */}
          <div className="bg-gradient-to-r from-asceta-dark-blue to-asceta-blue rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden mb-8">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-blue-500/20 rounded-full blur-2xl pointer-events-none"></div>

            <div className="flex flex-col lg:flex-row justify-between items-center lg:items-center gap-6 relative z-10">
              <div className="flex flex-col sm:flex-row items-center gap-5 w-full lg:w-auto">
                {/* Student Avatar Image */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-asceta-gold shadow-lg shrink-0 bg-white/10 flex items-center justify-center">
                  {idPhoto ? (
                    <img src={idPhoto} alt="Student Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <svg className="w-14 h-14 text-white/70" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>

                {/* Welcome text block */}
                <div className="text-center sm:text-left">
                  <span className="bg-asceta-gold/25 text-asceta-gold border border-asceta-gold/30 text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider inline-block">
                    Student Portal • Active Session
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-2.5">
                    Welcome, {user?.firstName} {user?.lastName}
                  </h1>
                  <p className="text-blue-100/90 text-sm mt-2 flex flex-wrap justify-center sm:justify-start items-center gap-x-3 gap-y-1 font-medium">
                    {user?.studentId && (
                      <span className="bg-white/15 px-3 py-1 rounded-lg">Matric: {user.studentId}</span>
                    )}
                    <span>•</span>
                    <span>{studentDept}</span>
                    <span>•</span>
                    <span>{studentLevel}</span>
                  </p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setActiveTab('profile')}
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 flex items-center gap-2"
                >
                  <svg className="w-4 h-4 text-asceta-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  My Profile
                </button>
                <button
                  onClick={logout}
                  className="bg-asceta-red/80 hover:bg-asceta-red text-white px-5 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Sign Out
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Sidebar Navigation Panel */}
            <div className="lg:col-span-3 bg-white/80 backdrop-blur-md border border-slate-200/50 p-4 rounded-3xl shadow-md">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block px-3 mb-3">
                Main Directory
              </span>
              <nav className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible gap-2 pb-2 lg:pb-0 scrollbar-none">
                
                {/* Tab: Overview */}
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`w-full text-left px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-3 shrink-0 lg:shrink ${
                    activeTab === 'overview'
                      ? 'bg-asceta-blue text-white shadow-md'
                      : 'text-slate-600 hover:text-asceta-blue hover:bg-slate-50'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" />
                  </svg>
                  Overview
                </button>
                {/* Tab: Academic Records */}
                <button
                  onClick={() => setActiveTab('records')}
                  className={`w-full text-left px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-3 shrink-0 lg:shrink ${
                    activeTab === 'records'
                      ? 'bg-asceta-blue text-white shadow-md'
                      : 'text-slate-600 hover:text-asceta-blue hover:bg-slate-50'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Transcript
                </button>

                {/* Tab: Financial Portal */}
                <button
                  onClick={() => setActiveTab('finance')}
                  className={`w-full text-left px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-3 shrink-0 lg:shrink ${
                    activeTab === 'finance'
                      ? 'bg-asceta-blue text-white shadow-md'
                      : 'text-slate-600 hover:text-asceta-blue hover:bg-slate-50'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                  Financials
                </button>

                {/* Tab: E-Library */}
                <button
                  onClick={() => setActiveTab('elibrary')}
                  className={`w-full text-left px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-3 shrink-0 lg:shrink ${
                    activeTab === 'elibrary'
                      ? 'bg-asceta-blue text-white shadow-md'
                      : 'text-slate-600 hover:text-asceta-blue hover:bg-slate-50'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                  E-Library
                </button>

                {/* Collapsible Dropdown: Student Reg */}
                <div className="w-full flex flex-col gap-1 shrink-0 lg:shrink">
                  <button
                    onClick={() => setIsStudentRegOpen(!isStudentRegOpen)}
                    className={`w-full text-left px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-between ${
                      ['courses', 'receipt', 'oldreg', 'idrequest', 'studentreg'].includes(activeTab)
                        ? 'bg-asceta-blue/10 text-asceta-blue border border-asceta-blue/20'
                        : 'text-slate-600 hover:text-asceta-blue hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <svg className="w-4 h-4 text-asceta-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                      <span>Student Reg</span>
                    </div>
                    <svg
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${isStudentRegOpen ? 'rotate-180' : ''}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isStudentRegOpen && (
                    <div className="pl-3 flex flex-row lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible mt-1 lg:mt-0 border-l border-slate-200/50 ml-4 py-1">
                      {/* Child 1: Registration */}
                      <button
                        onClick={() => setActiveTab('courses')}
                        className={`w-full text-left px-3 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 lg:shrink ${
                          activeTab === 'courses'
                            ? 'bg-asceta-blue text-white shadow-sm'
                            : 'text-slate-500 hover:text-asceta-blue hover:bg-slate-50'
                        }`}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        Registration
                      </button>

                      {/* Child 2: Active Student Reg Slip */}
                      <button
                        onClick={() => setActiveTab('studentreg')}
                        className={`w-full text-left px-3 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 lg:shrink ${
                          activeTab === 'studentreg'
                            ? 'bg-asceta-blue text-white shadow-sm'
                            : 'text-slate-500 hover:text-asceta-blue hover:bg-slate-50'
                        }`}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                        </svg>
                        Active Slip
                      </button>

                      {/* Child 3: Print Receipt */}
                      <button
                        onClick={() => setActiveTab('receipt')}
                        className={`w-full text-left px-3 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 lg:shrink ${
                          activeTab === 'receipt'
                            ? 'bg-asceta-blue text-white shadow-sm'
                            : 'text-slate-500 hover:text-asceta-blue hover:bg-slate-50'
                        }`}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                        </svg>
                        Print Receipt
                      </button>

                      {/* Child 4: Print Old Reg */}
                      <button
                        onClick={() => setActiveTab('oldreg')}
                        className={`w-full text-left px-3 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 lg:shrink ${
                          activeTab === 'oldreg'
                            ? 'bg-asceta-blue text-white shadow-sm'
                            : 'text-slate-500 hover:text-asceta-blue hover:bg-slate-50'
                        }`}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Print Old Reg
                      </button>

                      {/* Child 5: My Profit */}
                      <button
                        onClick={() => setActiveTab('idrequest')}
                        className={`w-full text-left px-3 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all flex items-center gap-2 shrink-0 lg:shrink ${
                          activeTab === 'idrequest'
                            ? 'bg-asceta-blue text-white shadow-sm'
                            : 'text-slate-500 hover:text-asceta-blue hover:bg-slate-50'
                        }`}
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 012-2h2a2 2 0 012 2v1m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v1" />
                        </svg>
                        My Profit
                      </button>
                    </div>
                  )}
                </div>

                {/* Tab: My Profile */}
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full text-left px-4 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-3 shrink-0 lg:shrink ${
                    activeTab === 'profile'
                      ? 'bg-asceta-blue text-white shadow-md'
                      : 'text-slate-650 hover:text-asceta-blue hover:bg-slate-50'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  My Profile
                </button>

              </nav>
            </div>

            {/* Main Interactive Screen */}
            <div className="lg:col-span-9">

              {/* TAB 1: OVERVIEW SCREEN */}
              {activeTab === 'overview' && (
                <div className="space-y-8">
                  {/* Dashboard Quick Stats Widget */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white/90 border border-slate-200/50 p-5 rounded-2xl shadow-sm text-center">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">Registered Units</span>
                      <p className="text-2xl font-extrabold text-asceta-blue mt-2">{isRegistered ? registeredCourses.reduce((sum, c) => sum + c.units, 0) : 0} units</p>
                    </div>
                    <div className="bg-white/90 border border-slate-200/50 p-5 rounded-2xl shadow-sm text-center">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">GPA / CGPA</span>
                      <p className="text-2xl font-extrabold text-asceta-gold-dark mt-2">{cgpa}</p>
                    </div>
                    <div className="bg-white/90 border border-slate-200/50 p-5 rounded-2xl shadow-sm text-center">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">Tuition Dues</span>
                      <p className="text-2xl font-extrabold mt-2 font-mono">
                        {paidFeeIds.includes('tuition') ? (
                          <span className="text-emerald-600 text-lg uppercase font-bold tracking-wider">PAID</span>
                        ) : (
                          <span className="text-asceta-red">₦45,000</span>
                        )}
                      </p>
                    </div>
                    <div className="bg-white/90 border border-slate-200/50 p-5 rounded-2xl shadow-sm text-center">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">Active Term</span>
                      <p className="text-sm font-extrabold text-slate-700 mt-3 uppercase tracking-wide">1st Sem (2025/2026)</p>
                    </div>
                  </div>

                  {/* Dashboard Action Panels */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white/95 border border-slate-200/50 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all flex flex-col justify-between group">
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-asceta-blue flex items-center justify-center mb-4 group-hover:bg-asceta-blue group-hover:text-white transition-all">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <h3 className="text-base font-bold text-slate-800 mb-1">Course Registration</h3>
                        <p className="text-slate-500 text-xs leading-relaxed mb-4">Enroll in your required semester courses and download registered slip.</p>
                      </div>
                      <button onClick={() => setActiveTab('courses')} className="text-asceta-blue hover:text-asceta-dark-blue font-bold text-xs uppercase tracking-wider flex items-center gap-1 mt-auto">
                        Access Portal
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                      </button>
                    </div>

                    <div className="bg-white/95 border border-slate-200/50 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all flex flex-col justify-between group">
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </div>
                        <h3 className="text-base font-bold text-slate-800 mb-1">Academic Records</h3>
                        <p className="text-slate-500 text-xs leading-relaxed mb-4">View continuous assessment grades, exam results, and CGPA transcripts.</p>
                      </div>
                      <button onClick={() => setActiveTab('records')} className="text-indigo-600 hover:text-indigo-800 font-bold text-xs uppercase tracking-wider flex items-center gap-1 mt-auto">
                        View Transcript
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                      </button>
                    </div>

                    <div className="bg-white/95 border border-slate-200/50 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all flex flex-col justify-between group">
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-amber-50 text-asceta-gold-dark flex items-center justify-center mb-4 group-hover:bg-asceta-gold-dark group-hover:text-white transition-all">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                          </svg>
                        </div>
                        <h3 className="text-base font-bold text-slate-800 mb-1">Financial Portal</h3>
                        <p className="text-slate-500 text-xs leading-relaxed mb-4">Pay school/hostel fees online, view statements, and print payment receipts.</p>
                      </div>
                      <button onClick={() => setActiveTab('finance')} className="text-asceta-gold-dark hover:text-asceta-gold font-bold text-xs uppercase tracking-wider flex items-center gap-1 mt-auto">
                        Make Payments
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                      </button>
                    </div>
                  </div>

                  {/* Student Quick Actions Widget */}
                  <div className="bg-white/90 border border-slate-200/60 rounded-3xl p-6 sm:p-8 shadow-sm">
                    <div className="mb-6">
                      <h2 className="text-xl font-bold text-slate-800">Student Portal Quick Services</h2>
                      <p className="text-slate-500 text-xs">Instantly print documents, register courses, or request institutional cards</p>
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      {/* Button 1: Print Receipt */}
                      <button
                        onClick={() => setActiveTab('receipt')}
                        className="flex flex-col items-center justify-center p-5 rounded-2xl border border-slate-100 bg-white hover:border-asceta-blue hover:shadow-md transition-all duration-300 group"
                      >
                        <div className="w-12 h-12 rounded-xl bg-blue-50 text-asceta-blue flex items-center justify-center mb-3 group-hover:scale-110 transition-all duration-300">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                          </svg>
                        </div>
                        <span className="text-sm font-bold text-slate-800 group-hover:text-asceta-blue transition-colors">Print Receipt</span>
                        <span className="text-[10px] text-slate-400 mt-1 text-center font-medium">Bursary payment slips</span>
                      </button>

                      {/* Button 2: Print Old Registration */}
                      <button
                        onClick={() => setActiveTab('oldreg')}
                        className="flex flex-col items-center justify-center p-5 rounded-2xl border border-slate-100 bg-white hover:border-asceta-blue hover:shadow-md transition-all duration-300 group"
                      >
                        <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-all duration-300">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <span className="text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">Print Old Registration</span>
                        <span className="text-[10px] text-slate-400 mt-1 text-center font-medium">Past semester slips</span>
                      </button>

                      {/* Button 3: Student Reg */}
                      <button
                        onClick={() => setActiveTab('studentreg')}
                        className="flex flex-col items-center justify-center p-5 rounded-2xl border border-slate-100 bg-white hover:border-asceta-blue hover:shadow-md transition-all duration-300 group"
                      >
                        <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-all duration-300">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                          </svg>
                        </div>
                        <span className="text-sm font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">Student Reg</span>
                        <span className="text-[10px] text-slate-400 mt-1 text-center font-medium">Active semester course slip</span>
                      </button>

                      {/* Button 4: Profit ID Request */}
                      <button
                        onClick={() => setActiveTab('idrequest')}
                        className="flex flex-col items-center justify-center p-5 rounded-2xl border border-slate-100 bg-white hover:border-asceta-blue hover:shadow-md transition-all duration-300 group"
                      >
                        <div className="w-12 h-12 rounded-xl bg-amber-50 text-asceta-gold-dark flex items-center justify-center mb-3 group-hover:scale-110 transition-all duration-300">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 012-2h2a2 2 0 012 2v1m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v1" />
                          </svg>
                        </div>
                        <span className="text-sm font-bold text-slate-800 group-hover:text-asceta-gold-dark transition-colors">Profit ID Request</span>
                        <span className="text-[10px] text-slate-400 mt-1 text-center font-medium">Portal student ID card</span>
                      </button>
                    </div>
                  </div>

                  {/* News and Announcements Feed */}
                  <div className="bg-white/90 border border-slate-200/60 rounded-3xl p-6 sm:p-8 shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <h2 className="text-xl font-bold text-slate-800">Latest Academic Bulletins</h2>
                        <p className="text-slate-500 text-xs">Stay updated with official ASCETA registry notices</p>
                      </div>
                      <Link to="/news" className="text-xs font-bold uppercase tracking-wider text-asceta-blue hover:underline">
                        View All →
                      </Link>
                    </div>

                    {loadingNews ? (
                      <div className="flex justify-center py-12">
                        <svg className="animate-spin h-6 w-6 text-asceta-blue" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                      </div>
                    ) : news.length === 0 ? (
                      <div className="text-center py-12 text-slate-500 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
                        No recent announcements are available.
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {news.map((item) => (
                          <div key={item.id} className="hover:-translate-y-1 transition-all duration-300 h-full flex">
                            <NewsCard {...item} />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: COURSE REGISTRATION SCREEN */}
              {activeTab === 'courses' && (
                <div className="bg-white/90 backdrop-blur-md border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-md">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-6 border-b border-slate-100">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-800">Course Enrollment</h2>
                      <p className="text-slate-500 text-xs mt-1">Select and register courses for the active academic semester</p>
                    </div>
                    
                    {isRegistered && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => setShowRegSlipPreview(true)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-2"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                          Course Slip
                        </button>
                        <button
                          onClick={handleResetRegistration}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all"
                        >
                          Reset
                        </button>
                      </div>
                    )}
                  </div>

                  {isRegistered ? (
                    <div className="space-y-6">
                      <div className="bg-emerald-50 border border-emerald-200/60 p-5 rounded-2xl flex items-start gap-4 text-emerald-800">
                        <svg className="w-6 h-6 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <div>
                          <h4 className="font-extrabold text-sm uppercase tracking-wide">Semester Registration Approved</h4>
                          <p className="text-xs text-emerald-700 mt-1 leading-relaxed">
                            You have successfully registered {registeredCourses.length} courses ({registeredCourses.reduce((sum, c) => sum + c.units, 0)} units) for the {regSemester}. You can click "Course Slip" to print your official academic registration document.
                          </p>
                        </div>
                      </div>

                      <div className="border border-slate-100 rounded-2xl overflow-hidden shadow-sm bg-white">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                              <th className="py-4 px-6">Course Code</th>
                              <th className="py-4 px-6">Course Title</th>
                              <th className="py-4 px-6">Units</th>
                              <th className="py-4 px-6">Category</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50 text-sm text-slate-700 font-medium">
                            {registeredCourses.map((c) => (
                              <tr key={c.code}>
                                <td className="py-4 px-6 font-mono text-asceta-blue font-bold">{c.code}</td>
                                <td className="py-4 px-6">{c.title}</td>
                                <td className="py-4 px-6 font-semibold">{c.units} Credits</td>
                                <td className="py-4 px-6">
                                  <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                                    c.category === 'core'
                                      ? 'bg-blue-50 text-blue-600 border border-blue-100'
                                      : c.category === 'general'
                                      ? 'bg-amber-50 text-asceta-gold border border-amber-100'
                                      : 'bg-slate-50 text-slate-500'
                                  }`}>
                                    {c.category}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="flex flex-wrap gap-4 items-center bg-slate-50 p-4 rounded-2xl border border-slate-150">
                        <div className="flex flex-col gap-1">
                          <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Select Academic Semester</label>
                          <select
                            value={regSemester}
                            onChange={(e) => setRegSemester(e.target.value as any)}
                            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 focus:outline-none focus:border-asceta-blue"
                          >
                            <option value="1st Semester">1st Semester (2025/2026)</option>
                            <option value="2nd Semester">2nd Semester (2025/2026)</option>
                          </select>
                        </div>
                        <div className="ml-auto flex items-center gap-4 text-xs font-semibold text-slate-500">
                          <span>Total Selected: <strong className="text-asceta-blue">{selectedCourseCodes.length}</strong> courses</span>
                          <span className="w-1.5 h-1.5 bg-slate-300 rounded-full"></span>
                          <span>Total Units: <strong className="text-asceta-blue">{totalUnits}</strong> / 24 max units</span>
                        </div>
                      </div>

                      <div className="border border-slate-100 rounded-2xl overflow-hidden shadow-sm bg-white">
                        <table className="w-full text-left border-collapse">
                          <thead>
                            <tr className="bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                              <th className="py-4 px-6 w-12 text-center">Select</th>
                              <th className="py-4 px-6">Course Code</th>
                              <th className="py-4 px-6">Course Title</th>
                              <th className="py-4 px-6">Units</th>
                              <th className="py-4 px-6">Category</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-50 text-sm text-slate-700 font-medium">
                            {availableCourses.map((c) => (
                              <tr
                                key={c.code}
                                className={`cursor-pointer hover:bg-slate-50/50 transition-colors ${
                                  selectedCourseCodes.includes(c.code) ? 'bg-blue-50/20' : ''
                                }`}
                                onClick={() => handleToggleCourse(c.code)}
                              >
                                <td className="py-4 px-6 text-center" onClick={(e) => e.stopPropagation()}>
                                  <input
                                    type="checkbox"
                                    checked={selectedCourseCodes.includes(c.code)}
                                    onChange={() => handleToggleCourse(c.code)}
                                    className="w-4.5 h-4.5 rounded border-slate-300 text-asceta-blue focus:ring-asceta-blue cursor-pointer"
                                  />
                                </td>
                                <td className="py-4 px-6 font-mono text-asceta-blue font-bold">{c.code}</td>
                                <td className="py-4 px-6">{c.title}</td>
                                <td className="py-4 px-6 font-semibold">{c.units} Credits</td>
                                <td className="py-4 px-6">
                                  <span className={`text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider ${
                                    c.category === 'core'
                                      ? 'bg-blue-50 text-blue-600 border border-blue-100'
                                      : c.category === 'general'
                                      ? 'bg-amber-50 text-asceta-gold border border-amber-100'
                                      : 'bg-slate-50 text-slate-500'
                                  }`}>
                                    {c.category}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                        <button
                          onClick={handleSubmitRegistration}
                          className="bg-asceta-blue hover:bg-asceta-dark-blue text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl shadow-md transition-all flex items-center gap-2"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                          </svg>
                          Submit Course Registration
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: ACADEMIC RECORDS SCREEN (TRANSCRIPT) */}
              {activeTab === 'records' && (
                <div className="bg-white/90 backdrop-blur-md border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-md">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 pb-6 border-b border-slate-100">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-800">Academic Records</h2>
                      <p className="text-slate-500 text-xs mt-1">View official academic grades, semester grade points, and CGPA logs</p>
                    </div>
                    
                    <button
                      onClick={() => alert("Official hardcopy transcripts must be requested directly from the Office of Academic Affairs / Registrar.")}
                      className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl transition-all flex items-center gap-2 shadow-sm"
                    >
                      <svg className="w-4 h-4 text-asceta-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Request Transcript
                    </button>
                  </div>

                  {/* Summary GPA Panels */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-gradient-to-br from-slate-800 to-slate-900 text-white p-5 rounded-2xl shadow-md border border-white/5 relative overflow-hidden">
                      <div className="absolute top-0 right-0 -mt-6 -mr-6 w-20 h-20 bg-white/5 rounded-full blur-xl"></div>
                      <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400 block">Cumulative GPA</span>
                      <p className="text-3xl font-serif font-bold text-asceta-gold mt-2">{cgpa} / 4.00</p>
                      <span className="bg-asceta-gold/20 text-asceta-gold text-[9px] font-extrabold px-2 py-0.5 rounded border border-asceta-gold/20 uppercase tracking-widest inline-block mt-3">
                        CLASS 1 UPPER
                      </span>
                    </div>

                    <div className="bg-white border border-slate-200/50 p-5 rounded-2xl shadow-sm text-center">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">Total Registered Credits</span>
                      <p className="text-2xl font-extrabold text-slate-800 mt-2">{totalCredits} units</p>
                    </div>

                    <div className="bg-white border border-slate-200/50 p-5 rounded-2xl shadow-sm text-center">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">Total Grade Points</span>
                      <p className="text-2xl font-extrabold text-slate-800 mt-2">{totalGradePoints} GP</p>
                    </div>
                  </div>

                  {/* Records Table */}
                  <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider mb-4">Completed Semesters Grade Logs</h3>
                  <div className="border border-slate-100 rounded-2xl overflow-hidden shadow-sm bg-white">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                          <th className="py-4 px-6">Level</th>
                          <th className="py-4 px-6">Course Code</th>
                          <th className="py-4 px-6">Course Title</th>
                          <th className="py-4 px-6 text-center">Units</th>
                          <th className="py-4 px-6 text-center">Grade</th>
                          <th className="py-4 px-6 text-center">GP</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50 text-sm text-slate-700 font-medium">
                        {transcriptRecords.map((r, i) => (
                          <tr key={i}>
                            <td className="py-4 px-6 text-slate-500 font-semibold">{r.level}</td>
                            <td className="py-4 px-6 font-mono text-asceta-blue font-bold">{r.code}</td>
                            <td className="py-4 px-6">{r.title}</td>
                            <td className="py-4 px-6 text-center">{r.units}</td>
                            <td className="py-4 px-6 text-center">
                              <span className={`inline-flex w-7 h-7 rounded-full items-center justify-center font-bold text-xs ${
                                r.grade === 'A'
                                  ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                                  : r.grade === 'B'
                                  ? 'bg-blue-50 text-blue-600 border border-blue-200'
                                  : 'bg-slate-100 text-slate-600 border border-slate-200'
                              }`}>
                                {r.grade}
                              </span>
                            </td>
                            <td className="py-4 px-6 text-center font-bold">{r.units * r.gradePoint}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* TAB 4: FINANCIAL PORTAL SCREEN */}
              {activeTab === 'finance' && (
                <div className="bg-white/90 backdrop-blur-md border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-md">
                  <div className="mb-6 pb-6 border-b border-slate-100">
                    <h2 className="text-2xl font-extrabold text-slate-800">Financial Portal</h2>
                    <p className="text-slate-500 text-xs mt-1">Manage institutional bills, pay academic levies, and download digital receipts</p>
                  </div>

                  <div className="space-y-6">
                    {/* Fee Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-slate-50 border border-slate-200 p-5 rounded-2xl">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Total Outstanding Levies</span>
                        <p className="text-2xl font-extrabold text-slate-800 mt-2">
                          ₦{feeSchedule
                            .filter(f => !paidFeeIds.includes(f.id))
                            .reduce((sum, f) => sum + f.amount, 0)
                            .toLocaleString()}
                        </p>
                      </div>
                      <div className="bg-emerald-50 border border-emerald-250 p-5 rounded-2xl">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-600">Total Paid Fees</span>
                        <p className="text-2xl font-extrabold text-emerald-800 mt-2">
                          ₦{feeSchedule
                            .filter(f => paidFeeIds.includes(f.id))
                            .reduce((sum, f) => sum + f.amount, 0)
                            .toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {/* Fees Table */}
                    <div className="border border-slate-100 rounded-2xl overflow-hidden shadow-sm bg-white">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 text-[10px] font-extrabold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                            <th className="py-4 px-6">Description</th>
                            <th className="py-4 px-6">Category</th>
                            <th className="py-4 px-6 text-right">Amount</th>
                            <th className="py-4 px-6 text-center">Status</th>
                            <th className="py-4 px-6 text-center">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 text-sm text-slate-700 font-medium">
                          {feeSchedule.map((fee) => {
                            const isPaid = paidFeeIds.includes(fee.id);
                            return (
                              <tr key={fee.id}>
                                <td className="py-4 px-6">
                                  <span className="font-bold text-slate-800 block">{fee.name}</span>
                                  <span className="text-xs text-slate-400 font-normal leading-relaxed mt-0.5 block">{fee.description}</span>
                                </td>
                                <td className="py-4 px-6">
                                  <span className="text-[9px] font-extrabold uppercase bg-slate-100 px-2 py-0.5 rounded text-slate-500">
                                    {fee.category}
                                  </span>
                                </td>
                                <td className="py-4 px-6 text-right font-mono font-bold text-slate-800">
                                  ₦{fee.amount.toLocaleString()}
                                </td>
                                <td className="py-4 px-6 text-center">
                                  {isPaid ? (
                                    <span className="text-[10px] font-extrabold bg-emerald-50 text-emerald-600 border border-emerald-100 px-2.5 py-1 rounded-full uppercase tracking-wider">
                                      PAID
                                    </span>
                                  ) : (
                                    <span className="text-[10px] font-extrabold bg-red-50 text-asceta-red border border-red-100 px-2.5 py-1 rounded-full uppercase tracking-wider">
                                      PENDING
                                    </span>
                                  )}
                                </td>
                                <td className="py-4 px-6 text-center">
                                  {isPaid ? (
                                    <button
                                      onClick={() => handlePrintReceipt(fee)}
                                      className="text-asceta-blue hover:text-asceta-dark-blue font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 justify-center mx-auto hover:underline"
                                    >
                                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                                      </svg>
                                      Print Receipt
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() => handlePayClick(fee)}
                                      className="bg-asceta-blue hover:bg-asceta-dark-blue text-white text-[10px] font-extrabold uppercase tracking-wider px-4 py-2 rounded-xl transition-all shadow-sm mx-auto"
                                    >
                                      Pay Online
                                    </button>
                                  )}
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: E-LIBRARY RESOURCE SEARCH SCREEN */}
              {activeTab === 'elibrary' && (
                <div className="bg-white/90 backdrop-blur-md border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-md">
                  <div className="mb-6 pb-6 border-b border-slate-100">
                    <h2 className="text-2xl font-extrabold text-slate-800">College E-Library</h2>
                    <p className="text-slate-500 text-xs mt-1">Search, read, and download college-approved textbook PDFs and papers</p>
                  </div>

                  <div className="space-y-6">
                    {/* Search Input Box */}
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                      <input
                        type="text"
                        placeholder="Search books by title, author, or discipline..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:border-asceta-blue bg-white/70 shadow-inner"
                      />
                    </div>

                    {/* Resources Catalog Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {filteredBooks.length === 0 ? (
                        <div className="md:col-span-2 text-center py-12 text-slate-500 border border-dashed border-slate-200 rounded-2xl">
                          No digital library resources found matching your search.
                        </div>
                      ) : (
                        filteredBooks.map((book) => (
                          <div key={book.id} className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex gap-4 items-start hover:border-slate-200 hover:shadow-md transition-all duration-300">
                            <div className="w-12 h-16 bg-gradient-to-br from-asceta-blue/10 to-asceta-blue/20 text-asceta-blue rounded-xl flex items-center justify-center shrink-0 border border-asceta-blue/15 font-serif font-bold text-lg">
                              📚
                            </div>
                            <div className="flex-1 min-w-0">
                              <span className="text-[9px] font-extrabold uppercase bg-blue-50 text-asceta-blue px-2 py-0.5 rounded border border-blue-100/50">
                                {book.category}
                              </span>
                              <h4 className="font-extrabold text-slate-800 text-sm mt-1.5 leading-snug truncate">{book.title}</h4>
                              <p className="text-xs text-slate-500 font-semibold mt-1">Author: {book.author}</p>
                              <div className="flex justify-between items-center mt-4 border-t border-slate-50 pt-3">
                                <span className="text-[10px] text-slate-400 font-medium">{book.year} • {book.fileSize}</span>
                                <button
                                  onClick={() => handleDownloadBook(book.id, book.title)}
                                  disabled={downloadingBookId !== null}
                                  className="text-asceta-blue hover:text-asceta-dark-blue font-bold text-[10px] uppercase tracking-wider flex items-center gap-1 hover:underline"
                                >
                                  {downloadingBookId === book.id ? (
                                    <>
                                      <svg className="animate-spin h-3.5 w-3.5 text-asceta-blue" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                      </svg>
                                      Downloading...
                                    </>
                                  ) : (
                                    <>
                                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                      </svg>
                                      Download PDF
                                    </>
                                  )}
                                </button>
                              </div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5.5: PROFIT ID CARD REQUEST SCREEN */}
              {activeTab === 'idrequest' && (
                <div className="bg-white/90 backdrop-blur-md border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-md">
                  <div className="mb-6 pb-6 border-b border-slate-100">
                    <h2 className="text-2xl font-extrabold text-slate-800">Profit ID Request</h2>
                    <p className="text-slate-500 text-xs mt-1">Register and request your official portal digital and physical student ID card</p>
                  </div>

                  <div className="flex flex-col lg:flex-row gap-8 items-start">
                    {/* Left pane: Form */}
                    <div className="flex-1 w-full bg-white/50 p-6 rounded-2xl border border-slate-100 shadow-sm">
                      <div className="mb-6">
                        <h3 className="font-extrabold text-slate-800 text-sm uppercase tracking-wide">ID Registration Form</h3>
                        <p className="text-slate-400 text-xs mt-0.5">Please provide emergency details and upload a photo to generate your card.</p>
                      </div>

                      {idRequestStatus === 'success' ? (
                        <div className="space-y-6">
                          <div className="bg-emerald-50 border border-emerald-250 p-5 rounded-2xl text-emerald-800 text-sm">
                            <h4 className="font-extrabold uppercase tracking-wide flex items-center gap-2">
                              <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              ID Request Approved & Stamped
                            </h4>
                            <p className="text-xs text-emerald-700 mt-2 leading-relaxed">
                              Your digital Student Portal ID Request has been successfully processed. The card is now active in the database and can be printed.
                            </p>
                          </div>
                          <div className="space-y-2">
                            <button
                              onClick={() => window.print()}
                              className="w-full bg-asceta-blue hover:bg-asceta-dark-blue text-white text-xs font-bold uppercase tracking-wider py-3 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                              </svg>
                              Print Digital ID Card
                            </button>
                            <button
                              onClick={handleResetIdRequest}
                              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider py-3 rounded-xl transition-all"
                            >
                              Reset / Re-submit Request
                            </button>
                          </div>
                        </div>
                      ) : (
                        <form onSubmit={handleIdRequestSubmit} className="space-y-4">
                          {/* Photo upload input */}
                          <div>
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                              Upload Passport Photograph
                            </label>
                            <div className="flex items-center gap-4">
                              <label className="bg-slate-50 border border-dashed border-slate-300 hover:bg-slate-100 px-4 py-3 rounded-xl cursor-pointer text-xs font-bold text-slate-600 transition-all flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                                Choose Photo
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={handlePhotoChange}
                                  className="hidden"
                                />
                              </label>
                              {idPhoto && (
                                <button
                                  type="button"
                                  onClick={() => setIdPhoto('')}
                                  className="text-xs font-bold text-asceta-red hover:underline"
                                >
                                  Remove Photo
                                </button>
                              )}
                            </div>
                          </div>

                          <div>
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">Mobile Phone Number</label>
                            <input
                              type="tel"
                              required
                              placeholder="e.g. +234 803 123 4567"
                              value={studentPhone}
                              onChange={(e) => setStudentPhone(e.target.value)}
                              className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-asceta-blue"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-4">
                            <div>
                              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">Blood Group</label>
                              <select
                                value={bloodGroup}
                                onChange={(e) => setBloodGroup(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-asceta-blue text-slate-700 font-bold"
                              >
                                <option value="A+">A+</option>
                                <option value="A-">A-</option>
                                <option value="B+">B+</option>
                                <option value="B-">B-</option>
                                <option value="AB+">AB+</option>
                                <option value="AB-">AB-</option>
                                <option value="O+">O+</option>
                                <option value="O-">O-</option>
                              </select>
                            </div>
                            <div>
                              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">Emergency Phone No</label>
                              <input
                                type="tel"
                                required
                                placeholder="Guardian / Next of kin"
                                value={emergencyPhone}
                                onChange={(e) => setEmergencyPhone(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-asceta-blue"
                              />
                            </div>
                          </div>

                          <button
                            type="submit"
                            disabled={idRequestStatus === 'submitting'}
                            className="w-full bg-asceta-blue hover:bg-asceta-dark-blue text-white text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 mt-4"
                          >
                            {idRequestStatus === 'submitting' ? (
                              <>
                                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                                Processing Request...
                              </>
                            ) : (
                              <>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 009 11V7a4 4 0 00-8 0v4c0 2.508-.602 4.908-1.748 7.038" />
                                </svg>
                                Submit ID Card Request
                              </>
                            )}
                          </button>
                        </form>
                      )}
                    </div>

                    {/* Right pane: Real-time Preview */}
                    <div className="w-full lg:w-80 flex flex-col items-center justify-center bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm self-stretch min-h-[420px]">
                      <span className="text-[9px] font-extrabold uppercase tracking-widest text-slate-400 mb-4 block">
                        ID CARD REAL-TIME PREVIEW
                      </span>

                      {/* Vertical ID Card */}
                      <div className="w-64 h-[370px] bg-gradient-to-b from-[#101b3b] via-[#1a2d61] to-[#101b3b] text-white rounded-3xl shadow-xl relative border-2 border-asceta-gold overflow-hidden flex flex-col items-center justify-between p-4 font-sans text-center no-print">
                        {/* Rotating Watermark Logo in background */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
                          <img
                            src="/images/logo.png"
                            alt="watermark"
                            className="w-48 h-48 animate-[spin_40s_linear_infinite]"
                          />
                        </div>

                        {/* ID Header */}
                        <div className="w-full pb-2 border-b border-white/10 flex flex-col items-center gap-1">
                          <div className="flex items-center gap-1.5 justify-center">
                            <img
                              src="/images/logo.png"
                              alt="Logo"
                              className="w-7 h-7 rounded-full bg-white p-0.5 animate-[spin_10s_linear_infinite]"
                            />
                            <span className="text-[10px] font-extrabold tracking-wider text-white uppercase">
                              ASCETA AROCHUKWU
                            </span>
                          </div>
                          <span className="text-[7px] text-asceta-gold font-bold tracking-widest uppercase">
                            STUDENT PORTAL PROFIT ID
                          </span>
                        </div>

                        {/* Passport Frame */}
                        <div className="my-3 z-10">
                          <div className="w-24 h-24 rounded-2xl border-2 border-asceta-gold overflow-hidden bg-slate-800 flex items-center justify-center shadow-md">
                            {idPhoto ? (
                              <img src={idPhoto} alt="Passport" className="w-full h-full object-cover" />
                            ) : (
                              <svg className="w-14 h-14 text-slate-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                              </svg>
                            )}
                          </div>
                        </div>

                        {/* Details */}
                        <div className="w-full space-y-1.5 z-10 px-1 text-center">
                          <h4 className="font-extrabold text-xs text-white uppercase tracking-wide truncate">
                            {user?.firstName} {user?.lastName}
                          </h4>
                          <p className="text-[9px] font-mono text-asceta-gold font-bold">
                            ID: {user?.studentId || 'NCE/PENDING'}
                          </p>
                          
                          <div className="pt-1.5 border-t border-white/5 grid grid-cols-2 gap-y-1 text-left text-[7px] text-slate-300 font-semibold">
                            <div className="truncate pr-1">
                              <span className="text-[6px] text-slate-500 uppercase block">Dept:</span>
                              {studentDept}
                            </div>
                            <div className="text-right">
                              <span className="text-[6px] text-slate-500 uppercase block">Level:</span>
                              {studentLevel}
                            </div>
                            <div className="truncate pr-1 mt-0.5">
                              <span className="text-[6px] text-slate-500 uppercase block">Blood Gp:</span>
                              {bloodGroup || '—'}
                            </div>
                            <div className="text-right mt-0.5">
                              <span className="text-[6px] text-slate-500 uppercase block">Phone:</span>
                              {studentPhone || '—'}
                            </div>
                          </div>
                        </div>

                        {/* Barcode & Footer */}
                        <div className="w-full pt-1.5 mt-1.5 border-t border-white/10 flex flex-col items-center gap-1">
                          {/* Mock Barcode */}
                          <div className="h-6 flex items-center justify-center gap-0.5 w-full bg-white/5 py-1 rounded px-2">
                            {[1, 3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 1, 3, 1, 2, 4, 1].map((w, idx) => (
                              <div
                                key={idx}
                                className="bg-white h-full"
                                style={{ width: `${w * 0.75}px` }}
                              ></div>
                            ))}
                          </div>
                          <span className="text-[6px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">
                            VALID FOR 2025/2026 ACADEMIC SESSION
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 6: PROFILE DETAILS INTEGRATION */}
              {activeTab === 'profile' && (
                <div className="bg-white/90 backdrop-blur-md border border-slate-200/50 rounded-3xl overflow-hidden shadow-md">
                  
                  {/* Decorative Profile Banner */}
                  <div className="h-32 bg-gradient-to-r from-asceta-dark-blue to-asceta-blue relative">
                    <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-40 h-40 bg-blue-500/20 rounded-full blur-xl pointer-events-none"></div>
                  </div>

                  <div className="px-6 pb-8 sm:px-10 relative">
                    {/* Avatar Placeholder */}
                    <div className="relative -mt-16 mb-6 flex justify-center sm:justify-start">
                      <div className="w-28 h-28 bg-white border-4 border-white rounded-full shadow-lg flex items-center justify-center text-asceta-blue overflow-hidden">
                        <svg className="w-16 h-16 text-slate-350" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                        </svg>
                      </div>
                    </div>

                    {/* Profile Greeting */}
                    <div className="text-center sm:text-left mb-6 pb-6 border-b border-slate-100">
                      <h2 className="text-2xl font-extrabold text-slate-800">
                        {user?.firstName} {user?.lastName}
                      </h2>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">
                        NCE Student Portal Profile
                      </p>
                    </div>

                    {/* Profile Information List */}
                    <div className="space-y-6">
                      <h3 className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                        Administrative & Academic Details
                      </h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        
                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-150">
                          <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">
                            First Name
                          </label>
                          <p className="text-slate-800 font-bold text-sm">
                            {user?.firstName || '—'}
                          </p>
                        </div>

                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-150">
                          <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">
                            Last Name
                          </label>
                          <p className="text-slate-800 font-bold text-sm">
                            {user?.lastName || '—'}
                          </p>
                        </div>

                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-150">
                          <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">
                            Email Address
                          </label>
                          <p className="text-slate-800 font-bold text-sm">
                            {user?.email || '—'}
                          </p>
                        </div>

                        {user?.studentId && (
                          <div className="bg-slate-50 p-4 rounded-xl border border-slate-150">
                            <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">
                              Student Matric/ID
                            </label>
                            <p className="text-slate-800 font-bold text-sm font-mono">
                              {user.studentId}
                            </p>
                          </div>
                        )}

                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-150">
                          <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">
                            Academic School
                          </label>
                          <p className="text-slate-800 font-bold text-sm">
                            {studentSchool}
                          </p>
                        </div>

                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-150">
                          <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">
                            Department
                          </label>
                          <p className="text-slate-800 font-bold text-sm">
                            {studentDept}
                          </p>
                        </div>

                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-150">
                          <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">
                            Academic Level
                          </label>
                          <p className="text-slate-800 font-bold text-sm">
                            {studentLevel}
                          </p>
                        </div>

                        <div className="bg-slate-50 p-4 rounded-xl border border-slate-150">
                          <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">
                            Account Role
                          </label>
                          <p className="text-slate-800 font-bold text-sm capitalize">
                            {user?.role || '—'}
                          </p>
                        </div>

                      </div>

                      {/* Request profile modification */}
                      <div className="pt-6 border-t border-slate-100">
                        {profileMsg ? (
                          <div className="bg-blue-50 border border-blue-200 text-asceta-blue p-4 rounded-xl text-xs font-semibold">
                            {profileMsg}
                          </div>
                        ) : (
                          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-150">
                            <div>
                              <h4 className="font-bold text-slate-800 text-sm">Need to update your academic records?</h4>
                              <p className="text-slate-500 text-xs mt-1 leading-relaxed max-w-md">
                                Course details, department changes, or names must be officially processed by the ASCETA Registry & ICT Directorate.
                              </p>
                            </div>
                            <button
                              onClick={() => {
                                setProfileMsg("Your update ticket request has been logged. Please visit the ICT helpdesk at the administrative building with your original certificates for verification.");
                              }}
                              className="bg-asceta-blue hover:bg-asceta-dark-blue text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl transition-all shadow-sm shrink-0"
                            >
                              Request Update
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* TAB 9: STUDENT REGISTRATION SLIP SCREEN */}
              {activeTab === 'studentreg' && (
                <div className="bg-white/90 backdrop-blur-md border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-md">
                  <div className="mb-6 pb-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-800">Semester Registration</h2>
                      <p className="text-slate-500 text-xs mt-1">Verify active semester enrollment and print registration slips</p>
                    </div>
                    {isRegistered && (
                      <button
                        onClick={() => {
                          setShowRegSlipPreview(true);
                          setTimeout(() => window.print(), 100);
                        }}
                        className="bg-asceta-blue hover:bg-asceta-dark-blue text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                        </svg>
                        Print Slip
                      </button>
                    )}
                  </div>

                  {!isRegistered ? (
                    <div className="text-center py-16 px-4 bg-slate-50 rounded-3xl border border-dashed border-slate-200 max-w-xl mx-auto my-8">
                      <div className="w-16 h-16 bg-red-50 text-asceta-red rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-bold text-slate-800 mb-2">No Active Course Enrollment</h3>
                      <p className="text-slate-500 text-xs leading-relaxed mb-6 max-w-sm mx-auto">
                        You have not completed course registration for the 2025/2026 academic year. Please proceed to the Course Enrollment page to select your courses.
                      </p>
                      <button
                        onClick={() => setActiveTab('courses')}
                        className="bg-asceta-blue hover:bg-asceta-dark-blue text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl transition-all shadow-md inline-flex items-center gap-2"
                      >
                        Start Course Registration
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                      </button>
                    </div>
                  ) : (
                    <div className="border-2 border-slate-200 p-6 sm:p-8 rounded-3xl bg-white text-slate-800 font-serif max-w-3xl mx-auto shadow-sm my-6">
                      <div className="text-center pb-4 border-b-2 border-slate-800 mb-6">
                        <h2 className="text-xl font-bold uppercase tracking-wide">ABIA STATE COLLEGE OF EDUCATION (TECHNICAL) AROCHUKWU</h2>
                        <p className="text-xs uppercase font-extrabold tracking-widest mt-1 text-slate-500">OFFICE OF THE REGISTRAR • ACADEMIC REGISTRY</p>
                        <p className="text-xs uppercase tracking-widest mt-0.5 font-bold text-slate-700">2025/2026 Course Registration Slip</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-xs mb-6 border-b border-slate-200 pb-4 font-sans text-slate-600">
                        <p><strong className="text-slate-850 font-extrabold">Student Name:</strong> {user?.firstName} {user?.lastName}</p>
                        <p><strong className="text-slate-850 font-extrabold">Matriculation No:</strong> {user?.studentId || '—'}</p>
                        <p><strong className="text-slate-850 font-extrabold">Academic School:</strong> {studentSchool}</p>
                        <p><strong className="text-slate-850 font-extrabold">Department:</strong> {studentDept}</p>
                        <p><strong className="text-slate-850 font-extrabold">Academic Level:</strong> {studentLevel}</p>
                        <p><strong className="text-slate-850 font-extrabold">Registered Semester:</strong> {regSemester}</p>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs border-collapse font-sans">
                          <thead>
                            <tr className="border-y border-slate-800 font-extrabold uppercase text-slate-800">
                              <th className="py-2.5 px-2 w-28">Course Code</th>
                              <th className="py-2.5 px-2">Course Title</th>
                              <th className="py-2.5 px-2 text-center w-20">Units</th>
                              <th className="py-2.5 px-2 text-center w-24">Type</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100 font-medium text-slate-750">
                            {registeredCourses.map((c) => (
                              <tr key={c.code}>
                                <td className="py-2 px-2 font-mono font-bold text-slate-900">{c.code}</td>
                                <td className="py-2 px-2">{c.title}</td>
                                <td className="py-2 px-2 text-center">{c.units} Credits</td>
                                <td className="py-2 px-2 text-center uppercase">{c.category}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="flex justify-between items-center text-xs border-t border-slate-800 pt-4 mt-4 font-bold font-sans text-slate-850">
                        <span>Total Course Load</span>
                        <span>{registeredCourses.reduce((sum, c) => sum + c.units, 0)} Units</span>
                      </div>

                      <div className="grid grid-cols-3 gap-6 pt-16 text-center text-[10px] font-sans font-extrabold uppercase text-slate-400">
                        <div className="border-t border-slate-300 pt-2">
                          <p>Student's Signature</p>
                          <p className="text-[8px] text-slate-400 mt-1 font-semibold">Date: {new Date().toLocaleDateString()}</p>
                        </div>
                        <div className="border-t border-slate-300 pt-2">
                          <p>HOD's Signature</p>
                          <p className="text-[8px] text-slate-400 mt-1 font-semibold">Department Head</p>
                        </div>
                        <div className="border-t border-slate-300 pt-2">
                          <p>Dean's Signature</p>
                          <p className="text-[8px] text-slate-400 mt-1 font-semibold">Academic School Dean</p>
                        </div>
                      </div>

                      <div className="mt-8 border border-dashed border-red-500/30 p-4 rounded-xl flex items-center justify-between text-[10px] bg-red-50/10 font-sans">
                        <div>
                          <p className="font-bold text-red-700">Digital Registry Stamp</p>
                          <p className="text-slate-500 mt-0.5">Approved & Stamped electronically via ASCETA Core Registrar Nodes.</p>
                        </div>
                        <div className="w-10 h-10 border border-red-500 rounded-full flex items-center justify-center font-bold text-red-500 rotate-12">
                          APPROVED
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 10: DIGITAL RECEIPTS PORTAL SCREEN */}
              {activeTab === 'receipt' && (
                <div className="bg-white/90 backdrop-blur-md border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-md">
                  <div className="mb-6 pb-6 border-b border-slate-100">
                    <h2 className="text-2xl font-extrabold text-slate-800">Digital Receipts</h2>
                    <p className="text-slate-500 text-xs mt-1">Browse completed bursary transactions and print official receipts</p>
                  </div>

                  {feeSchedule.filter(fee => paidFeeIds.includes(fee.id)).length === 0 ? (
                    <div className="text-center py-16 px-4 bg-slate-50 rounded-3xl border border-dashed border-slate-200 max-w-xl mx-auto my-8">
                      <div className="w-16 h-16 bg-blue-50 text-asceta-blue rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-bold text-slate-800 mb-2">No Payment Receipts Found</h3>
                      <p className="text-slate-500 text-xs leading-relaxed mb-6 max-w-sm mx-auto">
                        You have not completed any portal fee payments for this session yet. Once you complete a payment under the Financials tab, the digital receipt will appear here.
                      </p>
                      <button
                        onClick={() => setActiveTab('finance')}
                        className="bg-asceta-blue hover:bg-asceta-dark-blue text-white text-xs font-bold uppercase tracking-wider px-6 py-3 rounded-xl transition-all shadow-md inline-flex items-center gap-2"
                      >
                        Go to Financials
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      {/* Left Column: Selector */}
                      <div className="lg:col-span-5 space-y-3">
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block px-1">Select Completed Payment</span>
                        <div className="space-y-3 max-h-[55vh] overflow-y-auto pr-1">
                          {feeSchedule
                            .filter(fee => paidFeeIds.includes(fee.id))
                            .map(fee => {
                              const isSelected = receiptData?.feeItem.id === fee.id;
                              return (
                                <button
                                  key={fee.id}
                                  onClick={() => handleSelectReceipt(fee)}
                                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex justify-between items-center group ${
                                    isSelected
                                      ? 'bg-asceta-blue/5 border-asceta-blue/40 shadow-sm'
                                      : 'bg-white border-slate-100 hover:border-slate-350 hover:shadow-sm'
                                  }`}
                                >
                                  <div className="min-w-0 pr-2">
                                    <h4 className={`font-bold text-sm truncate ${isSelected ? 'text-asceta-blue' : 'text-slate-800'}`}>{fee.name}</h4>
                                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-1 block">{fee.category}</span>
                                  </div>
                                  <div className="text-right shrink-0">
                                    <span className="font-mono font-bold text-xs block text-slate-700">₦{fee.amount.toLocaleString()}.00</span>
                                    <span className="text-[9px] font-extrabold bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full border border-emerald-100/50 inline-block mt-1">PAID</span>
                                  </div>
                                </button>
                              );
                            })}
                        </div>
                      </div>

                      {/* Right Column: Receipt Live Preview */}
                      <div className="lg:col-span-7 space-y-4">
                        <div className="flex justify-between items-center px-1">
                          <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">Live Document Preview</span>
                          {receiptData && (
                            <button
                              onClick={triggerPrint}
                              className="bg-asceta-blue hover:bg-asceta-dark-blue text-white text-[10px] font-extrabold uppercase tracking-wider px-4 py-2 rounded-xl shadow-sm transition-all flex items-center gap-1.5"
                            >
                              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                              </svg>
                              Print Receipt
                            </button>
                          )}
                        </div>

                        {receiptData ? (
                          <div className="border-2 border-slate-200 p-6 sm:p-8 rounded-3xl bg-white text-slate-800 font-serif shadow-sm">
                            <div className="text-center pb-4 border-b-2 border-slate-800 mb-6">
                              <h2 className="text-xl font-bold uppercase tracking-wide">ABIA STATE COLLEGE OF EDUCATION (TECHNICAL) AROCHUKWU</h2>
                              <p className="text-xs uppercase font-extrabold tracking-widest mt-1 text-slate-500">DIGITAL BURSARY DIVISION • PAYMENT RECEIPT</p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-xs mb-6 border-b border-slate-200 pb-4 font-sans text-slate-600">
                              <p><strong className="text-slate-800 font-bold">Receipt Number:</strong> {receiptData.txnRef}</p>
                              <p><strong className="text-slate-800 font-bold">Transaction Date:</strong> {receiptData.dateStr}</p>
                              <p><strong className="text-slate-800 font-bold">Student Name:</strong> {user?.firstName} {user?.lastName}</p>
                              <p><strong className="text-slate-800 font-bold">Matriculation No:</strong> {user?.studentId || '—'}</p>
                              <p><strong className="text-slate-800 font-bold">Department:</strong> {studentDept}</p>
                              <p><strong className="text-slate-800 font-bold">Academic Level:</strong> {studentLevel}</p>
                            </div>

                            <table className="w-full text-left text-xs border-collapse font-sans">
                              <thead>
                                <tr className="border-y border-slate-800 font-extrabold uppercase text-slate-800">
                                  <th className="py-2.5 px-2">Item Description</th>
                                  <th className="py-2.5 px-2">Payment Category</th>
                                  <th className="py-2.5 px-2 text-right">Amount Paid</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100 font-medium text-slate-705">
                                <tr>
                                  <td className="py-3 px-2 font-bold text-slate-900">{receiptData.feeItem.name}</td>
                                  <td className="py-3 px-2 uppercase">{receiptData.feeItem.category}</td>
                                  <td className="py-3 px-2 text-right font-mono font-bold text-slate-900">₦{receiptData.feeItem.amount.toLocaleString()}.00</td>
                                </tr>
                              </tbody>
                            </table>

                            <div className="flex justify-between items-center text-xs border-t border-slate-800 pt-4 mt-6 font-bold font-sans text-slate-900">
                              <span>Total Amount Settled</span>
                              <span className="font-mono text-sm">₦{receiptData.feeItem.amount.toLocaleString()}.00</span>
                            </div>

                            <div className="mt-8 border border-dashed border-emerald-500/30 p-4 rounded-xl flex items-center justify-between text-[10px] bg-emerald-50/10 font-sans">
                              <div>
                                <p className="font-bold text-emerald-700">Digital Bursary Stamp</p>
                                <p className="text-slate-500 mt-0.5">Verified & Processed electronically via ASCETA core financial gateway nodes.</p>
                              </div>
                              <div className="w-12 h-12 border border-emerald-500 rounded-full flex items-center justify-center font-bold text-emerald-500 rotate-12 shrink-0">
                                PAID / SUCCESS
                              </div>
                            </div>

                            <div className="mt-10 text-center text-[8px] font-sans font-extrabold uppercase text-slate-400">
                              <p>This is a computer-generated transaction record. No manual signature is required.</p>
                            </div>
                          </div>
                        ) : (
                          <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-150 text-slate-450 text-xs">
                            Select a transaction from the left to view the official receipt preview.
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 11: ARCHIVED SEMESTER REGISTRATIONS SCREEN */}
              {activeTab === 'oldreg' && (
                <div className="bg-white/90 backdrop-blur-md border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-md">
                  <div className="mb-6 pb-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-800">Archived Registrations</h2>
                      <p className="text-slate-500 text-xs mt-1">Access and print archived course slips from past semesters</p>
                    </div>
                    {oldRegCourses.length > 0 && (
                      <button
                        onClick={triggerPrint}
                        className="bg-asceta-blue hover:bg-asceta-dark-blue text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded-xl shadow-md transition-all flex items-center gap-2"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                        </svg>
                        Print Archived Slip
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Column: Semester Selector */}
                    <div className="lg:col-span-5 space-y-3">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block px-1">Select Academic Semester</span>
                      <div className="space-y-3">
                        {[
                          '1st Semester 2024/2025',
                          '2nd Semester 2024/2025',
                          '1st Semester 2023/2024',
                          '2nd Semester 2023/2024'
                        ].map(sem => {
                          const isSelected = oldRegSemester === sem;
                          return (
                            <button
                              key={sem}
                              onClick={() => {
                                setOldRegSemester(sem);
                                setOldRegCourses(getOldSemesterCourses(sem));
                              }}
                              className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex justify-between items-center group ${
                                isSelected
                                  ? 'bg-asceta-blue/5 border-asceta-blue/40 shadow-sm'
                                  : 'bg-white border-slate-100 hover:border-slate-300 hover:shadow-sm'
                              }`}
                            >
                              <div>
                                <h4 className={`font-bold text-sm ${isSelected ? 'text-asceta-blue' : 'text-slate-800'}`}>{sem.split(' 2')[0]}</h4>
                                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mt-1 block">Session {sem.split(' ').pop()}</span>
                              </div>
                              <div className="text-right shrink-0">
                                <span className="text-[10px] font-extrabold bg-indigo-50 text-indigo-600 px-2 py-1 rounded-full border border-indigo-100/50 inline-block font-sans">ARCHIVED</span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Right Column: Live Slip Preview */}
                    <div className="lg:col-span-7 space-y-4">
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block px-1">Live Slip Preview</span>
                      
                      {oldRegCourses.length > 0 ? (
                        <div className="border-2 border-slate-200 p-6 sm:p-8 rounded-3xl bg-white text-slate-800 font-serif shadow-sm">
                          <div className="text-center pb-4 border-b-2 border-slate-800 mb-6">
                            <h2 className="text-xl font-bold uppercase tracking-wide">ABIA STATE COLLEGE OF EDUCATION (TECHNICAL) AROCHUKWU</h2>
                            <p className="text-xs uppercase font-extrabold tracking-widest mt-1 text-slate-500">OFFICE OF THE REGISTRAR • ACADEMIC REGISTRY</p>
                            <p className="text-xs uppercase tracking-widest mt-0.5 font-bold text-slate-700">{oldRegSemester} Course Registration Slip</p>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-xs mb-6 border-b border-slate-200 pb-4 font-sans text-slate-600">
                            <p><strong className="text-slate-850 font-extrabold">Student Name:</strong> {user?.firstName} {user?.lastName}</p>
                            <p><strong className="text-slate-850 font-extrabold">Matriculation No:</strong> {user?.studentId || '—'}</p>
                            <p><strong className="text-slate-850 font-extrabold">Academic School:</strong> {studentSchool}</p>
                            <p><strong className="text-slate-850 font-extrabold">Department:</strong> {studentDept}</p>
                            <p><strong className="text-slate-850 font-extrabold">Academic Level:</strong> {oldRegSemester.includes('2024/2025') ? '100 Level' : '100 Level'}</p>
                            <p><strong className="text-slate-850 font-extrabold">Registered Semester:</strong> {oldRegSemester.split(' ')[0] + ' ' + oldRegSemester.split(' ')[1]}</p>
                          </div>

                          <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs border-collapse font-sans">
                              <thead>
                                <tr className="border-y border-slate-800 font-extrabold uppercase text-slate-800">
                                  <th className="py-2.5 px-2 w-28">Course Code</th>
                                  <th className="py-2.5 px-2">Course Title</th>
                                  <th className="py-2.5 px-2 text-center w-20">Units</th>
                                  <th className="py-2.5 px-2 text-center w-24">Type</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-100 font-medium text-slate-750">
                                {oldRegCourses.map((c) => (
                                  <tr key={c.code}>
                                    <td className="py-2 px-2 font-mono font-bold text-slate-900">{c.code}</td>
                                    <td className="py-2 px-2">{c.title}</td>
                                    <td className="py-2 px-2 text-center">{c.units} Credits</td>
                                    <td className="py-2 px-2 text-center uppercase">{c.category}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          <div className="flex justify-between items-center text-xs border-t border-slate-800 pt-4 mt-4 font-bold font-sans text-slate-850">
                            <span>Total Course Load</span>
                            <span>{oldRegCourses.reduce((sum, c) => sum + c.units, 0)} Units</span>
                          </div>

                          <div className="grid grid-cols-3 gap-6 pt-16 text-center text-[10px] font-sans font-extrabold uppercase text-slate-400">
                            <div className="border-t border-slate-300 pt-2">
                              <p>Student's Signature</p>
                              <p className="text-[8px] text-slate-400 mt-1 font-semibold">Date: {new Date().toLocaleDateString()}</p>
                            </div>
                            <div className="border-t border-slate-300 pt-2">
                              <p>HOD's Signature</p>
                              <p className="text-[8px] text-slate-400 mt-1 font-semibold">Department Head</p>
                            </div>
                            <div className="border-t border-slate-300 pt-2">
                              <p>Dean's Signature</p>
                              <p className="text-[8px] text-slate-400 mt-1 font-semibold">Academic School Dean</p>
                            </div>
                          </div>

                          <div className="mt-8 border border-dashed border-red-500/30 p-4 rounded-xl flex items-center justify-between text-[10px] bg-red-50/10 font-sans font-extrabold">
                            <div>
                              <p className="text-red-700 font-bold">Digital Registry Stamp</p>
                              <p className="text-slate-500 mt-0.5 font-normal">Approved & Stamped electronically via ASCETA Core Registrar Nodes.</p>
                            </div>
                            <div className="w-10 h-10 border border-red-500 rounded-full flex items-center justify-center font-bold text-red-500 rotate-12">
                              APPROVED
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="text-center py-20 bg-slate-50 rounded-3xl border border-slate-150 text-slate-400 text-xs">
                          Select an academic semester from the left to view the archived registration slip preview.
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

            </div>

          </div>

        </div>
      </div>

      {/* 15. INTERACTIVE PAYMENT CHECKOUT MODAL */}
      {showPaymentModal && paymentTarget && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-slate-100 overflow-hidden transform scale-100 transition-all duration-300">
            <div className="bg-gradient-to-r from-asceta-dark-blue to-asceta-blue text-white p-6 relative">
              <h3 className="text-lg font-extrabold uppercase tracking-wide">SECURE BILL PAYMENT</h3>
              <p className="text-blue-200 text-xs mt-1">ASCETA Digital Bursary Systems</p>
              <button
                onClick={() => setShowPaymentModal(false)}
                className="absolute top-4 right-4 text-white/80 hover:text-white"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleCheckoutSubmit} className="p-6 space-y-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-150 flex justify-between items-center">
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">Paying For:</span>
                  <span className="font-bold text-slate-700 text-sm block mt-0.5">{paymentTarget.name}</span>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">Total Due:</span>
                  <span className="font-mono font-bold text-asceta-blue text-lg block mt-0.5">₦{paymentTarget.amount.toLocaleString()}</span>
                </div>
              </div>

              {/* Checkout Form Inputs */}
              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">Cardholder Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-asceta-blue"
                />
              </div>

              <div>
                <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">Card Number</label>
                <input
                  type="text"
                  required
                  maxLength={19}
                  placeholder="xxxx xxxx xxxx xxxx"
                  value={cardNumber}
                  onChange={(e) => {
                    const clean = e.target.value.replace(/[^0-9]/g, '');
                    const chunked = clean.match(/.{1,4}/g)?.join(' ') || clean;
                    setCardNumber(chunked);
                  }}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-asceta-blue font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">Expiry Date</label>
                  <input
                    type="text"
                    required
                    maxLength={5}
                    placeholder="MM/YY"
                    value={cardExpiry}
                    onChange={(e) => {
                      const clean = e.target.value.replace(/[^0-9]/g, '');
                      if (clean.length > 2) {
                        setCardExpiry(`${clean.slice(0, 2)}/${clean.slice(2, 4)}`);
                      } else {
                        setCardExpiry(clean);
                      }
                    }}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-asceta-blue font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">CVV</label>
                  <input
                    type="password"
                    required
                    maxLength={3}
                    placeholder="***"
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, ''))}
                    className="w-full px-3 py-2 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-asceta-blue font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={processingPayment}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider py-3.5 rounded-xl mt-6 shadow-md transition-all flex items-center justify-center gap-2"
              >
                {processingPayment ? (
                  <>
                    <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Authorizing Transaction...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                    Securely Authorize Payment
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 18. HIDDEN EMBEDDED PRINT LAYOUT (Triggers when window.print() is executed) */}
      <div id="printable-area" className="hidden print:block">
        
        {/* Printable Course Slip */}
        {showRegSlipPreview && (
          <div className="p-6">
            <div className="text-center pb-4 border-b border-black mb-6">
              <h2 className="text-xl font-bold uppercase tracking-wide">ABIA STATE COLLEGE OF EDUCATION (TECHNICAL) AROCHUKWU</h2>
              <p className="text-xs uppercase font-bold tracking-widest mt-1">OFFICE OF THE REGISTRAR • ACADEMIC REGISTRY</p>
              <p className="text-xs uppercase tracking-widest mt-0.5 font-bold">2025/2026 Course Registration Slip</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs mb-6 border-b border-black pb-4">
              <p><strong>Student Name:</strong> {user?.firstName} {user?.lastName}</p>
              <p><strong>Matriculation No:</strong> {user?.studentId || '—'}</p>
              <p><strong>Academic School:</strong> {studentSchool}</p>
              <p><strong>Department:</strong> {studentDept}</p>
              <p><strong>Academic Level:</strong> {studentLevel}</p>
              <p><strong>Registered Semester:</strong> {regSemester}</p>
            </div>

            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-y border-black font-bold uppercase">
                  <th className="py-2.5 px-2 w-28">Course Code</th>
                  <th className="py-2.5 px-2">Course Title</th>
                  <th className="py-2.5 px-2 text-center w-20">Units</th>
                  <th className="py-2.5 px-2 text-center w-24">Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-300 font-medium">
                {registeredCourses.map((c) => (
                  <tr key={c.code}>
                    <td className="py-2 px-2 font-mono font-bold">{c.code}</td>
                    <td className="py-2 px-2">{c.title}</td>
                    <td className="py-2 px-2 text-center">{c.units} Credits</td>
                    <td className="py-2 px-2 text-center uppercase">{c.category}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-between items-center text-xs border-t border-black pt-4 mt-4 font-bold">
              <span>Total Course Load</span>
              <span>{registeredCourses.reduce((sum, c) => sum + c.units, 0)} Units</span>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-16 text-center text-[10px] uppercase font-bold">
              <div className="border-t border-black pt-2">
                <p>Student's Signature</p>
                <p className="text-[8px] text-gray-500 mt-1 font-semibold">Date: {new Date().toLocaleDateString()}</p>
              </div>
              <div className="border-t border-black pt-2">
                <p>HOD's Signature</p>
                <p className="text-[8px] text-gray-500 mt-1 font-semibold">Department Head</p>
              </div>
              <div className="border-t border-black pt-2">
                <p>Dean's Signature</p>
                <p className="text-[8px] text-gray-500 mt-1 font-semibold">Academic School Dean</p>
              </div>
            </div>

            <div className="mt-8 border-2 border-dashed border-red-500 p-4 rounded flex items-center justify-between text-[10px] bg-red-50/10">
              <div>
                <p className="font-bold text-red-700">Digital Registry Stamp</p>
                <p className="text-gray-500 mt-0.5">Approved & Stamped electronically via ASCETA Core Registrar Nodes.</p>
              </div>
              <div className="w-10 h-10 border-2 border-red-500 rounded-full flex items-center justify-center font-bold text-red-500 rotate-12">
                APPROVED
              </div>
            </div>
          </div>
        )}

        {/* Printable Payment Receipt */}
        {showReceiptPreview && receiptData && (
          <div className="p-6">
            <div className="text-center pb-4 border-b border-black mb-6">
              <h2 className="text-xl font-bold uppercase tracking-wide">ABIA STATE COLLEGE OF EDUCATION (TECHNICAL) AROCHUKWU</h2>
              <p className="text-xs uppercase font-bold tracking-widest mt-1">DIGITAL BURSARY DIVISION • PAYMENT RECEIPT</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs mb-6 border-b border-black pb-4">
              <p><strong>Receipt Number:</strong> {receiptData.txnRef}</p>
              <p><strong>Transaction Date:</strong> {receiptData.dateStr}</p>
              <p><strong>Student Name:</strong> {user?.firstName} {user?.lastName}</p>
              <p><strong>Matriculation No:</strong> {user?.studentId || '—'}</p>
              <p><strong>Department:</strong> {studentDept}</p>
              <p><strong>Academic Level:</strong> {studentLevel}</p>
            </div>

            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-y border-black font-bold uppercase">
                  <th className="py-2.5 px-2">Item Description</th>
                  <th className="py-2.5 px-2">Payment Category</th>
                  <th className="py-2.5 px-2 text-right">Amount Paid</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-300 font-medium text-gray-700">
                <tr>
                  <td className="py-3 px-2 font-bold text-black">{receiptData.feeItem.name}</td>
                  <td className="py-3 px-2 uppercase">{receiptData.feeItem.category}</td>
                  <td className="py-3 px-2 text-right font-mono font-bold text-black">₦{receiptData.feeItem.amount.toLocaleString()}.00</td>
                </tr>
              </tbody>
            </table>

            <div className="flex justify-between items-center text-xs border-t border-black pt-4 mt-6 font-bold">
              <span>Total Amount Settled</span>
              <span className="font-mono text-sm">₦{receiptData.feeItem.amount.toLocaleString()}.00</span>
            </div>

            <div className="mt-8 border-2 border-dashed border-emerald-500 p-4 rounded flex items-center justify-between text-[10px] bg-emerald-50/10">
              <div>
                <p className="font-bold text-emerald-700">Digital Bursary Stamp</p>
                <p className="text-gray-500 mt-0.5">Verified & Processed electronically via ASCETA core financial gateway nodes.</p>
              </div>
              <div className="w-12 h-12 border-2 border-emerald-500 rounded-full flex items-center justify-center font-bold text-emerald-500 rotate-12 shrink-0">
                PAID / SUCCESS
              </div>
            </div>

            <div className="mt-12 text-center text-[9px] font-sans font-extrabold uppercase text-slate-400">
              <p>This is a computer-generated transaction record. No manual signature is required.</p>
            </div>
          </div>
        )}

        {/* Printable Old Registration Slip */}
        {showOldRegSlipPreview && (
          <div className="p-6">
            <div className="text-center pb-4 border-b border-black mb-6">
              <h2 className="text-xl font-bold uppercase tracking-wide">ABIA STATE COLLEGE OF EDUCATION (TECHNICAL) AROCHUKWU</h2>
              <p className="text-xs uppercase font-bold tracking-widest mt-1">OFFICE OF THE REGISTRAR • ACADEMIC REGISTRY</p>
              <p className="text-xs uppercase tracking-widest mt-0.5 font-bold">{oldRegSemester} Course Registration Slip</p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs mb-6 border-b border-black pb-4">
              <p><strong>Student Name:</strong> {user?.firstName} {user?.lastName}</p>
              <p><strong>Matriculation No:</strong> {user?.studentId || '—'}</p>
              <p><strong>Academic School:</strong> {studentSchool}</p>
              <p><strong>Department:</strong> {studentDept}</p>
              <p><strong>Academic Level:</strong> {oldRegSemester.includes('2024/2025') ? '100 Level' : '100 Level'}</p>
              <p><strong>Registered Semester:</strong> {oldRegSemester.split(' ')[0] + ' ' + oldRegSemester.split(' ')[1]}</p>
            </div>

            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-y border-black font-bold uppercase">
                  <th className="py-2.5 px-2 w-28">Course Code</th>
                  <th className="py-2.5 px-2">Course Title</th>
                  <th className="py-2.5 px-2 text-center w-20">Units</th>
                  <th className="py-2.5 px-2 text-center w-24">Type</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-300 font-medium">
                {oldRegCourses.map((c) => (
                  <tr key={c.code}>
                    <td className="py-2 px-2 font-mono font-bold">{c.code}</td>
                    <td className="py-2 px-2">{c.title}</td>
                    <td className="py-2 px-2 text-center">{c.units} Credits</td>
                    <td className="py-2 px-2 text-center uppercase">{c.category}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="flex justify-between items-center text-xs border-t border-black pt-4 mt-4 font-bold">
              <span>Total Course Load</span>
              <span>{oldRegCourses.reduce((sum, c) => sum + c.units, 0)} Units</span>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-16 text-center text-[10px] uppercase font-bold">
              <div className="border-t border-black pt-2">
                <p>Student's Signature</p>
                <p className="text-[8px] text-gray-500 mt-1 font-semibold">Date: {new Date().toLocaleDateString()}</p>
              </div>
              <div className="border-t border-black pt-2">
                <p>HOD's Signature</p>
                <p className="text-[8px] text-gray-500 mt-1 font-semibold">Department Head</p>
              </div>
              <div className="border-t border-black pt-2">
                <p>Dean's Signature</p>
                <p className="text-[8px] text-gray-500 mt-1 font-semibold">Academic School Dean</p>
              </div>
            </div>

            <div className="mt-8 border-2 border-dashed border-red-500 p-4 rounded flex items-center justify-between text-[10px] bg-red-50/10">
              <div>
                <p className="font-bold text-red-700">Digital Registry Stamp</p>
                <p className="text-gray-500 mt-0.5">Approved & Stamped electronically via ASCETA Core Registrar Nodes.</p>
              </div>
              <div className="w-10 h-10 border-2 border-red-500 rounded-full flex items-center justify-center font-bold text-red-500 rotate-12">
                APPROVED
              </div>
            </div>
          </div>
        )}

        {/* Printable Student ID Card */}
        {idRequestStatus === 'success' && activeTab === 'idrequest' && (
          <div className="p-6 flex flex-col items-center justify-center min-h-screen">
            <div className="w-[3.375in] h-[2.125in] border-2 border-black p-4 rounded-xl flex flex-col justify-between text-black font-sans relative overflow-hidden bg-white">
              {/* Card Title */}
              <div className="text-center border-b border-black pb-1.5 flex items-center justify-center gap-1">
                <span className="font-bold text-xs uppercase tracking-wide">ABIA STATE COLLEGE OF EDUCATION (TECHNICAL) AROCHUKWU</span>
              </div>

              {/* ID Details Layout */}
              <div className="flex gap-4 items-center my-2">
                <div className="w-[0.9in] h-[0.9in] border border-black rounded bg-gray-100 flex items-center justify-center overflow-hidden shrink-0">
                  {idPhoto ? (
                    <img src={idPhoto} alt="Passport" className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-[10px] text-gray-400 font-bold text-center">PASSPORT</div>
                  )}
                </div>
                <div className="text-[10px] leading-tight space-y-0.5 min-w-0">
                  <p className="font-bold uppercase truncate">Name: {user?.firstName} {user?.lastName}</p>
                  <p className="font-mono">Matric: {user?.studentId || 'PENDING'}</p>
                  <p className="truncate">Dept: {studentDept}</p>
                  <p>Level: {studentLevel}</p>
                  <p>Blood Group: {bloodGroup}</p>
                </div>
              </div>

              {/* Barcode & Footer */}
              <div className="border-t border-black pt-1 flex justify-between items-center text-[8px] font-bold">
                <span>PORTAL STUDENT ID CARD</span>
                <span className="font-mono">VAL: 2025/2026</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </>
  );
};

export default Dashboard;
