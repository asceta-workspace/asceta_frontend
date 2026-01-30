import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import api from '../../../services/api';

interface FormData {
  surname: string;
  full_name: string;
  email: string;
  sex: string;
  marital_status: string;
  date_of_birth: string;
  phone_number: string;
  state_of_origin: string;
  local_government_area: string;
  permanent_home_address: string;
  next_of_kin_name: string;
  next_of_kin_relationship: string;
  next_of_kin_phone: string;
  next_of_kin_address: string;
  passport_photo_url: string;
}

const Form = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState<FormData>({
    surname: '',
    full_name: '',
    email: user?.email || '',
    sex: '',
    marital_status: '',
    date_of_birth: '',
    phone_number: '',
    state_of_origin: '',
    local_government_area: '',
    permanent_home_address: '',
    next_of_kin_name: '',
    next_of_kin_relationship: '',
    next_of_kin_phone: '',
    next_of_kin_address: '',
    passport_photo_url: '',
  });

  // Auto-populate name and email from authenticated user
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        email: user.email,
        full_name: `${user.firstName} ${user.lastName}`,
      }));
    }
  }, [user]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Validate required fields
      if (!formData.surname || !formData.full_name || !formData.email) {
        setError('Please fill in all required fields');
        setLoading(false);
        return;
      }

      // Map to backend expected keys (camelCase)
      const payload = {
        surname: formData.surname,
        fullName: formData.full_name,
        email: formData.email,
        sex: formData.sex,
        maritalStatus: formData.marital_status,
        dateOfBirth: formData.date_of_birth,
        phoneNumber: formData.phone_number,
        stateOfOrigin: formData.state_of_origin,
        localGovernmentArea: formData.local_government_area,
        permanentHomeAddress: formData.permanent_home_address,
        nextOfKinName: formData.next_of_kin_name,
        nextOfKinRelationship: formData.next_of_kin_relationship,
        nextOfKinPhone: formData.next_of_kin_phone,
        nextOfKinAddress: formData.next_of_kin_address,
        // passportPhoto intentionally omitted if not handling file upload, backend allows null
      };

      const response = await api.post('/accadd/application/submit', payload);

      setSuccess('Application submitted successfully!');

      const appId = response.data.application?.id;

      // Navigate to payment with app ID
      setTimeout(() => {
        navigate('/accadd/payment', {
          state: {
            applicationId: appId,
            email: formData.email
          }
        });
      }, 1500);

    } catch (err: any) {
      setError(err.response?.data?.message || err.message || 'An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-lg rounded-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">ACCADD Application Form</h1>

          {/* Success Message */}
          {success && (
            <div className="mb-6 bg-green-50 border-l-4 border-green-400 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-green-700">{success}</p>
                </div>
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-6 bg-red-50 border-l-4 border-red-400 p-4">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information Section */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Personal Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Surname (Read-only or editable) */}
                <div>
                  <label htmlFor="surname" className="block text-sm font-medium text-gray-700 mb-1">
                    Surname <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="surname"
                    name="surname"
                    value={formData.surname}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-asceta-blue focus:border-asceta-blue"
                    required
                  />
                </div>

                {/* Full Name (Auto-populated from user context) */}
                <div>
                  <label htmlFor="full_name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="full_name"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-50 focus:ring-asceta-blue focus:border-asceta-blue"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">Auto-populated from your account</p>
                </div>

                {/* Email (Auto-populated from user context) */}
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md bg-gray-50 focus:ring-asceta-blue focus:border-asceta-blue"
                    required
                    disabled
                  />
                  <p className="text-xs text-gray-500 mt-1">Auto-populated from your account</p>
                </div>

                {/* Sex */}
                <div>
                  <label htmlFor="sex" className="block text-sm font-medium text-gray-700 mb-1">
                    Gender
                  </label>
                  <select
                    id="sex"
                    name="sex"
                    value={formData.sex}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-asceta-blue focus:border-asceta-blue"
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                {/* Marital Status */}
                <div>
                  <label htmlFor="marital_status" className="block text-sm font-medium text-gray-700 mb-1">
                    Marital Status
                  </label>
                  <select
                    id="marital_status"
                    name="marital_status"
                    value={formData.marital_status}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-asceta-blue focus:border-asceta-blue"
                  >
                    <option value="">Select Marital Status</option>
                    <option value="Single">Single</option>
                    <option value="Married">Married</option>
                    <option value="Divorced">Divorced</option>
                    <option value="Widowed">Widowed</option>
                  </select>
                </div>

                {/* Date of Birth */}
                <div>
                  <label htmlFor="date_of_birth" className="block text-sm font-medium text-gray-700 mb-1">
                    Date of Birth
                  </label>
                  <input
                    type="date"
                    id="date_of_birth"
                    name="date_of_birth"
                    value={formData.date_of_birth}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-asceta-blue focus:border-asceta-blue"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="phone_number" className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone_number"
                    name="phone_number"
                    value={formData.phone_number}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-asceta-blue focus:border-asceta-blue"
                  />
                </div>
              </div>
            </div>

            {/* Address Information Section */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Address Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* State of Origin */}
                <div>
                  <label htmlFor="state_of_origin" className="block text-sm font-medium text-gray-700 mb-1">
                    State of Origin
                  </label>
                  <input
                    type="text"
                    id="state_of_origin"
                    name="state_of_origin"
                    value={formData.state_of_origin}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-asceta-blue focus:border-asceta-blue"
                  />
                </div>

                {/* Local Government Area */}
                <div>
                  <label htmlFor="local_government_area" className="block text-sm font-medium text-gray-700 mb-1">
                    Local Government Area
                  </label>
                  <input
                    type="text"
                    id="local_government_area"
                    name="local_government_area"
                    value={formData.local_government_area}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-asceta-blue focus:border-asceta-blue"
                  />
                </div>

                {/* Permanent Home Address */}
                <div className="md:col-span-2">
                  <label htmlFor="permanent_home_address" className="block text-sm font-medium text-gray-700 mb-1">
                    Permanent Home Address
                  </label>
                  <textarea
                    id="permanent_home_address"
                    name="permanent_home_address"
                    value={formData.permanent_home_address}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-asceta-blue focus:border-asceta-blue"
                  />
                </div>
              </div>
            </div>

            {/* Next of Kin Information Section */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Next of Kin Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Next of Kin Name */}
                <div>
                  <label htmlFor="next_of_kin_name" className="block text-sm font-medium text-gray-700 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    id="next_of_kin_name"
                    name="next_of_kin_name"
                    value={formData.next_of_kin_name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-asceta-blue focus:border-asceta-blue"
                  />
                </div>

                {/* Next of Kin Relationship */}
                <div>
                  <label htmlFor="next_of_kin_relationship" className="block text-sm font-medium text-gray-700 mb-1">
                    Relationship
                  </label>
                  <input
                    type="text"
                    id="next_of_kin_relationship"
                    name="next_of_kin_relationship"
                    value={formData.next_of_kin_relationship}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-asceta-blue focus:border-asceta-blue"
                  />
                </div>

                {/* Next of Kin Phone */}
                <div>
                  <label htmlFor="next_of_kin_phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="next_of_kin_phone"
                    name="next_of_kin_phone"
                    value={formData.next_of_kin_phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-asceta-blue focus:border-asceta-blue"
                  />
                </div>

                {/* Next of Kin Address */}
                <div className="md:col-span-2">
                  <label htmlFor="next_of_kin_address" className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <textarea
                    id="next_of_kin_address"
                    name="next_of_kin_address"
                    value={formData.next_of_kin_address}
                    onChange={handleChange}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-asceta-blue focus:border-asceta-blue"
                  />
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex gap-4 pt-6 border-t border-gray-200">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-3 bg-asceta-blue text-white font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-asceta-blue disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {loading ? 'Submitting...' : 'Submit Application'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/accadd/payment')}
                className="px-6 py-3 border border-gray-300 rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-asceta-blue"
              >
                Back
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Form;

