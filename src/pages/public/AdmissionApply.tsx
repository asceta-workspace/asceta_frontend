import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import BackgroundMotion from '../../components/BackgroundMotion';
import { useAdControlSync } from '../../utils/adControlSync';

type Tab = 'new' | 'continue';
type ViewState = 'form' | 'success' | 'completed';

// Backend base URL for static files (images)
const BACKEND_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:8000';

const AdmissionApply = () => {
  const navigate = useNavigate();
  const [formStatus, setFormStatus] = useState(() => {
    return localStorage.getItem("asceta_application_form_status") || "open";
  });
  const [closedMessage, setClosedMessage] = useState("");

  const syncFormStatus = useCallback((key?: string) => {
    if (!key || key === 'asceta_application_form_status') {
      const status = localStorage.getItem("asceta_application_form_status") || "open";
      setFormStatus(status);
    }
  }, []);

  useAdControlSync(syncFormStatus);

  useEffect(() => {
    let cancelled = false;
    api.get('/admission/status')
      .then((res) => {
        if (cancelled) return;
        setFormStatus(res.data?.open ? 'open' : 'closed');
        setClosedMessage(res.data?.message || '');
      })
      .catch(() => {
        // Fall back to the local status if the API is unreachable.
      });
    return () => { cancelled = true; };
  }, []);
  const [activeTab, setActiveTab] = useState<Tab>('new');
  const [viewState, setViewState] = useState<ViewState>('form');

  // Scroll to top when view state changes to success or completed
  useEffect(() => {
    if (viewState === 'success' || viewState === 'completed') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [viewState]);

  // Form mode: 'create' or 'edit'
  const [formMode, setFormMode] = useState<'create' | 'edit'>('create');
  const [__appId, setApplicationId] = useState<string>('');

  // Continue Application - Email Search
  const [searchEmail, setSearchEmail] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [_, setSearchNotFound] = useState(false);

  // Personal Information
  const [surname, setSurname] = useState('');
  const [fullName, setFullName] = useState('');
  const [sex, setSex] = useState('');
  const [maritalStatus, setMaritalStatus] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');

  // Origin Information
  const [stateOfOrigin, setStateOfOrigin] = useState('');
  const [localGovernmentArea, setLocalGovernmentArea] = useState('');
  const [permanentHomeAddress, setPermanentHomeAddress] = useState('');

  // Next of Kin Information
  const [nextOfKinName, setNextOfKinName] = useState('');
  const [nextOfKinRelationship, setNextOfKinRelationship] = useState('');
  const [nextOfKinPhone, setNextOfKinPhone] = useState('');
  const [nextOfKinAddress, setNextOfKinAddress] = useState('');

  // Academic Information
  const [college, setCollege] = useState('');
  const [department, setDepartment] = useState('');
  const [examType, setExamType] = useState('waec');
  const [jambRegNumber, setJambRegNumber] = useState('');

  // Files
  const [passportPhoto, setPassportPhoto] = useState<File | null>(null);
  const [passportPhotoPreview, setPassportPhotoPreview] = useState<string>('');
  const [existingPassportUrl, setExistingPassportUrl] = useState<string>('');

  const [resultFile, setResultFile] = useState<File | null>(null);
  const [existingResultUrl, setExistingResultUrl] = useState<string>('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Data Sources
  const nigerianStates = [
    'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
    'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 'Imo', 'Jigawa',
    'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger',
    'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
    'FCT'
  ];

  const collegesAndDepartments: Record<string, string[]> = {
    "SCHOOL OF ARTS AND SOCIAL SCIENCE": [
      "Christian Religious Studies",
      "Economics",
      "Social Studies",
      "Political Science",
      "Music"
    ],
    "SCHOOL OF EARLY CHILDHOOD CARE EDUCATION AND PRIMARY EDUCATION": [
      "Early Childhood Education",
      "Primary Education"
    ],
    "SCHOOL OF GENERAL EDUCATION": [
      "Curriculum Studies",
      "Educational Foundations",
      "Psychology/Guidance and Counselling"
    ],
    "SCHOOL OF LANGUAGES": [
      "English language",
      "Igbo Language"
    ],
    "SCHOOL OF SCIENCES": [
      "Biology Education",
      "Chemistry Education",
      "Computer Education",
      "Mathematical",
      "Physics",
      "Physical and Health Education"
    ],
    "SCHOOL OF VOCATIONAL AND TECHNICAL EDUCATION": [
      "Agricultural Education",
      "Business Education",
      "Fine and Applied Arts",
      "Home Economics",
      "Technical Education"
    ]
  };

  const collegeOptions = Object.keys(collegesAndDepartments);
  const departmentOptions = college ? collegesAndDepartments[college] || [] : [];

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setSearchEmail('');
    setSearchError('');
    setSearchNotFound(false);
    setViewState('form');
    setFormMode('create');
    clearForm();
  };

  const clearForm = () => {
    setSurname('');
    setFullName('');
    setSex('');
    setMaritalStatus('');
    setDateOfBirth('');
    setPhoneNumber('');
    setEmail('');
    setStateOfOrigin('');
    setLocalGovernmentArea('');
    setPermanentHomeAddress('');
    setNextOfKinName('');
    setNextOfKinRelationship('');
    setNextOfKinPhone('');
    setNextOfKinAddress('');
    setCollege('');
    setDepartment('');
    setExamType('waec');
    setJambRegNumber('');
    setPassportPhoto(null);
    setPassportPhotoPreview('');
    setExistingPassportUrl('');
    setResultFile(null);
    setExistingResultUrl('');
    setError('');
    setApplicationId('');
  };

  const populateForm = (data: any) => {
    setSurname(data.surname || '');
    setFullName(data.full_name || '');
    setSex(data.sex || '');
    setMaritalStatus(data.marital_status || '');
    setDateOfBirth(data.date_of_birth ? data.date_of_birth.split('T')[0] : '');
    setPhoneNumber(data.phone_number || '');
    setEmail(data.email || '');
    setStateOfOrigin(data.state_of_origin || '');
    setLocalGovernmentArea(data.local_government_area || '');
    setPermanentHomeAddress(data.permanent_home_address || '');
    setNextOfKinName(data.next_of_kin_name || '');
    setNextOfKinRelationship(data.next_of_kin_relationship || '');
    setNextOfKinPhone(data.next_of_kin_phone || data.phone_number || '');
    setNextOfKinAddress(data.next_of_kin_address || '');
    setCollege(data.college || '');
    setDepartment(data.department || '');
    setExamType(data.exam_type || 'waec');
    setJambRegNumber(data.jamb_regno || data.jamb_reg_number || '');
    setExistingPassportUrl(data.passport_photo_path || '');
    setExistingResultUrl(data.result_file_path || '');
    setApplicationId(data.id || '');
  };

  const handleSearchApplication = async () => {
    if (!searchEmail.trim()) {
      setSearchError('Please enter your email address');
      return;
    }

    setSearchLoading(true);
    setSearchError('');
    setSearchNotFound(false);

    try {
      const response = await api.get(`/admission/application/search/${searchEmail}`);

      if (response.data.completed) {
        setViewState('completed');
      } else {
        populateForm(response.data.application);
        setFormMode('edit');
        setSearchNotFound(false);
      }
    } catch (err: any) {
      console.error('Search error:', err);
      if (err.response?.status === 404) {
        setSearchNotFound(true);
        setSearchError('No application found with this email');
      } else if (err.response?.data?.message) {
        setSearchError(err.response.data.message);
      } else if (err.message?.includes('Network Error')) {
        setSearchError('Cannot connect to server. Please make sure the backend server is running.');
      } else {
        setSearchError('An error occurred. Please try again.');
      }
    } finally {
      setSearchLoading(false);
    }
  };

  const handlePassportPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        setError('Invalid file type for passport. Only JPG, PNG, and GIF files are allowed.');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setError('Passport file size too large. Maximum size is 5MB.');
        return;
      }
      setPassportPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPassportPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setError('');
    }
  };

  const handleResultFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
      if (!allowedTypes.includes(file.type)) {
        setError('Invalid result file type. Only PDF and Image files are allowed.');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setError('Result file size too large. Maximum size is 5MB.');
        return;
      }
      setResultFile(file);
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const birthDate = new Date(dateOfBirth);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();

      if (age < 16 || (age === 16 && monthDiff < 0)) {
        setError('You must be at least 16 years old to apply.');
        setLoading(false);
        return;
      }

      // Validate File Uploads
      if (!formMode || formMode === 'create') {
        if (!passportPhoto) {
          setError('Please upload your passport photograph.');
          setLoading(false);
          return;
        }
        if (!resultFile) {
          setError('Please upload your exam result(s).');
          setLoading(false);
          return;
        }
      } else if (formMode === 'edit') {
        if (!passportPhoto && !existingPassportUrl) {
          setError('Please upload your passport photograph.');
          setLoading(false);
          return;
        }
        if (!resultFile && !existingResultUrl) {
          setError('Please upload your exam result(s).');
          setLoading(false);
          return;
        }
      }

      const formData = new FormData();
      formData.append('surname', surname);
      formData.append('full_name', fullName);
      formData.append('sex', sex);
      formData.append('marital_status', maritalStatus);
      formData.append('date_of_birth', dateOfBirth);
      formData.append('phone_number', phoneNumber);
      formData.append('state_of_origin', stateOfOrigin);
      formData.append('local_government_area', localGovernmentArea);
      formData.append('permanent_home_address', permanentHomeAddress);
      formData.append('next_of_kin_name', nextOfKinName);
      formData.append('next_of_kin_relationship', nextOfKinRelationship);
      formData.append('next_of_kin_phone', nextOfKinPhone);
      formData.append('next_of_kin_address', nextOfKinAddress);
      formData.append('college', college);
      formData.append('department', department);
      formData.append('exam_type', examType);
      formData.append('jamb_regno', jambRegNumber);
      formData.append('jamb_reg_number', jambRegNumber);

      if (!formMode || formMode === 'create' || formMode === 'edit') {
        formData.append('email', email);
      }

      if (passportPhoto) {
        formData.append('passport_photo', passportPhoto);
      }

      if (resultFile) {
        formData.append('result_file', resultFile);
      }

      const response = await api.post('/admission/apply', formData);

      // Capture the created application ID
      if (response.data && response.data.application && response.data.application.id) {
        setApplicationId(response.data.application.id);
      }

      setViewState('success');
    } catch (err: any) {
      console.error('Application submission error:', err);
      if (err.response?.data?.errors) {
        const errorList = Object.values(err.response.data.errors).flat();
        setError(typeof errorList[0] === 'string' ? errorList[0] : (err.response.data.message || 'Validation failed.'));
      } else if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else if (err.message?.includes('Network Error')) {
        setError('Cannot connect to server. Please make sure the backend server is running.');
      } else {
        setError('An error occurred. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleProceedToPayment = () => {
    if (__appId) {
      navigate('/admission/payment', {
        state: {
          applicationId: __appId,
          email: email
        }
      });
    }
  };

  const handleBack = () => {
    navigate('/admission');
  };

  if (viewState === 'success') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative bg-transparent">
        <BackgroundMotion />
        <div className="max-w-2xl w-full bg-white/80 backdrop-blur-md border border-slate-200/50 shadow-2xl rounded-3xl p-10 text-center relative z-10">
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-emerald-50 border border-emerald-200 mb-6 text-emerald-600">
            <svg className="h-12 w-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-800 mb-4 uppercase tracking-tight">Application Submitted!</h2>
          <p className="text-slate-500 mb-10 text-sm leading-relaxed max-w-md mx-auto font-medium">
            Your NCE admission application has been received successfully. Please proceed to payment to complete your registration.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={handleBack} className="px-6 py-3 border border-slate-200 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-600 bg-white/70 hover:bg-slate-50 transition-colors">
              ← Back to Admissions
            </button>
            <button onClick={handleProceedToPayment} className="px-6 py-3 bg-gradient-to-r from-asceta-blue to-asceta-dark-blue hover:from-blue-700 hover:to-blue-900 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all shadow-md">
              Proceed to Payment →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (viewState === 'completed') {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative bg-transparent">
        <BackgroundMotion />
        <div className="max-w-2xl w-full bg-white/80 backdrop-blur-md border border-slate-200/50 shadow-2xl rounded-3xl p-10 text-center relative z-10">
          <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-blue-50 border border-blue-200 mb-6 text-asceta-blue">
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-800 mb-4 uppercase tracking-tight">Application Completed</h2>
          <p className="text-slate-500 mb-10 text-sm leading-relaxed max-w-md mx-auto font-medium">
            You have already successfully applied and completed the payment process for this cycle.
          </p>
          <button onClick={handleBack} className="px-6 py-3 border border-slate-200 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-600 bg-white/70 hover:bg-slate-50 transition-colors">
            ← Back to Admissions
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-16 relative overflow-hidden bg-gradient-to-br from-slate-100 via-slate-50 to-blue-100/30">
      {/* Background canvas */}
      <BackgroundMotion />

      {/* Page Header Banner */}
      <div className="bg-gradient-to-r from-asceta-dark-blue to-asceta-blue text-white py-16 px-4 relative overflow-hidden shadow-lg mb-12">
        {/* Blended Campus Image Overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-15 pointer-events-none"
          style={{ backgroundImage: `url('/images/slide_gate.jpg')` }}
        />
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-blue-500/20 rounded-full blur-2xl pointer-events-none"></div>

        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10">
          <span className="bg-asceta-gold text-slate-950 text-[10px] sm:text-xs font-extrabold px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block shadow-md">
            Now Enrolling
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-4 uppercase animate-float-slow">
            NCE Application Portal
          </h1>
          <div className="w-16 h-1 bg-asceta-gold rounded mx-auto my-4"></div>
          <p className="text-blue-100/90 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed font-semibold">
            Abia State College of Education (Technical) Arochukwu. Complete and submit the NCE application form below to begin your academic journey.
          </p>
        </div>
      </div>

      {/* Main Content Form Card */}
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/50 shadow-2xl rounded-3xl p-6 sm:p-10">
          
          {formStatus === "closed" ? (
            <div className="text-center py-12 space-y-6 animate-[fadeIn_0.3s_ease-out]">
              <div className="w-20 h-20 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-slate-800 uppercase tracking-tight">Admissions Closed</h2>
              <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                {closedMessage || "The NCE Admission Application Portal is currently closed for administrative updates. Please contact the ICT Directorate or the college admissions office for information regarding the next enrollment cycle."}
              </p>
              <div className="pt-4">
                <button
                  onClick={() => navigate('/')}
                  className="bg-[#1e326b] hover:bg-blue-900 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md"
                >
                  Return to Home
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Tab Switcher - Pill style */}
          <div className="bg-slate-100/80 p-1.5 rounded-xl mb-8 flex border border-slate-200/60 max-w-md mx-auto">
            <button
              onClick={() => handleTabChange('new')}
              className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-200 ${
                activeTab === 'new'
                  ? 'bg-asceta-blue text-white shadow-md'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              New Application
            </button>
            <button
              onClick={() => handleTabChange('continue')}
              className={`flex-1 py-2.5 text-xs font-bold uppercase tracking-wider rounded-lg transition-all duration-200 ${
                activeTab === 'continue'
                  ? 'bg-asceta-blue text-white shadow-md'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Continue Application
            </button>
          </div>

          {/* Tab Content */}
          <div>
            {/* Continue Application Tab Content */}
            {activeTab === 'continue' && formMode === 'create' && (
              <div className="max-w-xl mx-auto py-8 text-center space-y-6">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-asceta-blue flex items-center justify-center mx-auto border border-blue-100">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-800 uppercase tracking-tight">Resume Application</h3>
                  <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">Enter your registered email address below to retrieve and edit your application.</p>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <input
                    type="email"
                    value={searchEmail}
                    onChange={(e) => setSearchEmail(e.target.value)}
                    placeholder="e.g. student@asceta.edu.ng"
                    className="flex-grow px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-900 text-sm font-semibold"
                  />
                  <button
                    onClick={handleSearchApplication}
                    disabled={searchLoading}
                    className="px-6 py-2.5 bg-gradient-to-r from-asceta-blue to-asceta-dark-blue hover:from-blue-700 hover:to-blue-900 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all shadow-md disabled:opacity-50"
                  >
                    {searchLoading ? 'Searching...' : 'Continue'}
                  </button>
                </div>
                {searchError && <p className="text-xs text-asceta-red font-semibold">{searchError}</p>}
              </div>
            )}

            {/* Registration Forms */}
            {(activeTab === 'new' || (activeTab === 'continue' && formMode === 'edit')) && (
              <form onSubmit={handleSubmit} className="space-y-10">
                {formMode === 'edit' && (
                  <div className="p-4 bg-blue-50 border-l-4 border-asceta-blue text-blue-800 text-xs rounded-r-xl font-semibold">
                    You are editing an existing application. Update the necessary fields and submit to save your changes.
                  </div>
                )}

                {/* Personal Information */}
                <div className="space-y-6">
                  <div className="border-l-4 border-asceta-gold pl-3 font-extrabold uppercase text-slate-800 tracking-wider text-[10px] sm:text-xs">
                    Personal Information
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">Surname *</label>
                      <input type="text" required value={surname} onChange={e => setSurname(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-850 text-sm font-semibold" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">Full Name *</label>
                      <input type="text" required value={fullName} onChange={e => setFullName(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-850 text-sm font-semibold" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">Sex *</label>
                      <select required value={sex} onChange={e => setSex(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-850 text-sm font-semibold cursor-pointer">
                        <option value="">Select...</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">Marital Status *</label>
                      <select required value={maritalStatus} onChange={e => setMaritalStatus(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-850 text-sm font-semibold cursor-pointer">
                        <option value="">Select...</option>
                        <option value="single">Single</option>
                        <option value="married">Married</option>
                        <option value="divorced">Divorced</option>
                        <option value="widowed">Widowed</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">Date of Birth *</label>
                      <input type="date" required value={dateOfBirth} onChange={e => setDateOfBirth(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-850 text-sm font-semibold" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">Phone Number *</label>
                      <input type="tel" required value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-850 text-sm font-semibold" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">Email Address *</label>
                      <input type="email" required value={email} onChange={e => setEmail(e.target.value)} disabled={formMode === 'edit'} className={`w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-850 text-sm font-semibold ${formMode === 'edit' ? 'bg-slate-100 cursor-not-allowed text-slate-400' : ''}`} />
                    </div>
                  </div>
                </div>

                {/* Origin Information */}
                <div className="space-y-6">
                  <div className="border-l-4 border-asceta-gold pl-3 font-extrabold uppercase text-slate-800 tracking-wider text-[10px] sm:text-xs">
                    Origin Information
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">State of Origin *</label>
                      <select required value={stateOfOrigin} onChange={e => setStateOfOrigin(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-850 text-sm font-semibold cursor-pointer">
                        <option value="">Select...</option>
                        {nigerianStates.map(state => <option key={state} value={state}>{state}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">Local Government Area (LGA) *</label>
                      <input type="text" required value={localGovernmentArea} onChange={e => setLocalGovernmentArea(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-850 text-sm font-semibold" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">Permanent Home Address *</label>
                      <textarea required rows={3} value={permanentHomeAddress} onChange={e => setPermanentHomeAddress(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-850 text-sm font-semibold" />
                    </div>
                  </div>
                </div>

                {/* Next of Kin Information */}
                <div className="space-y-6">
                  <div className="border-l-4 border-asceta-gold pl-3 font-extrabold uppercase text-slate-800 tracking-wider text-[10px] sm:text-xs">
                    Next of Kin
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">Name *</label>
                      <input type="text" required value={nextOfKinName} onChange={e => setNextOfKinName(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-850 text-sm font-semibold" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">Relationship *</label>
                      <input type="text" required value={nextOfKinRelationship} onChange={e => setNextOfKinRelationship(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-850 text-sm font-semibold" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">Phone Number *</label>
                      <input type="tel" required value={nextOfKinPhone} onChange={e => setNextOfKinPhone(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-850 text-sm font-semibold" />
                    </div>
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">Address *</label>
                      <textarea required rows={3} value={nextOfKinAddress} onChange={e => setNextOfKinAddress(e.target.value)} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-850 text-sm font-semibold" />
                    </div>
                  </div>
                </div>

                {/* Academic Information */}
                <div className="space-y-6">
                  <div className="border-l-4 border-asceta-gold pl-3 font-extrabold uppercase text-slate-800 tracking-wider text-[10px] sm:text-xs">
                    Academic Program Choice
                  </div>
                  <div className="grid grid-cols-1 gap-5">
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">College / School *</label>
                      <select required value={college} onChange={e => { setCollege(e.target.value); setDepartment(''); }} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-855 text-sm font-semibold cursor-pointer">
                        <option value="">Select a College...</option>
                        {collegeOptions.map((c, i) => <option key={i} value={c}>{c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">Academic Department *</label>
                      <select required value={department} onChange={e => setDepartment(e.target.value)} disabled={!college} className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-855 text-sm font-semibold cursor-pointer disabled:opacity-50">
                        <option value="">Select a Department...</option>
                        {departmentOptions.map((d, i) => <option key={i} value={d}>{d}</option>)}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Exam Results */}
                <div className="space-y-6">
                  <div className="border-l-4 border-asceta-gold pl-3 font-extrabold uppercase text-slate-800 tracking-wider text-[10px] sm:text-xs">
                    Academic Qualification / Results
                  </div>
                  <div className="space-y-5">
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-2">Exam Certificate Type *</label>
                      <div className="flex flex-wrap gap-6 text-sm text-slate-700 font-semibold">
                        <label className="inline-flex items-center cursor-pointer">
                          <input type="radio" value="waec" checked={examType === 'waec'} onChange={e => setExamType(e.target.value)} className="form-radio text-asceta-blue h-4.5 w-4.5 focus:ring-asceta-blue/10" />
                          <span className="ml-2">WAEC</span>
                        </label>
                        <label className="inline-flex items-center cursor-pointer">
                          <input type="radio" value="neco" checked={examType === 'neco'} onChange={e => setExamType(e.target.value)} className="form-radio text-asceta-blue h-4.5 w-4.5 focus:ring-asceta-blue/10" />
                          <span className="ml-2">NECO</span>
                        </label>
                        <label className="inline-flex items-center cursor-pointer">
                          <input type="radio" value="waec_neco" checked={examType === 'waec_neco'} onChange={e => setExamType(e.target.value)} className="form-radio text-asceta-blue h-4.5 w-4.5 focus:ring-asceta-blue/10" />
                          <span className="ml-2">WAEC & NECO Combined</span>
                        </label>
                      </div>
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5">JAMB Registration Number (if applicable)</label>
                      <input type="text" value={jambRegNumber} onChange={e => setJambRegNumber(e.target.value)} placeholder="e.g., 202612345678AB" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/10 focus:border-asceta-blue transition-all text-slate-850 text-sm font-semibold" />
                    </div>
                    
                    {/* File Upload Results */}
                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/60 space-y-3">
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500">Upload Exam Result Document *</label>
                      <p className="text-[10px] text-slate-400 leading-normal">Accepted formats: PDF, PNG, JPG, JPEG (Max size: 5MB)</p>
                      <div className="pt-2">
                        <input type="file" onChange={handleResultFileChange} accept=".pdf,image/*" className="w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-asceta-blue file:text-white hover:file:bg-asceta-dark-blue cursor-pointer" />
                      </div>
                      {existingResultUrl && !resultFile && (
                        <p className="text-xs text-emerald-600 font-bold flex items-center gap-1 mt-1">
                          ✓ Result document previously uploaded.
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Passport Photo */}
                <div className="space-y-6">
                  <div className="border-l-4 border-asceta-gold pl-3 font-extrabold uppercase text-slate-800 tracking-wider text-[10px] sm:text-xs">
                    Passport Photograph
                  </div>
                  
                  <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/60 space-y-4">
                    <div>
                      <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">Upload Passport Photograph *</label>
                      <p className="text-[10px] text-slate-400 leading-normal">Accepted formats: PNG, JPG, JPEG (Max size: 5MB)</p>
                    </div>
                    
                    <div className="pt-2">
                      <input type="file" onChange={handlePassportPhotoChange} accept="image/*" className="w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-asceta-blue file:text-white hover:file:bg-asceta-dark-blue cursor-pointer" />
                    </div>
                    
                    {passportPhotoPreview ? (
                      <div className="mt-4">
                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">Passport Preview:</p>
                        <img src={passportPhotoPreview} alt="Preview" className="h-32 w-32 object-cover rounded-xl border border-slate-200 shadow-md" />
                      </div>
                    ) : existingPassportUrl ? (
                      <div className="mt-4">
                        <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-2">Existing Passport:</p>
                        <img src={`${BACKEND_URL}/storage/${existingPassportUrl}`} alt="Existing" className="h-32 w-32 object-cover rounded-xl border border-slate-200 shadow-md" />
                      </div>
                    ) : null}
                  </div>
                </div>

                {error && <div className="p-4 bg-red-50 border-l-4 border-asceta-red text-asceta-red text-xs rounded-r-xl font-semibold">{error}</div>}

                <div className="pt-4 flex gap-4">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="px-6 py-3.5 border border-slate-200 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-600 bg-white/70 hover:bg-slate-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex-grow py-3.5 bg-gradient-to-r from-asceta-blue to-asceta-dark-blue hover:from-blue-700 hover:to-blue-900 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all shadow-md hover:shadow-lg disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <span>Submit Application Form</span>
                    )}
                  </button>
                </div>
              </form>
            )}
            </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
};

export default AdmissionApply;
