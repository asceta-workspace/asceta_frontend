import { Link } from "react-router-dom";

const PreNCECourses = () => {
    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-bold text-asceta-blue mb-4">New Academic Programmes<br />(Pre-NCE Programmes and NCE Pathways Subject to NCCE Approval)</h1>
                    <p className="text-lg text-gray-600">
                        ASCETA is expanding its academic offerings in line with national education standards and evolving workforce needs. The programmes listed below are currently offered at the Pre-NCE level, with formal applications submitted to the National Commission for Colleges of Education (NCCE) for approval to mount the full NCE versions.
                    </p>
                </div>

                <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 mb-8">
                    <div className="bg-asceta-blue px-6 py-4">
                        <h2 className="text-xl font-bold text-white">Available Pre-NCE Programmes</h2>
                    </div>
                    <div className="p-6">
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                            <p className="text-blue-800 font-semibold">Programme Duration: 1 Year</p>
                        </div>
                        <ol className="space-y-6 list-decimal list-inside text-gray-700">
                            <li>
                                <strong>Pre-NCE (Computer Education)<br />Specialisation: Creative Animation and Digital Design</strong><br />
                                This programme introduces students to animation, visual storytelling, and digital design using modern creative tools. It builds strong foundations for careers in animation, digital media, educational content development, and creative technology.
                            </li>
                            <li>
                                <strong>Pre-NCE (Computer Education)<br />Specialisation: Information Technology and System Management</strong><br />
                                Focused on computing fundamentals, system administration, and digital infrastructure, this programme prepares students for further study in IT education and technology-driven careers.
                            </li>
                            <li>
                                <strong>Pre-NCE (Social Studies)<br />Specialisation: History, Culture and Indigenous Knowledge Systems</strong><br />
                                This programme explores historical foundations, cultural heritage, and indigenous knowledge systems, equipping students with a strong understanding of society, identity, and cultural continuity.
                            </li>
                            <li>
                                <strong>Pre-NCE (Social Studies)<br />Specialisation: Tourism and Trade Networks</strong><br />
                                Students examine tourism systems, trade routes, and economic interactions, with emphasis on cultural tourism, regional trade, and sustainable development.
                            </li>
                            <li>
                                <strong>Pre-NCE (Clothing and Fashion Technology)</strong><br />
                                This programme provides practical exposure to garment construction, fashion design, and textile processes, preparing students for vocational education, entrepreneurship, and the creative industries.
                            </li>
                        </ol>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100 mb-8">
                    <div className="bg-asceta-blue px-6 py-4">
                        <h2 className="text-xl font-bold text-white">Progression to NCE</h2>
                    </div>
                    <div className="p-6">
                        <p className="text-gray-700">
                            The above programmes are currently offered at the Pre-NCE level.<br />
                            Applications of intent to mount the NCE versions of these programmes have been submitted to the National Commission for Colleges of Education (NCCE).<br />
                            Full NCE admission shall commence upon receipt of NCCE approval.
                        </p>
                    </div>
                </div>

                <div className="bg-amber-50 border border-amber-200 rounded-lg p-6">
                    <h3 className="text-lg font-bold text-amber-800 mb-3">Disclaimer</h3>
                    <p className="text-amber-700">
                        All programmes listed on this page are subject to approval by the National Commission for Colleges of Education (NCCE). Information provided reflects current Pre-NCE offerings and proposed NCE pathways pending regulatory approval. ASCETA will formally announce NCE admissions upon receipt of official NCCE accreditation.
                    </p>
                </div>

                <div className="mt-12 text-center">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Apply?</h3>
                    <p className="text-gray-600 mb-6">Start your journey with us today.</p>
                    <Link
                        to="/nce-application"
                        className="bg-asceta-blue text-white px-8 py-3 rounded-lg font-semibold hover:bg-asceta-dark-blue transition-colors shadow-lg hover:shadow-xl"
                    >
                        Apply Now
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PreNCECourses;
