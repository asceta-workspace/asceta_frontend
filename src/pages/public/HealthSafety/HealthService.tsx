import { Link } from "react-router-dom";

const HealthService = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="bg-asceta-blue text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Health Services</h1>
                    <p className="text-xl max-w-3xl mx-auto">
                        Comprehensive healthcare services for the ASCETA community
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
                        <span className="text-gray-600">Health Service</span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        {/* Health Center Contact */}
                        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Campus Health Center</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                                    <h3 className="font-bold text-lg mb-2">🏥 Health Center</h3>
                                    <p className="text-2xl font-bold text-green-600">08181463664</p>
                                    <p className="text-gray-600 mt-2">Monday - Friday: 8:00 AM - 6:00 PM</p>
                                </div>
                                <div className="bg-red-50 p-6 rounded-lg border border-red-200">
                                    <h3 className="font-bold text-lg mb-2">🚑 Emergency</h3>
                                    <p className="text-2xl font-bold text-red-600">08181463664</p>
                                    <p className="text-gray-600 mt-2">Available 24/7</p>
                                </div>
                            </div>
                        </div>

                        {/* Services Offered */}
                        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Services Offered</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                                    <span className="text-2xl">💉</span>
                                    <div>
                                        <h3 className="font-bold">General Medical Care</h3>
                                        <p className="text-gray-600 text-sm">Treatment for common illnesses and injuries</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                                    <span className="text-2xl">🩺</span>
                                    <div>
                                        <h3 className="font-bold">Health Screening</h3>
                                        <p className="text-gray-600 text-sm">Regular health check-ups and screenings</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                                    <span className="text-2xl">💊</span>
                                    <div>
                                        <h3 className="font-bold">Pharmacy Services</h3>
                                        <p className="text-gray-600 text-sm">Prescription medications and over-the-counter drugs</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                                    <span className="text-2xl">🔬</span>
                                    <div>
                                        <h3 className="font-bold">Laboratory Services</h3>
                                        <p className="text-gray-600 text-sm">Basic diagnostic tests and investigations</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                                    <span className="text-2xl">🩹</span>
                                    <div>
                                        <h3 className="font-bold">First Aid</h3>
                                        <p className="text-gray-600 text-sm">Emergency first aid and wound care</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                                    <span className="text-2xl">📋</span>
                                    <div>
                                        <h3 className="font-bold">Health Education</h3>
                                        <p className="text-gray-600 text-sm">Health awareness programs and workshops</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* How to Access */}
                        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">How to Access Health Services</h2>
                            <ol className="list-decimal list-inside text-gray-700 space-y-4">
                                <li className="p-3 bg-gray-50 rounded">
                                    <span className="font-semibold">Visit the Health Center</span> - Located near the main administrative building
                                </li>
                                <li className="p-3 bg-gray-50 rounded">
                                    <span className="font-semibold">Present your Student ID</span> - All students are eligible for basic health services
                                </li>
                                <li className="p-3 bg-gray-50 rounded">
                                    <span className="font-semibold">Register at Reception</span> - Complete the registration process if first visit
                                </li>
                                <li className="p-3 bg-gray-50 rounded">
                                    <span className="font-semibold">See the Medical Officer</span> - Consultation with qualified medical personnel
                                </li>
                            </ol>
                        </div>

                        {/* Health Tips */}
                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Stay Healthy Tips</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <ul className="list-disc list-inside text-gray-700 space-y-2">
                                    <li>Eat balanced and nutritious meals</li>
                                    <li>Drink plenty of clean water</li>
                                    <li>Get 7-8 hours of sleep daily</li>
                                    <li>Exercise regularly</li>
                                </ul>
                                <ul className="list-disc list-inside text-gray-700 space-y-2">
                                    <li>Practice good hygiene</li>
                                    <li>Avoid self-medication</li>
                                    <li>Manage stress effectively</li>
                                    <li>Seek help when unwell</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HealthService;