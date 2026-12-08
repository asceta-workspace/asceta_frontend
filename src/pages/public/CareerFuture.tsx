import { Link } from "react-router-dom";

const CareerFuture = () => {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative h-96 w-full">
                <div className="absolute inset-0">
                    <img
                        src="/images/hero-1.png" // Using an existing hero image as placeholder/default
                        alt="Career and Future"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black opacity-50"></div>
                </div>
                <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">
                        Explore Your Career & Bright Future with Us
                    </h1>
                    <p className="text-xl max-w-2xl">
                        Redefine your future with ASCETA
                    </p>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto space-y-8 text-gray-700 leading-relaxed text-lg">
                        <p>
                            Join the Abia State College of Education Arochukwu (ASCETA) and embark on an extraordinary journey towards success and innovation. Established in 1995, ASCETA stands as a beacon of excellence in Africa's educational landscape.
                        </p>
                        <p>
                            At ASCETA, we offer unparalleled opportunities for growth and development in the fields of Science and Technology. Our state-of-the-art facilities, world-class faculty, and dynamic learning environment ensure that every student receives the best education possible.
                        </p>
                        <div className="bg-blue-50 p-8 rounded-lg border-l-4 border-asceta-blue my-8">
                            <p className="font-medium text-asceta-blue text-xl italic">
                                "Unlock your potential and shape your future with ASCETA. Explore our diverse range of Undergraduate programmes and take the first step towards a fulfilling career."
                            </p>
                        </div>
                        <p>
                            Together, let's build a brighter tomorrow through knowledge and innovation. Discover ASCETA today and redefine your future!
                        </p>

                        <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <Link
                                to="/academics"
                                className="inline-block bg-asceta-blue text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                            >
                                Explore Undergraduate Programmes
                            </Link>
                            <Link
                                to="/recruitment/apply"
                                className="inline-block bg-white text-asceta-blue border-2 border-asceta-blue px-8 py-4 rounded-lg font-bold text-lg hover:bg-blue-50 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                            >
                                Apply for a Staff Position
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CareerFuture;
