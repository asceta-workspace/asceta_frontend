import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../../services/api';

type Tab = 'new' | 'continue';
type ViewState = 'form' | 'success' | 'completed';

// Backend base URL for static files (images)
const BACKEND_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:8000';

const Auth = () => {
  const navigate = useNavigate();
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
  const [applicationId, setApplicationId] = useState<string>('');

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

  // Passport Photo
  const [passportPhoto, setPassportPhoto] = useState<File | null>(null);
  const [passportPhotoPreview, setPassportPhotoPreview] = useState<string>('');
  const [existingPhotoUrl, setExistingPhotoUrl] = useState<string>('');

  // Course Selection
  const [course, setCourse] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Nigerian states for dropdown
  const nigerianStates = [
    'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
    'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'Gombe', 'Imo', 'Jigawa',
    'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger',
    'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
    'FCT'
  ];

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
    setPassportPhoto(null);
    setPassportPhotoPreview('');
    setExistingPhotoUrl('');
    setCourse('');
    setError('');
    setApplicationId('');
  };

  const populateForm = (data: any) => {
    setSurname(data.surname || '');
    setFullName(data.fullName || '');
    setSex(data.sex || '');
    setMaritalStatus(data.maritalStatus || '');
    setDateOfBirth(data.dateOfBirth ? data.dateOfBirth.split('T')[0] : '');
    setPhoneNumber(data.phoneNumber || '');
    setEmail(data.email || '');
    setStateOfOrigin(data.stateOfOrigin || '');
    setLocalGovernmentArea(data.localGovernmentArea || '');
    setPermanentHomeAddress(data.permanentHomeAddress || '');
    setNextOfKinName(data.nextOfKinName || '');
    setNextOfKinRelationship(data.nextOfKinRelationship || '');
    setNextOfKinPhone(data.nextOfKinPhone || '');
    setNextOfKinAddress(data.nextOfKinAddress || '');
    setExistingPhotoUrl(data.passportPhotoUrl || '');
    setCourse(data.course || '');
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
      const response = await api.get(`/csitm/application/search/${searchEmail}`);

      if (response.data.completed) {
        // Application is already completed/paid
        setViewState('completed');
      } else {
        // Application found, populate form for editing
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
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        setError('Invalid file type. Only JPG, PNG, and GIF files are allowed.');
        return;
      }

      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setError('File size too large. Maximum size is 5MB.');
        return;
      }

      setPassportPhoto(file);

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setPassportPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      setError('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Validate age (must be at least 18 years old)
      const birthDate = new Date(dateOfBirth);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();

      if (age < 18 || (age === 18 && monthDiff < 0)) {
        setError('You must be at least 18 years old to apply.');
        setLoading(false);
        return;
      }

      // Create FormData for file upload
      const formData = new FormData();
      formData.append('surname', surname);
      formData.append('fullName', fullName);
      formData.append('sex', sex);
      formData.append('maritalStatus', maritalStatus);
      formData.append('dateOfBirth', dateOfBirth);
      formData.append('phoneNumber', phoneNumber);
      formData.append('stateOfOrigin', stateOfOrigin);
      formData.append('localGovernmentArea', localGovernmentArea);
      formData.append('permanentHomeAddress', permanentHomeAddress);
      formData.append('nextOfKinName', nextOfKinName);
      formData.append('nextOfKinRelationship', nextOfKinRelationship);
      formData.append('nextOfKinPhone', nextOfKinPhone);
      formData.append('nextOfKinAddress', nextOfKinAddress);
      formData.append('course', course);

      if (!formMode || formMode === 'create') {
        formData.append('email', email);
      }

      if (passportPhoto) {
        formData.append('passportPhoto', passportPhoto);
      }

      let response;
      // Submit or update application
      if (formMode === 'edit' && applicationId) {
        response = await api.put(`/csitm/application/${applicationId}`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
      } else {
        response = await api.post('/csitm/application/submit', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
      }

      if (response && response.data && response.data.application && response.data.application.id) {
        setApplicationId(response.data.application.id);
      }

      setViewState('success');
    } catch (err: any) {
      console.error('Application submission error:', err);
      if (err.response?.data?.message) {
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
    navigate('/csitm/payment', {
      state: {
        applicationId: applicationId,
        email: email
      }
    });
  };

  const handleBack = () => {
    navigate('/csitm');
  };

  // Render Success Page
  if (viewState === 'success') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl w-full">
          <div className="bg-white shadow-2xl rounded-lg p-12">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
                <svg
                  className="h-12 w-12 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Application Submitted Successfully!
              </h2>
              <p className="text-lg text-gray-600 mb-10">
                Your application has been received. Please proceed to payment to complete your registration.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleBack}
                  className="px-8 py-4 border border-gray-300 rounded-md shadow-sm text-base font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-800 transition-colors"
                >
                  ← Back to Home
                </button>
                <button
                  onClick={handleProceedToPayment}
                  className="px-8 py-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-900 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-800 transition-colors"
                >
                  Proceed to Payment →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render Completed Page
  if (viewState === 'completed') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl w-full">
          <div className="bg-white shadow-2xl rounded-lg p-12">
            <div className="text-center">
              <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-blue-100 mb-6">
                <svg
                  className="h-12 w-12 text-blue-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Application is Completed
              </h2>
              <p className="text-lg text-gray-600 mb-10">
                Your application has already been completed and payment has been processed.
              </p>
              <button
                onClick={handleBack}
                className="px-8 py-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-blue-900 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-800 transition-colors"
              >
                ← Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Render Main Form
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">CSITM Application Form</h2>
          <p className="mt-2 text-sm text-gray-600">Cyber Security & IT Management Programme - Please fill out all fields accurately</p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white shadow-sm rounded-t-lg">
          <div className="flex border-b border-gray-200">
            <button
              onClick={() => handleTabChange('new')}
              className={`flex-1 py-4 px-6 text-center font-medium text-sm focus:outline-none ${activeTab === 'new'
                ? 'border-b-2 border-blue-900 text-blue-900 bg-blue-50'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
            >
              New Application
            </button>
            <button
              onClick={() => handleTabChange('continue')}
              className={`flex-1 py-4 px-6 text-center font-medium text-sm focus:outline-none ${activeTab === 'continue'
                ? 'border-b-2 border-blue-900 text-blue-900 bg-blue-50'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
                }`}
            >
              Continue Application
            </button>
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-b-lg p-8">
          {/* Continue Application Tab Content */}
          {activeTab === 'continue' && formMode === 'create' && (
            <div className="max-w-xl mx-auto">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Search Your Application
              </h3>
              <p className="text-sm text-gray-600 mb-6">
                Enter your email address to continue your application
              </p>

              <div className="flex gap-3">
                <input
                  type="email"
                  value={searchEmail}
                  onChange={(e) => {
                    setSearchEmail(e.target.value);
                    setSearchError('');
                    setSearchNotFound(false);
                  }}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-900 focus:border-blue-900"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleSearchApplication();
                    }
                  }}
                />
                <button
                  onClick={handleSearchApplication}
                  disabled={searchLoading}
                  className={`px-6 py-3 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-900 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-900 ${searchLoading ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                >
                  {searchLoading ? 'Searching...' : 'Continue'}
                </button>
              </div>

              {searchError && (
                <div className="mt-4 rounded-md bg-red-50 p-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg
                        className="h-5 w-5 text-red-400"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-red-800">{searchError}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-8 text-center">
                <button
                  onClick={handleBack}
                  className="text-sm text-blue-900 hover:underline"
                >
                  ← Back to CSITM Home
                </button>
              </div>
            </div>
          )}

          {/* Application Form (New or Edit) */}
          {(activeTab === 'new' || (activeTab === 'continue' && formMode === 'edit')) && (
            <form onSubmit={handleSubmit} className="space-y-8">
              {formMode === 'edit' && (
                <div className="rounded-md bg-blue-50 p-4 mb-6">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg
                        className="h-5 w-5 text-blue-400"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-blue-800">
                        You are editing your existing application. Update any fields and submit to save changes.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Personal Information */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="surname" className="block text-sm font-medium text-gray-700">
                      Surname <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="surname"
                      type="text"
                      required
                      value={surname}
                      onChange={(e) => setSurname(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-900 focus:border-blue-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-900 focus:border-blue-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="sex" className="block text-sm font-medium text-gray-700">
                      Sex <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="sex"
                      required
                      value={sex}
                      onChange={(e) => setSex(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-900 focus:border-blue-900"
                    >
                      <option value="">Select...</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="maritalStatus" className="block text-sm font-medium text-gray-700">
                      Marital Status <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="maritalStatus"
                      required
                      value={maritalStatus}
                      onChange={(e) => setMaritalStatus(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-900 focus:border-blue-900"
                    >
                      <option value="">Select...</option>
                      <option value="single">Single</option>
                      <option value="married">Married</option>
                      <option value="divorced">Divorced</option>
                      <option value="widowed">Widowed</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700">
                      Date of Birth <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="dateOfBirth"
                      type="date"
                      required
                      value={dateOfBirth}
                      onChange={(e) => setDateOfBirth(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-900 focus:border-blue-900"
                    />
                    <p className="mt-1 text-xs text-gray-500">You must be at least 18 years old</p>
                  </div>

                  <div>
                    <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phoneNumber"
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="e.g., 08012345678"
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-900 focus:border-blue-900"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={formMode === 'edit'}
                      className={`mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-900 focus:border-blue-900 ${formMode === 'edit' ? 'bg-gray-100 cursor-not-allowed' : ''
                        }`}
                    />
                    {formMode === 'edit' && (
                      <p className="mt-1 text-xs text-gray-500">Email cannot be changed</p>
                    )}
                  </div>
                </div>
              </div>

              {/* Course Selection */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Course</h3>
                <div>
                  <label htmlFor="course" className="block text-sm font-medium text-gray-700">
                    Select Course <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="course"
                    required
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-900 focus:border-blue-900"
                  >
                    <option value="">Select a course...</option>
                    <option value="Information Technology and Systems Management">Information Technology and Systems Management</option>
                    <option value="Cybersecurity and Digital Safety">Cybersecurity and Digital Safety</option>
                  </select>
                </div>
              </div>

              {/* Origin Information */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Origin Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="stateOfOrigin" className="block text-sm font-medium text-gray-700">
                      State of Origin <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="stateOfOrigin"
                      required
                      value={stateOfOrigin}
                      onChange={(e) => setStateOfOrigin(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-900 focus:border-blue-900"
                    >
                      <option value="">Select State...</option>
                      {nigerianStates.map((state) => (
                        <option key={state} value={state}>
                          {state}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="localGovernmentArea" className="block text-sm font-medium text-gray-700">
                      Local Government Area <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="localGovernmentArea"
                      type="text"
                      required
                      value={localGovernmentArea}
                      onChange={(e) => setLocalGovernmentArea(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-900 focus:border-blue-900"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="permanentHomeAddress" className="block text-sm font-medium text-gray-700">
                      Permanent Home Address <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="permanentHomeAddress"
                      required
                      rows={3}
                      value={permanentHomeAddress}
                      onChange={(e) => setPermanentHomeAddress(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-900 focus:border-blue-900"
                    />
                  </div>
                </div>
              </div>

              {/* Next of Kin Information */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Next of Kin Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="nextOfKinName" className="block text-sm font-medium text-gray-700">
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="nextOfKinName"
                      type="text"
                      required
                      value={nextOfKinName}
                      onChange={(e) => setNextOfKinName(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-900 focus:border-blue-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="nextOfKinRelationship" className="block text-sm font-medium text-gray-700">
                      Relationship <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="nextOfKinRelationship"
                      type="text"
                      required
                      value={nextOfKinRelationship}
                      onChange={(e) => setNextOfKinRelationship(e.target.value)}
                      placeholder="e.g., Father, Mother, Spouse"
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-900 focus:border-blue-900"
                    />
                  </div>

                  <div>
                    <label htmlFor="nextOfKinPhone" className="block text-sm font-medium text-gray-700">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="nextOfKinPhone"
                      type="tel"
                      required
                      value={nextOfKinPhone}
                      onChange={(e) => setNextOfKinPhone(e.target.value)}
                      placeholder="e.g., 08012345678"
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-900 focus:border-blue-900"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="nextOfKinAddress" className="block text-sm font-medium text-gray-700">
                      Address <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="nextOfKinAddress"
                      required
                      rows={3}
                      value={nextOfKinAddress}
                      onChange={(e) => setNextOfKinAddress(e.target.value)}
                      className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-900 focus:border-blue-900"
                    />
                  </div>
                </div>
              </div>

              {/* Passport Photo */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Passport Photo</h3>
                <div>
                  <label htmlFor="passportPhoto" className="block text-sm font-medium text-gray-700">
                    Upload Passport Photo {formMode === 'create' && <span className="text-red-500">*</span>}
                  </label>
                  <p className="mt-1 text-xs text-gray-500">
                    Maximum file size: 5MB. Accepted formats: JPG, PNG, GIF
                  </p>
                  <input
                    id="passportPhoto"
                    type="file"
                    accept="image/jpeg,image/jpg,image/png,image/gif"
                    onChange={handlePassportPhotoChange}
                    className="mt-2 block w-full text-sm text-gray-500
                      file:mr-4 file:py-2 file:px-4
                      file:rounded-md file:border-0
                      file:text-sm file:font-semibold
                      file:bg-blue-900 file:text-white
                      hover:file:bg-blue-800
                      cursor-pointer"
                  />
                  {passportPhotoPreview && (
                    <div className="mt-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">Preview:</p>
                      <img
                        src={passportPhotoPreview}
                        alt="Passport preview"
                        className="w-32 h-32 object-cover rounded-md border border-gray-300"
                      />
                    </div>
                  )}
                  {!passportPhotoPreview && existingPhotoUrl && (
                    <div className="mt-4">
                      <p className="text-sm font-medium text-gray-700 mb-2">Current Photo:</p>
                      <img
                        src={`${BACKEND_URL}${existingPhotoUrl}`}
                        alt="Current passport"
                        className="w-32 h-32 object-cover rounded-md border border-gray-300"
                        onError={(e) => {
                          console.error('Failed to load image:', `${BACKEND_URL}${existingPhotoUrl}`);
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="rounded-md bg-red-50 p-4">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg
                        className="h-5 w-5 text-red-400"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <p className="text-sm text-red-800">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Form Actions */}
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={handleBack}
                  className="flex-1 py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-900"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className={`flex-1 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-900 hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-900 ${loading ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                >
                  {loading
                    ? formMode === 'edit'
                      ? 'Updating Application...'
                      : 'Submitting Application...'
                    : formMode === 'edit'
                      ? 'Update Application →'
                      : 'Submit Application →'}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 bg-gray-800 text-white p-8 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold mb-3">Contact Us</h4>
              <p className="text-sm text-gray-300">
                Abia State College of Education (Technical)<br />
                Arochukwu, Abia State, Nigeria<br />
                Phone: +234 (0) 8021234567<br />
                Email: provost@asceta.edu.ng
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="/about" className="hover:text-white">About</a></li>
                <li><a href="/admission" className="hover:text-white">Admission</a></li>
                <li><a href="/academics" className="hover:text-white">Academics</a></li>
                <li><a href="/csitm" className="hover:text-white">CSITM</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Resources</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="/student-portal" className="hover:text-white">Student Portal</a></li>
                <li><a href="/events" className="hover:text-white">Events</a></li>
                <li><a href="/contact" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-4 text-center text-sm text-gray-600">
          <p>&copy; 2024 Abia State College of Education (Technical) Arochukwu. All Rights Reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Auth;
