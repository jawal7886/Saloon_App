import React from 'react';

const iconClass = "w-5 h-5 inline-block align-text-bottom mx-1 text-[#D4AF37]";

interface FooterProps {
    onAdminClick?: () => void;
}

const Footer = ({ onAdminClick }: FooterProps) => {
    return (
        <footer className="bg-gradient-to-br from-[#8B4513] via-[#A0522D] to-[#654321] border-t-4 border-[#D4AF37] shadow-[0_-12px_40px_0_rgba(212,175,55,0.2)] mt-auto text-[#FAFAFA] relative overflow-hidden">
            {/* Enhanced decorative background pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] rounded-full blur-3xl transform -translate-x-20 -translate-y-20 animate-pulse"></div>
                <div className="absolute bottom-0 right-0 w-48 h-48 bg-gradient-to-r from-[#B8860B] to-[#A0851A] rounded-full blur-3xl transform translate-x-24 translate-y-24 animate-pulse" style={{animationDelay: '1s'}}></div>
                <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] rounded-full blur-2xl opacity-40 animate-pulse" style={{animationDelay: '2s'}}></div>
                <div className="absolute top-1/4 right-1/4 w-24 h-24 bg-gradient-to-r from-[#A0851A] to-[#D4AF37] rounded-full blur-2xl opacity-30 animate-pulse" style={{animationDelay: '0.5s'}}></div>
            </div>
            
            {/* Subtle pattern overlay */}
            <div className="absolute inset-0 opacity-30" style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4AF37' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
            }}></div>
            
            <div className="relative z-10 max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
                    {/* Enhanced Contact Info */}
                    <div className="space-y-4">
                        <h3 className="font-bold text-xl mb-4 flex items-center gap-3 text-[#D4AF37] border-b-2 border-[#D4AF37]/40 pb-2">
                            <div className="w-8 h-8 bg-[#D4AF37]/20 rounded-lg flex items-center justify-center">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 12.414a4 4 0 10-5.657 5.657l4.243 4.243a8 8 0 1011.314-11.314l-4.243 4.243z" />
                                </svg>
                            </div>
                            Visit Us
                        </h3>
                        <div className="space-y-3">
                            <div className="flex items-start group hover:text-[#D4AF37] transition-all duration-300 cursor-pointer p-3 rounded-lg hover:bg-[#D4AF37]/10">
                                <svg className="w-5 h-5 mr-3 text-[#D4AF37] group-hover:scale-110 transition-transform mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 12.414a4 4 0 10-5.657 5.657l4.243 4.243a8 8 0 1011.314-11.314l-4.243 4.243z" />
                                </svg> 
                                <div>
                                    <span className="text-sm leading-relaxed block">123 Main St, Downtown City</span>
                                    <span className="text-xs text-[#D4AF37]/70">Prime location in the heart of downtown</span>
                                </div>
                            </div>
                            <div className="flex items-center group p-3 rounded-lg hover:bg-[#D4AF37]/10 transition-all duration-300">
                                <svg className="w-5 h-5 mr-3 text-[#D4AF37] group-hover:scale-110 transition-transform flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h2.28a2 2 0 011.94 1.515l.3 1.2a2 2 0 01-.45 1.95l-.7.7a16.001 16.001 0 006.36 6.36l.7-.7a2 2 0 011.95-.45l1.2.3A2 2 0 0121 16.72V19a2 2 0 01-2 2h-1C9.163 21 3 14.837 3 7V5z" />
                                </svg> 
                                <div>
                                    <a href="tel:+1234567890" className="text-sm hover:text-[#D4AF37] transition-all duration-300 hover:underline font-medium block">(123) 456-7890</a>
                                    <span className="text-xs text-[#D4AF37]/70">Call for appointments</span>
                                </div>
                            </div>
                            <div className="flex items-center group p-3 rounded-lg hover:bg-[#D4AF37]/10 transition-all duration-300">
                                <svg className="w-5 h-5 mr-3 text-[#D4AF37] group-hover:scale-110 transition-transform flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                                </svg> 
                                <div>
                                    <a href="mailto:info@barbershop.com" className="text-sm hover:text-[#D4AF37] transition-all duration-300 hover:underline font-medium block">info@barbershop.com</a>
                                    <span className="text-xs text-[#D4AF37]/70">Email us anytime</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Enhanced Business Hours */}
                    <div className="space-y-4">
                        <h3 className="font-bold text-xl mb-4 flex items-center gap-3 text-[#D4AF37] border-b-2 border-[#D4AF37]/40 pb-2">
                            <div className="w-8 h-8 bg-[#D4AF37]/20 rounded-lg flex items-center justify-center">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <circle cx="12" cy="12" r="10"/>
                                    <polyline points="12,6 12,12 16,14"/>
                                </svg>
                            </div>
                            Business Hours
                        </h3>
                        <div className="bg-gradient-to-br from-[#654321]/60 to-[#8B4513]/40 rounded-xl p-4 backdrop-blur-sm border border-[#D4AF37]/30 shadow-lg">
                            <div className="space-y-3">
                                <div className="flex justify-between items-center py-2 px-3 bg-[#D4AF37]/10 rounded-lg">
                                    <span className="font-semibold text-[#FAFAFA]">Mon-Fri</span>
                                    <span className="text-[#D4AF37] font-bold">9:00am - 7:00pm</span>
                                </div>
                                <div className="flex justify-between items-center py-2 px-3 bg-[#D4AF37]/20 rounded-lg border border-[#D4AF37]/30">
                                    <span className="font-semibold text-[#D4AF37]">Saturday</span>
                                    <span className="text-[#D4AF37] font-bold">9:00am - 5:00pm</span>
                                </div>
                                <div className="flex justify-between items-center py-2 px-3 bg-gray-600/30 rounded-lg">
                                    <span className="font-medium text-[#FAFAFA]/60">Sunday</span>
                                    <span className="text-[#FAFAFA]/60">Closed</span>
                                </div>
                            </div>
                            <div className="mt-2 text-xs text-[#D4AF37] bg-[#D4AF37]/10 rounded px-2 py-0.5 text-center font-semibold animate-pulse flex items-center justify-center gap-1">
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                                Walk-ins welcome!
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                    {/* Services Menu */}
                    <div className="space-y-2">
                        <h3 className="font-bold text-lg mb-2 flex items-center gap-2 text-[#D4AF37] border-b border-[#D4AF37]/30 pb-1">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg> 
                            Services
                        </h3>
                        <ul className="space-y-1">
                            {[
                                'Classic Haircut',
                                'Hot Shave',
                                'Beard Trim & Styling',
                                'Hair Washing',
                                'Grooming Packages',
                                'View All Services'
                            ].map((service, index) => (
                                <li key={index} className="group">
                                    <a href="#" className="flex items-center text-sm hover:text-[#D4AF37] transition-all duration-300 hover:translate-x-2 hover:font-medium">
                                        <span className="w-2 h-2 bg-[#D4AF37] rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                                        {service}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    {/* Quick Links & Social */}
                    <div className="space-y-2">
                        <h3 className="font-bold text-lg mb-2 flex items-center gap-2 text-[#D4AF37] border-b border-[#D4AF37]/30 pb-1">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                            </svg> 
                            Quick Links
                        </h3>
                        <ul className="space-y-1 mb-2">
                            {[
                                'Online Booking',
                                'Pricing',
                                'Gallery',
                                'About Us',
                                'Gift Cards',
                                'Customer Reviews'
                            ].map((link, index) => (
                                <li key={index} className="group">
                                    <a href="#" className="flex items-center text-sm hover:text-[#D4AF37] transition-all duration-300 hover:translate-x-2 hover:font-medium">
                                        <span className="w-2 h-2 bg-[#D4AF37] rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                                        {link}
                                    </a>
                                </li>
                            ))}
                            <li className="group">
                                <button 
                                    onClick={() => { if (onAdminClick) onAdminClick(); window.location.href = '/admin'; }}
                                    className="flex items-center text-sm hover:text-[#D4AF37] transition-all duration-300 hover:translate-x-2 hover:font-medium w-full text-left bg-[#D4AF37]/10 px-2 py-1 "
                                >
                                    <svg className="w-4 h-4 mr-3 text-[#D4AF37] group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    Admin Dashboard
                                </button>
                            </li>
                        </ul>
                        {/* Social Media */}
                        <div className="space-y-2">
                            <h4 className="text-sm font-semibold text-[#D4AF37]">Follow Us</h4>
                            <div className="flex gap-2">
                                {[
                                    { icon: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z", label: "Facebook" },
                                    { icon: "M2 2h20v20H2z M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z M17.5 6.5h0", label: "Instagram" },
                                    { icon: "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z", label: "Reviews" }
                                ].map((social, index) => (
                                    <a key={index} href="#" aria-label={social.label} className="group p-2 bg-[#654321]/50 rounded-lg hover:bg-[#D4AF37]/20 transition-all duration-300 hover:scale-110 hover:rotate-3">
                                        <svg className="w-5 h-5 text-[#FAFAFA] group-hover:text-[#D4AF37] transition-colors" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d={social.icon} />
                                        </svg>
                                    </a>
                                ))}
                            </div>
                        </div>
                        {/* Badges */}
                        <div className="space-y-2">
                            <div className="flex flex-wrap gap-1">
                                {['Licensed', '25+ Years', 'Premium Products'].map((badge, index) => (
                                    <span key={index} className="border-2 border-[#D4AF37] rounded-full px-2 py-0.5 text-xs text-[#D4AF37] font-semibold bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 transition-colors cursor-default">
                                        {badge}
                                    </span>
                                ))}
                            </div>
                            <div className="bg-[#654321]/50 rounded-lg p-2 border-l-4 border-[#D4AF37]">
                                <div className="text-xs text-[#FAFAFA]/90 italic flex items-center">
                                    <svg className="w-4 h-4 text-[#D4AF37] mr-2" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                    </svg>
                                    "Best barbershop in town! Always professional."
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Bottom Section */}
                <div className="border-t border-[#D4AF37]/40 mt-6 pt-3">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-2 text-xs text-[#FAFAFA]/80">
                        <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
                            <div className="flex items-center gap-2">
                                <span className="font-semibold text-[#D4AF37]">Accepted:</span>
                                <div className="flex gap-1">
                                    {['Visa', 'Mastercard', 'Cash'].map((payment, index) => (
                                        <span key={index} className="bg-[#D4AF37]/20 text-[#D4AF37] px-2 py-0.5 rounded text-xs font-medium">
                                            {payment}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <div className="hidden lg:block w-1 h-1 bg-[#D4AF37] rounded-full"></div>
                            <span className="text-[#D4AF37] font-medium">Same-day booking available</span>
                            <div className="hidden lg:block w-1 h-1 bg-[#D4AF37] rounded-full"></div>
                            <span className="text-[#D4AF37] font-medium">Professional Licensed Barbers</span>
                        </div>
                        <div className="text-center lg:text-right">
                            <div className="text-[#FAFAFA]/60">© {new Date().getFullYear()} Barbershop. All rights reserved.</div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;