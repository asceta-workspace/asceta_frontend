import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
// import api from "../../services/api";
// import NewsCard from "../../components/NewsCard";
import eventsData from "../../data/events.json";
import EventCard from "../../components/EventCard";
import WelcomeModal from "../../components/WelcomeModal";

// interface News {
//   id: string;
//   title: string;
//   content: string;
//   imageUrl?: string;
//   publishDate?: string;
//   category?: string;
// }

interface EventContent {
  summary?: string;
  sections?: Array<{
    type: "text" | "image" | "list" | "quote";
    title?: string;
    content: string | string[];
    imageUrl?: string;
  }>;
  metadata?: {
    tags?: string[];
    category?: string;
    [key: string]: any;
  };
}

interface Event {
  id: string;
  title: string;
  content: EventContent;
  eventDate: string;
  location?: string;
  imageUrl?: string;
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
        // const [newsRes] = await Promise.all([
        // api.get("/news?limit=4"),
        // Commented out events API call - using JSON data instead
        // api.get('/events?limit=3'),
        // ]);
        // setNews(newsRes.data.news || []);
        // Using JSON data for events instead of API
        // Sort events by date (most recent/upcoming first) and take first 3
        const sortedEvents = (eventsData.events as Event[]).sort(
          (a, b) =>
            new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime()
        );
        setEvents(sortedEvents.slice(0, 3));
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
    <div>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
            {/* ACCADD Square Card */}
            <div className="bg-black aspect-square relative overflow-hidden group rounded-lg shadow-xl">
              <Link to="/accadd" className="block w-full h-full">
                <img
                  src={"/images/accadd_flyer.jpg"}
                  alt={`ACCADD`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                  {/* Optional: Add text overlay if image doesn't have it, but accad_main usually has text */}
                </div>
              </Link>
            </div>

            {/* CSITM Square Card */}
            <div className="bg-black aspect-square relative overflow-hidden group rounded-lg shadow-xl">
              <Link to="/csitm" className="block w-full h-full">
                <img
                  src="/images/csitm_flyer.jpg"
                  alt="CSITM - Cyber Security & IT Management"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                </div>
              </Link>
            </div>
          </div>

          {/* Application Status Check Section */}
          <div className="max-w-2xl mx-auto text-center py-8">
            <Link
              to="/check-status"
              className="block bg-white rounded-lg p-8 shadow-lg border border-gray-200 hover:shadow-xl hover:border-asceta-blue transition-all group"
            >
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-asceta-blue/10 mb-4 group-hover:bg-asceta-blue/20 transition-colors">
                <svg className="h-8 w-8 text-asceta-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2 group-hover:text-asceta-blue transition-colors">
                Check Your ACCADD / CSITM Status
              </h2>
              <p className="text-gray-600 mb-4">
                Enter your Application ID to check your application status
              </p>
              <span className="inline-flex items-center text-asceta-blue font-semibold group-hover:underline">
                Check Status
                <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                </svg>
              </span>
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
                <EventCard key={event.id} event={event} />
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
