import { Link } from "react-router-dom";

const AdmissionCalendar = () => {
    const admissionDates = [
        { date: "January 15, 2026", event: "Admission Portal Opens", status: "completed" },
        { date: "February 1, 2026", event: "Early Bird Application Deadline", status: "completed" },
        { date: "February 28, 2026", event: "ACCADD Programme Application Deadline", status: "active" },
        { date: "March 15, 2026", event: "CSITM Programme Application Deadline", status: "upcoming" },
        { date: "March 31, 2026", event: "Regular Application Deadline", status: "upcoming" },
        { date: "April 10, 2026", event: "Screening Exercise Begins", status: "upcoming" },
        { date: "April 20, 2026", event: "First Admission List Released", status: "upcoming" },
        { date: "April 30, 2026", event: "Acceptance Fee Payment Deadline (1st List)", status: "upcoming" },
        { date: "May 10, 2026", event: "Second Admission List Released", status: "upcoming" },
        { date: "May 20, 2026", event: "Acceptance Fee Payment Deadline (2nd List)", status: "upcoming" },
        { date: "May 31, 2026", event: "Final Admission List Released", status: "upcoming" },
        { date: "June 10, 2026", event: "Admission Portal Closes", status: "upcoming" },
        { date: "June 15, 2026", event: "Physical Clearance Begins", status: "upcoming" },
        { date: "June 30, 2026", event: "Registration Deadline for New Students", status: "upcoming" },
    ];

    const getStatusBadge = (status: string) => {
        switch (status) {
            case "completed":
                return <span className="px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded">Completed</span>;
            case "active":
                return <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded animate-pulse">Active Now</span>;
            case "upcoming":
                return <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">Upcoming</span>;
            default:
                return null;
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
                            <span>Admission Calendar</span>
                        </nav>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">Admission Calendar</h1>
                        <p className="text-xl opacity-90">2025/2026 Admission Cycle Important Dates</p>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="container mx-auto px-4 py-12">
                <div className="max-w-4xl mx-auto">
                    {/* Important Notice */}
                    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8 rounded-r-lg">
                        <div className="flex">
                            <div className="flex-shrink-0">
                                <svg className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="ml-3">
                                <p className="text-sm text-yellow-700">
                                    <strong>Note:</strong> All dates are subject to change. Please check the portal regularly for updates.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Timeline */}
                    <div className="bg-white rounded-lg shadow-md overflow-hidden">
                        <div className="bg-asceta-blue text-white px-6 py-4">
                            <h2 className="text-xl font-bold">2025/2026 Admission Timeline</h2>
                        </div>
                        <div className="p-6">
                            <div className="relative">
                                {/* Timeline line */}
                                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>

                                <div className="space-y-6">
                                    {admissionDates.map((item, index) => (
                                        <div key={index} className="relative pl-10">
                                            {/* Timeline dot */}
                                            <div className={`absolute left-2.5 w-3 h-3 rounded-full border-2 ${item.status === 'completed' ? 'bg-gray-400 border-gray-400' :
                                                    item.status === 'active' ? 'bg-green-500 border-green-500' :
                                                        'bg-white border-asceta-blue'
                                                }`}></div>

                                            <div className={`p-4 rounded-lg border ${item.status === 'active' ? 'border-green-300 bg-green-50' :
                                                    item.status === 'completed' ? 'border-gray-200 bg-gray-50' :
                                                        'border-gray-200 hover:border-asceta-blue hover:bg-blue-50'
                                                } transition-colors`}>
                                                <div className="flex flex-wrap items-center justify-between gap-2">
                                                    <div>
                                                        <span className="text-sm font-medium text-gray-500">{item.date}</span>
                                                        <h3 className={`font-semibold ${item.status === 'completed' ? 'text-gray-500' : 'text-gray-800'}`}>
                                                            {item.event}
                                                        </h3>
                                                    </div>
                                                    {getStatusBadge(item.status)}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Apply Now CTA */}
                    <div className="mt-8 bg-gradient-to-r from-asceta-blue to-blue-700 rounded-lg shadow-md p-6 text-white">
                        <h2 className="text-xl font-bold mb-2">Ready to Apply?</h2>
                        <p className="opacity-90 mb-4">
                            Start your application today and secure your place at ASCETA.
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <Link
                                to="/accadd"
                                className="inline-flex items-center px-4 py-2 bg-white text-asceta-blue rounded-lg hover:bg-gray-100 transition-colors font-semibold"
                            >
                                Apply for ACCADD
                            </Link>
                            <Link
                                to="/csitm"
                                className="inline-flex items-center px-4 py-2 bg-transparent border-2 border-white text-white rounded-lg hover:bg-white hover:text-asceta-blue transition-colors font-semibold"
                            >
                                Apply for CSITM
                            </Link>
                        </div>
                    </div>

                    {/* Other Calendars */}
                    <div className="mt-8 grid md:grid-cols-2 gap-4">
                        <Link to="/calendars/academic" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                            <h3 className="text-lg font-semibold text-asceta-blue mb-2">Academic Calendar</h3>
                            <p className="text-gray-600 text-sm">View academic session dates and deadlines</p>
                        </Link>
                        <Link to="/calendars/events" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                            <h3 className="text-lg font-semibold text-asceta-blue mb-2">Event Calendar</h3>
                            <p className="text-gray-600 text-sm">View upcoming college events and activities</p>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdmissionCalendar;