import { Link } from "react-router-dom";

const NCCECourses = () => {
    const courses = [
        {
            title: "NCE (Computer Education) – Creative Animation and Digital Design",
            description: "Master the art of visual storytelling through modern animation techniques, graphic design, and digital media production. This course prepares students for careers in the booming creative industries and educational technology."
        },
        {
            title: "NCE (Computer Education) – Information Technology and System Management",
            description: "Gain in-depth knowledge of IT infrastructure, database management, and system administration. This programme equips future educators and IT professionals with essential skills to manage and secure modern information systems."
        },
        {
            title: "NCE (Social Studies) – History, Culture and Indigenous Knowledge Systems",
            description: "Explore the rich tapestry of human history and cultural heritage with a focus on indigenous knowledge. This course fosters a deep understanding of societal roots and the preservation of cultural identities."
        },
        {
            title: "NCE (Social Studies) – Tourism and Trade Networks",
            description: "Examine the dynamic relationships between global trade networks and the tourism industry. Students learn about economic geography, cultural tourism, and the management of travel and trade resources."
        },
        {
            title: "NCE in (Vocational and Technical) Clothing and Fashion Technology",
            description: "Develop practical skills in garment construction, fashion design, and textile technology. This vocational programme empowers students to become skilled entrepreneurs and educators in the fashion and textile sectors."
        }
    ];

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8 text-center">
                    <h1 className="text-4xl font-bold text-asceta-blue mb-4">New NCCE Approved Courses</h1>
                    <p className="text-lg text-gray-600">
                        Explore our newly accredited programmes by the National Commission for Colleges of Education (NCCE).
                    </p>
                </div>

                <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-100">
                    <div className="bg-asceta-blue px-6 py-4">
                        <h2 className="text-xl font-bold text-white">Available Programmes</h2>
                    </div>
                    <div className="p-6">
                        <ul className="space-y-6">
                            {courses.map((course, index) => (
                                <li key={index} className="flex items-start text-gray-700">
                                    <svg className="w-6 h-6 text-green-500 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <div>
                                        <h3 className="text-lg font-bold text-gray-800">{course.title}</h3>
                                        <p className="text-gray-600 mt-1">{course.description}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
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

export default NCCECourses;
