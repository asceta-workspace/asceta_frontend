import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

// Public pages
import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Admission from "./pages/public/Admission";
import AdmissionApply from "./pages/public/AdmissionApply";
import Academics from "./pages/public/Academics";
// Decoupled Library page
import Library from "./pages/public/Library";
import CollegePage from "./pages/public/CollegePage";
import DepartmentPage from "./pages/public/DepartmentPage";
import Gallery from "./pages/public/Gallery";
import NewsList from "./pages/public/NewsList";
import NewsDetail from "./pages/public/NewsDetail";
import EventsList from "./pages/public/EventsList";
import EventDetail from "./pages/public/EventDetail";
import Contact from "./pages/public/Contact";
import Leadership from "./pages/public/Leadership";
import AnnualIntervention from "./pages/public/AnnualIntervention";
import SpecialIntervention from "./pages/public/SpecialIntervention";
import TetfundNotAvailable from "./pages/public/TetfundNotAvailable";
import ICTDirectorate from "./pages/public/ICTDirectorate";
import CareerFuture from "./pages/public/CareerFuture";
import ASCETANews from "./pages/public/ASCETANews";
import ACHC from "./pages/public/ACHC";
import PDE from "./pages/public/PDE";
import PDEApply from "./pages/public/PDEApply";
import AdmissionLetter from "./pages/public/AdmissionLetter";
import ApplicationStatus from "./pages/public/ApplicationStatus";
import CheckStatus from "./pages/public/CheckStatus";
import QualityAssurance from "./pages/public/QualityAssurance";
import Recruitment from "./pages/public/Recruitment";
import RecruitmentApply from "./pages/public/RecruitmentApply";

// Calendar pages
import AcademicCalendar from "./pages/public/Calendars/AcademicCalendar";
import EventCalendar from "./pages/public/Calendars/EventCalendar";
import AdmissionCalendar from "./pages/public/Calendars/AdmissionCalendar";

// Health & Safety pages
import HealthSafety from "./pages/public/HealthSafety/index";
import Police from "./pages/public/HealthSafety/Police";
import InstitutionSecurity from "./pages/public/HealthSafety/InstitutionSecurity";
import SafetyAlert from "./pages/public/HealthSafety/SafetyAlert";
import HealthService from "./pages/public/HealthSafety/HealthService";
import Counselling from "./pages/public/HealthSafety/Counselling";

// Student pages
import Login from "./pages/student/Login";
import Dashboard from "./pages/student/Dashboard";
import Profile from "./pages/student/Profile";
import AdminRedirect from "./pages/admin/AdminRedirect";

// ACCADD pages
import ACCADDLanding from "./pages/public/ACCADD/Landing";
import ACCADDAuth from "./pages/public/ACCADD/Auth";
import ACCADDPayment from "./pages/public/ACCADD/Payment";
import ACCADDForm from "./pages/public/ACCADD/Form";

// CSITM pages
import CSITMLanding from "./pages/public/CSITM/Landing";
import CSITMAuth from "./pages/public/CSITM/Auth";
import CSITMPayment from "./pages/public/CSITM/Payment";
import CSITMForm from "./pages/public/CSITM/Form";

import PaymentPage from "./pages/public/PaymentPage";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/admission" element={<Admission />} />
            <Route path="/admission/apply" element={<AdmissionApply />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/library" element={<Library />} />
            <Route path="/academics/colleges/:slug" element={<CollegePage />} />
            <Route path="/academics/departments/:slug" element={<DepartmentPage />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/news" element={<NewsList />} />
            <Route path="/news/:id" element={<NewsDetail />} />
            <Route path="/events" element={<EventsList />} />
            <Route path="/events/:id" element={<EventDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/leadership" element={<Leadership />} />
            <Route path="/tetfund" element={<TetfundNotAvailable />} />
            <Route path="/tetfund/annual-intervention" element={<AnnualIntervention />} />
            <Route path="/tetfund/special-intervention" element={<SpecialIntervention />} />
            <Route path="/ict-directorate" element={<ICTDirectorate />} />
            <Route path="/career-future" element={<CareerFuture />} />
            <Route path="/quality-assurance" element={<QualityAssurance />} />
            <Route path="/qa" element={<QualityAssurance />} />
            <Route path="/institutional-quality-assurance" element={<QualityAssurance />} />
            <Route path="/quality-assurance-policy" element={<QualityAssurance />} />
            <Route path="/recruitment" element={<Recruitment />} />
            <Route path="/recruitment/apply" element={<RecruitmentApply />} />
            <Route path="/ascetanews" element={<ASCETANews />} />
            <Route path="/achc" element={<ACHC />} />
            <Route path="/pde" element={<PDE />} />
            <Route path="/pde/apply" element={<PDEApply />} />
            <Route path="/admission-letter/:applicationId" element={<AdmissionLetter />} />
            <Route path="/application-status/:applicationId" element={<ApplicationStatus />} />
            <Route path="/check-status" element={<CheckStatus />} />

            {/* Calendar routes */}
            <Route path="/calendars/academic" element={<AcademicCalendar />} />
            <Route path="/calendars/events" element={<EventCalendar />} />
            <Route path="/calendars/admission" element={<AdmissionCalendar />} />

            {/* Health & Safety routes */}
            <Route path="/health-safety" element={<HealthSafety />} />
            <Route path="/health-safety/police" element={<Police />} />
            <Route path="/health-safety/security" element={<InstitutionSecurity />} />
            <Route path="/health-safety/alert" element={<SafetyAlert />} />
            <Route path="/health-safety/health-service" element={<HealthService />} />
            <Route path="/health-safety/counselling" element={<Counselling />} />
            <Route path="/accadd" element={<ACCADDLanding />} />
            <Route path="/accadd/auth" element={<ACCADDAuth />} />
            <Route path="/accadd/payment" element={<ACCADDPayment />} />
            <Route path="/accadd/form" element={<ACCADDForm />} />
            <Route path="/csitm" element={<CSITMLanding />} />
            <Route path="/csitm/auth" element={<CSITMAuth />} />
            <Route path="/csitm/payment" element={<CSITMPayment />} />
            <Route path="/csitm/form" element={<CSITMForm />} />
            <Route path="/admission/payment" element={<PaymentPage formType="admission" title="Admission Application Payment" backUrl="/admission/apply" />} />
            <Route path="/student/login" element={<Login />} />
            <Route path="/admin/*" element={<AdminRedirect />} />
            <Route
              path="/student/dashboard"
              element={
                <ProtectedRoute requiredRole="student">
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/profile"
              element={
                <ProtectedRoute requiredRole="student">
                  <Profile />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}

export default App;
