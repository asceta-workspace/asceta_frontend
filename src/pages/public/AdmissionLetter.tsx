import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';

interface AdmissionData {
  applicationId: string;
  fullName: string;
  programme: string;
  admissionStatus: string;
  admissionDate: string;
  session: string;
  department?: string;
  faculty?: string;
}

const AdmissionLetter = () => {
  const { applicationId } = useParams<{ applicationId: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [admissionData, setAdmissionData] = useState<AdmissionData | null>(null);

  useEffect(() => {
    const fetchAdmissionLetter = async () => {
      if (!applicationId) {
        setError('No Application ID provided');
        setLoading(false);
        return;
      }

      try {
        const response = await api.get(`/admission/letter/${encodeURIComponent(applicationId)}`);
        
        if (response.data.success) {
          setAdmissionData(response.data.admission);
        } else {
          setError(response.data.message || 'Admission letter not found');
        }
      } catch (err: any) {
        console.error('Error fetching admission letter:', err);
        if (err.response?.status === 404) {
          setError('No admission record found for this Application ID. Please check your ID and try again.');
        } else if (err.response?.data?.message) {
          setError(err.response.data.message);
        } else if (err.message?.includes('Network Error')) {
          setError('Cannot connect to server. Please try again later.');
        } else {
          setError('An error occurred while fetching your admission letter.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchAdmissionLetter();
  }, [applicationId]);

  const handlePrint = () => {
    window.print();
  };

  const handleBack = () => {
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-asceta-blue mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admission letter...</p>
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
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Admission Letter Not Found</h2>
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

  if (!admissionData) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      {/* Print-hidden controls */}
      <div className="max-w-4xl mx-auto mb-6 print:hidden">
        <div className="flex justify-between items-center">
          <button
            onClick={handleBack}
            className="text-asceta-blue hover:underline flex items-center gap-2"
          >
            ← Back to Home
          </button>
          <button
            onClick={handlePrint}
            className="bg-asceta-blue text-white py-2 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            Print Letter
          </button>
        </div>
      </div>

      {/* Admission Letter */}
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden print:shadow-none print:rounded-none">
        {/* Header */}
        <div className="bg-asceta-blue text-white p-8 text-center print:bg-white print:text-black print:border-b-2 print:border-gray-300">
          <div className="flex justify-center mb-4">
            <img
              src="/images/asceta-logo.png"
              alt="ASCETA Logo"
              className="h-20 w-20 object-contain print:h-16 print:w-16"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold mb-2">
            ABIA STATE COLLEGE OF EDUCATION (TECHNICAL)
          </h1>
          <p className="text-lg">AROCHUKWU, ABIA STATE, NIGERIA</p>
          <p className="text-sm mt-2 opacity-90 print:opacity-100">Office of the Registrar</p>
        </div>

        {/* Letter Content */}
        <div className="p-8 md:p-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">ADMISSION LETTER</h2>
            <p className="text-gray-600">{admissionData.session} Academic Session</p>
          </div>

          <div className="mb-8">
            <p className="text-gray-600 mb-1">Application ID:</p>
            <p className="text-lg font-semibold text-gray-900 font-mono">{admissionData.applicationId}</p>
          </div>

          <div className="mb-8">
            <p className="text-gray-600 mb-1">Date:</p>
            <p className="text-gray-900">{new Date(admissionData.admissionDate).toLocaleDateString('en-NG', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}</p>
          </div>

          <div className="mb-8">
            <p className="text-gray-900 mb-4">Dear <span className="font-semibold">{admissionData.fullName}</span>,</p>
          </div>

          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              <strong>RE: OFFER OF ADMISSION</strong>
            </p>

            <p>
              I am pleased to inform you that you have been offered admission into the{' '}
              <strong>{admissionData.programme}</strong> programme of Abia State College of Education (Technical), Arochukwu for the {admissionData.session} academic session.
            </p>

            {admissionData.department && (
              <p>
                <strong>Department:</strong> {admissionData.department}
              </p>
            )}

            {admissionData.faculty && (
              <p>
                <strong>Faculty/School:</strong> {admissionData.faculty}
              </p>
            )}

            <p>
              This offer is subject to the following conditions:
            </p>

            <ul className="list-decimal list-inside space-y-2 ml-4">
              <li>Payment of all prescribed fees within the stipulated period.</li>
              <li>Presentation of original copies of all credentials for verification.</li>
              <li>Satisfactory medical examination report.</li>
              <li>Compliance with all rules and regulations of the College.</li>
            </ul>

            <p>
              Please note that failure to meet any of the above conditions may lead to withdrawal of this offer.
            </p>

            <p>
              You are required to report to the College for registration on or before the resumption date.
            </p>

            <p className="mt-8">
              Congratulations and welcome to ASCETA!
            </p>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="font-semibold">The Registrar</p>
              <p className="text-gray-600">Abia State College of Education (Technical)</p>
              <p className="text-gray-600">Arochukwu, Abia State</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-6 text-center text-sm text-gray-500 print:bg-white print:border-t print:border-gray-300">
          <p>This is a computer-generated document and does not require a signature.</p>
          <p className="mt-1">For verification, contact: registrar@asceta.edu.ng | +234 (0) 8021234567</p>
        </div>
      </div>
    </div>
  );
};

export default AdmissionLetter;
