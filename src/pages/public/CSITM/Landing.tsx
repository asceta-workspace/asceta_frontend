import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import FAQAccordion from "../../../components/FAQAccordion";

const faqs = [
  {
    question: "Who can apply for the programme?",
    answer:
      "Anyone with an SSCE or equivalent, basic computer literacy, and interest in cybersecurity, IT, or technology management.",
  },
  {
    question: "Do I need prior programming experience?",
    answer:
      "No prior programming experience is required. The programme starts with foundational concepts and progressively builds technical skills.",
  },
  {
    question: "Is the programme full-time?",
    answer: "Yes. The certificate is a 12-month, intensive hands-on programme.",
  },
  {
    question: "Is this programme recognized?",
    answer:
      "Yes. CSITM operates under ASCETA and is part of Nigeria's government-backed ICT capacity building initiative.",
  },
  {
    question: "What equipment will students learn with?",
    answer:
      "Students are trained with industry-standard tools, networking equipment, cybersecurity labs, and cloud computing platforms.",
  },
  {
    question: "Are there job opportunities after graduation?",
    answer:
      "Yes. Graduates are prepared for roles in cybersecurity, IT support, network administration, and IT management across various sectors.",
  },
  {
    question: "Can I specialize in more than one track?",
    answer:
      "No. Students choose one specialization to ensure depth and professional readiness.",
  },
  {
    question: "Will students work on real projects?",
    answer:
      "Yes. Every specialization includes practical projects, internships, and real-world case studies.",
  },
  {
    question: "Is accommodation available?",
    answer: "To be confirmed - information will be updated once finalized.",
  },
  {
    question: "How much is the tuition?",
    answer:
      "Tuition details are available once you proceed with registration.",
  },
];

const specializationTracks = [
  {
    title: "Cybersecurity Fundamentals",
    description:
      "Threat detection, vulnerability assessment, security protocols, ethical hacking basics.",
    icon: "🛡️",
  },
  {
    title: "Network Security & Administration",
    description: "Firewall configuration, intrusion detection, VPN setup, network monitoring.",
    icon: "🌐",
  },
  {
    title: "Cloud Computing & Security",
    description: "Cloud platforms (AWS, Azure), cloud security, deployment and management.",
    icon: "☁️",
  },
  {
    title: "IT Infrastructure Management",
    description: "Server administration, system monitoring, disaster recovery, IT governance.",
    icon: "🖥️",
  },
  {
    title: "Database Security & Management",
    description: "Database administration, SQL, data protection, backup and recovery.",
    icon: "🗄️",
  },
  {
    title: "Digital Forensics",
    description: "Evidence collection, forensic analysis, incident response, legal compliance.",
    icon: "🔍",
  },
  {
    title: "IT Project Management",
    description: "Agile methodologies, project planning, risk management, team coordination.",
    icon: "📊",
  },
  {
    title: "Software Development & Security",
    description: "Secure coding practices, application security, DevSecOps principles.",
    icon: "💻",
  },
];

const careerPaths = [
  "Cybersecurity Analyst",
  "Network Administrator",
  "IT Support Specialist",
  "Cloud Security Engineer",
  "Database Administrator",
  "IT Project Manager",
  "Security Operations Center (SOC) Analyst",
  "Digital Forensics Investigator",
  "System Administrator",
  "IT Consultant",
];

const credibilityBoosters = [
  {
    label: "Hosted by",
    text: "ASCETA",
  },
  {
    label: "Backed by",
    text: "Abia State Government",
  },
  {
    label: "Industry Partners",
    text: "Leading Tech Firms",
  },
  {
    label: "Certification",
    text: "Recognized Credentials",
  },
];

