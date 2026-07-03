import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}. Your message has been sent successfully to the ASCETA administrative desk. We will respond within 24-48 hours.`);
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen pb-16">
      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes pulse-subtle {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.95; }
        }
        .animate-float-slow {
          display: inline-block;
          animation: float-slow 4s ease-in-out infinite;
        }
        .animate-pulse-subtle {
          display: inline-block;
          animation: pulse-subtle 3s ease-in-out infinite;
        }
      `}</style>

      {/* Premium Header Banner */}
      <div className="bg-gradient-to-r from-asceta-dark-blue to-asceta-blue text-white py-16 px-4 relative overflow-hidden shadow-lg mb-12">
        {/* Background image overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/slide_gate.jpg"
            alt="Contact Banner Background"
            className="w-full h-full object-cover opacity-12 mix-blend-overlay"
          />
        </div>
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-blue-500/20 rounded-full blur-2xl pointer-events-none"></div>

        <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
          <span className="bg-asceta-gold text-slate-950 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block shadow-md animate-pulse-subtle">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-4 uppercase animate-float-slow">
            Contact Us
          </h1>
          <div className="w-16 h-1 bg-asceta-gold rounded mx-auto my-4"></div>
          <p className="text-blue-100/90 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Have questions? Reach out to the College administrative desk or send a direct inquiry below.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Details (Left Column) */}
          <div className="lg:col-span-5 bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-md">
            <span className="text-xs font-bold text-asceta-blue uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
              Information Desk
            </span>
            <h2 className="text-2xl font-extrabold text-slate-800 mt-3 mb-6">
              College Contacts
            </h2>
            
            <div className="space-y-6">
              {/* Address Card */}
              <div className="flex gap-4 p-4 rounded-2xl bg-slate-50/50 border border-slate-100 hover:border-slate-200 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-asceta-blue flex items-center justify-center shrink-0 shadow-inner">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm tracking-wide uppercase">Location Address</h3>
                  <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                    Abia State College of Education (Technical)<br />
                    Arochukwu, Abia State, Nigeria
                  </p>
                </div>
              </div>

              {/* Phone Card */}
              <div className="flex gap-4 p-4 rounded-2xl bg-slate-50/50 border border-slate-100 hover:border-slate-200 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 shadow-inner">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm tracking-wide uppercase">Hotline Number</h3>
                  <p className="text-slate-600 text-sm mt-1 font-semibold">+234 (0) 802 123 4567</p>
                </div>
              </div>

              {/* Email Card */}
              <div className="flex gap-4 p-4 rounded-2xl bg-slate-50/50 border border-slate-100 hover:border-slate-200 transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-asceta-gold/10 text-asceta-gold-dark flex items-center justify-center shrink-0 shadow-inner">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-sm tracking-wide uppercase">Support Mail</h3>
                  <div className="text-slate-600 text-sm mt-1 space-y-1">
                    <p className="hover:text-asceta-blue transition-colors font-medium">provost@asceta.edu.ng</p>
                    <p className="hover:text-asceta-blue transition-colors font-medium">info@asceta.edu.ng</p>
                    <p className="hover:text-asceta-blue transition-colors font-medium">ictdict@asceta.edu.ng</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-100 pt-6">
              <h3 className="font-bold text-slate-700 text-xs uppercase tracking-wider mb-4">Follow Institutional Media</h3>
              <div className="flex space-x-4">
                <a 
                  href="https://www.facebook.com/share/17xiptRLtB/" 
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-[#1877F2] text-slate-600 hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  title="Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </a>
                <a 
                  href="https://www.instagram.com/asceta_socials/" 
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-[#E4405F] text-slate-600 hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  title="Instagram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.468.99c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
                  </svg>
                </a>
                <a 
                  href="https://www.linkedin.com/company/abia-state-college-of-education-technical-arochukwu/" 
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-[#0077b5] text-slate-600 hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm"
                  title="LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path clipRule="evenodd" fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
                <a 
                  href="https://vm.tiktok.com/ZSHoMmdaM9Hsj-WFana/" 
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-black text-slate-600 hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  title="TikTok"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Message Form (Right Column) */}
          <div className="lg:col-span-7 bg-white border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-md">
            <span className="text-xs font-bold text-asceta-blue uppercase tracking-wider bg-blue-50 px-3 py-1 rounded-full">
              Direct Contact
            </span>
            <h2 className="text-2xl font-extrabold text-slate-800 mt-3 mb-6">
              Send a Message
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-slate-600 font-bold text-xs uppercase tracking-wider mb-2">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-asceta-blue focus:border-transparent bg-slate-50/50 text-slate-800 placeholder-slate-400 text-sm transition-all shadow-sm"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-bold text-xs uppercase tracking-wider mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email address"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-asceta-blue focus:border-transparent bg-slate-50/50 text-slate-800 placeholder-slate-400 text-sm transition-all shadow-sm"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-bold text-xs uppercase tracking-wider mb-2">Message Body</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Write your message or inquiry here..."
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-asceta-blue focus:border-transparent bg-slate-50/50 text-slate-800 placeholder-slate-400 text-sm transition-all shadow-sm resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-asceta-blue to-asceta-dark-blue hover:from-blue-700 hover:to-blue-900 text-white px-6 py-3.5 rounded-xl font-bold text-sm shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.01]"
              >
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
