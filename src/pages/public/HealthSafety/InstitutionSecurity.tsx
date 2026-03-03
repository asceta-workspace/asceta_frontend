import { Link } from "react-router-dom";

const InstitutionSecurity = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="bg-asceta-blue text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Institution Security</h1>
                    <p className="text-xl max-w-3xl mx-auto">
                        Campus security services dedicated to ensuring a safe learning environment for all students and staff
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
                        <span className="text-gray-600">Institution Security</span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Campus Security Contact</h2>
                            <div className="bg-asceta-blue/10 p-6 rounded-lg border border-asceta-blue">
                                <h3 className="font-bold text-lg mb-2">ASCETA Security Office</h3>
                                <p className="text-3xl font-bold text-asceta-blue">08181463664</p>
                                <p className="text-gray-600 mt-2">Available 24/7</p>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Security Services</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <h3 className="font-bold text-lg text-asceta-blue mb-2">🚨 24/7 Patrol</h3>
                                    <p className="text-gray-600">Round-the-clock security patrol across campus</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <h3 className="font-bold text-lg text-asceta-blue mb-2">🎥 CCTV Monitoring</h3>
                                    <p className="text-gray-600">Comprehensive surveillance coverage</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <h3 className="font-bold text-lg text-asceta-blue mb-2">🚗 Vehicle Control</h3>
                                    <p className="text-gray-600">Entry and exit point monitoring</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <h3 className="font-bold text-lg text-asceta-blue mb-2">🆔 ID Verification</h3>
                                    <p className="text-gray-600">Student and visitor identification</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Report an Incident</h2>
                            <p className="text-gray-700 mb-4">
                                If you witness any suspicious activity or security concern, please report immediately to the security office.
                            </p>
                            <ul className="list-disc list-inside text-gray-700 space-y-2">
                                <li>Call the security hotline</li>
                                <li>Visit the security post at the main gate</li>
                                <li>Report to any security personnel on patrol</li>
                                <li>Contact the Dean of Student Affairs office</li>
                            </ul>
                        </div>

                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Security Guidelines</h2>
                            <ul className="list-disc list-inside text-gray-700 space-y-3">
                                <li>Always carry your student ID card on campus</li>
                                <li>Do not allow unauthorized persons into hostels</li>
                                <li>Keep your belongings secure at all times</li>
                                <li>Report any lost or stolen items immediately</li>
                                <li>Follow campus curfew regulations</li>
                                <li>Cooperate with security personnel during checks</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default InstitutionSecurity;