import { Link } from "react-router-dom";

const PreNCECourses = () => {
    const courses = [
        {
            title: "Pre-NCE (Computer Education)",
            specialisation: "Creative Animation and Digital Design",
            description: "This programme introduces students to animation, visual storytelling, and digital design using modern creative tools. It builds strong foundations for careers in animation, digital media, educational content development, and creative technology."
        },
        {
            title: "Pre-NCE (Computer Education)",
            specialisation: "Information Technology and System Management",
            description: "Focused on computing fundamentals, system administration, and digital infrastructure, this programme prepares students for further study in IT education and technology-driven careers."
        },
        {
            title: "Pre-NCE (Social Studies)",
            specialisation: "History, Culture and Indigenous Knowledge Systems",
            description: "This programme explores historical foundations, cultural heritage, and indigenous knowledge systems, equipping students with a strong understanding of society, identity, and cultural continuity."
        },
        {
            title: "Pre-NCE (Social Studies)",
            specialisation: "Tourism and Trade Networks",
            description: "Students examine tourism systems, trade routes, and economic interactions, with emphasis on cultural tourism, regional trade, and sustainable development."
        },
        {
            title: "Pre-NCE (Clothing and Fashion Technology)",
            specialisation: "",
            description: "This programme provides practical exposure to garment construction, fashion design, and textile processes, preparing students for vocational education, entrepreneurship, and the creative industries."
        }
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                <div className="mb-10 text-center">
                    <h1 className="text-3xl md:text-4xl font-bold text-asceta-blue mb-3">New Academic Programmes</h1>
                    <h2 className="text-xl text-gray-700 font-semibold mb-6">(Pre-NCE Programmes and NCE Pathways Subject to NCCE Approval)</h2>
                    <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
                        ASCETA is expanding its academic offerings in line with national education standards and evolving workforce needs. The programmes listed below are currently offered at the Pre-NCE level, with formal applications submitted to the National Commission for Colleges of Education (NCCE) for approval to mount the full NCE versions.
                    </p>
                </div>

                <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 mb-12">
                    <div className="bg-asceta-blue px-6 py-4">
                        <h3 className="text-xl font-bold text-white">Available Pre-NCE Programmes</h3>
                    </div>
                    <div className="p-6">
                        <ul className="space-y-10">
                            {courses.map((course, index) => (
                                <li key={index} className="flex flex-col md:flex-row gap-4 border-b border-gray-100 last:border-0 pb-8 last:pb-0">
                                    <div className="flex-shrink-0 mt-1">
                                        <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-asceta-blue font-bold text-lg border border-blue-100">
                                            {index + 1}
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800 mb-1">{course.title}</h3>
                                        {course.specialisation && (
                                            <p className="text-asceta-blue font-semibold mb-3">
                                                <span className="text-gray-500 font-normal">Specialisation:</span> {course.specialisation}
                                            </p>
                                        )}
                                        <p className="text-gray-600 leading-relaxed text-lg">{course.description}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                        <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                            <svg className="w-5 h-5 mr-2 text-asceta-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                            Progression to NCE
                        </h3>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            The above programmes are currently offered at the <strong>Pre-NCE level</strong>.
                        </p>
                        <p className="text-gray-700 leading-relaxed">
                            Applications of intent to mount the NCE versions of these programmes have been submitted to the National Commission for Colleges of Education (NCCE). Full NCE admission shall commence upon receipt of NCCE approval.
                        </p>
                    </div>

                    <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-200">
                        <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center">
                            <svg className="w-5 h-5 mr-2 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                            Disclaimer
                        </h3>
                        <p className="text-gray-700 leading-relaxed text-sm">
                            All programmes listed on this page are subject to approval by the National Commission for Colleges of Education (NCCE). Information provided reflects current Pre-NCE offerings and proposed NCE pathways pending regulatory approval. ASCETA will formally announce NCE admissions upon receipt of official NCCE accreditation.
                        </p>
                    </div>
                </div>

                <div className="text-center">
                    <h3 className="text-2xl font-bold text-gray-800 mb-4">Ready to Apply?</h3>
                    <p className="text-gray-600 mb-8">Start your journey with us today.</p>
                    <Link
                        to="/nce-application"
                        className="inline-block bg-asceta-blue text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-asceta-dark-blue transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                        Apply Now
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default PreNCECourses;
