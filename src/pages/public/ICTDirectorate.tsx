const ICTDirectorate = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Page Header Banner */}
      <div className="bg-asceta-blue text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-center">
            ICT Directorate
          </h1>
          <p className="text-center mt-2 text-blue-100">
            Empowering Education Through Technology and Innovation
          </p>
        </div>
      </div>

      {/* Meet the Director Section */}
      <div className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Meet the Director
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                Welcome to the Information Communication Technology (ICT) Department at Abia State College of Education (Technical), Arochukwu. Our department is dedicated to equipping students with the essential skills and knowledge needed to thrive in the rapidly evolving tech landscape. We offer a comprehensive curriculum that blends theoretical foundations with practical applications, ensuring our graduates are well-prepared for the challenges of the digital age.
              </p>
              <button className="bg-asceta-blue hover:bg-asceta-dark-blue text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                Read more
              </button>
            </div>
            <div className="relative">
              <div className="relative overflow-hidden rounded-lg shadow-lg">
                <img
                  src="/images/ict_image.webp"
                  alt="ICT Laboratory"
                  className="w-full h-64 lg:h-80 object-cover object-center"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gray-900 bg-opacity-90 px-4 py-3">
                  <p className="text-white text-xs lg:text-sm text-center font-semibold leading-tight">
                    ABIA STATE COLLEGE OF EDUCATION (TECHNICAL) AROCHUKWU
                    <br />
                    WITH THE BEST LEARNING ENVIRONMENT IN NIGERIA, 24/7 POWER
                    SUPPLY WITH ULTREA MODERN LIBRARY
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About the ICT Directorate */}
      <div className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          About the ICT directorate
        </h2>
        <p className="text-gray-700 leading-relaxed max-w-5xl">
          Welcome to the Information Communication Technology (ICT) Department at Abia State College of Education (Technical), Arochukwu. Our department is dedicated to equipping students with the essential skills and knowledge needed to thrive in the rapidly evolving tech landscape. We offer a comprehensive curriculum that blends theoretical foundations with practical applications, ensuring our graduates are well-prepared for the challenges of the digital age.
        </p>
      </div>

      {/* Mission and Vision */}
      <div className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Mission</h3>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <span className="text-asceta-blue text-2xl flex-shrink-0">"</span>
                  <p className="text-gray-700">
                    Instruct competence on the applied sciences, technology and commerce at the sub-professional level.
                  </p>
                </div>
                <div className="flex gap-3">
                  <span className="text-asceta-blue text-2xl flex-shrink-0">"</span>
                  <p className="text-gray-700">
                    Prepare you for technical knowledge and managerial skills necessary for industrial, agricultural and general economic development of Nigeria.
                  </p>
                </div>
                <div className="flex gap-3">
                  <span className="text-asceta-blue text-2xl flex-shrink-0">"</span>
                  <p className="text-gray-700">
                    Computer teachers in technical fields for primary and junior secondary school clusters in accordance with K-3-3-4 system of education in Nigeria.
                  </p>
                </div>
              </div>
            </div>

            {/* Vision */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-bold text-asceta-blue mb-6">Vision</h3>
              <p className="text-gray-700 leading-relaxed">
                To be a leading institution in technical education, producing skilled professionals who drive innovation and contribute to national development through excellence in teaching, research, and community service.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Our Objectives */}
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Our Objectives
          </h2>
          <p className="text-gray-600">
            Strategic goals that guide our commitment to digital excellence in education
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Digital Learning Access */}
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-asceta-blue rounded-full mb-4">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-3">
              Digital Learning Access
            </h3>
            <p className="text-sm text-gray-600">
              Ensuring all students and staff have access to modern digital learning tools and platforms for enhanced education delivery.
            </p>
          </div>

          {/* Administrative Efficiency */}
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-asceta-blue rounded-full mb-4">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-3">
              Administrative Efficiency
            </h3>
            <p className="text-sm text-gray-600">
              Streamlining college operations through integrated management systems and automated processes.
            </p>
          </div>

          {/* Cybersecurity & Data Integrity */}
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-asceta-blue rounded-full mb-4">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-3">
              Cybersecurity & Data Integrity
            </h3>
            <p className="text-sm text-gray-600">
              Protecting institutional and student information by leveraging state-of-the-art security infrastructure for all college operations.
            </p>
          </div>

          {/* Technical Literacy */}
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-asceta-blue rounded-full mb-4">
              <svg
                className="w-8 h-8 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-3">
              Technical Literacy
            </h3>
            <p className="text-sm text-gray-600">
              Building comprehensive ICT skills among students and staff to prepare them for the digital skills economy.
            </p>
          </div>
        </div>
      </div>

      {/* Our Services */}
      <div className="bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-800 mb-12 text-center">
            Our Services
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* ICDL Training */}
            <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
              <div className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-lg mb-4">
                  <svg
                    className="w-10 h-10 text-asceta-blue"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>
              <div className="bg-asceta-blue text-white px-6 py-4">
                <h3 className="font-bold text-center">ICDL Training</h3>
                <p className="text-sm text-center mt-2 text-blue-100">
                  International Computer License certification programmes for students and staff
                </p>
              </div>
            </div>

            {/* CBT Centre */}
            <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
              <div className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-lg mb-4">
                  <svg
                    className="w-10 h-10 text-asceta-blue"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                    />
                  </svg>
                </div>
              </div>
              <div className="bg-asceta-blue text-white px-6 py-4">
                <h3 className="font-bold text-center">CBT Centre</h3>
                <p className="text-sm text-center mt-2 text-blue-100">
                  Computer-Based Testing facilities for examinations and assessments
                </p>
              </div>
            </div>

            {/* TERAS */}
            <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
              <div className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-lg mb-4">
                  <svg
                    className="w-10 h-10 text-asceta-blue"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                </div>
              </div>
              <div className="bg-asceta-blue text-white px-6 py-4">
                <h3 className="font-bold text-center">TERAS</h3>
                <p className="text-sm text-center mt-2 text-blue-100">
                  Tertiary Education Result Analytic System for comprehensive academic analysis
                </p>
              </div>
            </div>

            {/* BIMS */}
            <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
              <div className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-lg mb-4">
                  <svg
                    className="w-10 h-10 text-asceta-blue"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
              </div>
              <div className="bg-asceta-blue text-white px-6 py-4">
                <h3 className="font-bold text-center">BIMS</h3>
                <p className="text-sm text-center mt-2 text-blue-100">
                  Biodata Information Management System for internal administrative
                </p>
              </div>
            </div>

            {/* General ICT Support */}
            <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden md:col-span-2 lg:col-span-1">
              <div className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-lg mb-4">
                  <svg
                    className="w-10 h-10 text-asceta-blue"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </div>
              </div>
              <div className="bg-asceta-blue text-white px-6 py-4">
                <h3 className="font-bold text-center">General ICT Support</h3>
                <p className="text-sm text-center mt-2 text-blue-100">
                  Technical assistance for hardware, software, and network infrastructure needs
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Get In Touch */}
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-3">Get In Touch</h2>
          <p className="text-gray-600">
            Have questions or need ICT support? Our team is here to help.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Phone */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-asceta-blue rounded-full mb-4">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Phone</h3>
              <p className="text-sm text-gray-600">+234 XXX XXX XXXX</p>
            </div>

            {/* Email */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-asceta-blue rounded-full mb-4">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Email</h3>
              <p className="text-sm text-gray-600">ict@asceta.edu.ng</p>
            </div>

            {/* Office */}
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-asceta-blue rounded-full mb-4">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Office</h3>
              <p className="text-sm text-gray-600">ICT Block, ASCETA Campus</p>
            </div>
          </div>

          <div className="text-center">
            <button className="bg-asceta-blue hover:bg-asceta-dark-blue text-white px-8 py-3 rounded-lg font-semibold transition-colors">
              Get in touch
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ICTDirectorate;
