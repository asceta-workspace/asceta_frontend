import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCollege, CollegeDetail } from '../../services/api';

const CollegePage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [college, setCollege] = useState<CollegeDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    setNotFound(false);
    getCollege(slug)
      .then((res) => setCollege(res.data))
      .catch((err) => {
        if (err.response?.status === 404) {
          setNotFound(true);
        }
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

  if (notFound || !college) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-gray-500 text-lg mb-4">College not found.</p>
        <Link to="/academics" className="text-asceta-blue hover:underline">
          ← Back to Academics
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <div className="relative h-56 md:h-72 bg-asceta-blue overflow-hidden flex">
        {college.photo && (
          <div className="w-2/5 shrink-0 relative overflow-hidden">
            <img
              src={college.photo}
              alt={college.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* fade right edge into the blue panel seamlessly */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#1e40af]" />
          </div>
        )}
        <div className="flex-1 relative flex items-center justify-end px-6 md:px-12">
          <div className="absolute inset-0 bg-gradient-to-r from-asceta-blue via-asceta-blue/90 to-black/60" />
          <h1 className="relative text-white text-2xl md:text-4xl font-bold text-right leading-tight">
            {college.name}
          </h1>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="border-b border-gray-200">
        <div className="container mx-auto px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
          <Link to="/academics" className="hover:text-asceta-blue">
            Academics
          </Link>
          <span>›</span>
          <span className="text-gray-700 font-medium">{college.name}</span>
        </div>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Left — About + Departments */}
          <div className="md:col-span-2 space-y-8">

            {/* About section */}
            <div>
              <span className="inline-block bg-asceta-blue/10 text-asceta-blue text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded mb-4">
                About This College
              </span>
              <div
                className="prose prose-gray max-w-none text-gray-700 leading-relaxed"
                dangerouslySetInnerHTML={{ __html: college.about }}
              />
            </div>

            {/* Departments */}
            {college.departments.length > 0 && (
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">Departments</h2>
                <ul className="divide-y divide-gray-100 border-t border-gray-100">
                  {college.departments.map((dept) => (
                    <li key={dept.id}>
                      <Link
                        to={`/academics/departments/${dept.slug}`}
                        className="flex items-center gap-2 py-3 text-asceta-blue hover:text-asceta-blue/80 hover:underline font-medium transition-colors"
                      >
                        <span className="text-asceta-blue/40">›</span>
                        {dept.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right — Dean card */}
          {college.dean_name && (
            <div className="md:col-span-1">
              <div className="sticky top-24 bg-gray-50 rounded-xl p-6 border border-gray-100 space-y-4">
                {/* Photo */}
                <div className="flex flex-col items-center text-center gap-3">
                  {college.dean_photo ? (
                    <img
                      src={college.dean_photo}
                      alt={college.dean_name}
                      className="w-28 h-28 rounded-full object-cover border-4 border-white shadow-md"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                        const el = e.target as HTMLImageElement;
                        const fallback = document.createElement('div');
                        fallback.className =
                          'w-28 h-28 rounded-full bg-asceta-blue flex items-center justify-center text-white font-bold text-2xl border-4 border-white shadow-md';
                        fallback.textContent = college.dean_name!.charAt(0).toUpperCase();
                        el.parentElement?.insertBefore(fallback, el);
                      }}
                    />
                  ) : (
                    <div className="w-28 h-28 rounded-full bg-asceta-blue flex items-center justify-center text-white font-bold text-2xl border-4 border-white shadow-md">
                      {college.dean_name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p className="font-bold text-gray-800 text-lg leading-tight">{college.dean_name}</p>
                    <p className="text-xs text-asceta-blue font-semibold uppercase tracking-widest mt-0.5">Dean</p>
                  </div>
                </div>

                {/* Dean about */}
                {college.dean_about && (
                  <div
                    className="prose prose-sm prose-gray max-w-none text-gray-600 leading-relaxed border-t border-gray-200 pt-4"
                    dangerouslySetInnerHTML={{ __html: college.dean_about }}
                  />
                )}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default CollegePage;
