import { Link } from "react-router-dom";

const Counselling = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="bg-asceta-blue text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Counselling & Psychological Services</h1>
                    <p className="text-xl max-w-3xl mx-auto">
                        Professional mental health support and counselling services for students and staff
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
                        <span className="text-gray-600">Counselling & Psychological Services</span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        {/* Welcome Message */}
                        <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-lg mb-8">
                            <p className="text-lg text-gray-700">
                                <span className="font-bold text-purple-700">You are not alone.</span> Our counselling services provide a safe, confidential space for you to discuss your concerns and receive professional support.
                            </p>
                        </div>

                        {/* Contact */}
                        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Counselling Center Contact</h2>
                            <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
                                <h3 className="font-bold text-lg mb-2">💬 Counselling Office</h3>
                                <p className="text-2xl font-bold text-purple-600">08181463664</p>
                                <p className="text-gray-600 mt-2">Monday - Friday: 9:00 AM - 5:00 PM</p>
                                <p className="text-gray-600">Location: Student Affairs Building</p>
                            </div>
                        </div>

                        {/* Services */}
                        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Our Services</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="p-6 bg-gray-50 rounded-lg">
                                    <h3 className="font-bold text-lg text-asceta-blue mb-3">🧠 Individual Counselling</h3>
                                    <p className="text-gray-600">One-on-one sessions with a professional counsellor to address personal concerns and challenges.</p>
                                </div>
                                <div className="p-6 bg-gray-50 rounded-lg">
                                    <h3 className="font-bold text-lg text-asceta-blue mb-3">👥 Group Therapy</h3>
                                    <p className="text-gray-600">Group sessions for shared experiences and peer support in a facilitated environment.</p>
                                </div>
                                <div className="p-6 bg-gray-50 rounded-lg">
                                    <h3 className="font-bold text-lg text-asceta-blue mb-3">📚 Academic Counselling</h3>
                                    <p className="text-gray-600">Support for academic challenges, study skills, and career guidance.</p>
                                </div>
                                <div className="p-6 bg-gray-50 rounded-lg">
                                    <h3 className="font-bold text-lg text-asceta-blue mb-3">🆘 Crisis Intervention</h3>
                                    <p className="text-gray-600">Immediate support for students experiencing acute psychological distress.</p>
                                </div>
                                <div className="p-6 bg-gray-50 rounded-lg">
                                    <h3 className="font-bold text-lg text-asceta-blue mb-3">💑 Relationship Counselling</h3>
                                    <p className="text-gray-600">Guidance for interpersonal relationships and conflict resolution.</p>
                                </div>
                                <div className="p-6 bg-gray-50 rounded-lg">
                                    <h3 className="font-bold text-lg text-asceta-blue mb-3">🧘 Stress Management</h3>
                                    <p className="text-gray-600">Workshops and techniques for managing stress and anxiety.</p>
                                </div>
                            </div>
                        </div>

                        {/* What to Expect */}
                        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">What to Expect</h2>
                            <div className="space-y-4">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-asceta-blue text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
                                    <div>
                                        <h3 className="font-bold">Confidentiality</h3>
                                        <p className="text-gray-600">All sessions are strictly confidential. Your privacy is our priority.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-asceta-blue text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
                                    <div>
                                        <h3 className="font-bold">Non-Judgmental Environment</h3>
                                        <p className="text-gray-600">A safe space where you can express yourself freely without fear of judgment.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-asceta-blue text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
                                    <div>
                                        <h3 className="font-bold">Professional Support</h3>
                                        <p className="text-gray-600">Trained counsellors dedicated to helping you navigate challenges.</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 bg-asceta-blue text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">4</div>
                                    <div>
                                        <h3 className="font-bold">Free Services</h3>
                                        <p className="text-gray-600">All counselling services are provided free of charge to students.</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* When to Seek Help */}
                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">When to Seek Help</h2>
                            <p className="text-gray-700 mb-4">Consider reaching out if you're experiencing:</p>
                            <ul className="list-disc list-inside text-gray-700 space-y-2">
                                <li>Persistent feelings of sadness, anxiety, or hopelessness</li>
                                <li>Difficulty concentrating on studies</li>
                                <li>Changes in sleep or eating patterns</li>
                                <li>Relationship difficulties</li>
                                <li>Grief or loss</li>
                                <li>Stress or overwhelming pressure</li>
                                <li>Thoughts of self-harm</li>
                                <li>Substance use concerns</li>
                            </ul>
                            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                                <p className="text-yellow-800 font-semibold">
                                    ⚠️ If you or someone you know is in immediate danger, please contact emergency services or the campus security immediately.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Counselling;