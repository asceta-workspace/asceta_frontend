import { Link } from "react-router-dom";

const Police = () => {
    return (
        <div>
            {/* Hero Section */}
            <section className="bg-asceta-blue text-white py-16">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4">Police Services</h1>
                    <p className="text-xl max-w-3xl mx-auto">
                        Emergency police services and law enforcement contacts for ASCETA community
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
                        <span className="text-gray-600">Police</span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <section className="py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Police Emergency Contacts</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-red-50 p-6 rounded-lg border border-red-200">
                                    <h3 className="font-bold text-lg mb-2">Nigeria Police Emergency</h3>
                                    <p className="text-3xl font-bold text-red-600">112</p>
                                    <p className="text-gray-600 mt-2">National Emergency Number</p>
                                </div>
                                <div className="bg-red-50 p-6 rounded-lg border border-red-200">
                                    <h3 className="font-bold text-lg mb-2">Police Hotline</h3>
                                    <p className="text-3xl font-bold text-red-600">199</p>
                                    <p className="text-gray-600 mt-2">Police Direct Line</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">Local Police Stations</h2>
                            <div className="space-y-4">
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <h3 className="font-bold text-lg">Arochukwu Police Station</h3>
                                    <p className="text-gray-600">Arochukwu Local Government Area, Abia State</p>
                                </div>
                                <div className="p-4 bg-gray-50 rounded-lg">
                                    <h3 className="font-bold text-lg">Abia State Police Command</h3>
                                    <p className="text-gray-600">Umuahia, Abia State</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-lg shadow-md p-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-6">When to Contact Police</h2>
                            <ul className="list-disc list-inside text-gray-700 space-y-3">
                                <li>Criminal activities or threats</li>
                                <li>Traffic accidents with injuries</li>
                                <li>Missing persons</li>
                                <li>Domestic violence situations</li>
                                <li>Theft or burglary</li>
                                <li>Any life-threatening emergencies</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Police;