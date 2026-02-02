import { Link } from "react-router-dom";

const ASCETANews = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="mb-8">
            <img
              src="/images/asceta_newsletter_logo.jpg"
              alt="ASCETA Newsletter Logo"
              className="mx-auto max-w-4xl h-auto rounded-lg shadow-lg"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
                const fallback = document.createElement("div");
                fallback.className =
                  "w-64 h-32 bg-asceta-blue rounded-lg flex items-center justify-center text-white font-bold text-xl mx-auto";
                fallback.textContent = "ASCETA NEWS";
                (e.target as HTMLImageElement).parentElement?.appendChild(
                  fallback
                );
              }}
            />
          </div>
          <h1 className="text-4xl font-bold text-asceta-blue mb-4">
            ASCETA Newsletter
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay connected with the latest news, events, achievements, and developments
            at Abia State College of Education (Technical), Arochukwu.
          </p>
        </div>

        {/* Newsletter Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Latest News */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100">
            <div className="bg-asceta-blue px-6 py-4">
              <h2 className="text-xl font-bold text-white">Latest News</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="border-l-4 border-asceta-blue pl-4">
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Academic Excellence Awards
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    Celebrating outstanding student achievements in various academic disciplines.
                  </p>
                  <span className="text-xs text-asceta-blue">December 2025</span>
                </div>
                <div className="border-l-4 border-asceta-blue pl-4">
                  <h3 className="font-semibold text-gray-800 mb-2">
                    New Facilities Inauguration
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    State-of-the-art computer laboratory opens to enhance technical education.
                  </p>
                  <span className="text-xs text-asceta-blue">November 2025</span>
                </div>
                <div className="border-l-4 border-asceta-blue pl-4">
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Community Outreach Programmes
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    ASCETA students engage in educational outreach initiatives.
                  </p>
                  <span className="text-xs text-asceta-blue">October 2025</span>
                </div>
              </div>
              <div className="mt-6">
                <Link
                  to="/news"
                  className="text-asceta-blue hover:text-asceta-dark-blue font-semibold"
                >
                  View All News →
                </Link>
              </div>
            </div>
          </div>

          {/* Upcoming Events */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100">
            <div className="bg-asceta-blue px-6 py-4">
              <h2 className="text-xl font-bold text-white">Upcoming Events</h2>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-asceta-blue text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
                    15
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Matriculation Ceremony
                    </h3>
                    <p className="text-sm text-gray-600">
                      Welcome ceremony for new students
                    </p>
                    <span className="text-xs text-asceta-blue">January 15, 2026</span>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-asceta-blue text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
                    22
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Career Development Workshop
                    </h3>
                    <p className="text-sm text-gray-600">
                      Professional development session for students
                    </p>
                    <span className="text-xs text-asceta-blue">January 22, 2026</span>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="bg-asceta-blue text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold flex-shrink-0">
                    28
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      Cultural Day Celebration
                    </h3>
                    <p className="text-sm text-gray-600">
                      Showcase of cultural diversity and talents
                    </p>
                    <span className="text-xs text-asceta-blue">January 28, 2026</span>
                  </div>
                </div>
              </div>
              <div className="mt-6">
                <Link
                  to="/events"
                  className="text-asceta-blue hover:text-asceta-dark-blue font-semibold"
                >
                  View All Events →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter Subscription */}
        <div className="bg-gradient-to-r from-asceta-blue to-asceta-dark-blue rounded-lg p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-4">Stay Updated</h2>
          <p className="text-lg mb-6 opacity-90">
            Subscribe to our newsletter to receive the latest updates, news, and announcements
            directly in your inbox.
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-2 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button className="bg-white text-asceta-blue px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-12 text-center">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Get in Touch
          </h3>
          <p className="text-gray-600 mb-6">
            Have news, stories, or suggestions for our newsletter? We'd love to hear from you!
          </p>
          <Link
            to="/contact"
            className="bg-asceta-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-asceta-dark-blue transition-colors shadow-lg hover:shadow-xl"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ASCETANews;