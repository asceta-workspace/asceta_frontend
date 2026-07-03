import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../../services/api';
import BackgroundMotion from '../../components/BackgroundMotion';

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
  pending: 'bg-amber-100 text-asceta-gold-dark border-amber-200/50',
  under_review: 'bg-blue-100 text-blue-800 border-blue-200/50',
  approved: 'bg-emerald-100 text-emerald-800 border-emerald-200/50',
  rejected: 'bg-rose-100 text-rose-800 border-rose-200/50',
  admitted: 'bg-emerald-100 text-emerald-800 border-emerald-200/50',
  completed: 'bg-emerald-100 text-emerald-800 border-emerald-200/50',
  not_admitted: 'bg-rose-100 text-rose-800 border-rose-200/50',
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
      <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50/50">
        <BackgroundMotion />
        <div className="text-center relative z-10">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-asceta-blue mx-auto mb-4"></div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-wider">Loading status details...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50/50">
        <BackgroundMotion />
        <div className="max-w-md w-full bg-white/90 backdrop-blur-md border border-slate-200/50 shadow-2xl rounded-3xl p-8 text-center relative z-10">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-rose-100 text-rose-600 mb-6">
            <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">Application ID Error</h2>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">{error}</p>
          <p className="text-xs text-slate-400 font-mono mb-6">
            ID: {applicationId}
          </p>
          <button
            onClick={handleBack}
            className="w-full bg-gradient-to-r from-asceta-blue to-asceta-dark-blue hover:from-blue-700 hover:to-blue-900 text-white py-3 px-6 rounded-xl font-bold text-sm transition-all"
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
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50/50">
      <BackgroundMotion />
      
      <div className="max-w-3xl w-full relative z-10 my-8">
        {/* Back Button */}
        <div className="mb-6">
          <button
            onClick={handleBack}
            className="text-slate-600 hover:text-asceta-blue font-semibold text-sm flex items-center gap-1.5 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
        </div>

        {/* Status Card */}
        <div className="bg-white/90 backdrop-blur-md border border-slate-200/50 shadow-2xl rounded-3xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-br from-asceta-dark-blue to-asceta-blue text-white p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-blue-500/20 rounded-full blur-xl pointer-events-none"></div>
            
            <h1 className="text-2xl font-extrabold tracking-tight mb-2 relative z-10">Application Status</h1>
            <p className="text-blue-100/90 text-xs font-bold uppercase tracking-wider relative z-10">
              {statusData.programmeType === 'ACCADD' 
                ? 'ACCADD - Animation & Creative Design' 
                : 'CSITM - Cyber Security & IT Management'}
            </p>
          </div>

          {/* Content */}
          <div className="p-6 sm:p-10 bg-white/50">
            {/* Application ID */}
            <div className="mb-6 pb-6 border-b border-slate-200/50">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Application ID</p>
              <p className="text-xl font-bold font-mono text-slate-800">{statusData.applicationId}</p>
            </div>

            {/* Applicant Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Full Name</p>
                <p className="text-sm font-bold text-slate-700">{statusData.fullName}</p>
              </div>
              <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Email</p>
                <p className="text-sm font-bold text-slate-700">{statusData.email}</p>
              </div>
              <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Programme</p>
                <p className="text-sm font-bold text-slate-700">{statusData.programme}</p>
              </div>
              <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Application Date</p>
                <p className="text-sm font-bold text-slate-700">
                  {new Date(statusData.applicationDate).toLocaleDateString('en-NG', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              </div>
            </div>

            {/* Status Badges */}
            <div className="bg-slate-50/50 border border-slate-200/50 rounded-2xl p-6 mb-8">
              <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-4">Status Overview</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center bg-white p-4 rounded-xl border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Application Status</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${statusColors[statusData.status]}`}>
                    {statusLabels[statusData.status]}
                  </span>
                </div>
                <div className="text-center bg-white p-4 rounded-xl border border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Payment Status</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${statusColors[statusData.paymentStatus]}`}>
                    {statusLabels[statusData.paymentStatus]}
                  </span>
                </div>
                {statusData.admissionStatus && (
                  <div className="text-center bg-white p-4 rounded-xl border border-slate-100">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Admission Status</p>
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${statusColors[statusData.admissionStatus]}`}>
                      {statusLabels[statusData.admissionStatus]}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Admission Letter Link - Only show if admitted */}
            {isAdmitted && (
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-emerald-100 text-emerald-600 mb-4 animate-bounce">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-emerald-800 mb-2">Congratulations!</h3>
                <p className="text-xs sm:text-sm text-emerald-700 mb-6 leading-relaxed">
                  You have been offered admission. Click below to view and print your official admission letter.
                </p>
                <Link
                  to={`/admission-letter/${encodeURIComponent(statusData.applicationId)}`}
                  className="inline-block bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-bold text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                >
                  View Admission Letter →
                </Link>
              </div>
            )}

            {/* Pending Message */}
            {!isAdmitted && statusData.status !== 'rejected' && (
              <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6 text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 text-blue-600 mb-4">
                  <svg className="h-6 w-6 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-blue-800 mb-2">Application In Progress</h3>
                <p className="text-xs sm:text-sm text-blue-700 leading-relaxed">
                  Your application is currently undergoing administrative review. Please check back later for updates.
                </p>
              </div>
            )}

            {/* Rejected Message */}
            {statusData.status === 'rejected' && (
              <div className="bg-rose-50 border border-rose-100 rounded-2xl p-6 text-center">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-rose-100 text-rose-600 mb-4">
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-rose-800 mb-2">Application Not Successful</h3>
                <p className="text-xs sm:text-sm text-rose-700 leading-relaxed">
                  We regret to inform you that your application was not successful at this time. Please contact the admissions office for further details.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-6 text-center">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            Admissions Desk: registrar@asceta.edu.ng | +234 (0) 802 123 4567
          </p>
        </div>
      </div>
    </div>
  );
};

export default ApplicationStatusPage;
