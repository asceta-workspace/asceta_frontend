import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getDepartment, DepartmentDetail } from '../../services/api';

type Tab = 'requirements' | 'curriculum' | 'staff';

const DepartmentPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [department, setDepartment] = useState<DepartmentDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('requirements');

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setNotFound(false);
    getDepartment(slug)
      .then((res) => setDepartment(res.data))
      .catch((err) => {
        if (err.response?.status === 404) setNotFound(true);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32">
        <div className="w-10 h-10 border-4 border-asceta-blue border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (notFound || !department) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-gray-500 text-lg mb-4">Department not found.</p>
        <Link to="/academics" className="text-asceta-blue hover:underline">
          ← Back to Academics
        </Link>
      </div>
    );
  }

  const tabs: { key: Tab; label: string }[] = [
    { key: 'requirements', label: 'Admission Requirements' },
    { key: 'curriculum', label: 'Department Curriculum' },
    { key: 'staff', label: 'Staff Profiles' },
  ];

  return (
    <div>
      {/* Hero */}
      <div className="relative h-56 md:h-72 bg-asceta-blue overflow-hidden flex">
        {department.photo && (
          <div className="w-2/5 shrink-0 relative overflow-hidden">
            <img
              src={department.photo}
              alt={department.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#1e40af]" />
          </div>
        )}
        <div className="flex-1 relative flex items-center justify-end px-6 md:px-12">
          <div className="absolute inset-0 bg-gradient-to-r from-asceta-blue via-asceta-blue/90 to-black/60" />
          <h1 className="relative text-white text-2xl md:text-4xl font-bold text-right leading-tight">
            {department.name}
          </h1>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="border-b border-gray-200">
        <div className="container mx-auto px-4 py-3 text-sm text-gray-500 flex items-center gap-2 flex-wrap">
          <Link to="/academics" className="hover:text-asceta-blue">
            Academics
          </Link>
          {department.college && (
            <>
              <span>›</span>
              <Link
                to={`/academics/colleges/${department.college.slug}`}
                className="hover:text-asceta-blue"
              >
                {department.college.name}
              </Link>
            </>
          )}
          <span>›</span>
          <span className="text-gray-700 font-medium">{department.name}</span>
        </div>
      </div>

      {/* About + HoD */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Left — About */}
          <div className="md:col-span-2">
            <span className="inline-block bg-asceta-blue/10 text-asceta-blue text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded mb-4">
              About This Department
            </span>
            <div
              className="prose prose-gray max-w-none text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: department.about }}
            />
          </div>

          {/* Right — HoD card */}
          {department.hod_name && (
            <div className="md:col-span-1">
              <div className="sticky top-24 bg-gray-50 rounded-xl p-6 border border-gray-100 space-y-4">
                <div className="flex flex-col items-center text-center gap-3">
                  {department.hod_photo ? (
                    <img
                      src={department.hod_photo}
                      alt={department.hod_name}
                      className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-md"
                      onError={(e) => {
                        const el = e.target as HTMLImageElement;
                        el.style.display = 'none';
                        const fallback = document.createElement('div');
                        fallback.className =
                          'w-28 h-28 rounded-full bg-asceta-blue flex items-center justify-center text-white font-bold text-2xl border-4 border-white shadow-md';
                        fallback.textContent = department.hod_name!.charAt(0).toUpperCase();
                        el.parentElement?.insertBefore(fallback, el);
                      }}
                    />
                  ) : (
                    <div className="w-28 h-28 rounded-full bg-asceta-blue flex items-center justify-center text-white font-bold text-2xl border-4 border-white shadow-md">
                      {department.hod_name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p className="font-bold text-gray-800 text-lg leading-tight">
                      {department.hod_name}
                    </p>
                    <p className="text-xs text-asceta-blue font-semibold uppercase tracking-widest mt-0.5">
                      HOD
                    </p>
                  </div>
                </div>
                {department.hod_about && (
                  <div
                    className="prose prose-sm prose-gray max-w-none text-gray-600 leading-relaxed border-t border-gray-200 pt-4"
                    dangerouslySetInnerHTML={{ __html: department.hod_about }}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="container mx-auto px-4 pb-16">
        {/* Tab bar */}
        <div className="border-b border-gray-200 flex gap-0 mb-8">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.key
                  ? 'border-asceta-blue text-asceta-blue'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Admission Requirements */}
        {activeTab === 'requirements' && (
          <div>
            {!department.adm_requirements || department.adm_requirements.length === 0 ? (
              <p className="text-gray-500 italic">Admission requirements not yet available.</p>
            ) : (
              <div className="space-y-8">
                {department.adm_requirements.map((section, i) => (
                  <div key={i}>
                    <h2 className="text-xl font-bold text-gray-800 mb-3">{section.title}</h2>
                    <div
                      className="prose prose-gray max-w-none text-gray-700 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: section.content }}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Department Curriculum */}
        {activeTab === 'curriculum' && (
          <div>
            {!department.dept_curriculum || department.dept_curriculum.length === 0 ? (
              <p className="text-gray-500 italic">Curriculum information not yet available.</p>
            ) : (
              <>
                <p className="text-gray-600 mb-6">You will learn the following:</p>
                <div className="space-y-10">
                  {department.dept_curriculum.map((level, i) => (
                    <div key={i}>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* First Semester */}
                        <div>
                          <h3 className="text-asceta-blue font-semibold text-sm uppercase tracking-wide mb-3 pb-2 border-b border-asceta-blue/20">
                            {level.level} First Semester
                          </h3>
                          <div
                            className="prose prose-sm prose-gray max-w-none text-gray-700"
                            dangerouslySetInnerHTML={{ __html: level.first_semester }}
                          />
                        </div>
                        {/* Second Semester */}
                        <div>
                          <h3 className="text-asceta-blue font-semibold text-sm uppercase tracking-wide mb-3 pb-2 border-b border-asceta-blue/20">
                            {level.level} Second Semester
                          </h3>
                          <div
                            className="prose prose-sm prose-gray max-w-none text-gray-700"
                            dangerouslySetInnerHTML={{ __html: level.second_semester }}
                          />
                        </div>
                      </div>
                      {i < department.dept_curriculum!.length - 1 && (
                        <hr className="mt-8 border-gray-100" />
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        )}

        {/* Staff Profiles */}
        {activeTab === 'staff' && (
          <div>
            {!department.staff_profiles ? (
              <p className="text-gray-500 italic">
                Staff profiles are not yet available for this department.
              </p>
            ) : (
              <div
                className="prose prose-gray max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: department.staff_profiles }}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default DepartmentPage;
