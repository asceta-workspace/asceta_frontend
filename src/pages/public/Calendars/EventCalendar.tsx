import { Link } from "react-router-dom";

const EventCalendar = () => {
    const events = [
        { date: "February 25, 2026", event: "Matriculation Ceremony", venue: "College Auditorium", time: "10:00 AM" },
        { date: "March 5, 2026", event: "Inter-Departmental Sports Competition", venue: "College Sports Complex", time: "8:00 AM" },
        { date: "March 12, 2026", event: "Career Day & Job Fair", venue: "Main Hall", time: "9:00 AM" },
        { date: "April 3, 2026", event: "Cultural Festival", venue: "College Grounds", time: "12:00 PM" },
        { date: "April 10, 2026", event: "Academic Excellence Awards", venue: "College Auditorium", time: "11:00 AM" },
        { date: "May 29, 2026", event: "Democracy Day Celebration", venue: "College Assembly Ground", time: "9:00 AM" },
        { date: "June 15, 2026", event: "Open Day / Parents Forum", venue: "Main Hall", time: "10:00 AM" },
        { date: "July 4, 2026", event: "Workshop: Digital Skills Training", venue: "ICT Centre", time: "9:00 AM" },
        { date: "August 7, 2026", event: "Founder's Day Celebration", venue: "College Auditorium", time: "10:00 AM" },
        { date: "September 20, 2026", event: "Convocation Ceremony", venue: "College Grounds", time: "10:00 AM" },
        { date: "October 1, 2026", event: "Independence Day Celebration", venue: "Assembly Ground", time: "9:00 AM" },
        { date: "November 15, 2026", event: "Annual Lecture Series", venue: "College Auditorium", time: "2:00 PM" },
        { date: "December 18, 2026", event: "End of Year Thanksgiving", venue: "College Chapel", time: "10:00 AM" },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="relative bg-asceta-blue text-white py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl">
                        <nav className="text-sm mb-4">
                            <Link to="/" className="hover:underline">Home</Link>
                            <span className="mx-2">/</span>
                            <span>Event Calendar</span>
                        </nav>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">Event Calendar</h1>
                        <p className="text-xl opacity-90">Upcoming Events & Activities for 2026</p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto">
                    {/* Events List */}
                    <div className="bg-white rounded-lg shadow-md overflow-hidden">
                        <div className="bg-asceta-blue text-white px-6 py-4">
                            <h2 className="text-xl font-bold">2026 College Events</h2>
                        </div>
                        <div className="divide-y divide-gray-200">
                            {events.map((item, index) => (
                                <div key={index} className="p-4 hover:bg-gray-50 transition-colors">
                                    <div className="flex flex-col md:flex-row md:items-center gap-4">
                                        <div className="md:w-40 flex-shrink-0">
                                            <div className="bg-asceta-blue text-white rounded-lg p-3 text-center md:text-left inline-block md:block">
                                                <span className="text-sm font-medium">{item.date}</span>
                                            </div>
                                        </div>
                                        <div className="flex-grow">
                                            <h3 className="font-semibold text-gray-800 text-lg">{item.event}</h3>
                                            <div className="flex flex-wrap gap-4 mt-2 text-sm text-gray-600">
                                                <span className="flex items-center">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    </svg>
                                                    {item.venue}
                                                </span>
                                                <span className="flex items-center">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    {item.time}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* CTA Section */}
                    <div className="mt-8 bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">Stay Updated</h2>
                        <p className="text-gray-600 mb-4">
                            Subscribe to our newsletter to receive updates about upcoming events and activities.
                        </p>
                        <Link
                            to="/contact"
                            className="inline-flex items-center px-4 py-2 bg-asceta-blue text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Contact Us for More Info
                        </Link>
                    </div>

                    {/* Other Calendars */}
                    <div className="mt-8 grid md:grid-cols-2 gap-4">
                        <Link to="/calendars/academic" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                            <h3 className="text-lg font-semibold text-asceta-blue mb-2">Academic Calendar</h3>
                            <p className="text-gray-600 text-sm">View academic session dates and deadlines</p>
                        </Link>
                        <Link to="/calendars/admission" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                            <h3 className="text-lg font-semibold text-asceta-blue mb-2">Admission Calendar</h3>
                            <p className="text-gray-600 text-sm">Important dates for admission processes</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EventCalendar;