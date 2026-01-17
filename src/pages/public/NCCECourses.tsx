import { Link } from "react-router-dom";

const PreNCECourses = () => {
    const courses = [
        {
            title: "Pre-NCE (Computer Education)",
            specialisation: "Creative Animation and Digital Design",
            description: "Immerse yourself in the world of digital creativity. This programme covers 2D and 3D animation, character design, visual storytelling, and motion graphics. Students will acquire the technical skills to create compelling digital content for education, entertainment, and advertising."
        },
        {
            title: "Pre-NCE (Computer Education)",
            specialisation: "Information Technology and System Management",
            description: "Build a strong foundation in IT infrastructure. This course focuses on network administration, hardware maintenance, software configuration, and database management. Graduates will be equipped to manage and secure complex information systems in educational and corporate settings."
        },
        {
            title: "Pre-NCE (Social Studies)",
            specialisation: "History, Culture and Indigenous Knowledge Systems",
            description: "Explore the depths of Nigerian and African heritage. This programme emphasizes the preservation of indigenous knowledge, cultural traditions, and historical analysis. It prepares educators to transmit cultural values and historical understanding to future generations."
        },
        {
            title: "Pre-NCE (Social Studies)",
            specialisation: "Tourism and Trade Networks",
            description: "Understand the dynamics of global exchange and travel. Students will study the economics of tourism, destination management, and the historical development of trade routes. This course prepares students for careers in the growing tourism sector and economic planning."
        },
        {
            title: "Pre-NCE (Clothing and Fashion Technology)",
            specialisation: "Fashion Design and Garment Construction",
            description: "Master the art of fashion from concept to creation. This vocational programme covers textile science, pattern drafting, garment construction, and fashion illustration. It empowers students with the entrepreneurial skills to launch their own fashion brands or teach vocational skills."
        }
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-asceta-blue mb-2">Proposed NCE Programmes</h1>
                    <p className="text-lg text-gray-600 font-semibold mb-4">(Subject to NCCE Approval)</p>

                    <div className="bg-blue-50 p-6 rounded-lg border border-blue-100 mb-8">
                        <h2 className="text-xl font-bold text-gray-800 mb-2">Pre-NCE Programme (Pathway to NCE)</h2>
                        <p className="text-gray-700">
                            Application for Pre-NCE approval has been submitted.
                        </p>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100">
                    <div className="bg-asceta-blue px-6 py-4">
                        <h2 className="text-xl font-bold text-white">Available Programmes</h2>
                    </div>
                    <div className="p-6">
                        <ul className="space-y-8">
                            {courses.map((course, index) => (
                                <li key={index} className="flex items-start text-gray-700 border-b border-gray-100 last:border-0 pb-6 last:pb-0">
                                    <svg className="w-8 h-8 text-green-500 mr-4 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-800">{course.title}</h3>
                                        {course.specialisation && (
                                            <p className="text-asceta-blue font-semibold mt-1 mb-2">{course.specialisation}</p>
                                        )}
                                        <p className="text-gray-600 leading-relaxed">{course.description}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="mt-8 p-6 bg-yellow-50 border border-yellow-200 rounded-lg text-gray-700">
                    <p className="mb-2">
                        <strong>Note:</strong> The above programmes are currently offered at the Pre-NCE level.
                    </p>
                    <p>
                        Application of Intent to mount the Pre-NCE versions has been submitted to the National Commission for Colleges of Education (NCCE).
                        Full Pre-NCE admission shall commence upon receipt of NCCE approval.
                    </p>
                </div>

                <div className="mt-12 text-center">
                    <h3 className="2xl font-bold text-gray-800 mb-4">Ready to Apply?</h3>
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
