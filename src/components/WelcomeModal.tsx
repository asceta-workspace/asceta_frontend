import { useEffect, useState } from 'react';


interface WelcomeModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const WelcomeModal = ({ isOpen, onClose }: WelcomeModalProps) => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setIsVisible(true);
        } else {
            setTimeout(() => setIsVisible(false), 300);
        }
    }, [isOpen]);

    if (!isVisible && !isOpen) return null;

    return (
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'
                }`}
        >
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div
                className={`relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 transform transition-all duration-300 ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'
                    }`}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors"
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="flex-shrink-0">
                        <div className="relative">
                            <div className="w-56 h-56 rounded-full overflow-hidden border-8 border-asceta-blue shadow-xl bg-asceta-blue">
                                <img
                                    src="/images/provost_idowu.png"
                                    alt="Provost"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-2 -right-2 bg-asceta-blue text-white text-sm font-bold px-4 py-2 rounded-full shadow-md border-2 border-white">
                                Provost
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 text-center md:text-left">
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome from the Provost</h2>
                        <h3 className="text-lg font-semibold text-asceta-blue mb-4">
                            Professor Dr (Mrs.) Idowu Obukohwo Eluwa
                        </h3>
                        <div className="prose prose-sm text-gray-600 mb-6">
                            <p>
                                Welcome to Abia State College of Education (Technical) Arochukwu (ASCETA).
                                We are dedicated to excellence in teacher education and technical training,
                                fostering an environment where innovation and discipline thrive.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">

                            <button
                                onClick={onClose}
                                className="border border-gray-300 text-gray-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-50 transition-colors text-sm"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WelcomeModal;
