import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import BackgroundMotion from '../../components/BackgroundMotion';

const Login = () => {
  const [activeTab, setActiveTab] = useState<'login' | 'register'>('login');
  
  // Login Form States
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  
  // Register Form States
  const [registerFirstName, setRegisterFirstName] = useState('');
  const [registerLastName, setRegisterLastName] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerStudentId, setRegisterStudentId] = useState('');
  const [registerDepartment, setRegisterDepartment] = useState('');
  const [registerSchool, setRegisterSchool] = useState('');
  const [registerLevel, setRegisterLevel] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(loginEmail, loginPassword);
      navigate('/student/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please verify your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (registerPassword !== registerConfirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!registerSchool) {
      setError('Please select your academic school.');
      return;
    }

    if (!registerDepartment) {
      setError('Please select your department.');
      return;
    }

    if (!registerLevel) {
      setError('Please select your academic level.');
      return;
    }

    // Validate Matric Number (e.g., N/20/INBE/1234)
    const matricRegex = /^N\/\d{2}\/[A-Z]{3,4}\/\d{4}$/;
    const formattedMatric = registerStudentId.trim().toUpperCase();

    if (!matricRegex.test(formattedMatric)) {
      setError('Matric number must be in the format N/YY/DEPT/1234 (e.g., N/20/INBE/1234).');
      return;
    }

    setLoading(true);

    try {
      await register({
        firstName: registerFirstName,
        lastName: registerLastName,
        email: registerEmail,
        studentId: formattedMatric,
        school: registerSchool,
        department: registerDepartment,
        level: registerLevel,
        password: registerPassword,
        role: 'student',
      });
      navigate('/student/dashboard');
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please check if details are valid.');
    } finally {
      setLoading(false);
    }
  };

  const schoolsAndDepartments: Record<string, string[]> = {
    "School of Arts and Social Sciences": [
      "Christian Religious Studies",
      "Economics",
      "Social Studies",
      "Political Science",
      "Music"
    ],
    "School of Early Childhood Care Education and Primary Education": [
      "Early Childhood Education",
      "Primary Education"
    ],
    "School of General Education": [
      "Curriculum Studies",
      "Educational Foundations",
      "Psychology/Guidance and Counselling"
    ],
    "School of Languages": [
      "English Language",
      "Igbo Language"
    ],
    "School of Sciences": [
      "Biology Education",
      "Chemistry Education",
      "Computer Education",
      "Mathematics Education",
      "Physics Education",
      "Physical and Health Education"
    ],
    "School of Vocational and Technical Education": [
      "Agricultural Education",
      "Business Education",
      "Fine and Applied Arts",
      "Home Economics",
      "Technical Education"
    ]
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden bg-gradient-to-br from-slate-50 via-slate-100 to-blue-50/50">
      {/* Background motion canvas */}
      <BackgroundMotion />
      
      {/* Main Container Card */}
      <div className="max-w-5xl w-full bg-white/90 backdrop-blur-md border border-slate-200/50 shadow-2xl rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[650px] relative z-10">
        
        {/* Left Side Pane: Branding & Information */}
        <div className="md:col-span-5 bg-gradient-to-br from-asceta-dark-blue to-asceta-blue p-8 flex flex-col justify-between text-white relative overflow-hidden">
          {/* Subtle design elements in the left panel */}
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
          <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-48 h-48 bg-blue-500/20 rounded-full blur-2xl pointer-events-none"></div>
          
          <div className="flex flex-col items-center md:items-start text-center md:text-left z-10">
            {/* Logo area */}
            <div className="mb-6 flex justify-center md:justify-start">
              <img
                src="/images/logo.png"
                alt="ASCETA Logo"
                className="h-20 w-auto rounded-full bg-white p-1 border-2 border-asceta-gold shadow-lg animate-[spin_20s_linear_infinite]"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                  const fallback = document.createElement("div");
                  fallback.className =
                    "w-20 h-20 bg-white text-asceta-blue rounded-full border-2 border-asceta-gold flex items-center justify-center font-bold text-lg shadow-lg";
                  fallback.textContent = "ASCETA";
                  (e.target as HTMLImageElement).parentElement?.appendChild(fallback);
                }}
              />
            </div>
            
            <h1 className="text-2xl font-bold tracking-wide">
              ABIA STATE COLLEGE OF EDUCATION
            </h1>
            <p className="text-sm font-semibold tracking-wider text-blue-200 mt-1 uppercase">
              (Technical) Arochukwu
            </p>
            
            <div className="w-16 h-1 bg-asceta-gold rounded my-6"></div>
            
            <h2 className="text-xl font-medium tracking-tight text-white/90">
              Student Portal
            </h2>
            <p className="mt-3 text-sm text-blue-100/90 leading-relaxed max-w-sm">
              Your gateway to academic excellence. Sign in or register to manage courses, track results, handle payments, and access student resources.
            </p>
          </div>
          
          <div className="mt-8 text-center md:text-left text-xs text-blue-200/70 z-10 border-t border-white/10 pt-4">
            <p>© {new Date().getFullYear()} ASCETA. Administrative & Academic Services.</p>
          </div>
        </div>

        {/* Right Side Pane: Login & Register Forms */}
        <div className="md:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center bg-white/50">
          
          {/* Tab Selection */}
          <div className="bg-slate-100/80 p-1 rounded-xl mb-8 flex border border-slate-200">
            <button
              onClick={() => {
                setActiveTab('login');
                setError('');
              }}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                activeTab === 'login'
                  ? 'bg-white text-asceta-dark-blue shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => {
                setActiveTab('register');
                setError('');
              }}
              className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ${
                activeTab === 'register'
                  ? 'bg-white text-asceta-dark-blue shadow-sm'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 text-sm rounded-r-lg flex items-start gap-3">
              <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{error}</span>
            </div>
          )}

          {/* Sign In Form */}
          {activeTab === 'login' && (
            <>
              {/* Demo Credentials Notice */}
              <div className="bg-blue-50/50 border border-blue-200/60 rounded-2xl p-4 mb-6 space-y-2 text-xs">
                <span className="text-[10px] font-extrabold text-asceta-blue uppercase tracking-wider block border-b border-blue-100 pb-1">
                  💡 Demo Access Credentials
                </span>
                <p className="text-slate-650 text-[11px] leading-relaxed">
                  Use the following credentials to login and explore the student portal in offline/demo mode:
                </p>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 bg-white/80 p-2.5 rounded-xl border border-blue-100/50">
                  <div className="font-mono text-[11px] text-slate-700">
                    <span className="font-bold text-slate-800">Email:</span> student@test.com <br/>
                    <span className="font-bold text-slate-800">Password:</span> password
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setLoginEmail('student@test.com');
                      setLoginPassword('password');
                    }}
                    className="text-[10px] font-bold uppercase text-asceta-blue hover:text-blue-900 bg-blue-50 px-2.5 py-1.5 rounded-lg border border-blue-100/70 transition-all cursor-pointer"
                  >
                    Quick Autofill
                  </button>
                </div>
              </div>

              <form onSubmit={handleLoginSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                    </svg>
                  </span>
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="e.g., student@asceta.edu.ng"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/20 focus:border-asceta-blue transition-all placeholder-slate-400 text-slate-900 text-sm"
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Password
                  </label>
                  <a href="#forgot" onClick={(e) => { e.preventDefault(); alert("Please contact the ICT Directorate or your department head to reset your portal password."); }} className="text-xs font-semibold text-asceta-blue hover:underline">
                    Forgot Password?
                  </a>
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </span>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/20 focus:border-asceta-blue transition-all placeholder-slate-400 text-slate-900 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 py-3 bg-gradient-to-r from-asceta-blue to-asceta-dark-blue hover:from-blue-700 hover:to-blue-900 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-asceta-blue disabled:opacity-50 flex items-center justify-center gap-2 text-sm"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <span>Sign In to Portal</span>
                )}
              </button>
            </form>
            
            <div className="mt-6 pt-4 border-t border-slate-100/50 text-center">
              <Link
                to="/admin/ad-control"
                className="text-xs font-bold text-asceta-gold hover:text-asceta-gold-dark inline-flex items-center gap-1.5 transition-colors uppercase tracking-wider hover:underline"
              >
                <svg className="w-3.5 h-3.5 text-asceta-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                </svg>
                AD Control Portal
              </Link>
            </div>
            </>
          )}

          {/* Create Account Form */}
          {activeTab === 'register' && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    value={registerFirstName}
                    onChange={(e) => setRegisterFirstName(e.target.value)}
                    placeholder="First Name"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/20 focus:border-asceta-blue transition-all text-slate-900 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Last Name
                  </label>
                  <input
                    type="text"
                    required
                    value={registerLastName}
                    onChange={(e) => setRegisterLastName(e.target.value)}
                    placeholder="Last Name"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/20 focus:border-asceta-blue transition-all text-slate-900 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={registerEmail}
                  onChange={(e) => setRegisterEmail(e.target.value)}
                  placeholder="student@asceta.edu.ng"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/20 focus:border-asceta-blue transition-all text-slate-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Matric Number (N/YY/DEPT/1234)
                </label>
                <input
                  type="text"
                  required
                  value={registerStudentId}
                  onChange={(e) => setRegisterStudentId(e.target.value)}
                  placeholder="e.g., N/20/INBE/1234"
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/20 focus:border-asceta-blue transition-all text-slate-900 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Academic School
                </label>
                <select
                  required
                  value={registerSchool}
                  onChange={(e) => {
                    setRegisterSchool(e.target.value);
                    setRegisterDepartment('');
                  }}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/20 focus:border-asceta-blue transition-all text-slate-900 text-sm cursor-pointer"
                >
                  <option value="">Select Academic School...</option>
                  {Object.keys(schoolsAndDepartments).map((school, index) => (
                    <option key={index} value={school}>
                      {school}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Academic Department
                </label>
                <select
                  required
                  value={registerDepartment}
                  onChange={(e) => setRegisterDepartment(e.target.value)}
                  disabled={!registerSchool}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/20 focus:border-asceta-blue transition-all text-slate-900 text-sm cursor-pointer disabled:opacity-50"
                >
                  <option value="">Select Department...</option>
                  {(schoolsAndDepartments[registerSchool] || []).map((dept, index) => (
                    <option key={index} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Academic Level
                </label>
                <select
                  required
                  value={registerLevel}
                  onChange={(e) => setRegisterLevel(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/20 focus:border-asceta-blue transition-all text-slate-900 text-sm cursor-pointer"
                >
                  <option value="">Select Level...</option>
                  <option value="100 Level">100 Level</option>
                  <option value="200 Level">200 Level</option>
                  <option value="300 Level">300 Level</option>
                  <option value="400 Level">400 Level</option>
                  <option value="500 Level">500 Level</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    required
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/20 focus:border-asceta-blue transition-all text-slate-900 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    required
                    value={registerConfirmPassword}
                    onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-asceta-blue/20 focus:border-asceta-blue transition-all text-slate-900 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-4 py-3 bg-gradient-to-r from-asceta-blue to-asceta-dark-blue hover:from-blue-700 hover:to-blue-900 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-asceta-blue disabled:opacity-50 flex items-center justify-center gap-2 text-sm"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <span>Register Account</span>
                )}
              </button>
            </form>
          )}

        </div>
      </div>
    </div>
  );
};

export default Login;
