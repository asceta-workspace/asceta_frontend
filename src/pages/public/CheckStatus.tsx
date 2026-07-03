import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BackgroundMotion from '../../components/BackgroundMotion';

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
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50/50">
      <BackgroundMotion />

      <div className="max-w-xl w-full relative z-10 my-8">
        {/* Back Link */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/')}
            className="text-slate-600 hover:text-asceta-blue font-semibold text-sm flex items-center gap-1.5 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </button>
        </div>

        {/* Main Card */}
        <div className="bg-white/90 backdrop-blur-md border border-slate-200/50 shadow-2xl rounded-3xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-br from-asceta-dark-blue to-asceta-blue text-white p-8 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-blue-500/20 rounded-full blur-xl pointer-events-none"></div>
            
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-white/10 border border-white/20 mb-4 z-10 relative animate-pulse-subtle">
              <svg className="h-8 w-8 text-white animate-float-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-2 z-10 relative">
              Check Application Status
            </h1>
            <p className="text-blue-100/90 text-xs font-bold uppercase tracking-wider z-10 relative">
              ACCADD & CSITM Programme
            </p>
          </div>

          {/* Form */}
          <div className="p-6 sm:p-10 bg-white/50">
            <p className="text-slate-500 text-sm mb-6 text-center leading-relaxed">
              Enter your Application ID below to check your admission and payment status.
            </p>

            <div className="mb-6">
              <label htmlFor="applicationId" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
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
                placeholder="e.g., ACCADD/2026/0142"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/20 focus:border-asceta-blue transition-all text-slate-900 text-sm font-semibold"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSubmit();
                  }
                }}
              />
            </div>

            {error && (
              <div className="mb-6 p-4 bg-rose-50 border border-rose-100 rounded-xl">
                <p className="text-xs font-bold text-rose-600 leading-tight flex items-center gap-2">
                  <span>⚠</span>
                  {error}
                </p>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className={`w-full bg-gradient-to-r from-asceta-blue to-asceta-dark-blue hover:from-blue-700 hover:to-blue-900 text-white py-3.5 px-6 rounded-xl font-bold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2 text-sm`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>Loading Status...</span>
                </>
              ) : (
                <span>Check Application Status</span>
              )}
            </button>

            <div className="mt-8 pt-6 border-t border-slate-100 text-center">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
                Don't have an Application ID?
              </p>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={() => navigate('/accadd')}
                  className="text-asceta-blue hover:text-asceta-dark-blue text-xs font-bold transition-all"
                >
                  Apply for ACCADD →
                </button>
                <div className="w-px h-4 bg-slate-200"></div>
                <button
                  onClick={() => navigate('/csitm')}
                  className="text-asceta-blue hover:text-asceta-dark-blue text-xs font-bold transition-all"
                >
                  Apply for CSITM →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Help Text */}
        <div className="mt-6 text-center">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            Admissions Desk: registrar@asceta.edu.ng | +234 (0) 802 123 4567
          </p>
        </div>
      </div>
    </div>
  );
};

export default CheckStatus;
