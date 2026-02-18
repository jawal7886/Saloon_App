import React, { useEffect, useMemo, useState } from 'react';
import { api, apiOrigin } from '../api/client';

interface PublicGalleryItem {
  id: number;
  image_path: string;
  category: string;
  title?: string;
  description?: string;
}

interface ApiGalleryResponse {
  success: boolean;
  data: PublicGalleryItem[];
}

const PublicGallery = () => {
  const [availableCategories, setAvailableCategories] = useState([] as string[]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [items, setItems] = useState([] as PublicGalleryItem[]);
  const [allItems, setAllItems] = useState([] as PublicGalleryItem[]);
  const [isLoading, setIsLoading] = useState(false);
  const [loadError, setLoadError] = useState('');
  const [lightboxItem, setLightboxItem] = useState(null as PublicGalleryItem | null);

  const categoryChips = useMemo(() => {
    return ['All', ...availableCategories];
  }, [availableCategories]);

  useEffect(() => {
    const fetchInitial = async () => {
      setLoadError('');
      await fetchAllImages();
    };

    fetchInitial();
  }, []);

  const fetchAllImages = async () => {
    try {
      setIsLoading(true);
      setLoadError('');
      let ok = false; let body: any = null;
      try {
        const res1 = await api.get('/gallery/active');
        ok = res1.status >= 200 && res1.status < 300;
        body = res1.data;
      } catch (_) {
        ok = false;
      }
      if (!ok) {
        try {
          const res2 = await api.get('/gallery');
          ok = res2.status >= 200 && res2.status < 300;
          body = res2.data;
        } catch (_) { ok = false; }
      }

      let list: any[] = [];
      if (Array.isArray(body)) list = body;
      else if (body && Array.isArray(body.data)) list = body.data;

      if (!ok || !Array.isArray(list)) {
        throw new Error('Unexpected API response');
      }
      const all = list as PublicGalleryItem[];
      setAllItems(all);
      // Build categories only from categories that have at least one item
      const cats = Array.from(new Set(all.map((i) => i.category).filter(Boolean)));
      setAvailableCategories(cats);
      // Default view shows all
      setItems(all);
    } catch (err: any) {
      console.error('Failed to load gallery items', err);
      setLoadError(err?.message || 'Failed to load images. Please try again later.');
      setItems([]);
      setAllItems([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilterClick = async (category: string) => {
    if (category === activeFilter) return;
    setActiveFilter(category);
    if (category === 'All') {
      setItems(allItems);
    } else {
      setItems(allItems.filter((i) => i.category === category));
    }
  };

  const resolvedSrc = (item: PublicGalleryItem): string => {
    const path = item.image_path || '';
    if (!path) return '';
    // If already absolute (http...), leave it
    if (/^https?:\/\//i.test(path)) return path;
    
    // For Laravel storage paths - images are stored in storage/app/public/gallery/
    // but served from /storage/ (Laravel symlink)
    const clean = path.replace(/^\/+/, '');
    // If path doesn't start with storage/, we need to construct the full storage URL
    if (clean.startsWith('storage/')) {
      return `${apiOrigin || window.location.origin}/${clean}`;
    }
    // For gallery images stored in storage/app/public/gallery/
    // Laravel serves them from /storage/gallery/filename (via symbolic link)
    return `${apiOrigin || window.location.origin}/storage/${clean}`;
  };

  return (
    <section id="gallery" className="py-20 px-4 bg-[#FAFAFA]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-extrabold font-serif text-[#2F2F2F] mb-4">Gallery</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Explore our work, our team, and the barbershop experience.</p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categoryChips.map((cat) => (
            <button
              key={cat}
              className={`px-5 py-2 rounded-full font-semibold border transition-all duration-200 ${
                activeFilter === cat
                  ? 'bg-[#D4AF37] text-[#2F2F2F] border-[#D4AF37]'
                  : 'bg-white text-[#2F2F2F] border-gray-200 hover:bg-[#F5F5F5]'
              }`}
              onClick={() => handleFilterClick(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        {isLoading ? (
          <div className="text-center text-[#2F2F2F] py-20 text-xl font-semibold">Loading images...</div>
        ) : loadError ? (
          <div className="text-center text-red-500 py-20 text-lg">{loadError}</div>
        ) : items.length === 0 ? (
          <div className="text-center text-gray-500 py-20">No images found for this category.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {items.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
                onClick={() => setLightboxItem(item)}
              >
                <img
                  src={resolvedSrc(item)}
                  alt={item.title || item.category}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNTAwIiBoZWlnaHQ9IjMyMCIgdmlld0JveD0iMCAwIDUwMCAzMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjUwMCIgaGVpZ2h0PSIzMjAiIGZpbGw9IiNFRUUiLz48dGV4dCB4PSIxNTAiIHk9IjE2MCIgZmlsbD0iIzk5OSIgc3R5bGU9ImZvbnQtc2l6ZTogMjBweDsgZm9udC1mYW1pbHk6IHNhbnMtc2VyaWY7Ij5JbWFnZSBub3QgYXZhaWxhYmxlPC90ZXh0Pjwvc3ZnPg==';
                  }}
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity duration-300">
                  <p className="text-white text-base font-semibold mb-2 px-2 text-center">{item.title || item.category}</p>
                  <span className="text-[#D4AF37] text-xs">👈 Click to enlarge</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Lightbox */}
        {lightboxItem && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
            onClick={() => setLightboxItem(null)}
          >
            <div
              className="bg-white rounded-xl shadow-2xl p-4 max-w-2xl w-full relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-2 right-2 text-2xl text-gray-400 hover:text-[#D4AF37] font-bold"
                onClick={() => setLightboxItem(null)}
              >
                &times;
              </button>
              <img
                src={resolvedSrc(lightboxItem)}
                alt={lightboxItem.title || lightboxItem.category}
                className="w-full h-[400px] object-cover rounded-lg mb-4"
              />
              <div className="text-[#2F2F2F] text-lg font-semibold mb-2">
                {lightboxItem.title || lightboxItem.category}
              </div>
              {lightboxItem.description && (
                <div className="text-gray-500 text-sm">{lightboxItem.description}</div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PublicGallery;
