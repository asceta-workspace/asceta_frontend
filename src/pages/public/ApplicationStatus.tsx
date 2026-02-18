import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';

interface ApplicationStatus {
  applicationId: string;
  fullName: string;
  email: string;
  programme: string;
  programmeType: 'ACCADD' | 'CSITM';
  applicationDate: string;
  status: 'pending' | 'under_review' | 'approved' | 'rejected' | 'admitted';
  paymentStatus: 'pending' | 'completed';
  admissionStatus?: 'pending' | 'admitted' | 'not_admitted';
}

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-800',
  under_review: 'bg-blue-100 text-blue-800',
  approved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
  admitted: 'bg-green-100 text-green-800',
  completed: 'bg-green-100 text-green-800',
  not_admitted: 'bg-red-100 text-red-800',
};

const statusLabels = {
  pending: 'Pending',
  under_review: 'Under Review',
  approved: 'Approved',
  rejected: 'Rejected',
  admitted: 'Admitted',
  completed: 'Completed',
  not_admitted: 'Not Admitted',
};

const ApplicationStatusPage = () => {
  const { applicationId } = useParams<{ applicationId: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusData, setStatusData] = useState<ApplicationStatus | null>(null);

  useEffect(() => {
    const fetchApplicationStatus = async () => {
      if (!applicationId) {
        setError('No Application ID provided');
        setLoading(false);
        return;
      }

      try {
        // Determine which API to call based on application ID prefix
        const programmeType = applicationId.toUpperCase().startsWith('ACCADD') ? 'accadd' : 'csitm';
        const response = await api.get(`/${programmeType}/application/status/${encodeURIComponent(applicationId)}`);
        
        if (response.data.success) {
          setStatusData(response.data.application);
        } else {
          setError(response.data.message || 'Application not found');
        }
      } catch (err: any) {
        console.error('Error fetching application status:', err);
        if (err.response?.status === 404) {
          setError('No application found with this Application ID. Please check your ID and try again.');
        } else if (err.response?.data?.message) {
          setError(err.response.data.message);
        } else if (err.message?.includes('Network Error')) {
          setError('Cannot connect to server. Please try again later.');
        } else {
          setError('An error occurred while fetching your application status.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchApplicationStatus();
  }, [applicationId]);

  const handleBack = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-asceta-blue mx-auto mb-4"></div>
          <p className="text-gray-600">Loading application status...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-red-100 mb-6">
            <svg className="h-8 w-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Application Not Found</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <p className="text-sm text-gray-500 mb-6">
            Application ID: <span className="font-mono font-semibold">{applicationId}</span>
          </p>
          <button
            onClick={handleBack}
            className="w-full bg-asceta-blue text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  if (!statusData) {
    return null;
  }

  const isAdmitted = statusData.admissionStatus === 'admitted' || statusData.status === 'admitted';

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Back Button */}
        <div className="mb-6">
          <button
            onClick={handleBack}
            className="text-asceta-blue hover:underline flex items-center gap-2"
          >
            ← Back to Home
          </button>
        </div>

        {/* Status Card */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-asceta-blue text-white p-6">
            <h1 className="text-2xl font-bold mb-2">Application Status</h1>
            <p className="text-white/80">
              {statusData.programmeType === 'ACCADD' 
                ? 'ACCADD - Animation & Creative Design' 
                : 'CSITM - Cyber Security & IT Management'}
            </p>
          </div>

          {/* Content */}
          <div className="p-6 md:p-8">
            {/* Application ID */}
            <div className="mb-6 pb-6 border-b border-gray-200">
              <p className="text-sm text-gray-500 mb-1">Application ID</p>
              <p className="text-xl font-bold font-mono text-gray-900">{statusData.applicationId}</p>
            </div>

            {/* Applicant Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <p className="text-sm text-gray-500 mb-1">Full Name</p>
                <p className="text-lg font-semibold text-gray-900">{statusData.fullName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Email</p>
                <p className="text-lg text-gray-900">{statusData.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Programme</p>
                <p className="text-lg text-gray-900">{statusData.programme}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">Application Date</p>
                <p className="text-lg text-gray-900">
                  {new Date(statusData.applicationDate).toLocaleDateString('en-NG', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </div>

            {/* Status Badges */}
            <div className="bg-gray-50 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Status Overview</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-2">Application Status</p>
                  <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${statusColors[statusData.status]}`}>
                    {statusLabels[statusData.status]}
                  </span>
                </div>
                <div className="text-center">
                  <p className="text-sm text-gray-500 mb-2">Payment Status</p>
                  <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${statusColors[statusData.paymentStatus]}`}>
                    {statusLabels[statusData.paymentStatus]}
                  </span>
                </div>
                {statusData.admissionStatus && (
                  <div className="text-center">
                    <p className="text-sm text-gray-500 mb-2">Admission Status</p>
                    <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${statusColors[statusData.admissionStatus]}`}>
                      {statusLabels[statusData.admissionStatus]}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Admission Letter Link - Only show if admitted */}
            {isAdmitted && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
                  <svg className="h-6 w-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-green-800 mb-2">Congratulations!</h3>
                <p className="text-green-700 mb-6">
                  You have been admitted. Click below to view and print your admission letter.
                </p>
                <Link
                  to={`/admission-letter/${encodeURIComponent(statusData.applicationId)}`}
                  className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                >
                  View Admission Letter →
                </Link>
              </div>
            )}

            {/* Pending Message */}
            {!isAdmitted && statusData.status !== 'rejected' && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 mb-4">
                  <svg className="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-blue-800 mb-2">Application In Progress</h3>
                <p className="text-blue-700">
                  Your application is being processed. Please check back later for updates on your admission status.
                </p>
              </div>
            )}

            {/* Rejected Message */}
            {statusData.status === 'rejected' && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                  <svg className="h-6 w-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-red-800 mb-2">Application Not Successful</h3>
                <p className="text-red-700">
                  We regret to inform you that your application was not successful. Please contact the admissions office for more information.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>For inquiries, contact: registrar@asceta.edu.ng | +234 (0) 8021234567</p>
        </div>
      </div>
    </div>
  );
};

export default ApplicationStatusPage;
