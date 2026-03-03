import { Link } from "react-router-dom";

const AcademicCalendar = () => {
    const academicEvents = [
        { date: "January 6, 2026", event: "Resumption for First Semester", type: "resumption" },
        { date: "January 13, 2026", event: "Commencement of Lectures", type: "lectures" },
        { date: "February 21, 2026", event: "Registration Deadline", type: "deadline" },
        { date: "March 16-20, 2026", event: "Mid-Semester Break", type: "break" },
        { date: "April 17, 2026", event: "End of First Semester Lectures", type: "lectures" },
        { date: "April 20, 2026", event: "Revision Week Begins", type: "exam" },
        { date: "April 27, 2026", event: "First Semester Examinations Begin", type: "exam" },
        { date: "May 15, 2026", event: "End of First Semester Examinations", type: "exam" },
        { date: "May 18, 2026", event: "Semester Break Begins", type: "break" },
        { date: "June 1, 2026", event: "Resumption for Second Semester", type: "resumption" },
        { date: "June 8, 2026", event: "Commencement of Second Semester Lectures", type: "lectures" },
        { date: "August 14, 2026", event: "End of Second Semester Lectures", type: "lectures" },
        { date: "August 17, 2026", event: "Revision Week Begins", type: "exam" },
        { date: "August 24, 2026", event: "Second Semester Examinations Begin", type: "exam" },
        { date: "September 11, 2026", event: "End of Second Semester Examinations", type: "exam" },
        { date: "September 14, 2026", event: "Long Vacation Begins", type: "break" },
    ];

    const getTypeColor = (type: string) => {
        switch (type) {
            case "resumption": return "bg-green-100 text-green-800 border-green-300";
            case "lectures": return "bg-blue-100 text-blue-800 border-blue-300";
            case "deadline": return "bg-red-100 text-red-800 border-red-300";
            case "break": return "bg-yellow-100 text-yellow-800 border-yellow-300";
            case "exam": return "bg-purple-100 text-purple-800 border-purple-300";
            default: return "bg-gray-100 text-gray-800 border-gray-300";
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="relative bg-asceta-blue text-white py-16">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl">
                        <nav className="text-sm mb-4">
                            <Link to="/" className="hover:underline">Home</Link>
                            <span className="mx-2">/</span>
                            <span>Academic Calendar</span>
                        </nav>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">Academic Calendar</h1>
                        <p className="text-xl opacity-90">2025/2026 Academic Session</p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto">
                    {/* Calendar Legend */}
                    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">Legend</h2>
                        <div className="flex flex-wrap gap-3">
                            <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">Resumption</span>
                            <span className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">Lectures</span>
                            <span className="px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">Deadline</span>
                            <span className="px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">Break</span>
                            <span className="px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">Examination</span>
                        </div>
                    </div>

                    {/* Calendar Events */}
                    <div className="bg-white rounded-lg shadow-md overflow-hidden">
                        <div className="bg-asceta-blue text-white px-6 py-4">
                            <h2 className="text-xl font-bold">2025/2026 Academic Calendar</h2>
                        </div>
                        <div className="divide-y divide-gray-200">
                            {academicEvents.map((item, index) => (
                                <div key={index} className="flex items-center p-4 hover:bg-gray-50 transition-colors">
                                    <div className="w-40 flex-shrink-0">
                                        <span className="text-sm font-medium text-gray-600">{item.date}</span>
                                    </div>
                                    <div className="flex-grow">
                                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium border ${getTypeColor(item.type)}`}>
                                            {item.event}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Download Section */}
                    <div className="mt-8 bg-white rounded-lg shadow-md p-6">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">Download Calendar</h2>
                        <p className="text-gray-600 mb-4">
                            Download the complete academic calendar for the 2025/2026 session in PDF format.
                        </p>
                        <a
                            href="/files/academic-calendar-2025-2026.pdf"
                            download
                            className="inline-flex items-center px-4 py-2 bg-asceta-blue text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            Download PDF
                        </a>
                    </div>

                    {/* Other Calendars */}
                    <div className="mt-8 grid md:grid-cols-2 gap-4">
                        <Link to="/calendars/events" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                            <h3 className="text-lg font-semibold text-asceta-blue mb-2">Event Calendar</h3>
                            <p className="text-gray-600 text-sm">View upcoming college events and activities</p>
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

export default AcademicCalendar;