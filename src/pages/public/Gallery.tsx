import { useEffect, useState } from 'react';
import { getGallery, GalleryItem } from '../../services/api';

interface ExtendedGalleryItem extends GalleryItem {
  category: string;
}

const defaultGalleryItems: ExtendedGalleryItem[] = [
  { id: 1, title: 'Main Campus Gate', image: '/images/slide_gate.jpg', category: 'Campus' },
  { id: 2, title: 'College Library', image: '/images/slide_library.jpg', category: 'Facilities' },
  { id: 3, title: 'Academic Block', image: '/images/slide_block.jpg', category: 'Campus' },
  { id: 4, title: 'Matriculation Day', image: '/images/mat_slide.jpg', category: 'Events' },
  { id: 5, title: 'Classroom Lecture', image: '/images/hero-1.png', category: 'Academics' },
  { id: 6, title: 'Academics Hall', image: '/images/academics_image.jpg', category: 'Facilities' },
  { id: 7, title: 'Art & Design Department', image: '/images/art-department.png', category: 'Academics' },
  { id: 8, title: 'Campus Development Project', image: '/images/campus_project.jpg', category: 'Facilities' },
  { id: 9, title: 'Administrative Citadel', image: '/images/citadel-building.png', category: 'Campus' },
  { id: 10, title: 'Governor Visit Project', image: '/images/governor_project.jpg', category: 'Events' },
  { id: 11, title: 'Technical Workshop', image: '/images/hero-2.png', category: 'Academics' },
  { id: 12, title: 'Provost Administration', image: '/images/provost_idowu.png', category: 'Campus' },
];

const Gallery = () => {
  const [items, setItems] = useState<ExtendedGalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    getGallery()
      .then((res) => {
        if (res.data && res.data.length > 0) {
          // Map categories if present, otherwise default to 'Campus'
          const mapped = res.data.map(item => ({
            ...item,
            category: (item as any).category || 'Campus'
          }));
          setItems(mapped);
        } else {
          setItems(defaultGalleryItems);
        }
      })
      .catch((err) => {
        console.error('Failed to load gallery:', err);
        setItems(defaultGalleryItems);
      })
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', 'Campus', 'Academics', 'Facilities', 'Events'];

  const filteredItems = activeCategory === 'All'
    ? items
    : items.filter(item => item.category === activeCategory);

  return (
    <div className="min-h-screen pb-16 bg-transparent">
      {/* Page Header Banner */}
      <div className="bg-gradient-to-r from-asceta-dark-blue to-asceta-blue text-white py-16 px-4 relative overflow-hidden shadow-lg mb-12">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/slide_library.jpg"
            alt="Library Banner Background"
            className="w-full h-full object-cover opacity-12 mix-blend-overlay"
          />
        </div>
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-blue-500/20 rounded-full blur-2xl pointer-events-none"></div>

        <div className="container mx-auto px-4 max-w-6xl text-center relative z-10">
          <span className="bg-asceta-gold text-slate-950 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider inline-block shadow-md">
            Visual Library
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight mt-4 uppercase">
            Campus Gallery
          </h1>
          <div className="w-16 h-1 bg-asceta-gold rounded mx-auto my-4"></div>
          <p className="text-blue-100/90 text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
            Take a visual tour through our state-of-the-art facilities, events, and academic community.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm tracking-wide transition-all shadow-sm ${
                activeCategory === category
                  ? 'bg-asceta-blue text-white shadow-md'
                  : 'bg-white hover:bg-slate-50 text-slate-600 border border-slate-200/50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-32">
            <div className="w-10 h-10 border-4 border-asceta-blue border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-gray-400 gap-3 bg-white border border-dashed border-slate-200 rounded-3xl">
            <svg className="w-16 h-16 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <p className="text-base font-semibold text-slate-500">No media found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="group bg-white border border-slate-200/50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-square overflow-hidden relative bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/images/slide_library.jpg';
                    }}
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-asceta-dark-blue/80 backdrop-blur-sm text-white text-[9px] font-bold px-2.5 py-1 rounded uppercase tracking-wider shadow">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-4 border-t border-slate-100">
                  <h3 className="font-bold text-slate-800 text-sm truncate group-hover:text-asceta-blue transition-colors text-center">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
