import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setStatus(null);

    try {
      await api.post('/newsletter/subscribe', { email });
      setStatus({ type: 'success', message: 'Thank you for subscribing to our newsletter!' });
      setEmail("");
    } catch (error: any) {
      console.error('Newsletter subscription error:', error);
      const errorMessage = error.response?.data?.errors?.email?.[0] ||
        error.response?.data?.message ||
        "Failed to subscribe. Please try again later.";
      setStatus({ type: 'error', message: errorMessage });
    } finally {
      setLoading(false);
    }
  };

  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <p>Abia State College of Education (Technical)</p>
            <p>Arochukwu, Abia State, Nigeria</p>
            <p>Phone: +234 (0) 8181463664</p>
            <p>Email: provost@asceta.edu.ng</p>

            <div className="mt-6">
              <h4 className="font-semibold mb-3 text-asceta-blue">Follow Us</h4>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/share/17xiptRLtB/" target="_blank" rel="noopener noreferrer" className="bg-white text-blue-600 p-2 rounded-full hover:bg-gray-200 transition-colors" aria-label="Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
                <a href="https://vm.tiktok.com/ZSHoMmdaM9Hsj-WFana/" className="bg-white text-black p-2 rounded-full hover:bg-gray-200 transition-colors" aria-label="TikTok">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z"></path></svg>
                </a>
                <a href="https://www.instagram.com/asceta_socials/" className="bg-white text-pink-600 p-2 rounded-full hover:bg-gray-200 transition-colors" aria-label="Instagram">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                </a>
                <a href="https://www.linkedin.com/company/abia-state-college-of-education-technical-arochukwu/" className="bg-white text-blue-700 p-2 rounded-full hover:bg-gray-200 transition-colors" aria-label="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="hover:text-asceta-blue">
                  About
                </Link>
              </li>
              <li>
                <Link to="/admission" className="hover:text-asceta-blue">
                  Admission
                </Link>
              </li>
              <li>
                <Link to="/academics" className="hover:text-asceta-blue">
                  Academics
                </Link>
              </li>
              <li>
                <Link to="/achc" className="hover:text-asceta-blue">
                  ACHC
                </Link>
              </li>
              <li>
                <Link to="/leadership" className="hover:text-asceta-blue">
                  Leadership
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-asceta-blue">
                  News
                </Link>
              </li>
            </ul>
            <h3 className="text-lg font-bold mb-4 mt-6">Calendars</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/calendars/academic" className="hover:text-asceta-blue">
                  Academic Calendar
                </Link>
              </li>
              <li>
                <Link to="/calendars/events" className="hover:text-asceta-blue">
                  Event Calendar
                </Link>
              </li>
              <li>
                <Link to="/calendars/admission" className="hover:text-asceta-blue">
                  Admission Calendar
                </Link>
              </li>
            </ul>
          </div>

          {/* Academics & Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-4">Academics</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/academics" className="hover:text-asceta-blue block mb-4">
                  Undergraduate
                </Link>
              </li>
              <li>
                <h4 className="font-semibold mb-2">Newsletter</h4>
                <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={loading}
                    className="w-full px-3 py-2 text-gray-800 rounded text-sm focus:outline-none focus:ring-2 focus:ring-asceta-blue disabled:bg-gray-200"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-asceta-blue hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Subscribing...' : 'Subscribe'}
                  </button>
                  {status && (
                    <p className={`text-xs ${status.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                      {status.message}
                    </p>
                  )}
                </form>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/student/login" className="hover:text-asceta-blue">
                  Student Portal
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-asceta-blue">
                  Events
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-asceta-blue">
                  Contact
                </Link>
              </li>
            </ul>
            <h3 className="text-lg font-bold mb-4 mt-6">Health and Safety</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/health-safety" className="hover:text-asceta-blue">
                  Health/Safety
                </Link>
              </li>
              <li>
                <Link to="/health-safety/police" className="hover:text-asceta-blue">
                  Police
                </Link>
              </li>
              <li>
                <Link to="/health-safety/security" className="hover:text-asceta-blue">
                  Institution Security
                </Link>
              </li>
              <li>
                <Link to="/health-safety/alert" className="hover:text-asceta-blue">
                  Safety Alert
                </Link>
              </li>
              <li>
                <Link to="/health-safety/health-service" className="hover:text-asceta-blue">
                  Health Service
                </Link>
              </li>
              <li>
                <Link to="/health-safety/counselling" className="hover:text-asceta-blue">
                  Counselling & Psychological Services
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p>
            &copy; 2026 Abia State College of Education (Technical) Arochukwu.
            All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
