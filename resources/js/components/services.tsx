import React, { useState, useEffect } from 'react';
import { api } from '../api/client';

interface Service {
  id: string;
  name: string;
  description: string;
  image: string;
  price: number;
  duration: string;
  category: string;
  is_active?: boolean;
  isActive?: boolean;
}

interface ServicesProps {
  onRequireLogin: (action?: () => void) => void; // kept for compatibility, not used
  isLoggedIn: boolean; // kept for compatibility, not used
}

const Services = ({ onRequireLogin, isLoggedIn }: ServicesProps) => {
  const [services, setServices] = useState([] as Service[]);
  const [activeCard, setActiveCard] = useState(null as number | null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await api.get('/services');
        const body: any = res.data;
        const raw: any[] = Array.isArray(body) ? body : (Array.isArray(body?.data) ? body.data : []);
        const mapped: Service[] = raw.map((s: any) => ({
          id: String(s.id),
          name: s.name,
          description: s.description || '',
          image: s.image || '',
          price: parseFloat(s.price ?? '0'),
          duration: s.duration || '',
          category: s.category || '',
          is_active: s.is_active,
          isActive: s.isActive
        }));
        setServices(mapped);
      } catch (_) {
        setServices([]);
      }
    };
    load();
  }, []);

  // Hover-only interaction; no click action required

  return (
    <section id="services" className="bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600">
            Discover our premium grooming services designed to make you look and feel your absolute best.
          </p>
        </div>
        
        {services.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">No services available yet</h3>
            <p className="text-gray-500">We're working on adding amazing services for you</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200"
              >
                {/* Simple service card */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{service.name}</h3>
                    <span className="text-2xl font-bold text-[#D4AF37]">${service.price}</span>
                  </div>
                  
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>Duration: {service.duration}</span>
                    <span>Category: {service.category}</span>
                  </div>
                  
                  <div className="mt-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                      (service.is_active ?? service.isActive ?? true)
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {(service.is_active ?? service.isActive ?? true) ? 'Available' : 'Inactive'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;