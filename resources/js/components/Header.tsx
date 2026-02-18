import React, { useEffect, useState } from 'react';
import { api } from '../api/client';

const iconClass = "w-4 h-4 inline-block align-text-bottom mr-1 text-[#D4AF37]";

interface SalonHeaderProps {
    salon?: {
        name?: string;
        logo?: string;
    };
    onLoginClick?: () => void;
    onSignupClick?: () => void;
    onBookingClick?: () => void;
    onAdminClick?: () => void;
}

const Header = ({ salon, onLoginClick, onSignupClick, onBookingClick, onAdminClick }: SalonHeaderProps) => {
    const [mobileNavOpen, setMobileNavOpen] = useState(false);
    const [active, setActive] = useState<string>('home');
    const [logoError, setLogoError] = useState(false);
    const [fetchedSalon, setFetchedSalon] = useState<{ name?: string; logo?: string; phone1?: string } | null>(null);
    const salonData = salon || fetchedSalon || undefined;
    
    useEffect(() => {
        document.documentElement.style.scrollBehavior = 'smooth';
        return () => {
            document.documentElement.style.scrollBehavior = '';
        };
    }, []);

    useEffect(() => {
        if (salon) return;
        const load = async () => {
            try {
                const res = await api.get('/salons');
                const data = res.data;
                if (Array.isArray(data) && data.length > 0) {
                    setFetchedSalon({ name: data[0].name, logo: data[0].logo, phone1: data[0].phone1 });
                } else if (data && Array.isArray(data.data) && data.data.length > 0) {
                    const s = data.data[0];
                    setFetchedSalon({ name: s.name, logo: s.logo, phone1: s.phone1 });
                }
            } catch (_) {
                // ignore
            }
        };
        load();
    }, [salon]);

    // Reset logo error when logo source changes
    useEffect(() => {
        setLogoError(false);
    }, [salonData?.logo]);

    const resolveImageSrc = (image?: string | null): string => {
        if (!image) return '';
        if (image.startsWith('data:image')) return image;
        if (image.startsWith('http')) return image;
        if (image.startsWith('/')) return `${window.location.origin}${image}`;
        // relative path like storage/logos/.. or serve-image.php without leading slash
        return `${window.location.origin}/${image.replace(/^\/+/, '')}`;
    };

    const handleLogoError = () => {
        setLogoError(true);
    };

    return (
        <header className="bg-gradient-to-r from-[#8B4513] via-[#A0522D] to-[#8B4513] shadow-2xl rounded-b-2xl sticky top-0 z-50 border-b-2 border-[#D4AF37] w-full overflow-x-hidden backdrop-blur-sm">
            <div className="w-full mx-auto flex flex-wrap items-center justify-between py-3 px-2 sm:px-4 md:px-6 lg:px-8 xl:px-12 overflow-x-hidden">
                {/* Logo/Name */}
                <a href="/" className="group text-lg sm:text-xl md:text-2xl font-extrabold tracking-tight flex items-center gap-2 sm:gap-3 text-[#FAFAFA] hover:text-[#D4AF37] transition-all duration-300 whitespace-nowrap min-w-0 flex-shrink-0 hover:scale-105">
                    {salonData?.logo && !logoError ? (
                        <div className="relative">
                            <img 
                                src={resolveImageSrc(salonData.logo)} 
                                alt="Salon Logo" 
                                width={40}
                                height={40}
                                className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full object-cover ring-2 ring-[#D4AF37]/30 group-hover:ring-[#D4AF37] transition-all duration-300 shadow-lg group-hover:shadow-xl"
                                onError={handleLogoError}
                            />
                            <div className="absolute -inset-1 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10"></div>
                        </div>
                    ) : (
                        <div className="relative">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8860B] flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 ring-2 ring-[#D4AF37]/30 group-hover:ring-[#D4AF37]">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7">
                                    {/* Professional salon scissors icon */}
                                    <g transform="translate(2, 2)">
                                        {/* Left scissor blade */}
                                        <path d="M3 1 L8 6 L6 8 L1 3 Z" fill="white" stroke="white" strokeWidth="0.3"/>
                                        {/* Right scissor blade */}
                                        <path d="M8 1 L3 6 L5 8 L10 3 Z" fill="white" stroke="white" strokeWidth="0.3"/>
                                        {/* Scissor handle left */}
                                        <ellipse cx="2" cy="2" rx="1.5" ry="4" fill="white"/>
                                        {/* Scissor handle right */}
                                        <ellipse cx="8" cy="2" rx="1.5" ry="4" fill="white"/>
                                        {/* Scissor pivot */}
                                        <circle cx="5" cy="5" r="1" fill="#8B4513"/>
                                    </g>
                                </svg>
                            </div>
                            <div className="absolute -inset-1 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10"></div>
                        </div>
                    )}
                    <div className="flex flex-col">
                        <span className="font-bold text-[#FAFAFA] group-hover:text-[#D4AF37] transition-colors duration-300 truncate max-w-[120px] sm:max-w-[200px] md:max-w-none">
                            {salonData?.name || 'Barbershop'}
                        </span>
                        <span className="text-xs text-[#D4AF37]/80 font-medium hidden sm:block">
                            Professional Grooming
                        </span>
                    </div>
                </a>
                {/* Desktop Navigation */}
                <nav className="hidden lg:flex gap-1 xl:gap-2 font-medium items-center whitespace-nowrap">
                    <a href="#home" onClick={() => setActive('home')} className={`${active==='home' ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#8B4513] font-bold shadow-lg' : 'text-[#FAFAFA] hover:text-[#D4AF37]'} px-4 xl:px-5 py-2 rounded-xl transition-all duration-300 hover:bg-[#654321]/50 hover:text-[#D4AF37] text-sm xl:text-base hover:scale-105 hover:shadow-md`}>Home</a>
                    <a href="#services" onClick={() => setActive('services')} className={`${active==='services' ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#8B4513] font-bold shadow-lg' : 'text-[#FAFAFA] hover:text-[#D4AF37]'} px-4 xl:px-5 py-2 rounded-xl transition-all duration-300 hover:bg-[#654321]/50 hover:text-[#D4AF37] text-sm xl:text-base hover:scale-105 hover:shadow-md`}>Services</a>
                    <a href="#pricing" onClick={() => setActive('pricing')} className={`${active==='pricing' ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#8B4513] font-bold shadow-lg' : 'text-[#FAFAFA] hover:text-[#D4AF37]'} px-4 xl:px-5 py-2 rounded-xl transition-all duration-300 hover:bg-[#654321]/50 hover:text-[#D4AF37] text-sm xl:text-base hover:scale-105 hover:shadow-md`}>Pricing</a>
                    <a href="#gallery" onClick={() => setActive('gallery')} className={`${active==='gallery' ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#8B4513] font-bold shadow-lg' : 'text-[#FAFAFA] hover:text-[#D4AF37]'} px-4 xl:px-5 py-2 rounded-xl transition-all duration-300 hover:bg-[#654321]/50 hover:text-[#D4AF37] text-sm xl:text-base hover:scale-105 hover:shadow-md`}>Gallery</a>
                    <a href="#aboutus" onClick={() => setActive('aboutus')} className={`${active==='aboutus' ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#8B4513] font-bold shadow-lg' : 'text-[#FAFAFA] hover:text-[#D4AF37]'} px-4 xl:px-5 py-2 rounded-xl transition-all duration-300 hover:bg-[#654321]/50 hover:text-[#D4AF37] text-sm xl:text-base hover:scale-105 hover:shadow-md`}>About Us</a>
                    <a href="#contact" onClick={() => setActive('contact')} className={`${active==='contact' ? 'bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#8B4513] font-bold shadow-lg' : 'text-[#FAFAFA] hover:text-[#D4AF37]'} px-4 xl:px-5 py-2 rounded-xl transition-all duration-300 hover:bg-[#654321]/50 hover:text-[#D4AF37] text-sm xl:text-base hover:scale-105 hover:shadow-md`}>Contact</a>
                </nav>
                {/* Right Side: Book Appointment (desktop only) & Hamburger */}
                <div className="flex items-center gap-1 sm:gap-2 ml-auto">
                    {/* Book Appointment only on desktop */}
                    <button 
                        onClick={onBookingClick}
                        className="hidden lg:flex bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#2F2F2F] px-4 xl:px-6 py-2 xl:py-3 rounded-full shadow-xl hover:shadow-2xl font-bold transition-all duration-300 border-2 border-[#D4AF37] focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/30 items-center whitespace-nowrap text-xs xl:text-sm hover:scale-105 hover:from-[#B8860B] hover:to-[#A0851A]"
                    >
                        <svg className="w-4 h-4 xl:w-5 xl:h-5 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="hidden xl:inline">BOOK APPOINTMENT</span>
                        <span className="xl:hidden">BOOK</span>
                    </button>
                    {/* Hamburger Button for Mobile */}
                    <button
                        className="lg:hidden flex flex-col justify-center items-center w-10 h-10 sm:w-12 sm:h-12 rounded-xl focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/30 border-2 border-[#D4AF37] bg-gradient-to-br from-[#D4AF37]/20 to-[#B8860B]/20 text-[#D4AF37] hover:bg-gradient-to-br hover:from-[#D4AF37]/30 hover:to-[#B8860B]/30 transition-all duration-300 hover:scale-105"
                        aria-label="Toggle navigation"
                        onClick={() => setMobileNavOpen((open) => !open)}
                    >
                        <span className={`block w-6 h-0.5 sm:w-7 sm:h-0.5 bg-[#D4AF37] mb-1.5 transition-all duration-300 ${mobileNavOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                        <span className={`block w-6 h-0.5 sm:w-7 sm:h-0.5 bg-[#D4AF37] mb-1.5 transition-all duration-300 ${mobileNavOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`block w-6 h-0.5 sm:w-7 sm:h-0.5 bg-[#D4AF37] transition-all duration-300 ${mobileNavOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                    </button>
                </div>
                {/* Divider */}
                <div className="hidden xl:block h-8 border-l border-[#D4AF37] mx-2 xl:mx-4"></div>
                {/* Actions & Quick Info (hidden on mobile) */}
                <div className="hidden lg:flex items-center gap-2 xl:gap-3 whitespace-nowrap">
                    {/* Phone */}
                    <a href={`tel:${salonData?.phone1 || '+1234567890'}`} className="items-center text-xs xl:text-sm text-[#F5F5DC] hover:text-[#D4AF37] transition-colors px-1 xl:px-2 whitespace-nowrap">
                        <svg className="w-3 h-3 xl:w-4 xl:h-4 inline-block align-text-bottom mr-1 text-[#D4AF37]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2.28a2 2 0 011.94 1.515l.3 1.2a2 2 0 01-.45 1.95l-.7.7a16.001 16.001 0 006.36 6.36l.7-.7a2 2 0 011.95-.45l1.2.3A2 2 0 0121 16.72V19a2 2 0 01-2 2h-1C9.163 21 3 14.837 3 7V5z" /></svg>
                        <span className="hidden xl:inline">{salonData?.phone1 ? salonData.phone1 : '(123) 456-7890'}</span>
                        <span className="xl:hidden">Call</span>
                    </a>
                    {/* Login/Signup - fix alignment */}
                    <div className="flex flex-row items-center gap-x-1 xl:gap-x-2 whitespace-nowrap">
                        <button onClick={onLoginClick} className="text-[#FAFAFA] hover:text-[#D4AF37] font-semibold transition-colors px-1 xl:px-2 py-1 flex items-center text-xs xl:text-sm">Login</button>
                        <button onClick={onSignupClick} className="text-[#FAFAFA] hover:text-[#D4AF37] font-semibold transition-colors px-1 xl:px-2 py-1 flex items-center text-xs xl:text-sm">Sign Up</button>
                        <button onClick={onAdminClick} className="bg-[#D4AF37]/20 text-[#D4AF37] hover:bg-[#D4AF37]/30 font-semibold transition-colors px-2 xl:px-3 py-1 rounded border border-[#D4AF37]/50 flex items-center text-xs xl:text-sm">
                            <svg className="w-3 h-3 xl:w-4 xl:h-4 mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            <span className="hidden xl:inline">Admin</span>
                            <span className="xl:hidden">Admin</span>
                        </button>
                    </div>
                    {/* Quick Info */}
                    <div className="hidden 2xl:flex flex-col items-end ml-2 text-xs text-[#F5F5DC] gap-0.5 min-w-[120px] whitespace-nowrap">
                        <span className="flex items-center whitespace-nowrap">
                            <svg className="w-3 h-3 inline-block align-text-bottom mr-1 text-[#D4AF37]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" /></svg>
                            <span className="text-[#F5F5DC]">Mon-Sat: 9am - 7pm</span>
                        </span>
                        <span className="flex items-center whitespace-nowrap">
                            <svg className="w-3 h-3 inline-block align-text-bottom mr-1 text-[#D4AF37]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 12.414a4 4 0 10-5.657 5.657l4.243 4.243a8 8 0 1011.314-11.314l-4.243 4.243z" /></svg>
                            <span className="text-[#F5F5DC]">Downtown City</span>
                        </span>
                    </div>
                </div>
            </div>
            {/* Mobile nav (dropdown style) */}
            {mobileNavOpen && (
                <nav className="lg:hidden flex flex-col gap-3 px-4 sm:px-6 pb-4 bg-gradient-to-b from-[#8B4513] to-[#654321] rounded-b-2xl shadow-2xl animate-fade-in-down border-t border-[#D4AF37]/30">
                    <div className="flex flex-col gap-2 pt-3">
                        <a href="#home" className="bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#8B4513] font-bold px-4 py-3 rounded-xl shadow-lg transition-all duration-300 hover:from-[#B8860B] hover:to-[#A0851A] hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#D4AF37]/30 text-base flex items-center gap-3">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            Home
                        </a>
                        <a href="#services" className="text-[#FAFAFA] hover:bg-[#654321]/50 hover:text-[#D4AF37] px-4 py-3 rounded-xl transition-all duration-300 text-base flex items-center gap-3 hover:scale-105">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                            </svg>
                            Services
                        </a>
                        <a href="#pricing" className="text-[#FAFAFA] hover:bg-[#654321]/50 hover:text-[#D4AF37] px-4 py-3 rounded-xl transition-all duration-300 text-base flex items-center gap-3 hover:scale-105">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                            </svg>
                            Pricing
                        </a>
                        <a href="#gallery" className="text-[#FAFAFA] hover:bg-[#654321]/50 hover:text-[#D4AF37] px-4 py-3 rounded-xl transition-all duration-300 text-base flex items-center gap-3 hover:scale-105">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            Gallery
                        </a>
                        <a href="#aboutus" className="text-[#FAFAFA] hover:bg-[#654321]/50 hover:text-[#D4AF37] px-4 py-3 rounded-xl transition-all duration-300 text-base flex items-center gap-3 hover:scale-105">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            About Us
                        </a>
                        <a href="#contact" className="text-[#FAFAFA] hover:bg-[#654321]/50 hover:text-[#D4AF37] px-4 py-3 rounded-xl transition-all duration-300 text-base flex items-center gap-3 hover:scale-105">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            Contact
                        </a>
                        <button 
                            onClick={onBookingClick}
                            className="bg-gradient-to-r from-[#D4AF37] to-[#B8860B] text-[#2F2F2F] px-4 py-3 rounded-xl shadow-xl hover:shadow-2xl font-bold transition-all duration-300 border-2 border-[#D4AF37] flex items-center justify-center gap-3 whitespace-nowrap mt-2 text-base hover:scale-105 hover:from-[#B8860B] hover:to-[#A0851A]"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            Book Appointment
                        </button>
                    </div>
                    <div className="flex flex-row items-center gap-x-2 justify-center mt-1 whitespace-nowrap">
                        <button onClick={onLoginClick} className="text-[#FAFAFA] hover:text-[#D4AF37] font-semibold transition-colors px-2 py-1 flex items-center text-sm sm:text-base">Login</button>
                        <button onClick={onSignupClick} className="text-[#FAFAFA] hover:text-[#D4AF37] font-semibold transition-colors px-2 py-1 flex items-center text-sm sm:text-base">Sign Up</button>
                        <button onClick={onAdminClick} className="bg-[#D4AF37]/20 text-[#D4AF37] hover:bg-[#D4AF37]/30 font-semibold transition-colors px-2 py-1 rounded border border-[#D4AF37]/50 flex items-center text-sm">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            Admin
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-2 sm:gap-3 justify-center text-xs text-[#F5F5DC] mt-1 pb-2">
                        <span className="flex items-center">
                            <svg className="w-3 h-3 inline-block align-text-bottom mr-1 text-[#D4AF37]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3" /></svg>
                            <span className="text-[#F5F5DC]">Mon-Sat: 9am - 7pm</span>
                        </span>
                        <span className="flex items-center">
                            <svg className="w-3 h-3 inline-block align-text-bottom mr-1 text-[#D4AF37]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 12.414a4 4 0 10-5.657 5.657l4.243 4.243a8 8 0 1011.314-11.314l-4.243 4.243z" /></svg>
                            <span className="text-[#F5F5DC]">Downtown City</span>
                        </span>
                    </div>
                </nav>
            )}
        </header>
    );
};

export default Header;