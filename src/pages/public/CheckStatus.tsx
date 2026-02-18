import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CheckStatus = () => {
  const navigate = useNavigate();
  const [applicationId, setApplicationId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (!applicationId.trim()) {
      setError('Please enter your Application ID');
      return;
    }

    // Basic validation for application ID format (ACCADD or CSITM)
    const idPattern = /^(ACCADD|CSITM)\/\d{4}\/\d+$/i;
    if (!idPattern.test(applicationId.trim())) {
      setError('Invalid Application ID format. Example: ACCADD/2026/0142 or CSITM/2026/0142');
      return;
    }

    setError('');
    setLoading(true);

    // Navigate to application status page with the application ID
    navigate(`/application-status/${encodeURIComponent(applicationId.trim())}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-xl mx-auto">
        {/* Back Link */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="text-asceta-blue hover:underline flex items-center gap-2"
          >
            ← Back to Home
          </button>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          {/* Header */}
          <div className="bg-asceta-blue text-white p-6 text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-white/20 mb-4">
              <svg className="h-8 w-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              Check Application Status
            </h1>
            <p className="text-white/80">
              ACCADD / CSITM Programme
            </p>
          </div>

          {/* Form */}
          <div className="p-6 md:p-8">
            <p className="text-gray-600 mb-6 text-center">
              Enter your Application ID below to check your application status.
            </p>

            <div className="mb-4">
              <label htmlFor="applicationId" className="block text-sm font-medium text-gray-700 mb-2">
                Application ID
              </label>
              <input
                type="text"
                id="applicationId"
                value={applicationId}
                onChange={(e) => {
                  setApplicationId(e.target.value.toUpperCase());
                  setError('');
                }}
                placeholder="e.g. ACCADD/2026/0142 or CSITM/2026/0142"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-asceta-blue focus:border-asceta-blue text-gray-900"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSubmit();
                  }
                }}
              />
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-600">{error}</p>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`w-full bg-asceta-blue text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors ${
                loading ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {loading ? 'Loading...' : 'Check Status'}
            </button>

            <div className="mt-6 pt-6 border-t border-gray-200 text-center">
              <p className="text-sm text-gray-500">
                Don't have an Application ID?
              </p>
              <div className="flex gap-4 justify-center mt-3">
                <button
                  onClick={() => navigate('/accadd')}
                  className="text-asceta-blue hover:underline text-sm font-medium"
                >
                  Apply for ACCADD →
                </button>
                <button
                  onClick={() => navigate('/csitm')}
                  className="text-asceta-blue hover:underline text-sm font-medium"
                >
                  Apply for CSITM →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Help Text */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p>For inquiries, contact: registrar@asceta.edu.ng | +234 (0) 8021234567</p>
        </div>
      </div>
    </div>
  );
};

export default CheckStatus;
