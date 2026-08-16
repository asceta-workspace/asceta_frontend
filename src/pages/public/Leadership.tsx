import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../../services/api';
import BackgroundMotion from '../../components/BackgroundMotion';
import { useAdControlSync } from '../../utils/adControlSync';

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
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [managementMembers, setManagementMembers] = useState<Leader[]>([]);
  const [loadingManagement, setLoadingManagement] = useState(true);
  const categories = ['All', 'Visitor', 'Supervisory Ministry', 'Management', 'Sug'];

  useEffect(() => {
    const category = searchParams.get('category');
    if (category && categories.includes(category)) {
      setSelectedCategory(category);
    } else {
      setSelectedCategory('All');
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

  // Load SUG members dynamically from localStorage
  const [sugMembers, setSugMembers] = useState<Leader[]>([]);

  const loadSugMembers = useCallback((key?: string) => {
    if (!key || key === 'asceta_sug_members') {
      const savedSug = localStorage.getItem("asceta_sug_members");
      if (savedSug) {
        setSugMembers(JSON.parse(savedSug));
      } else {
        const defaultSug = [
          {
            name: 'Comrade Nelson Chijioke',
            position: 'SUG President',
            image: '/images/provost_image.png',
            bio: 'Nelson is the active Student Union Government President representing all students.',
            email: 'sug.president@asceta.edu.ng',
            category: 'Sug'
          },
          {
            name: 'Comrade Anita Benson',
            position: 'SUG Vice President',
            image: '/images/director_library.png',
            bio: 'Anita oversees student affairs and academic coordination on the SUG council.',
            email: 'sug.vp@asceta.edu.ng',
            category: 'Sug'
          }
        ];
        setSugMembers(defaultSug);
        localStorage.setItem("asceta_sug_members", JSON.stringify(defaultSug));
      }
    }
  }, []);

  useAdControlSync(loadSugMembers);

  useEffect(() => {
    loadSugMembers();
  }, [loadSugMembers]);

  // Combine static + dynamic + SUG
  const allLeadership = [...staticLeadership, ...managementMembers, ...sugMembers];

  const filtered =
    selectedCategory === 'All'
      ? allLeadership
      : allLeadership.filter((l) => l.category === selectedCategory);

  const isLoading = selectedCategory === 'Management' && loadingManagement;

  return (
    <div className="min-h-screen pb-16">
      <BackgroundMotion />

      {/* Page Header Banner */}
      <div className="bg-gradient-to-r from-asceta-dark-blue to-asceta-blue text-white py-16 px-4 relative overflow-hidden shadow-lg mb-12">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-blue-500/20 rounded-full blur-2xl pointer-events-none"></div>

        <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
          <span className="bg-asceta-gold text-slate-950 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block shadow-md">
            Administration
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-4 uppercase animate-float-slow">
            {selectedCategory === 'Visitor' ? 'OFFICE OF THE VISITOR' : selectedCategory === 'Supervisory Ministry' ? 'Supervisory Authority' : 'College Leadership'}
          </h1>
          <div className="w-16 h-1 bg-asceta-gold rounded mx-auto my-4"></div>
          <p className="text-blue-100/90 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-medium">
            {selectedCategory === 'Visitor' 
              ? 'Meet the Visitor of Abia State College of Education (Technical) Arochukwu.'
              : selectedCategory === 'Supervisory Ministry'
              ? 'Meet the supervisory authorities guiding the educational policies of ASCETA.'
              : 'Meet the dedicated leadership team and administrative officers guiding ASCETA towards excellence.'}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl relative z-10">

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <svg className="animate-spin h-8 w-8 text-asceta-blue" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
          </div>
        ) : (
          <div className="space-y-12">
            {filtered.length === 0 ? (
              <div className="text-center py-12 text-slate-500 bg-white/80 border border-dashed border-slate-200 rounded-3xl max-w-md mx-auto">
                No entries listed for {selectedCategory} at the moment.
              </div>
            ) : selectedCategory === 'Sug' ? (
              /* Premium 4-Column Grid for Student Union Government */
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filtered.map((leader, index) => (
                  <div
                    key={leader.id ?? index}
                    className="bg-white/90 backdrop-blur-md border border-slate-200/50 rounded-3xl p-5 shadow-md hover:shadow-xl hover:border-asceta-blue/10 transition-all duration-300 flex flex-col items-center text-center group"
                  >
                    <div className="w-full aspect-[4/5] overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 mb-4 shadow-md relative">
                      <img
                        src={leader.image || '/images/provost_image.png'}
                        alt={leader.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/images/provost_image.png';
                        }}
                      />
                      <div className="absolute inset-0 bg-slate-950/5 group-hover:bg-transparent transition-all"></div>
                    </div>
                    <h3 className="text-base font-bold text-slate-800 line-clamp-1 group-hover:text-asceta-blue transition-colors">
                      {leader.name}
                    </h3>
                    <p className="text-[11px] font-semibold text-asceta-gold-dark uppercase tracking-wider mt-1.5">
                      {leader.position}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              /* Stacked list for Visitor, Supervisory Ministry, and Management */
              filtered.map((leader, index) => {
                const isVisitor = leader.category === 'Visitor';
                const isSupervisory = leader.category === 'Supervisory Ministry';

                if (isVisitor || isSupervisory) {
                  // Prestigious governmental spotlight page layout!
                  return (
                    <div
                      key={leader.id ?? index}
                      className="bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-white/10 relative overflow-hidden flex flex-col lg:flex-row gap-10 items-center"
                    >
                      {/* Decorative elements */}
                      <div className="absolute top-0 right-0 -mt-16 -mr-16 w-64 h-64 bg-asceta-gold/5 rounded-full blur-3xl pointer-events-none"></div>
                      <div className="absolute bottom-0 left-0 -mb-16 -ml-16 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
                      <div className="absolute top-4 right-4 flex gap-2">
                        <span className="bg-asceta-gold/20 text-asceta-gold border border-asceta-gold/30 text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                          State Dignitary
                        </span>
                        <span className="bg-white/10 text-white text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                          {leader.category}
                        </span>
                      </div>

                      {/* Frame Container */}
                      <div className="flex-shrink-0 relative">
                        <div className="w-64 h-80 sm:w-72 sm:h-96 rounded-2xl overflow-hidden border-4 border-asceta-gold shadow-2xl relative p-1.5 bg-gradient-to-b from-asceta-gold to-asceta-gold-dark">
                          <img
                            src={leader.image}
                            alt={leader.name}
                            className="w-full h-full object-cover rounded-xl"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src =
                                'https://via.placeholder.com/400x500?text=' + encodeURIComponent(leader.name);
                            }}
                          />
                        </div>
                      </div>

                      {/* Info Container */}
                      <div className="flex-1 flex flex-col justify-between h-full">
                        <div>
                          <span className="text-asceta-gold font-serif text-sm uppercase tracking-widest block mb-2 font-bold">
                            {isVisitor ? 'Visitor to the College' : 'Supervisory Council Representative'}
                          </span>
                          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2 text-white">
                            {leader.name}
                          </h2>
                          <p className="text-lg text-blue-200 font-semibold mb-6">
                            {leader.position}
                          </p>

                          <div className="relative pl-6 border-l-4 border-asceta-gold text-slate-300 text-sm sm:text-base leading-relaxed italic mb-8 whitespace-pre-line">
                            <span className="absolute left-0 -top-2 text-asceta-gold text-4xl font-serif">“</span>
                            {leader.bio}
                          </div>
                        </div>

                        {/* Contacts Block */}
                        <div className="flex flex-wrap gap-4 border-t border-white/10 pt-6">
                          {leader.email && (
                            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl hover:bg-white/10 transition-colors">
                              <svg className="w-4 h-4 text-asceta-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                              </svg>
                              <span>Official Mail:</span>
                              <a href={`mailto:${leader.email}`} className="text-asceta-gold hover:underline">
                                {leader.email}
                              </a>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                }

                // Standard Management card
                return (
                  <div
                    key={leader.id ?? index}
                    className="bg-white/90 backdrop-blur-md border border-slate-200/50 rounded-3xl p-6 sm:p-8 shadow-md hover:shadow-xl hover:border-asceta-blue/10 transition-all duration-300 flex flex-col md:flex-row gap-8 items-start group"
                  >
                    <div className="flex-shrink-0 w-full md:w-64 h-80 overflow-hidden rounded-2xl relative shadow-md border border-slate-100 bg-slate-50">
                      <img
                        src={leader.image}
                        alt={leader.name}
                        className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            'https://via.placeholder.com/400x500?text=' + encodeURIComponent(leader.name);
                        }}
                      />
                      <div className="absolute inset-0 bg-slate-950/5 group-hover:bg-transparent transition-all"></div>
                    </div>
                    
                    <div className="flex-1 flex flex-col justify-between h-full min-h-[300px] w-full">
                      <div>
                        <span className="text-[10px] font-extrabold uppercase tracking-wider text-asceta-blue bg-blue-50/80 border border-blue-100 px-3 py-1 rounded-full">
                          {leader.category}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mt-3 mb-1 group-hover:text-asceta-blue transition-colors">
                          {leader.name}
                        </h2>
                        <p className="text-sm font-bold text-asceta-gold-dark uppercase tracking-wider mb-4">
                          {leader.position}
                        </p>
                        
                        <div className="relative pl-4 border-l-2 border-slate-200 text-slate-600 text-xs sm:text-sm leading-relaxed mb-6 whitespace-pre-line italic">
                          "{leader.bio}"
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-4 border-t border-slate-100 pt-4 mt-auto">
                        {leader.email && (
                          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 bg-slate-50 border border-slate-100 px-3.5 py-2 rounded-xl">
                            <svg className="w-4 h-4 text-asceta-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <span>Email:</span>
                            <a href={`mailto:${leader.email}`} className="text-asceta-blue hover:underline">
                              {leader.email}
                            </a>
                          </div>
                        )}
                        
                        {leader.alternateEmail && (
                          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 bg-slate-50 border border-slate-100 px-3.5 py-2 rounded-xl">
                            <svg className="w-4 h-4 text-asceta-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            <span>Alternate Email:</span>
                            <a href={`mailto:${leader.alternateEmail}`} className="text-asceta-blue hover:underline">
                              {leader.alternateEmail}
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Leadership;