const handleDownloadBrochure = () => {
  const link = document.createElement("a");
  link.href = "/files/CSITM Programme Brochure.pdf";
  link.download = "CSITM Programme Brochure.pdf";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

const Landing = () => {
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    // Handle hash navigation to FAQ section
    if (window.location.hash === "#faq") {
      setTimeout(() => {
        const faqSection = document.getElementById("faq");
        if (faqSection) {
          faqSection.scrollIntoView({ behavior: "smooth" });
        }
      }, 500);
    }
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative text-white py-24 xl:py-36 overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/csitm_flyer.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="flex justify-center mb-8">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-full">
              <span className="text-6xl md:text-7xl">🔐</span>
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Cyber Security & IT Management
            <br />
            <span className="text-blue-300">Centre (CSITM)</span>
          </h1>
          <p className="text-sm md:text-xl mb-10 lg:mb-20 max-w-4xl mx-auto">
            ASCETA's Centre for Cyber Security and Information Technology Management
            trains professionals to become globally competitive cybersecurity experts
            and IT leaders ready for the digital economy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to={isAuthenticated ? "/csitm/payment" : "/csitm/auth"}
              className="bg-white text-blue-900 px-4 py-2 lg:px-6 lg:py-3 text-xs lg:text-sm transition-all hover:bg-white/90 transition-colors rounded-full font-semibold"
            >
              {isAuthenticated ? "Continue Application" : "Apply Now"} &gt;
            </Link>
            <button
              onClick={handleDownloadBrochure}
              className="text-white font-semibold hover:underline transition-colors text-xs lg:text-sm"
            >
              Download Brochure &gt;
            </button>
          </div>
        </div>
      </section>

      {/* What CSITM Is */}
      <section className="py-16 bg-white">
        {/* Our Center Separator */}
        <div className="flex justify-center mb-8 lg:mb-10">
          <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-colors text-xs lg:text-sm">
            Our Centre
          </button>
        </div>

        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  What is CSITM?
                </h2>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  CSITM is ASCETA's dedicated training centre for cybersecurity,
                  information technology, and IT management. The centre combines
                  hands-on practical training, industry-standard tools, and
                  expert-led instruction to equip learners with real employable
                  skills for the digital economy.
                </p>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Students learn by doing—working on real security scenarios,
                  network configurations, cloud deployments, and IT management
                  projects just like in professional environments.
                </p>
                <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                  Our mission is to raise world-class cybersecurity professionals
                  and IT managers who can protect, innovate, and lead at global
                  standards.
                </p>
              </div>
              <div className="flex justify-center">
                <div className="bg-gradient-to-br from-blue-100 to-indigo-100 p-8 rounded-lg shadow-lg">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4">
                      <span className="text-4xl">🛡️</span>
                      <p className="text-sm mt-2 text-gray-600">Security</p>
                    </div>
                    <div className="text-center p-4">
                      <span className="text-4xl">🌐</span>
                      <p className="text-sm mt-2 text-gray-600">Networking</p>
                    </div>
                    <div className="text-center p-4">
                      <span className="text-4xl">☁️</span>
                      <p className="text-sm mt-2 text-gray-600">Cloud</p>
                    </div>
                    <div className="text-center p-4">
                      <span className="text-4xl">📊</span>
                      <p className="text-sm mt-2 text-gray-600">Management</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-6 rounded-lg shadow-md border border-blue-500">
                <p className="text-gray-800 text-center font-semibold">
                  First government-backed Cybersecurity Certificate programme in Abia State.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg shadow-md border border-blue-500">
                <p className="text-gray-800 text-center font-semibold">
                  Industry-standard labs, equipment, and hands-on training environments.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg shadow-md border border-blue-500">
                <p className="text-gray-800 text-center font-semibold">
                  Multiple specialization tracks - security, networking, cloud, and management.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg shadow-md border border-blue-500">
                <p className="text-gray-800 text-center font-semibold">
                  Practical projects and real-world case studies throughout the programme.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg shadow-md border border-blue-500">
                <p className="text-gray-800 text-center font-semibold">
                  Internship opportunities with leading tech companies and organizations.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg shadow-md border border-blue-500">
                <p className="text-gray-800 text-center font-semibold">
                  Built to make students employable, entrepreneurial, and ready for global opportunities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Credibility & Partnerships */}
      <section className="py-16 bg-white">
        {/* Heading with Background */}
        <div
          className="relative py-12 mb-8 bg-gradient-to-r from-blue-900 via-indigo-800 to-purple-900"
        >
          <div className="container mx-auto px-4 relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center">
              Credibility & Partnerships
            </h2>
          </div>
        </div>
        {/* Info Section */}
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {credibilityBoosters.map((partner, index) => (
                <div key={index} className="text-center bg-gray-50 p-6 rounded-lg shadow-md">
                  <p className="text-gray-500 font-medium mb-2 text-sm">
                    {partner.label}
                  </p>
                  <p className="text-xl font-bold text-gray-800">
                    {partner.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programs Offered */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">
            Programs Offered
          </h2>
          <div className="max-w-5xl mx-auto">
            <div className="bg-gradient-to-r from-blue-900 to-indigo-800 text-white p-8 rounded-lg mb-10">
              <h3 className="text-2xl font-bold mb-4">
                Certificate in Cyber Security & IT Management
              </h3>
              <p className="text-lg mb-2">
                <strong>Duration:</strong> 12 Months
              </p>
              <p className="text-lg leading-relaxed">
                A one-year, hands-on programme that trains students in cybersecurity,
                network administration, cloud computing, and IT management. Students
                begin with a 3-month foundation phase, then specialize in one of eight
                professional tracks, working on real projects and case studies throughout.
              </p>
            </div>

            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Specialization Tracks
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {specializationTracks.map((track, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow flex gap-4"
                >
                  <div className="flex-shrink-0 text-4xl">
                    {track.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-blue-800 mb-3">
                      {track.title}
                    </h4>
                    <p className="text-gray-700">{track.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center">
              <button
                onClick={() => {
                  const link = document.createElement("a");
                  link.href = "/files/CSITM Curriculum.pdf";
                  link.download = "CSITM Curriculum.pdf";
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition-colors"
              >
                Download Curriculum
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Admissions Information */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">
            Admissions Information
          </h2>
          <div className="max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Entry Requirements
              </h3>
              <ul className="list-disc list-inside text-lg text-gray-700 space-y-2">
                <li>SSCE or equivalent</li>
                <li>Basic computer literacy</li>
                <li>Interest in technology, security, or IT management</li>
                <li>Commitment to full-time training for 12 months</li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md mb-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
                Application Steps
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-900 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    1
                  </div>
                  <p className="text-gray-700">Create an account.</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-900 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    2
                  </div>
                  <p className="text-gray-700">Payment for application form.</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-900 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    3
                  </div>
                  <p className="text-gray-700">
                    Fill out the application form.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-900 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    4
                  </div>
                  <p className="text-gray-700">
                    Wait for admission confirmation and onboarding information.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-blue-900 text-white p-6 rounded-lg mb-8">
              <h3 className="text-xl font-bold mb-4">Key Dates</h3>
              <ul className="space-y-2 text-lg">
                <li><strong>Registration:</strong> Open Year-Round</li>
                <li><strong>Admissions Process:</strong> Rolling Admissions</li>
                <li><strong>Programme Start:</strong> Multiple Cohorts Per Year</li>
              </ul>
            </div>

            <div className="text-center">
              <Link
                to={isAuthenticated ? "/csitm/payment" : "/csitm/auth"}
                className="inline-block bg-blue-900 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-800 transition-colors shadow-lg"
              >
                {isAuthenticated ? "Continue Application" : "Apply Now"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Career Pathways & Opportunities */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">
            Career Pathways & Opportunities
          </h2>
          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Graduates from CSITM gain practical experience that
              prepares them for careers in:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {careerPaths.map((career, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-4 rounded-lg shadow flex items-center"
                >
                  <div className="text-blue-800 mr-3">
                    <svg
                      className="w-5 h-5"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="text-gray-700">{career}</span>
                </div>
              ))}
            </div>
            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-800">
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                Industry Connections
              </h3>
              <p className="text-gray-700">
                Students may also access internship and employment opportunities with
                technology companies, financial institutions, government agencies, and
                organizations requiring cybersecurity expertise.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center">
            Frequently Asked Questions
          </h2>
          <div className="max-w-4xl mx-auto">
            <FAQAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section
        className="py-16 text-white bg-gradient-to-r from-blue-900 via-indigo-800 to-purple-900"
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Cybersecurity Journey?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join a government-backed cybersecurity and IT management programme and
            become a world-class technology professional.
          </p>
          <Link
            to={isAuthenticated ? "/csitm/payment" : "/csitm/auth"}
            className="inline-block bg-white text-blue-900 px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            {isAuthenticated ? "Continue Application" : "Apply Now"}
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Landing;
