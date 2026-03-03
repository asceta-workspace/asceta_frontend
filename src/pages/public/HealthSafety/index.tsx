import { Link } from "react-router-dom";

const healthSafetyLinks = [
    {
        title: "Police",
        description: "Emergency police services and campus security contacts",
        path: "/health-safety/police",
        icon: "🚔",
    },
    {
        title: "Institution Security",
        description: "Campus security services and emergency protocols",
        path: "/health-safety/security",
        icon: "🛡️",
    },
    {
        title: "Safety Alert",
        description: "Important safety notices and emergency alerts",
        path: "/health-safety/alert",
        icon: "⚠️",
    },
    {
        title: "Health Service",
        description: "Medical services and health facilities on campus",
        path: "/health-safety/health-service",
        icon: "🏥",
    },
    {
        title: "Counselling & Psychological Services",
        description: "Mental health support and counselling resources",
        path: "/health-safety/counselling",
        icon: "💬",
    },
];

const HealthSafety = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="bg-asceta-blue text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Health and Safety</h1>
                    <p className="text-xl max-w-3xl mx-auto">
                        Your safety and well-being are our priority. Access important health and safety resources, emergency contacts, and support services.
                    </p>
                </div>
            </section>

            {/* Health and Safety Menu */}
            <section className="py-12 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                        Health and Safety Services
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                        {healthSafetyLinks.map((item, index) => (
                            <Link
                                key={index}
                                to={item.path}
                                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border-l-4 border-asceta-blue"
                            >
                                <div className="flex items-start gap-4">
                                    <span className="text-4xl">{item.icon}</span>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                                            {item.title}
                                        </h3>
                                        <p className="text-gray-600">{item.description}</p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Emergency Contacts */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                        Emergency Contacts
                    </h2>
                    <div className="max-w-4xl mx-auto bg-red-50 border border-red-200 rounded-lg p-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="text-center p-4 bg-white rounded-lg shadow">
                                <h3 className="text-lg font-bold text-gray-800 mb-2">Campus Security</h3>
                                <p className="text-2xl font-bold text-red-600">08181463664</p>
                            </div>
                            <div className="text-center p-4 bg-white rounded-lg shadow">
                                <h3 className="text-lg font-bold text-gray-800 mb-2">Health Center</h3>
                                <p className="text-2xl font-bold text-red-600">08181463664</p>
                            </div>
                            <div className="text-center p-4 bg-white rounded-lg shadow">
                                <h3 className="text-lg font-bold text-gray-800 mb-2">Nigeria Police</h3>
                                <p className="text-2xl font-bold text-red-600">112 / 199</p>
                            </div>
                            <div className="text-center p-4 bg-white rounded-lg shadow">
                                <h3 className="text-lg font-bold text-gray-800 mb-2">Fire Service</h3>
                                <p className="text-2xl font-bold text-red-600">112</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Safety Tips */}
            <section className="py-12 bg-gray-50">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                        Safety Tips
                    </h2>
                    <div className="max-w-4xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white p-6 rounded-lg shadow">
                                <h3 className="text-lg font-bold text-asceta-blue mb-3">Personal Safety</h3>
                                <ul className="list-disc list-inside text-gray-700 space-y-2">
                                    <li>Always be aware of your surroundings</li>
                                    <li>Travel in groups when possible, especially at night</li>
                                    <li>Keep your valuables secure and out of sight</li>
                                    <li>Report suspicious activities to security</li>
                                </ul>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow">
                                <h3 className="text-lg font-bold text-asceta-blue mb-3">Health Tips</h3>
                                <ul className="list-disc list-inside text-gray-700 space-y-2">
                                    <li>Maintain good hygiene practices</li>
                                    <li>Stay hydrated and eat healthy meals</li>
                                    <li>Get adequate sleep and rest</li>
                                    <li>Seek medical attention when unwell</li>
                                </ul>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow">
                                <h3 className="text-lg font-bold text-asceta-blue mb-3">Fire Safety</h3>
                                <ul className="list-disc list-inside text-gray-700 space-y-2">
                                    <li>Know the location of fire exits</li>
                                    <li>Do not block emergency exits</li>
                                    <li>Report any fire hazards immediately</li>
                                    <li>Know how to use fire extinguishers</li>
                                </ul>
                            </div>
                            <div className="bg-white p-6 rounded-lg shadow">
                                <h3 className="text-lg font-bold text-asceta-blue mb-3">Emergency Preparedness</h3>
                                <ul className="list-disc list-inside text-gray-700 space-y-2">
                                    <li>Save emergency contact numbers</li>
                                    <li>Know your blood type and allergies</li>
                                    <li>Keep emergency supplies handy</li>
                                    <li>Familiarize yourself with evacuation routes</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HealthSafety;