import { useEffect, useState } from 'react';
import api from '../../services/api';

interface AcademicSchool {
  id: number;
  name: string;
  description: string;
  image_url: string | null;
}

const Academics = () => {
  const [schools, setSchools] = useState<AcademicSchool[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/academic-schools')
      .then((res) => setSchools(res.data || []))
      .catch((err) => console.error('Failed to load schools:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">ACADEMICS</h1>
      <div className="prose max-w-none">
        <p className="text-lg text-gray-700 mb-8">
          ASCETA offers NCE (Nigeria Certificate in Education) programmes across various schools and
          departments. Our programmes are designed to provide students with practical knowledge and
          skills in technical education and teacher training.
        </p>

        <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">SCHOOLS</h2>

        {loading ? (
          <div className="flex justify-center items-center py-16">
            <div className="w-10 h-10 border-4 border-asceta-blue border-t-transparent rounded-full animate-spin" />
          </div>
        ) : schools.length === 0 ? (
          <p className="text-gray-500">No schools available at this time.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {schools.map((school) => (
              <div
                key={school.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden"
              >
                {school.image_url && (
                  <img
                    src={school.image_url}
                    alt={school.name}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                )}
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-asceta-blue">{school.name}</h3>
                  <p className="text-sm text-gray-600 mt-2">{school.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        <h2 className="text-2xl font-bold text-gray-800 mt-8 mb-4">PROGRAMMES</h2>
        <p className="text-lg text-gray-700 mb-4">
          We offer NCE programmes in various fields including:
        </p>
        <ul className="list-disc list-inside text-lg text-gray-700 space-y-2 mb-4">
          <li>Technical Education</li>
          <li>Science Education</li>
          <li>Arts and Social Sciences</li>
          <li>General Studies Education</li>
          <li>Mathematics Education</li>
          <li>English Education</li>
        </ul>
      </div>
    </div>
  );
};

export default Academics;
