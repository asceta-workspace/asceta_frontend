import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import WelcomeModal from "../../components/WelcomeModal";

// interface News {
//   id: string;
//   title: string;
//   content: string;
//   imageUrl?: string;
//   publishDate?: string;
//   category?: string;
// }

interface Event {
  id: string;
  title: string;
  description: string;
  event_date: string;
  location?: string;
  image_url?: string;
}

const Home = () => {
  // const [news, setNews] = useState<News[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [showWelcomeModal, setShowWelcomeModal] = useState(true);

  // Carousel images
  const carouselImages = [
    "/images/slide_gate.jpg",
    "/images/slide_library.jpg",
    "/images/slide_block.jpg",
    "/images/mat_slide.jpg",
    "/images/hero-1.png",
    "/images/academics_image.jpg",
    "/images/art-department.png",
    "/images/campus_project.jpg",
    "/images/citadel-building.png",
    "/images/governor_project.jpg",
    "/images/hero-2.png",
  ];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const eventsRes = await api.get('/events');
        const allEvents: Event[] = eventsRes.data || [];
        // Sort ascending by date and take closest 3 upcoming events
        const sorted = [...allEvents].sort(
          (a, b) => new Date(a.event_date).getTime() - new Date(b.event_date).getTime()
        );
        setEvents(sorted.slice(0, 3));
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Auto-scroll carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(
        (prevIndex) => (prevIndex + 1) % carouselImages.length
      );
    }, 5000); // Change image every 5 seconds

    return () => clearInterval(interval);
  }, [carouselImages.length]);

  return (
    <div className="relative">
      {/* Watermark */}
      <div
        className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center"
        style={{
          backgroundImage: "url('/images/logo.png')",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",
          backgroundSize: "50%",
          opacity: 0.10,
        }}
      ></div>

      {/* Hero Section */}
      <section className="relative text-white py-20 xl:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <div className="relative w-full h-full">
            {carouselImages.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`ASCETA Campus ${index + 1}`}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${index === currentImageIndex ? "opacity-100" : "opacity-0"
                  }`}
              />
            ))}
          </div>
        </div>
        {/* Dark overlay to reduce contrast and improve text readability */}
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to ASCETA
          </h1>
          <p className="text-xl mb-8">
            Abia State College of Education (Technical) Arochukwu
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/admission"
              className="bg-white text-asceta-blue px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
            >
              Apply Now
            </Link>
            <Link
              to="/about"
              className="border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-asceta-blue"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Access Cards */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Link
              to="/admission"
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow text-center overflow-hidden"
            >
              <img
                src="/images/admissions.jpeg"
                alt="Admission"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold text-asceta-blue">Admission</h3>
                <p className="text-sm text-gray-600 mt-2">Apply for admission</p>
              </div>
            </Link>
            <Link
              to="/academics"
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow text-center overflow-hidden"
            >
              <img
                src="/images/academics.jpeg"
                alt="Academics"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold text-asceta-blue">Academics</h3>
                <p className="text-sm text-gray-600 mt-2">Academic programmes</p>
              </div>
            </Link>
            <Link
              to="/student/login"
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow text-center overflow-hidden"
            >
              <img
                src="/images/student_portal.jpeg"
                alt="Student Portal"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold text-asceta-blue">
                  Student Portal
                </h3>
                <p className="text-sm text-gray-600 mt-2">Access your portal</p>
              </div>
            </Link>
            <Link
              to="/events"
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow text-center overflow-hidden"
            >
              <img
                src="/images/events.jpeg"
                alt="Events"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold text-asceta-blue">Events</h3>
                <p className="text-sm text-gray-600 mt-2">View upcoming events</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Important!! */}
      {/* Featured Sections Grid */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            {/* ACCADD Card */}
            <Link
              to="/accadd"
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow text-center overflow-hidden group"
            >
              <img
                src="/images/accadd_flyer.jpg"
                alt="ACCADD"
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold text-asceta-blue">ACCADD</h3>
                <p className="text-sm text-gray-600 mt-2">Apply for ACCADD programme</p>
              </div>
            </Link>

            {/* CSITM Card */}
            <Link
              to="/csitm"
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow text-center overflow-hidden group"
            >
              <img
                src="/images/cstim_img.jpeg"
                alt="CSITM - Cyber Security & IT Management"
                className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="p-6">
                <h3 className="text-lg font-bold text-asceta-blue">CSITM</h3>
                <p className="text-sm text-gray-600 mt-2">Cyber Security & IT Management</p>
              </div>
            </Link>

            {/* Professional Diploma in Education Card */}
            <a
              href="https://bit.ly/4rhcCDn"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow text-center overflow-hidden group"
            >
              <div className="w-full h-48 bg-gradient-to-br from-asceta-blue to-blue-700 flex items-center justify-center">
                <svg className="h-16 w-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-asceta-blue">Professional Diploma in Education</h3>
                <p className="text-sm text-gray-600 mt-2">Advance your teaching career</p>
              </div>
            </a>
          </div>

          {/* Partners and Social Section */}
          <div className="py-8">
            <div className="flex flex-col lg:flex-row gap-8 justify-between items-start">
              {/* Partners/Affiliations Section - Sliding */}
              <div className="flex-1 bg-gray-100 rounded-lg p-6 overflow-hidden">
                <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">Our Partners & Affiliations</h3>
                <div className="relative">
                  <div
                    className="flex items-center gap-8 animate-marquee"
                    style={{
                      animation: "marquee 20s linear infinite",
                    }}
                  >
                    {/* First set of logos */}
                    <a
                      href="https://tetfund.gov.ng"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all hover:scale-105 flex flex-col items-center justify-center flex-shrink-0"
                      style={{ width: "280px", height: "200px" }}
                    >
                      <img
                        src="/images/tetfund.png"
                        alt="TETFund"
                        className="w-full h-24 object-contain mb-3"
                      />
                      <span className="text-sm font-semibold text-gray-700 text-center">Tertiary Education Trust Fund</span>
                    </a>

                    <a
                      href="https://nbte.gov.ng"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all hover:scale-105 flex flex-col items-center justify-center flex-shrink-0"
                      style={{ width: "280px", height: "200px" }}
                    >
                      <img
                        src="/images/nbte.png"
                        alt="NBTE"
                        className="w-full h-24 object-contain mb-3"
                      />
                      <span className="text-sm font-semibold text-gray-700 text-center">National Board for Technical Education</span>
                    </a>

                    <a
                      href="https://education.gov.ng"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all hover:scale-105 flex flex-col items-center justify-center flex-shrink-0"
                      style={{ width: "280px", height: "200px" }}
                    >
                      <img
                        src="/images/mined.png"
                        alt="Federal Ministry of Education"
                        className="w-full h-24 object-contain mb-3"
                      />
                      <span className="text-sm font-semibold text-gray-700 text-center">Federal Ministry of Education</span>
                    </a>

                    <a
                      href="https://abiastate.gov.ng"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all hover:scale-105 flex flex-col items-center justify-center flex-shrink-0"
                      style={{ width: "280px", height: "200px" }}
                    >
                      <img
                        src="/images/abialogo.jpeg"
                        alt="Abia State Government"
                        className="w-full h-24 object-contain mb-3"
                      />
                      <span className="text-sm font-semibold text-gray-700 text-center">Abia State Government</span>
                    </a>

                    {/* Duplicate set for seamless loop */}
                    <a
                      href="https://tetfund.gov.ng"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all hover:scale-105 flex flex-col items-center justify-center flex-shrink-0"
                      style={{ width: "280px", height: "200px" }}
                    >
                      <img
                        src="/images/tetfund.png"
                        alt="TETFund"
                        className="w-full h-24 object-contain mb-3"
                      />
                      <span className="text-sm font-semibold text-gray-700 text-center">Tertiary Education Trust Fund</span>
                    </a>

                    <a
                      href="https://nbte.gov.ng"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all hover:scale-105 flex flex-col items-center justify-center flex-shrink-0"
                      style={{ width: "280px", height: "200px" }}
                    >
                      <img
                        src="/images/nbte.png"
                        alt="NBTE"
                        className="w-full h-24 object-contain mb-3"
                      />
                      <span className="text-sm font-semibold text-gray-700 text-center">National Board for Technical Education</span>
                    </a>

                    <a
                      href="https://education.gov.ng"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all hover:scale-105 flex flex-col items-center justify-center flex-shrink-0"
                      style={{ width: "280px", height: "200px" }}
                    >
                      <img
                        src="/images/mined.png"
                        alt="Federal Ministry of Education"
                        className="w-full h-24 object-contain mb-3"
                      />
                      <span className="text-sm font-semibold text-gray-700 text-center">Federal Ministry of Education</span>
                    </a>

                    <a
                      href="https://abiastate.gov.ng"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all hover:scale-105 flex flex-col items-center justify-center flex-shrink-0"
                      style={{ width: "280px", height: "200px" }}
                    >
                      <img
                        src="/images/abialogo.jpeg"
                        alt="Abia State Government"
                        className="w-full h-24 object-contain mb-3"
                      />
                      <span className="text-sm font-semibold text-gray-700 text-center">Abia State Government</span>
                    </a>
                  </div>
                </div>
                <style>{`
                  @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                  }
                `}</style>
              </div>

              {/* Facebook and Contact Section */}
              <div className="flex flex-col gap-4">
                {/* Facebook Page Widget */}
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <iframe
                    src="https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fprofile.php%3Fid%3D61581371700215&tabs=timeline&width=340&height=300&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=true"
                    width="340"
                    height="300"
                    style={{ border: "none", overflow: "hidden" }}
                    scrolling="no"
                    frameBorder="0"
                    allowFullScreen={true}
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    title="ASCETA Facebook Page"
                  ></iframe>
                </div>

                {/* Contact Our Support Team Section */}
                <Link
                  to="/contact"
                  className="block relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow"
                  style={{ width: "340px" }}
                >
                  <div className="relative h-24">
                    <img
                      src="/images/slide_gate.jpg"
                      alt="ASCETA Campus Gate"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-green-600/80"></div>
                    <div className="absolute inset-0 flex items-center justify-center gap-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                      </svg>
                      <h3 className="text-white text-sm md:text-base font-bold">Contact Our Support Team</h3>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Application Status Check Section */}
          <div className="bg-asceta-blue py-4 px-6 -mx-4 md:-mx-6 lg:-mx-8">
            <Link
              to="/check-status"
              className="text-white font-semibold hover:underline text-[20px]"
            >
              Check Admission Status
            </Link>
          </div>

          {/* Career & Future Section */}
          <div className="text-center max-w-4xl mx-auto py-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
              Explore your career & bright future with us
            </h2>
            <p className="max-w-2xl mx-auto text-gray-600 mb-8 text-lg">
              Join the Abia State College of Education Arochukwu (ASCETA) and embark on an extraordinary journey towards success and innovation. Established in 1995, ASCETA stands as a beacon of excellence in Africa's educational landscape...
            </p>
            <Link
              to="/career-future"
              className="inline-block bg-asceta-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md"
            >
              Read More
            </Link>
          </div>
        </div>
      </section>

      {/* Latest News */}
      {/* <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Latest News</h2>
            <Link to="/news" className="text-asceta-blue hover:underline">
              View All →
            </Link>
          </div>
          {loading ? (
            <div className="text-center py-8">Loading...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {news.map((item) => (
                <NewsCard key={item.id} {...item} />
              ))}
            </div>
          )}
        </div>
      </section> */}

      {/* Upcoming Events */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Previous Events
            </h2>
            <Link to="/events" className="text-asceta-blue hover:underline">
              View All →
            </Link>
          </div>
          {loading ? (
            <div className="text-center py-8">Loading...</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {events.map((event) => (
                <Link
                  key={event.id}
                  to={`/events/${event.id}`}
                  className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group"
                >
                  {event.image_url ? (
                    <div className="h-44 overflow-hidden">
                      <img
                        src={event.image_url}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ) : (
                    <div className="h-44 bg-asceta-blue/10 flex items-center justify-center">
                      <svg className="w-12 h-12 text-asceta-blue/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-asceta-blue transition-colors">
                      {event.title}
                    </h3>
                    {event.description && (
                      <p className="text-sm text-gray-500 line-clamp-2 mb-3">{event.description}</p>
                    )}
                    <div className="flex items-center gap-1 text-xs text-gray-400">
                      <span>📅</span>
                      <span>{new Date(event.event_date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                    </div>
                    {event.location && (
                      <div className="flex items-center gap-1 text-xs text-gray-400 mt-1">
                        <span>📍</span>
                        <span>{event.location}</span>
                      </div>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-4 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex justify-center gap-6 max-w-2xl mx-auto">
            <div className="bg-asceta-blue rounded-lg w-32 h-32 flex flex-col justify-center items-center p-2 text-center text-white shadow-md transform hover:scale-105 transition-transform duration-300">
              <h3 className="text-2xl font-bold mb-1">6</h3>
              <p className="text-xs font-medium leading-tight">Schools</p>
            </div>
            <div className="bg-white border text-asceta-blue border-asceta-blue rounded-lg w-32 h-32 flex flex-col justify-center items-center p-2 text-center shadow-md transform hover:scale-105 transition-transform duration-300">
              <h3 className="text-2xl font-bold mb-1">21+</h3>
              <p className="text-xs font-medium leading-tight">Departments</p>
            </div>
            <div className="bg-asceta-blue rounded-lg w-32 h-32 flex flex-col justify-center items-center p-2 text-center text-white shadow-md transform hover:scale-105 transition-transform duration-300">
              <h3 className="text-2xl font-bold mb-1">150k+</h3>
              <p className="text-xs font-medium leading-tight">Site Visitors</p>
            </div>

          </div>
        </div>
      </section>



      <WelcomeModal isOpen={showWelcomeModal} onClose={() => setShowWelcomeModal(false)} />
    </div >
  );
};

export default Home;
