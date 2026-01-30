import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

type Tab = 'new' | 'continue';
type ViewState = 'form' | 'success' | 'completed';

// Backend base URL for static files (images)
const BACKEND_URL = import.meta.env.VITE_API_URL?.replace('/api', '') || 'http://localhost:8000';

const NceForm = () => {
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
    const [courseChoice, setCourseChoice] = useState('');
    const [examType, setExamType] = useState('waec');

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

    const courses = [
        "Pre-NCE (Computer Education) – Creative Animation and Digital Design",
        "Pre-NCE (Computer Education) – Information Technology and System Management",
        "Pre-NCE (Social Studies) – History, Culture and Indigenous Knowledge Systems",
        "Pre-NCE (Social Studies) – Tourism and Trade Networks",
        "Pre-NCE (Clothing and Fashion Technology)"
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
        setCourseChoice('');
        setExamType('waec');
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
        setFullName(data.full_name || ''); // Note: Backend uses snake_case props usually, adjust if needed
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
        setNextOfKinPhone(data.next_of_kin_phone || '');
        setNextOfKinAddress(data.next_of_kin_address || '');
        setCourseChoice(data.course_choice || '');
        setExamType(data.exam_type || 'waec');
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
            const response = await api.get(`/nce/application/search/${searchEmail}`);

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
                setError('Invalid file type for passport. Only JPG, PNG, and GIF files are allowed.');
                return;
            }

            // Validate file size (5MB max)
            if (file.size > 5 * 1024 * 1024) {
                setError('Passport file size too large. Maximum size is 5MB.');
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

    const handleResultFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
            if (!allowedTypes.includes(file.type)) {
                setError('Invalid result file type. Only PDF and Image files are allowed.');
                return;
            }
            // Validate file size (5MB max)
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
            // Validate age (must be at least 15/16? keeping 18 as per prev form logic or remove if NCE differs)
            const birthDate = new Date(dateOfBirth);
            const today = new Date();
            const age = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();

            if (age < 16 || (age === 16 && monthDiff < 0)) {
                setError('You must be at least 16 years old to apply for Pre-NCE.');
                setLoading(false);
                return;
            }

            // Validate File Uploads
            if (!passportPhoto && !existingPassportUrl) {
                setError('Please upload your passport photograph.');
                setLoading(false);
                return;
            }

            if (!resultFile && !existingResultUrl) {
                setError('Please upload your WAEC or NECO result.');
                setLoading(false);
                return;
            }

            // Create FormData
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
            formData.append('course_choice', courseChoice);
            formData.append('exam_type', examType);

            if (!formMode || formMode === 'create' || formMode === 'edit') {
                // Always send email, backend might use it for lookup
                formData.append('email', email);
            }

            if (passportPhoto) {
                formData.append('passport_photo', passportPhoto);
            }

            if (resultFile) {
                formData.append('result_file', resultFile);
            }

            const response = await api.post('/nce/apply', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            // Capture the created application ID
            if (response.data && response.data.application && response.data.application.id) {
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
        // Navigate to payment page with application ID and email
        if (__appId) {
            navigate('/nce/payment', {
                state: {
                    applicationId: __appId,
                    email: email
                }
            });
        }
    };

    const handleBack = () => {
        navigate('/pre-nce-courses'); // Or home
    };

    if (viewState === 'success') {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl w-full">
                    <div className="bg-white shadow-2xl rounded-lg p-12">
                        <div className="text-center">
                            <div className="mx-auto flex items-center justify-center h-20 w-20 rounded-full bg-green-100 mb-6">
                                <svg className="h-12 w-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">Application Submitted Successfully!</h2>
                            <p className="text-lg text-gray-600 mb-10">
                                Your Pre-NCE application has been received. Please proceed to payment to complete your registration.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <button onClick={handleBack} className="px-8 py-4 border border-gray-300 rounded-md shadow-sm text-base font-medium text-gray-700 bg-white hover:bg-gray-50">
                                    ← Back to Courses
                                </button>
                                <button onClick={handleProceedToPayment} className="px-8 py-4 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-asceta-blue hover:bg-blue-700">
                                    Proceed to Payment →
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    // Similar Completed view as ACCADD if needed, omitted for brevity, can duplicate Success with diff text
    if (viewState === 'completed') {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-2xl w-full">
                    <div className="bg-white shadow-2xl rounded-lg p-12">
                        <div className="text-center">
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">Application Already Completed</h2>
                            <p className="text-lg text-gray-600 mb-10">
                                You have already applied and completed the process.
                            </p>
                            <button onClick={handleBack} className="px-8 py-4 border border-gray-300 rounded-md shadow-sm text-base font-medium text-gray-700 bg-white hover:bg-gray-50">
                                ← Back to Home
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">Pre-NCE Application Form</h2>
                    <p className="mt-2 text-sm text-gray-600">Please fill out all fields accurately</p>
                </div>

                {/* Tab Navigation */}
                <div className="bg-white shadow-sm rounded-t-lg">
                    <div className="flex border-b border-gray-200">
                        <button
                            onClick={() => handleTabChange('new')}
                            className={`flex-1 py-4 px-6 text-center font-medium text-sm focus:outline-none ${activeTab === 'new' ? 'border-b-2 border-asceta-blue text-asceta-blue bg-blue-50' : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'}`}
                        >
                            New Application
                        </button>
                        <button
                            onClick={() => handleTabChange('continue')}
                            className={`flex-1 py-4 px-6 text-center font-medium text-sm focus:outline-none ${activeTab === 'continue' ? 'border-b-2 border-asceta-blue text-asceta-blue bg-blue-50' : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'}`}
                        >
                            Continue Application
                        </button>
                    </div>
                </div>

                <div className="bg-white shadow-lg rounded-b-lg p-8">
                    {/* Continue Application Search */}
                    {activeTab === 'continue' && formMode === 'create' && (
                        <div className="max-w-xl mx-auto">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">Search Your Application</h3>
                            <div className="flex gap-3">
                                <input
                                    type="email"
                                    value={searchEmail}
                                    onChange={(e) => setSearchEmail(e.target.value)}
                                    placeholder="Enter your email address"
                                    className="flex-1 px-4 py-3 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-asceta-blue"
                                />
                                <button
                                    onClick={handleSearchApplication}
                                    disabled={searchLoading}
                                    className="px-6 py-3 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-asceta-blue hover:bg-blue-700 disabled:opacity-50"
                                >
                                    {searchLoading ? 'Searching...' : 'Continue'}
                                </button>
                            </div>
                            {searchError && <p className="mt-4 text-sm text-red-600">{searchError}</p>}
                        </div>
                    )}

                    {/* Form */}
                    {(activeTab === 'new' || (activeTab === 'continue' && formMode === 'edit')) && (
                        <form onSubmit={handleSubmit} className="space-y-8">
                            {/* Personal Info */}
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">Personal Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Surname *</label>
                                        <input type="text" required value={surname} onChange={e => setSurname(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-asceta-blue focus:border-asceta-blue" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Full Name *</label>
                                        <input type="text" required value={fullName} onChange={e => setFullName(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-asceta-blue focus:border-asceta-blue" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Sex *</label>
                                        <select required value={sex} onChange={e => setSex(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-asceta-blue focus:border-asceta-blue">
                                            <option value="">Select...</option>
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Marital Status *</label>
                                        <select required value={maritalStatus} onChange={e => setMaritalStatus(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-asceta-blue focus:border-asceta-blue">
                                            <option value="">Select...</option>
                                            <option value="single">Single</option>
                                            <option value="married">Married</option>
                                            <option value="divorced">Divorced</option>
                                            <option value="widowed">Widowed</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Date of Birth *</label>
                                        <input type="date" required value={dateOfBirth} onChange={e => setDateOfBirth(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-asceta-blue focus:border-asceta-blue" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Phone Number *</label>
                                        <input type="tel" required value={phoneNumber} onChange={e => setPhoneNumber(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-asceta-blue focus:border-asceta-blue" />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700">Email Address *</label>
                                        <input type="email" required value={email} onChange={e => setEmail(e.target.value)} disabled={formMode === 'edit'} className={`mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-asceta-blue focus:border-asceta-blue ${formMode === 'edit' ? 'bg-gray-100' : ''}`} />
                                    </div>
                                </div>
                            </div>

                            {/* Origin Info */}
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">Origin Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">State of Origin *</label>
                                        <select required value={stateOfOrigin} onChange={e => setStateOfOrigin(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-asceta-blue focus:border-asceta-blue">
                                            <option value="">Select...</option>
                                            {nigerianStates.map(state => <option key={state} value={state}>{state}</option>)}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">LGA *</label>
                                        <input type="text" required value={localGovernmentArea} onChange={e => setLocalGovernmentArea(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-asceta-blue focus:border-asceta-blue" />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700">Permanent Address *</label>
                                        <textarea required rows={3} value={permanentHomeAddress} onChange={e => setPermanentHomeAddress(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-asceta-blue focus:border-asceta-blue" />
                                    </div>
                                </div>
                            </div>

                            {/* Next of Kin */}
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">Next of Kin</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Name *</label>
                                        <input type="text" required value={nextOfKinName} onChange={e => setNextOfKinName(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-asceta-blue focus:border-asceta-blue" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Relationship *</label>
                                        <input type="text" required value={nextOfKinRelationship} onChange={e => setNextOfKinRelationship(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-asceta-blue focus:border-asceta-blue" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Phone *</label>
                                        <input type="tel" required value={nextOfKinPhone} onChange={e => setNextOfKinPhone(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-asceta-blue focus:border-asceta-blue" />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-medium text-gray-700">Address *</label>
                                        <textarea required rows={3} value={nextOfKinAddress} onChange={e => setNextOfKinAddress(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-asceta-blue focus:border-asceta-blue" />
                                    </div>
                                </div>
                            </div>

                            {/* Academic Info */}
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">Academic Information</h3>
                                <div className="grid grid-cols-1 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Course Selection *</label>
                                        <select required value={courseChoice} onChange={e => setCourseChoice(e.target.value)} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-asceta-blue focus:border-asceta-blue">
                                            <option value="">Select a Pre-NCE Course...</option>
                                            {courses.map((c, i) => <option key={i} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Exam Results */}
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">Exam Results</h3>
                                <div className="grid grid-cols-1 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Exam Type *</label>
                                        <div className="flex gap-4">
                                            <label className="inline-flex items-center">
                                                <input type="radio" value="waec" checked={examType === 'waec'} onChange={e => setExamType(e.target.value)} className="form-radio text-asceta-blue" />
                                                <span className="ml-2">WAEC</span>
                                            </label>
                                            <label className="inline-flex items-center">
                                                <input type="radio" value="neco" checked={examType === 'neco'} onChange={e => setExamType(e.target.value)} className="form-radio text-asceta-blue" />
                                                <span className="ml-2">NECO</span>
                                            </label>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Upload Result (PDF/Image) *</label>
                                        <input type="file" onChange={handleResultFileChange} accept=".pdf,image/*" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-asceta-blue file:text-white hover:file:bg-blue-700" />
                                        {existingResultUrl && !resultFile && (
                                            <p className="mt-2 text-sm text-green-600">Result file previously uploaded.</p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Passport */}
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">Passport Photo</h3>
                                <label className="block text-sm font-medium text-gray-700">Upload Passport *</label>
                                <input type="file" onChange={handlePassportPhotoChange} accept="image/*" className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-asceta-blue file:text-white hover:file:bg-blue-700" />
                                {passportPhotoPreview ? (
                                    <img src={passportPhotoPreview} alt="Preview" className="mt-4 h-32 w-32 object-cover rounded-md" />
                                ) : existingPassportUrl ? (
                                    <img src={`${BACKEND_URL}/storage/${existingPassportUrl}`} alt="Existing" className="mt-4 h-32 w-32 object-cover rounded-md" />
                                ) : null}
                            </div>

                            {error && <div className="p-4 bg-red-50 text-red-700 rounded-md">{error}</div>}

                            <button type="submit" disabled={loading} className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-asceta-blue hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-asceta-blue disabled:opacity-50">
                                {loading ? 'Submitting...' : 'Submit Application'}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default NceForm;
