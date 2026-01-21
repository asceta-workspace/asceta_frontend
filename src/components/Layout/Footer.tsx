import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <p>Abia State College of Education (Technical)</p>
            <p>Arochukwu, Abia State, Nigeria</p>
            <p>Phone: +234 (0) 8021234567</p>
            <p>Email: provost@asceta.edu.ng</p>

            <div className="mt-6">
              <h4 className="font-semibold mb-3 text-asceta-blue">Follow Us</h4>
              <div className="flex gap-4">
                <a href="https://www.facebook.com/share/17xiptRLtB/" target="_blank" rel="noopener noreferrer" className="bg-white text-blue-600 p-2 rounded-full hover:bg-gray-200 transition-colors" aria-label="Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </a>
                <a href="#" className="bg-white text-blue-400 p-2 rounded-full hover:bg-gray-200 transition-colors" aria-label="Twitter">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
                </a>
                <a href="#" className="bg-white text-pink-600 p-2 rounded-full hover:bg-gray-200 transition-colors" aria-label="Instagram">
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
                <Link to="/accadd" className="hover:text-asceta-blue">
                  ACCADD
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
                <div className="flex flex-col gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-3 py-2 text-gray-800 rounded text-sm focus:outline-none focus:ring-2 focus:ring-asceta-blue"
                  />
                  <button className="bg-asceta-blue hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-semibold transition-colors">
                    Subscribe
                  </button>
                </div>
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
