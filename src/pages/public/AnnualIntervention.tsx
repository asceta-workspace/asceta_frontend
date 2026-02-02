const AnnualIntervention = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <div className="bg-asceta-blue text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-center">
            TetFund Annual Intervention 2025
          </h1>
          <p className="text-center mt-2 text-blue-100">
            Official Allocation Document for 2025 TETFUND Interventions
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Summary Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* 2025 Allocation Letter */}
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              2025 Allocation Letter
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Official Allocation document for 2025 TETFUND interventions
            </p>
            <button className="text-asceta-blue hover:text-blue-700 text-sm font-semibold">
              View Document →
            </button>
          </div>

          {/* Physical Infrastructure */}
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Physical Infrastructure
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Infrastructure development and upgrade projects
            </p>
            <p className="text-asceta-blue font-bold text-lg">3 Projects Approved</p>
          </div>

          {/* Staff Training */}
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Staff Training
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Academic staff development and training programmes
            </p>
            <p className="text-asceta-blue font-bold text-lg">15 Staff Beneficiaries</p>
          </div>

          {/* Library Development */}
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Library Development
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Library resources and infrastructure enhancement
            </p>
            <p className="text-asceta-blue font-bold text-lg">200+ Books Approved</p>
          </div>

          {/* Conference Attendance */}
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Conference Attendance
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Support for academic conferences and workshops
            </p>
            <p className="text-asceta-blue font-bold text-lg">12 Conferences</p>
          </div>

          {/* ICT Support */}
          <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-200">
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              ICT Support
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Information and communication technology enhancement
            </p>
            <p className="text-asceta-blue font-bold text-lg">Technology Upgrade</p>
          </div>
        </div>

        {/* Physical Infrastructure Projects Table */}
        <div className="bg-white rounded-lg shadow-md mb-8 border border-gray-200 overflow-hidden">
          <div className="bg-asceta-blue text-white px-6 py-4">
            <h2 className="text-xl font-bold">
              2025 Physical Infrastructure Approved Projects
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                    Project
                  </th>
                  <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">
                    Amount Approved
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-800">
                    Support for academic conferences and workshops
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-800 text-right font-semibold">
                    ₦45,000,000
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-800">
                    Renovation of Library Building
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-800 text-right font-semibold">
                    ₦38,000,000
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-800">
                    ICT Center Equipment Upgrade
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-800 text-right font-semibold">
                    ₦15,000,000
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-800">
                    Student Hostel Facility
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-800 text-right font-semibold">
                    ₦35,000,000
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Academic Staff Training/Development Beneficiaries Table */}
        <div className="bg-white rounded-lg shadow-md mb-8 border border-gray-200 overflow-hidden">
          <div className="bg-asceta-blue text-white px-6 py-4">
            <h2 className="text-xl font-bold">
              Academic Staff Training/Development Beneficiaries
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    S/No
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Name
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Department
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    School
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Programme
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">
                    Amount Approved
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Start Date
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Completion Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-800">1</td>
                  <td className="px-4 py-3 text-sm text-gray-800">Dr. John Doe</td>
                  <td className="px-4 py-3 text-sm text-gray-800">Computer Science</td>
                  <td className="px-4 py-3 text-sm text-gray-800">SOSE</td>
                  <td className="px-4 py-3 text-sm text-gray-800">PhD Programme</td>
                  <td className="px-4 py-3 text-sm text-gray-800 text-right font-semibold">
                    ₦2,500,000
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-800">Jan 2025</td>
                  <td className="px-4 py-3 text-sm text-gray-800">Dec 2027</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-800">2</td>
                  <td className="px-4 py-3 text-sm text-gray-800">Prof. Jane Smith</td>
                  <td className="px-4 py-3 text-sm text-gray-800">Mathematics</td>
                  <td className="px-4 py-3 text-sm text-gray-800">SOSE</td>
                  <td className="px-4 py-3 text-sm text-gray-800">Research Fellowship</td>
                  <td className="px-4 py-3 text-sm text-gray-800 text-right font-semibold">
                    ₦1,800,000
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-800">Mar 2025</td>
                  <td className="px-4 py-3 text-sm text-gray-800">Mar 2026</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-800">3</td>
                  <td className="px-4 py-3 text-sm text-gray-800">Dr. Mike Johnson</td>
                  <td className="px-4 py-3 text-sm text-gray-800">Physics</td>
                  <td className="px-4 py-3 text-sm text-gray-800">SOSE</td>
                  <td className="px-4 py-3 text-sm text-gray-800">Masters Programme</td>
                  <td className="px-4 py-3 text-sm text-gray-800 text-right font-semibold">
                    ₦1,200,000
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-800">Feb 2025</td>
                  <td className="px-4 py-3 text-sm text-gray-800">Feb 2027</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Library Development - Approved Books */}
        <div className="bg-white rounded-lg shadow-md mb-8 border border-gray-200 overflow-hidden">
          <div className="bg-asceta-blue text-white px-6 py-4">
            <h2 className="text-xl font-bold">Library Development - Approved Books</h2>
          </div>
          <div className="overflow-x-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-sm text-gray-800">Advanced Mathematics for Technical Education</span>
                <span className="text-sm font-semibold text-gray-800">₦850,000</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-sm text-gray-800">Computer Programming Fundamentals</span>
                <span className="text-sm font-semibold text-gray-800">₦650,000</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-sm text-gray-800">Engineering Drawing and Design</span>
                <span className="text-sm font-semibold text-gray-800">₦750,000</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-sm text-gray-800">Educational Psychology and Learning</span>
                <span className="text-sm font-semibold text-gray-800">₦550,000</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-gray-200">
                <span className="text-sm text-gray-800">Scientific Research Methodology</span>
                <span className="text-sm font-semibold text-gray-800">₦480,000</span>
              </div>
            </div>
          </div>
        </div>

        {/* Conference Attendance */}
        <div className="bg-white rounded-lg shadow-md mb-8 border border-gray-200 overflow-hidden">
          <div className="bg-asceta-blue text-white px-6 py-4">
            <h2 className="text-xl font-bold">Conference Attendance</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    S/No
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Name
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Conference Title & Location
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">
                    Date
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-gray-700">
                    Amount Approved
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-800">1</td>
                  <td className="px-4 py-3 text-sm text-gray-800">Dr. Sarah Wilson</td>
                  <td className="px-4 py-3 text-sm text-gray-800">
                    International Education Technology Conference, Lagos
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-800">June 2025</td>
                  <td className="px-4 py-3 text-sm text-gray-800 text-right font-semibold">
                    ₦450,000
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-800">2</td>
                  <td className="px-4 py-3 text-sm text-gray-800">Prof. David Brown</td>
                  <td className="px-4 py-3 text-sm text-gray-800">
                    African Mathematics Symposium, Accra
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-800">August 2025</td>
                  <td className="px-4 py-3 text-sm text-gray-800 text-right font-semibold">
                    ₦380,000
                  </td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-800">3</td>
                  <td className="px-4 py-3 text-sm text-gray-800">Dr. Mary Davis</td>
                  <td className="px-4 py-3 text-sm text-gray-800">
                    Science Education Forum, Abuja
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-800">September 2025</td>
                  <td className="px-4 py-3 text-sm text-gray-800 text-right font-semibold">
                    ₦320,000
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnualIntervention;
