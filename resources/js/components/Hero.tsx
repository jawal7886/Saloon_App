import React, { useEffect, useState } from 'react';
import { api } from '../api/client';
// @ts-ignore
import lottieData from './assets/CikZiGtadj.json';
import Lottie from 'lottie-react';

const heroImage = '/assets/4.jpg';

interface SalonHeroProps {
    salon?: {
        name?: string;
        tagLine?: string;
        phone1?: string;
        logo?: string;
        background_image?: string;
    };
    onBookingClick?: () => void;
}

const Hero = ({ salon, onBookingClick }: SalonHeroProps) => {
    const [backgroundError, setBackgroundError] = useState(false);
    const [cardImageError, setCardImageError] = useState(false);
    const [logoError, setLogoError] = useState(false);
    const [fetchedSalon, setFetchedSalon] = useState(null as null | {
        name?: string;
        tagLine?: string;
        phone1?: string;
        logo?: string;
        background_image?: string;
    });
    const salonData = salon || fetchedSalon || undefined;

    useEffect(() => {
        if (salon) return; // parent provides data
        // 1) Try fast local cache to avoid perceived delay
        try {
            const cached = localStorage.getItem('salon_cache');
            if (cached) {
                const s = JSON.parse(cached);
                setFetchedSalon({
                    name: s.name,
                    tagLine: s.tag_line || s.tagLine,
                    phone1: s.phone1,
                    logo: s.logo,
                    background_image: s.background_image,
                });
            }
        } catch (_) {}

        // 2) Fetch fresh data with a short timeout; update cache
        const fetchSalon = async () => {
            const controller = new AbortController();
            const id = setTimeout(() => controller.abort(), 3000);
            try {
                const res = await api.get('/salons', { signal: controller.signal as any });
                const data = res.data;
                if (Array.isArray(data) && data.length > 0) {
                    const s = data[0];
                    const mapped = {
                        name: s.name,
                        tagLine: s.tag_line,
                        phone1: s.phone1,
                        logo: s.logo,
                        background_image: s.background_image,
                    };
                    setFetchedSalon(mapped);
                    try { localStorage.setItem('salon_cache', JSON.stringify(s)); } catch (_) {}
                }
            } catch (_) {
                // ignore, keep cached/defaults
            } finally {
                clearTimeout(id);
            }
        };
        fetchSalon();
    }, [salon]);

    const resolveImageSrc = (image?: string | null): string => {
        if (!image) return '';
        if (image.startsWith('data:image')) return image;
        if (image.startsWith('http')) return image;
        if (image.startsWith('/')) return `${window.location.origin}${image}`;
        return `${window.location.origin}/${image.replace(/^\/+/, '')}`;
    };

    useEffect(() => {
        setLogoError(false);
    }, [salonData?.logo]);

    useEffect(() => {
        setBackgroundError(false);
        setCardImageError(false);
    }, [salonData?.background_image]);

    const backgroundSrc = !backgroundError && salonData?.background_image
        ? resolveImageSrc(salonData.background_image)
        : heroImage;

    const heroCardSrc = !cardImageError && salonData?.background_image
        ? resolveImageSrc(salonData.background_image)
        : (!logoError && salonData?.logo ? resolveImageSrc(salonData.logo) : '/assets/3.png');

    const handleLogoError = () => setLogoError(true);

    return (
        <section id="home" className="relative w-full min-h-[800px] md:min-h-[950px] flex items-center justify-center overflow-hidden px-0 md:px-0 py-20 md:py-0 pb-32 bg-gradient-to-br from-[#2F2F2F] via-[#1a1a1a] to-[#2F2F2F]">
            {/* Enhanced background with multiple layers */}
            <div className="absolute inset-0 z-0">
                <img 
                    src={backgroundSrc}
                    alt="Barbershop Hero Background" 
                    className="w-full h-full object-cover object-center opacity-50 blur-[2px] scale-105" 
                    onError={() => setBackgroundError(true)}
                />
                <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/60 backdrop-blur-[1px]"></div>
                {/* Decorative overlay pattern */}
                <div className="absolute inset-0 opacity-30" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                }}></div>
            </div>
            <div className="max-w-7xl w-full mx-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 relative z-10 px-4 md:px-8">
                {/* Left: Content (60% width) */}
                <div className="w-full lg:w-[60%] flex flex-col items-start gap-8 lg:gap-10">
                    {/* Enhanced heading with better typography */}
                    <div className="space-y-4">
                        {salonData?.logo && !logoError && (
                            <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-[#D4AF37]/40 shadow-lg">
                                <img
                                    src={resolveImageSrc(salonData.logo)}
                                    alt={`${salonData.name || 'Salon'} logo`}
                                    className="w-10 h-10 rounded-full object-cover border border-[#D4AF37]/60"
                                    onError={handleLogoError}
                                />
                                <div className="flex flex-col">
                                    <span className="text-sm font-semibold text-[#FAFAFA] tracking-wide uppercase">
                                        {salonData.name || 'Our Studio'}
                                    </span>
                                    {salonData.tagLine && (
                                        <span className="text-xs text-[#D4AF37]/80 truncate max-w-[180px]">
                                            {salonData.tagLine}
                                        </span>
                                    )}
                                </div>
                            </div>
                        )}
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#D4AF37]/10 backdrop-blur-sm rounded-full border border-[#D4AF37]/30">
                            <svg className="w-5 h-5 text-[#D4AF37]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                            </svg>
                            <span className="text-[#D4AF37] font-semibold text-sm">Premium Grooming Services</span>
                        </div>
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold font-serif text-[#FAFAFA] leading-tight">
                            {salonData?.name ? (
                                <>
                                    <span className="block bg-gradient-to-r from-[#FAFAFA] via-[#F3E9D2] to-[#D4AF37] bg-clip-text text-transparent">
                                        {salonData.name}
                                    </span>
                                    <span className="block text-2xl md:text-3xl lg:text-4xl font-normal text-[#D4AF37] mt-2">
                                        {salonData.tagLine}
                                    </span>
                                </>
                            ) : (
                                <>
                                    <span className="block bg-gradient-to-r from-[#FAFAFA] via-[#F3E9D2] to-[#D4AF37] bg-clip-text text-transparent">
                                        Gentleman's Grooming
                                    </span>
                                    <span className="block text-2xl md:text-3xl lg:text-4xl font-normal text-[#D4AF37] mt-2">
                                        Since 1999
                                    </span>
                                </>
                            )}
                        </h1>
                    </div>
                    
                    <p className="text-xl md:text-2xl lg:text-3xl font-medium text-[#F3E9D2]/90 leading-relaxed max-w-2xl">
                        {salonData?.tagLine || 'Walk-ins Welcome • Same Day Service • Master Barbers'}
                    </p>
                    
                    {/* Enhanced feature highlights */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-2xl">
                        <div className="flex items-center gap-3 p-3 bg-[#D4AF37]/10 backdrop-blur-sm rounded-xl border border-[#D4AF37]/20">
                            <svg className="w-6 h-6 text-[#D4AF37] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-[#FAFAFA] font-medium text-sm">Same Day Service</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-[#D4AF37]/10 backdrop-blur-sm rounded-xl border border-[#D4AF37]/20">
                            <svg className="w-6 h-6 text-[#D4AF37] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 12.414a4 4 0 10-5.657 5.657l4.243 4.243a8 8 0 1011.314-11.314l-4.243 4.243z" />
                            </svg>
                            <span className="text-[#FAFAFA] font-medium text-sm">Prime Location</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-[#D4AF37]/10 backdrop-blur-sm rounded-xl border border-[#D4AF37]/20">
                            <svg className="w-6 h-6 text-[#D4AF37] flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="text-[#FAFAFA] font-medium text-sm">Licensed Barbers</span>
                        </div>
                    </div>
                    
                    {/* Enhanced action buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 w-full">
                        <button 
                            onClick={onBookingClick}
                            className="group bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#2F2F2F] font-bold px-8 lg:px-12 py-4 lg:py-5 rounded-2xl shadow-2xl text-lg lg:text-xl hover:from-[#B8860B] hover:to-[#A0851A] transition-all duration-300 flex items-center justify-center gap-3 hover:scale-105 hover:shadow-3xl"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            BOOK YOUR APPOINTMENT
                        </button>
                        <a href={`tel:${salonData?.phone1 || '5551234567'}`} className="group bg-[#FAFAFA]/90 backdrop-blur-sm text-[#2F2F2F] border-2 border-[#D4AF37] px-8 lg:px-12 py-4 lg:py-5 rounded-2xl font-bold text-lg lg:text-xl hover:bg-[#D4AF37] hover:text-[#8B4513] transition-all duration-300 flex items-center justify-center gap-3 hover:scale-105 shadow-xl hover:shadow-2xl">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            Call Now: {salonData?.phone1 ? salonData.phone1 : '(555) 123-4567'}
                        </a>
                    </div>
                </div>
                {/* Right: Enhanced Image (40% width) */}
                <div className="w-full lg:w-[40%] flex items-center justify-center lg:justify-end mt-8 lg:mt-0 relative z-10">
                    <div className="relative group">
                        {/* Main image with enhanced styling */}
                        <div className="relative overflow-hidden rounded-3xl shadow-2xl group-hover:shadow-3xl transition-all duration-500">
                            <img 
                                src={heroCardSrc}
                                alt="Barbershop Hero" 
                                className="object-cover w-full h-[400px] lg:h-[500px] xl:h-[600px] transition-transform duration-500 group-hover:scale-105"
                                onError={() => setCardImageError(true)}
                            />
                            {/* Overlay gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        </div>
                        
                        {/* Floating decorative elements */}
                        <div className="absolute -top-4 -right-4 w-8 h-8 bg-[#D4AF37] rounded-full opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-[#B8860B] rounded-full opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                        
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;