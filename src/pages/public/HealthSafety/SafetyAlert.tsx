import { Link } from "react-router-dom";

const SafetyAlert = () => {
    const alerts = [
        {
            title: "Stay Vigilant During Rainy Season",
            date: "February 2026",
            type: "Weather Advisory",
            description: "Heavy rains expected. Avoid flooding areas and ensure proper drainage around your accommodation.",
            severity: "warning",
        },
        {
            title: "Campus Security Awareness Week",
            date: "March 2026",
            type: "Security Notice",
            description: "Join us for security awareness programs and learn how to stay safe on campus.",
            severity: "info",
        },
    ];

    return (
        <div>
            {/* Hero Section */}
            <section className="bg-asceta-blue text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Safety Alerts</h1>
                    <p className="text-xl max-w-3xl mx-auto">
                        Stay informed about important safety notices and emergency alerts affecting the ASCETA community
                    </p>
                </div>
            </section>

            {/* Breadcrumb */}
            <div className="bg-gray-100 py-3">
                <div className="container mx-auto px-4">
                    <div className="flex items-center gap-2 text-sm">
                        <Link to="/" className="text-asceta-blue hover:underline">Home</Link>
                        <span>/</span>
                        <Link to="/health-safety" className="text-asceta-blue hover:underline">Health and Safety</Link>
                        <span>/</span>
                        <span className="text-gray-600">Safety Alert</span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        {/* Emergency Alert Banner */}
                        <div className="bg-green-100 border-l-4 border-green-500 p-6 rounded-r-lg mb-8">
                            <div className="flex items-center gap-4">
                                <span className="text-4xl">✅</span>
                                <div>
                                    <h2 className="text-xl font-bold text-green-800">All Clear</h2>
                                    <p className="text-green-700">No active emergency alerts at this time.</p>
                                </div>
                            </div>
                        </div>

                        {/* Current Alerts */}
                        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Current Advisories</h2>
                            <div className="space-y-4">
                                {alerts.map((alert, index) => (
                                    <div
                                        key={index}
                                        className={`p-6 rounded-lg border-l-4 ${alert.severity === "warning"
                                                ? "bg-yellow-50 border-yellow-500"
                                                : "bg-blue-50 border-blue-500"
                                            }`}
                                    >
                                        <div className="flex justify-between items-start mb-2">
                                            <h3 className="font-bold text-lg">{alert.title}</h3>
                                            <span className="text-sm text-gray-500">{alert.date}</span>
                                        </div>
                                        <span
                                            className={`inline-block px-2 py-1 text-xs rounded ${alert.severity === "warning"
                                                    ? "bg-yellow-200 text-yellow-800"
                                                    : "bg-blue-200 text-blue-800"
                                                }`}
                                        >
                                            {alert.type}
                                        </span>
                                        <p className="text-gray-700 mt-3">{alert.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* How to Receive Alerts */}
                        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">How to Receive Safety Alerts</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <h3 className="font-bold text-lg text-asceta-blue mb-2">📱 SMS Alerts</h3>
                                    <p className="text-gray-600">Register your phone number at the Student Affairs office</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <h3 className="font-bold text-lg text-asceta-blue mb-2">📧 Email Notifications</h3>
                                    <p className="text-gray-600">Check your student email regularly for important updates</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <h3 className="font-bold text-lg text-asceta-blue mb-2">📢 Campus Announcements</h3>
                                    <p className="text-gray-600">Public address systems for urgent notifications</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <h3 className="font-bold text-lg text-asceta-blue mb-2">🌐 Website & Social Media</h3>
                                    <p className="text-gray-600">Follow our official pages for updates</p>
                                </div>
                            </div>
                        </div>

                        {/* Report a Safety Concern */}
                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Report a Safety Concern</h2>
                            <p className="text-gray-700 mb-4">
                                If you notice any potential safety hazard or emergency situation, please report immediately:
                            </p>
                            <div className="bg-red-50 p-6 rounded-lg border border-red-200">
                                <p className="font-bold text-lg text-red-700">Emergency Hotline</p>
                                <p className="text-3xl font-bold text-red-600">08181463664</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default SafetyAlert;