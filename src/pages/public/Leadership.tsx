import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../../services/api';

interface Leader {
  id?: number;
  name: string;
  position: string;
  image: string;
  bio: string;
  email: string;
  alternateEmail?: string;
  category: string;
}

interface ManagementMember {
  id: number;
  name: string;
  position: string;
  image_url: string | null;
  bio: string;
  email: string | null;
  alternate_email: string | null;
}

// Static entries for non-Management categories
const staticLeadership: Leader[] = [
  {
    name: 'Dr. Alex Otti',
    position: 'Visitor (Governor of Abia State)',
    image: '/images/Alex-Otti-of-Abia-1.png',
    bio: `Dr. Alex Otti is the Governor of Abia State. As the Visitor to ASCETA, he oversees the institution's governance and ensures alignment with state educational policies. His leadership focuses on promoting quality education and institutional development in Abia State.`,
    email: 'governor@abiastate.gov.ng',
    category: 'Visitor',
  },
  {
    name: 'Professor Uche Eme-Uche',
    position: 'Honorable Commissioner, Ministry of Tertiary Education',
    image: '/images/SUPERVISORY.jpeg',
    bio: `Professor Uche Eme-Uche serves as the Honorable Commissioner for Tertiary Education in Abia State. As the Supervisory Ministry representative, he oversees the governance and development of tertiary institutions including ASCETA, ensuring alignment with state educational policies and standards.`,
    email: 'commissioner.tertiary@abiastate.gov.ng',
    category: 'Supervisory Ministry',
  },
];

const Leadership = () => {
  const [searchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState('Management');
  const [managementMembers, setManagementMembers] = useState<Leader[]>([]);
  const [loadingManagement, setLoadingManagement] = useState(true);
  const categories = ['All', 'Visitor', 'Supervisory Ministry', 'Management', 'Sug'];

  useEffect(() => {
    const category = searchParams.get('category');
    if (category && categories.includes(category)) {
      setSelectedCategory(category);
    } else {
      setSelectedCategory('Management');
    }
  }, [searchParams]);

  // Fetch management members from API on mount
  useEffect(() => {
    api.get('/management')
      .then((res) => {
        const members: ManagementMember[] = res.data || [];
        const mapped: Leader[] = members.map((m) => ({
          id: m.id,
          name: m.name,
          position: m.position,
          image: m.image_url || '',
          bio: m.bio,
          email: m.email || '',
          alternateEmail: m.alternate_email || undefined,
          category: 'Management',
        }));
        setManagementMembers(mapped);
      })
      .catch((err) => console.error('Failed to load management members:', err))
      .finally(() => setLoadingManagement(false));
  }, []);

  // Combine static + dynamic
  const allLeadership = [...staticLeadership, ...managementMembers];

  const filtered =
    selectedCategory === 'All'
      ? allLeadership
      : allLeadership.filter((l) => l.category === selectedCategory);

  const isLoading = selectedCategory === 'Management' && loadingManagement;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">
        {selectedCategory === 'Visitor' ? 'LEADERSHIP / VISITOR' : 'Leadership'}
      </h1>
      <p className="text-lg text-gray-700 mb-6">
        Meet the dedicated leadership team guiding ASCETA towards excellence in teacher education
        and technical training.
      </p>

      {isLoading ? (
        <div className="flex justify-center items-center py-16">
          <div className="w-10 h-10 border-4 border-asceta-blue border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="space-y-16">
          {filtered.length === 0 ? (
            <p className="text-gray-600">No entries for {selectedCategory}.</p>
          ) : (
            filtered.map((leader, index) => (
              <div
                key={leader.id ?? index}
                className="flex flex-col md:flex-row gap-8 items-start"
              >
                <div className="flex-shrink-0">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className="w-64 h-80 object-cover rounded-lg shadow-lg"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        'https://via.placeholder.com/400x500?text=' + encodeURIComponent(leader.name);
                    }}
                  />
                </div>
                <div className="flex-1">
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">{leader.name}</h2>
                  <p className="text-xl text-asceta-blue font-semibold mb-4">{leader.position}</p>
                  <div className="prose max-w-none">
                    <p className="text-gray-700 leading-relaxed mb-4 whitespace-pre-line">{leader.bio}</p>
                  </div>
                  <div className="mt-4">
                    {leader.email && (
                      <p className="text-gray-600">
                        <strong>Email:</strong>{' '}
                        <a href={`mailto:${leader.email}`} className="text-asceta-blue hover:underline">
                          {leader.email}
                        </a>
                      </p>
                    )}
                    {leader.alternateEmail && (
                      <p className="text-gray-600">
                        <strong>Alternate Email:</strong>{' '}
                        <a href={`mailto:${leader.alternateEmail}`} className="text-asceta-blue hover:underline">
                          {leader.alternateEmail}
                        </a>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Leadership;
