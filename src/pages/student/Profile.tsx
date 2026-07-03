import { useAuth } from '../../context/AuthContext';
import { Link } from 'react-router-dom';

const Profile = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        
        {/* Navigation & Header */}
        <div className="mb-6 flex justify-between items-center">
          <Link
            to="/student/dashboard"
            className="text-slate-600 hover:text-asceta-blue font-semibold text-sm flex items-center gap-1 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Dashboard
          </Link>
          
          <h1 className="text-xl font-bold text-slate-800">
            Student Profile
          </h1>
        </div>

        {/* Profile Card Container */}
        <div className="bg-white border border-slate-200/60 rounded-3xl overflow-hidden shadow-xl">
          
          {/* Decorative Profile Banner */}
          <div className="h-32 bg-gradient-to-r from-asceta-dark-blue to-asceta-blue relative">
            <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-white/10 rounded-full blur-xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-40 h-40 bg-blue-500/20 rounded-full blur-xl pointer-events-none"></div>
          </div>

          <div className="px-6 pb-8 sm:px-10 relative">
            {/* Avatar Placeholder */}
            <div className="relative -mt-16 mb-6 flex justify-center sm:justify-start">
              <div className="w-28 h-28 bg-white border-4 border-white rounded-full shadow-lg flex items-center justify-center text-asceta-blue overflow-hidden">
                <svg className="w-16 h-16 text-slate-300" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
            </div>

            {/* Profile Greeting */}
            <div className="text-center sm:text-left mb-8">
              <h2 className="text-2xl font-bold text-slate-800">
                {user?.firstName} {user?.lastName}
              </h2>
              <p className="text-sm font-medium text-slate-500 capitalize">
                {user?.role} Portal
              </p>
            </div>

            {/* Profile Information List */}
            <div className="border-t border-slate-100 pt-6">
              <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-6">
                Administrative & Academic Details
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                
                <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    First Name
                  </label>
                  <p className="text-slate-800 font-semibold text-sm">
                    {user?.firstName || '—'}
                  </p>
                </div>

                <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Last Name
                  </label>
                  <p className="text-slate-800 font-semibold text-sm">
                    {user?.lastName || '—'}
                  </p>
                </div>

                <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <p className="text-slate-800 font-semibold text-sm">
                    {user?.email || '—'}
                  </p>
                </div>

                {user?.studentId && (
                  <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Student Matric/ID
                    </label>
                    <p className="text-slate-800 font-semibold text-sm">
                      {user.studentId}
                    </p>
                  </div>
                )}

                {user?.level && (
                  <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Academic Level
                    </label>
                    <p className="text-slate-800 font-semibold text-sm">
                      {user.level}
                    </p>
                  </div>
                )}

                {user?.staffId && (
                  <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                      Staff ID
                    </label>
                    <p className="text-slate-800 font-semibold text-sm">
                      {user.staffId}
                    </p>
                  </div>
                )}

                <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                    Account Role
                  </label>
                  <p className="text-slate-800 font-semibold text-sm capitalize">
                    {user?.role || '—'}
                  </p>
                </div>

              </div>
            </div>

            {/* Profile Action Footer */}
            <div className="mt-8 pt-6 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => alert("Profile edits must be verified and updated by the ICT Directorate / Registrar's Office.")}
                className="bg-asceta-blue hover:bg-asceta-dark-blue text-white px-6 py-2.5 rounded-xl font-semibold text-sm shadow-md transition-all flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
                Request Profile Update
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Profile;
