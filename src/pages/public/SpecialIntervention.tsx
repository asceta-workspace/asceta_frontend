const SpecialIntervention = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-asceta-blue text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-center">
            TetFund Special Intervention 2025
          </h1>
          <p className="text-center mt-2 text-blue-100">
            Special Projects and Initiatives
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Summary Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* High Impact */}
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              High Impact
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              High-impact interventions for institutional development
            </p>
            <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-xs font-medium">
              Strategic Projects
            </span>
          </div>

          {/* Zonal */}
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Zonal
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Zonal intervention programmes and initiatives
            </p>
            <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-xs font-medium">
              Regional Focus
            </span>
          </div>

          {/* National Research Fund */}
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200 md:col-span-2">
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              National Research Fund
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              National research funding and support programmes
            </p>
            <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-md text-xs font-medium">
              Research Excellence
            </span>
          </div>
        </div>

        {/* Special Intervention Details */}
        <div className="bg-white rounded-lg shadow-md mb-8 border border-gray-200 overflow-hidden">
          <div className="bg-asceta-blue text-white px-6 py-4">
            <h2 className="text-xl font-bold">Special Intervention Details</h2>
          </div>
          <div className="p-6">
            {/* High Impact Interventions */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-800 mb-3">
                High Impact Interventions
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                These interventions focus on transformational projects that significantly impact institutional capacity and capability.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                  <h4 className="font-semibold text-gray-800 mb-2">
                    Support for academic conferences and workshops
                  </h4>
                  <p className="text-sm text-gray-600">
                    Support for academic conferences and workshops
                  </p>
                </div>
                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                  <h4 className="font-semibold text-gray-800 mb-2">
                    Support for academic conferences and workshops
                  </h4>
                  <p className="text-sm text-gray-600">
                    Support for academic conferences and workshops
                  </p>
                </div>
              </div>
            </div>

            {/* Zonal Interventions */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-800 mb-3">
                Zonal Interventions
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Regional collaboration and development programmes within the South-East zone.
              </p>
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-2">
                  South-East Zone Collaboration
                </h4>
                <p className="text-sm text-gray-600">
                  Joint research projects and resource sharing with other institutions in the zone
                </p>
              </div>
            </div>

            {/* National Research Fund */}
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-3">
                National Research Fund
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Support for cutting-edge research projects with national significance.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                  <h4 className="font-semibold text-gray-800 mb-2">
                    Educational Technology Research
                  </h4>
                  <p className="text-sm text-gray-600">
                    Research into innovative teaching methodologies and technologies
                  </p>
                </div>
                <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                  <h4 className="font-semibold text-gray-800 mb-2">
                    Sustainable Development Research
                  </h4>
                  <p className="text-sm text-gray-600">
                    Research focused on environmental sustainability and community development
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialIntervention;
