import { Link } from 'react-router-dom';

const programmes = [
    {
        title: 'History, Culture and Indigenous Knowledge Systems',
        body: `This programme explores African history and culture through indigenous perspectives, oral traditions, belief systems, and lived experience. Students study how knowledge has been created, preserved, and transmitted across generations, long before formal colonial education systems.

Learners are introduced to African worldviews, social structures, governance systems, spirituality, language, art, and technology, while also examining how indigenous knowledge remains relevant in modern education, policy, health, and environmental sustainability.

Graduates are equipped with a strong foundation for teaching, cultural research, heritage preservation, curriculum development, and community-based initiatives that value identity, continuity, and self-understanding.`,
    },
    {
        title: 'Tourism and Trade Networks',
        body: `This programme examines tourism and trade as cultural, historical, and economic systems rather than just commercial activities. Students explore how trade routes, migration, festivals, crafts, markets, and heritage sites have shaped societies across Africa and beyond.

The curriculum combines history, geography, economics, and cultural studies with practical insights into tourism development, cultural entrepreneurship, and heritage management. Emphasis is placed on sustainable tourism, local economies, and ethical representation of culture.

Graduates gain skills relevant to tourism management, cultural consultancy, heritage tourism, trade development, education, and public-sector or private-sector roles connected to cultural economies.`,
    },
    {
        title: 'Clothing and Fashion Technology',
        body: `This programme blends cultural heritage with modern fashion practice. Students study the history and meaning of clothing across African societies while developing hands-on skills in garment construction, textile knowledge, and fashion technology.

The curriculum emphasizes clothing as both cultural expression and economic opportunity. Learners explore indigenous fabrics, traditional techniques, contemporary fashion design, and the role of fashion in identity, storytelling, and industry.

Graduates are prepared for careers in fashion production, textile education, creative entrepreneurship, costume design, and related cultural and creative industries, with a strong appreciation for both tradition and innovation.`,
    },
];

const ACHC = () => {
    return (
        <div className="min-h-screen bg-white">
            {/* Full visible image */}
            <img
                src="/images/achc.jpeg"
                alt="ASCETA Centre for History and Culture"
                className="w-full object-contain"
            />

            {/* Page Title */}
            <div className="bg-asceta-blue text-white py-10 px-6 text-center">
                <p className="text-xs uppercase tracking-widest font-semibold text-yellow-300 mb-2">
                    ASCETA Centre
                </p>
                <h1 className="text-3xl md:text-4xl font-bold">
                    History and Culture
                </h1>
            </div>

            {/* Intro Section */}
            <div className="max-w-4xl mx-auto px-6 py-14">
                <p className="text-lg text-gray-700 leading-relaxed border-l-4 border-asceta-blue pl-6">
                    The ASCETA Centre for History and Culture is dedicated to preserving, studying, and reimagining Africa's past, present, and future. Our programmes combine historical scholarship, indigenous knowledge systems, and applied cultural practice to prepare students for education, research, tourism, creative industries, and community development.
                </p>
            </div>

            {/* Programmes */}
            <div className="bg-gray-50 py-14">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-2xl md:text-3xl font-bold text-asceta-blue mb-10 text-center">
                        Our Programmes
                    </h2>
                    <div className="flex flex-col gap-10">
                        {programmes.map((prog, i) => (
                            <div
                                key={i}
                                className="bg-white rounded-xl shadow-sm border border-gray-100 p-8"
                            >
                                <div className="flex items-start gap-4 mb-4">
                                    <span className="flex-shrink-0 w-10 h-10 rounded-full bg-asceta-blue text-white flex items-center justify-center font-bold text-lg">
                                        {i + 1}
                                    </span>
                                    <h3 className="text-xl font-semibold text-gray-900 leading-snug pt-1">
                                        {prog.title}
                                    </h3>
                                </div>
                                <div className="pl-14 space-y-4">
                                    {prog.body.split('\n\n').map((para, j) => (
                                        <p key={j} className="text-gray-600 leading-relaxed">
                                            {para}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA */}
            <div className="bg-asceta-blue text-white py-14 px-6 text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                    Explore Our Centre
                </h2>
                <p className="text-white/80 mb-8 max-w-xl mx-auto">
                    Join a programme rooted in African identity, culture, and knowledge — and build a career that matters.
                </p>
                <div className="flex flex-wrap gap-4 justify-center">
                    <Link
                        to="/admission"
                        className="px-8 py-3 bg-white text-asceta-blue font-semibold rounded-full hover:bg-gray-100 transition"
                    >
                        Apply Now
                    </Link>
                    <Link
                        to="/contact"
                        className="px-8 py-3 border border-white text-white font-semibold rounded-full hover:bg-white/10 transition"
                    >
                        Contact Us
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default ACHC;
