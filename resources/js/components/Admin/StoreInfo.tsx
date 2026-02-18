import React, { useEffect, useRef, useState } from 'react';

interface StoreInfoProps {
    salonDetails: any;
    isLoading: boolean;
    handleInputChange: (field: string, value: string) => void;
    handleSubmit: (e: any) => void;
    getCsrfToken: () => string;
    onCreated?: (salon: any) => void;
}

const StoreInfo = ({ 
    salonDetails, 
    isLoading, 
    handleInputChange, 
    handleSubmit, 
    getCsrfToken,
    onCreated
}: StoreInfoProps) => {
    const [logoPreview, setLogoPreview] = useState('');
    const [uploading, setUploading] = useState(false);
    const [bgUploading, setBgUploading] = useState(false);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [creating, setCreating] = useState(false);
    const [countryCode1, setCountryCode1] = useState('+92');
    const [countryCode2, setCountryCode2] = useState('+92');
    const [showAddressPicker, setShowAddressPicker] = useState(false as boolean);
    const [addressQuery, setAddressQuery] = useState('');
    const [addressResults, setAddressResults] = useState([] as any[]);
    const [selectedAddress, setSelectedAddress] = useState('');
    const mapRef = useRef(null as any);
    const leafletReadyRef = useRef(false as boolean);
    const markerRef = useRef(null as any);
    const [createForm, setCreateForm] = useState({
        name: '',
        tag_line: '',
        address: '',
        phone1: '',
        phone2: '',
        email1: '',
        email2: '',
        description: '',
        logo: ''
    });

    // Client-side validators (mirror server regex rules)
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
    
    // Enhanced phone validation for different countries
    const getPhoneRegexForCode = (cc: string) => {
        if (cc === '+92') return /^\d{10}$/; // Pakistan: 10 digits without leading 0
        return /^\d{10,15}$/; // Generic international numbers
    };
    
    const getPhoneFormatHint = (cc: string) => {
        if (cc === '+92') return 'XXXXXXXXXX (10 digits, no leading 0)';
        return '10-15 digits';
    };
    
    const getMaxLenForCode = (cc: string) => (cc === '+92' ? 10 : 15);

    const [errors, setErrors] = useState({
        phone1: '',
        phone2: '',
        email1: '',
        email2: ''
    } as any);

    const handleLogoUpload = async (e: any) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!file.type.startsWith('image/')) {
            alert('Please select a valid image file');
            return;
        }
        if (file.size > 2 * 1024 * 1024) {
            alert('Image size should be less than 2MB');
            return;
        }

        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('logo', file);

            const resp = await fetch('/upload-logo', {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': getCsrfToken(),
                    'X-Requested-With': 'XMLHttpRequest',
                } as HeadersInit
            });

            if (!resp.ok) {
                const text = await resp.text();
                throw new Error(text || 'Upload failed');
            }
            const json = await resp.json();
            const url = (json?.absolute || json?.url) as string; // prefer absolute from backend
            if (!url) throw new Error('Invalid upload response');

            // Always show local preview immediately and keep it (do not rely on server availability for preview)
            try { setLogoPreview(URL.createObjectURL(file)); } catch (_) {}
            handleInputChange('logo', url);
        } catch (error: any) {
            console.error('Error uploading logo:', error);
            alert(error?.message || 'Failed to upload image. Please try again.');
        } finally {
            setUploading(false);
        }
    };

    const handleBackgroundUpload = async (e: any) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) { alert('Please select a valid image file'); return; }
        if (file.size > 2 * 1024 * 1024) { alert('Please select an image under 2MB'); return; }
        setBgUploading(true);
        try {
            const reader = new FileReader();
            reader.onload = () => {
                const base64 = reader.result as string; // data:image/...;base64,xxxx
                handleInputChange('background_image', base64);
                setBgUploading(false);
            };
            reader.onerror = () => {
                alert('Failed to read file');
                setBgUploading(false);
            };
            reader.readAsDataURL(file);
        } catch (error: any) {
            alert(error?.message || 'Failed to process image. Please try again.');
            setBgUploading(false);
        }
    };

    // Get the logo source (prefer preview, then stored value)
    const toAbsolute = (relativeOrAbsolute: string) => {
        try { return new URL(relativeOrAbsolute, window.location.href).toString(); } catch (_) { return relativeOrAbsolute; }
    };
    const remapStorageToMedia = (path: string) => {
        if (!path) return path;
        // Convert any /storage/logos/filename to /serve-image.php?filename=filename
        if (path.includes('/storage/logos/')) {
            const filename = path.split('/').pop();
            return `/serve-image.php?filename=${encodeURIComponent(filename)}`;
        }
        // Convert any /files/logos/filename to /serve-image.php?filename=filename  
        if (path.includes('/files/logos/')) {
            const filename = path.split('/').pop();
            return `/serve-image.php?filename=${encodeURIComponent(filename)}`;
        }
        return path; // already converted or other
    };
    const getLogoSrc = () => {
        if (logoPreview) return logoPreview;
        if (salonDetails.logo) {
            const converted = remapStorageToMedia(salonDetails.logo);
            console.log('Original logo:', salonDetails.logo);
            console.log('Converted logo:', converted);
            return toAbsolute(converted);
        }
        return null;
    };

    interface CountryOption { code: string; label: string; flagUrl?: string; cca2?: string }
    const [countryCodes, setCountryCodes] = useState([] as any[]);
    useEffect(() => { setCountryCodes([{ code: '+92', label: 'Pakistan (+92)', flagUrl: 'https://flagcdn.com/w20/pk.png', cca2: 'pk' }]); }, []);

    // Load all country calling codes with flags from a public API
    useEffect(() => {
        const fetchCountries = async () => {
            try {
                const resp = await fetch('https://restcountries.com/v3.1/all?fields=cca2,name,idd,flags');
                const json = await resp.json();
                if (Array.isArray(json)) {
                    const rows: CountryOption[] = [];
                    json.forEach((c: any) => {
                        const root = c?.idd?.root || '';
                        const suffixes: string[] = c?.idd?.suffixes || [];
                        const country = c?.name?.common || c?.cca2 || '';
                        const flagUrl: string | undefined = c?.flags?.png || c?.flags?.svg;
                        if (root && suffixes && suffixes.length) {
                            suffixes.forEach((suf) => rows.push({ code: `${root}${suf}`, label: `${country} (${root}${suf})`, flagUrl, cca2: (c?.cca2 || '').toLowerCase() }));
                        }
                    });
                    // Deduplicate by code
                    const seen = new Set<string>();
                    const unique = rows.filter(r => {
                        if (seen.has(r.code)) return false;
                        seen.add(r.code);
                        return true;
                    }).sort((a,b)=> a.label.localeCompare(b.label));
                    setCountryCodes(unique);
                }
            } catch (e) {
                // Fallback remains default list
            }
        };
        fetchCountries();
    }, []);

    const CountrySelect = ({ value, onChange }: { value: string; onChange: (code: string) => void }) => {
        const [open, setOpen] = useState(false);
        const selected = countryCodes.find(c => c.code === value) || countryCodes[0];
        return (
            <div className="relative">
                <button type="button" onClick={() => setOpen(!open)} className="h-[46px] px-2 border border-gray-300 rounded-lg bg-white flex items-center gap-2 min-w-[130px]">
                    {selected?.flagUrl && (<img src={selected.flagUrl} alt="flag" className="w-5 h-4 object-cover rounded-sm"/>) }
                    <span className="text-sm">{selected?.code}</span>
                    <svg className="w-4 h-4 ml-1 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
                </button>
                {open && (
                    <div className="absolute z-40 mt-1 w-64 max-h-64 overflow-auto bg-white border border-gray-200 rounded-lg shadow-lg">
                        {countryCodes.map(opt => (
                            <button key={opt.code} type="button" onClick={() => { onChange(opt.code); setOpen(false); }} className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-gray-50">
                                {opt.flagUrl && (<img src={opt.flagUrl} alt="flag" className="w-5 h-4 object-cover rounded-sm"/>)}
                                <span className="text-sm flex-1">{opt.label}</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>
        );
    };

    const combinePhone = (cc: string, local: string) => {
        const safeLocal = (local || '');
        return `${cc}${safeLocal}`;
    };

    const getLocalFromFull = (full: string, cc: string) => {
        if (!full) return '';
        if (full.startsWith(cc)) return full.slice(cc.length);
        return full.replace(/^\+\d+/, '');
    };

    const handlePhone1Change = (local: string) => {
        const trimmed = (local || '').slice(0, getMaxLenForCode(countryCode1));
        handleInputChange('phone1', combinePhone(countryCode1, trimmed));
        const regex = getPhoneRegexForCode(countryCode1);
        const formatHint = getPhoneFormatHint(countryCode1);
        setErrors((prev: any) => ({ 
            ...prev, 
            phone1: trimmed ? (regex.test(trimmed) ? '' : `Invalid phone format (${formatHint})`) : '' 
        }));
    };
    const handlePhone2Change = (local: string) => {
        const trimmed = (local || '').slice(0, getMaxLenForCode(countryCode2));
        handleInputChange('phone2', combinePhone(countryCode2, trimmed));
        const regex = getPhoneRegexForCode(countryCode2);
        const formatHint = getPhoneFormatHint(countryCode2);
        setErrors((prev: any) => ({ 
            ...prev, 
            phone2: trimmed ? (regex.test(trimmed) ? '' : `Invalid phone format (${formatHint})`) : '' 
        }));
    };

    const searchAddress = async () => {
        if (!addressQuery.trim()) { setAddressResults([]); return; }
        try {
            const resp = await fetch(`https://nominatim.openstreetmap.org/search?format=json&accept-language=en&q=${encodeURIComponent(addressQuery)}`);
            const data = await resp.json();
            setAddressResults(Array.isArray(data) ? data.slice(0, 10) : []);
        } catch (e) {
            setAddressResults([]);
        }
    };

    const getSelectedCountryMeta = () => {
        const selected = countryCodes.find((c: any) => c.code === countryCode1) || countryCodes[0];
        // Extract country name from label "Name (+code)"
        const countryName = (selected?.label || '').split(' (')[0];
        const cca2 = (selected?.cca2 || '').toLowerCase();
        return { countryName, cca2 };
    };

    const fetchCountryBounds = async (countryName: string, cca2?: string) => {
        try {
            const params = new URLSearchParams({ format: 'json', limit: '1', q: countryName });
            if (cca2) params.append('countrycodes', cca2);
            const resp = await fetch(`https://nominatim.openstreetmap.org/search?${params.toString()}`);
            const arr = await resp.json();
            const bbox = arr?.[0]?.boundingbox; // [south, north, west, east]
            if (bbox && bbox.length === 4) {
                const south = parseFloat(bbox[0]);
                const north = parseFloat(bbox[1]);
                const west = parseFloat(bbox[2]);
                const east = parseFloat(bbox[3]);
                return [[south, west], [north, east]] as any;
            }
        } catch (_) {}
        return null;
    };

    // Load Leaflet on demand when the picker opens, and re-fit on country change
    useEffect(() => {
        if (!showAddressPicker) return;
        // Always reset any previous map instance to ensure proper re-mount
        if (mapRef.current && typeof mapRef.current.remove === 'function') {
            try { mapRef.current.remove(); } catch (_) {}
            mapRef.current = null;
            markerRef.current = null;
        }
        const ensureLeaflet = async () => {
            if (leafletReadyRef.current) return true;
            const cssId = 'leaflet-css';
            if (!document.getElementById(cssId)) {
                const link = document.createElement('link');
                link.id = cssId;
                link.rel = 'stylesheet';
                link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
                document.head.appendChild(link);
            }
            await new Promise<void>((resolve) => {
                if ((window as any).L) return resolve();
                const script = document.createElement('script');
                script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
                script.onload = () => resolve();
                document.body.appendChild(script);
            });
            leafletReadyRef.current = true;
            return true;
        };

        const initMap = async () => {
            const ok = await ensureLeaflet();
            if (!ok) return;
            const L = (window as any).L;
            if (mapRef.current) return; // already
            const container = document.getElementById('address-picker-map');
            if (!container) return;
            const map = L.map(container);
            // Use English label tiles (CartoDB Positron uses English names)
            L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
                maxZoom: 19,
                attribution: '&copy; OpenStreetMap contributors &copy; CARTO'
            }).addTo(map);

            // Fit to selected country's bounds and restrict panning
            const { countryName, cca2 } = getSelectedCountryMeta();
            let bounds = await fetchCountryBounds(countryName, cca2);
            if (!bounds) {
                const fallbacks: Record<string, [[number, number],[number, number]]> = {
                    pk: [[23.6345, 60.8729], [37.0841, 77.8375]],
                    in: [[6.5546, 68.1114], [35.6745, 97.3956]],
                    bd: [[20.6709, 88.0081], [26.6345, 92.6803]],
                };
                if (cca2 && fallbacks[cca2]) bounds = fallbacks[cca2];
            }

            if (bounds) {
                map.fitBounds(bounds as any, { animate: false });
                map.setMaxBounds(bounds as any);
            } else {
                map.setView([20, 0] as any, 2);
            }

            // Ensure map renders correctly inside modal
            setTimeout(() => { try { map.invalidateSize(); } catch (_) {} }, 0);

            map.on('click', async (e: any) => {
                const { lat, lng } = e.latlng;
                if (markerRef.current) markerRef.current.remove();
                markerRef.current = L.marker([lat, lng]).addTo(map);
                try {
                    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&accept-language=en&lat=${lat}&lon=${lng}`);
                    const j = await r.json();
                    const addr = j?.display_name || `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
                    setSelectedAddress(addr);
                    // Mark that the address was picked on the map (boolean)
                    try { handleInputChange('addressPicked', true as any); } catch (_) {}
                } catch (_) {
                    setSelectedAddress(`${lat.toFixed(5)}, ${lng.toFixed(5)}`);
                    try { handleInputChange('addressPicked', true as any); } catch (_) {}
                }
            });
            mapRef.current = map;
        };
        initMap();

        return () => {
            // Destroy map on modal close so it can be recreated next time
            if (mapRef.current && typeof mapRef.current.remove === 'function') {
                try { mapRef.current.remove(); } catch (_) {}
            }
            mapRef.current = null;
            markerRef.current = null;
        };
    }, [showAddressPicker, countryCode1]);

    const useCurrentLocation = async () => {
        try {
            if (!navigator.geolocation) {
                alert('Geolocation is not supported by your browser');
                return;
            }
            navigator.geolocation.getCurrentPosition(async (pos) => {
                const lat = pos.coords.latitude;
                const lng = pos.coords.longitude;
                const L = (window as any).L;
                if (!L || !mapRef.current) return;
                try {
                    if (markerRef.current) markerRef.current.remove();
                } catch (_) {}
                try {
                    markerRef.current = L.marker([lat, lng]).addTo(mapRef.current);
                    mapRef.current.setView([lat, lng], 14);
                } catch (_) {}
                try {
                    const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&accept-language=en&lat=${lat}&lon=${lng}`);
                    const j = await r.json();
                    const addr = j?.display_name || `${lat.toFixed(5)}, ${lng.toFixed(5)}`;
                    setSelectedAddress(addr);
                    try { handleInputChange('addressPicked', true as any); } catch (_) {}
                } catch (_) {
                    setSelectedAddress(`${lat.toFixed(5)}, ${lng.toFixed(5)}`);
                    try { handleInputChange('addressPicked', true as any); } catch (_) {}
                }
            }, (err) => {
                console.warn('Geolocation error:', err);
                alert('Unable to fetch your location. Please allow location access and try again.');
            }, { enableHighAccuracy: true, timeout: 10000 });
        } catch (e) {
            console.error(e);
        }
    };

    const handleCreateChange = (field: string, value: string) => {
        setCreateForm(prev => ({ ...prev, [field]: value }));
    };

    const createSalon = async () => {
        setCreating(true);
        try {
            const payload = {
                name: createForm.name,
                tag_line: createForm.tag_line,
                logo: createForm.logo,
                address: createForm.address,
                phone1: createForm.phone1,
                phone2: createForm.phone2,
                email1: createForm.email1,
                email2: createForm.email2,
                description: createForm.description,
                social_media: JSON.stringify({}),
                hours: JSON.stringify({})
            };

            const resp = await fetch('/api/salons', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                    'X-CSRF-TOKEN': getCsrfToken(),
                } as HeadersInit,
                body: JSON.stringify(payload)
            });

            if (!resp.ok) {
                const text = await resp.text();
                throw new Error(text || 'Failed to create salon');
            }
            const salon = await resp.json();

            // update parent and current fields
            if (onCreated) onCreated(salon);
            handleInputChange('name', salon.name || '');
            handleInputChange('tagLine', salon.tag_line || '');
            handleInputChange('logo', salon.logo || '');
            handleInputChange('address', salon.address || '');
            handleInputChange('phone1', salon.phone1 || '');
            handleInputChange('phone2', salon.phone2 || '');
            handleInputChange('email1', salon.email1 || '');
            handleInputChange('email2', salon.email2 || '');
            setShowCreateModal(false);
        } catch (e) {
            alert((e as Error).message);
        } finally {
            setCreating(false);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-200">
            {isLoading ? (
                <div className="flex items-center justify-center py-12">
                    <div className="flex items-center space-x-3">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#D4AF37]"></div>
                        <span className="text-gray-600 font-medium">Loading salon details...</span>
                    </div>
                </div>
            ) : (
                <>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-bold text-gray-800 flex items-center">
                        <svg className="w-6 h-6 text-[#D4AF37] mr-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        Store Information
                        </h2>
                        {/* <button
                            type="button"
                            onClick={() => setShowCreateModal(true)}
                            className="bg-[#D4AF37] hover:bg-[#B8941F] text-white px-4 py-2 rounded-lg font-semibold transition-colors duration-200 flex items-center gap-2"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
                            </svg>
                            Add New
                        </button> */}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Store Name</label>
                            <input
                                type="text"
                                value={salonDetails.name}
                                onChange={(e) => handleInputChange('name', e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
                                placeholder="Enter store name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Tag Line</label>
                            <input
                                type="text"
                                value={salonDetails.tagLine}
                                onChange={(e) => handleInputChange('tagLine', e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
                                placeholder="Enter tag line or slogan"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Primary Phone</label>
                            <div className="flex gap-2 items-start">
                                <CountrySelect value={countryCode1} onChange={(code)=>{ 
                                    const local = getLocalFromFull(salonDetails.phone1, code);
                                    setCountryCode1(code); 
                                    handlePhone1Change(local); 
                                }} />
                                <div className="flex-1 min-w-0">
                            <input
                                type="tel"
                                    inputMode="numeric"
                                    pattern="[0-9]*"
                                    maxLength={getMaxLenForCode(countryCode1)}
                                    value={getLocalFromFull(salonDetails.phone1, countryCode1) || ''}
                                    onChange={(e) => {
                                        const onlyDigits = (e.target.value || '').replace(/\D/g, '');
                                        handlePhone1Change(onlyDigits);
                                    }}
                                        className="w-full h-[46px] px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
                                placeholder="Enter primary phone number"
                                        aria-invalid={Boolean(errors.phone1)}
                            />
                                    {errors.phone1 && <p className="text-red-600 text-xs mt-1">{errors.phone1}</p>}
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Phone</label>
                            <div className="flex gap-2 items-start">
                                <CountrySelect value={countryCode2} onChange={(code)=>{ 
                                    const local = getLocalFromFull(salonDetails.phone2, code);
                                    setCountryCode2(code); 
                                    handlePhone2Change(local); 
                                }} />
                                <div className="flex-1 min-w-0">
                            <input
                                type="tel"
                                    inputMode="numeric"
                                    pattern="[0-9]*"
                                    maxLength={getMaxLenForCode(countryCode2)}
                                    value={getLocalFromFull(salonDetails.phone2, countryCode2) || ''}
                                    onChange={(e) => {
                                        const onlyDigits = (e.target.value || '').replace(/\D/g, '');
                                        handlePhone2Change(onlyDigits);
                                    }}
                                        className="w-full h-[46px] px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
                                placeholder="Enter secondary phone number"
                                        aria-invalid={Boolean(errors.phone2)}
                            />
                                    {errors.phone2 && <p className="text-red-600 text-xs mt-1">{errors.phone2}</p>}
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Primary Email</label>
                            <input
                                type="email"
                                value={salonDetails.email1}
                                onChange={(e) => handleInputChange('email1', e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
                                placeholder="Enter primary email address"
                            />
                            {!emailRegex.test(salonDetails.email1 || '') && salonDetails.email1 && (
                                <span className="text-red-600 text-xs">Invalid email format</span>
                            )}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Secondary Email</label>
                            <input
                                type="email"
                                value={salonDetails.email2}
                                onChange={(e) => handleInputChange('email2', e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
                                placeholder="Enter secondary email address"
                            />
                            {!emailRegex.test(salonDetails.email2 || '') && salonDetails.email2 && (
                                <span className="text-red-600 text-xs">Invalid email format</span>
                            )}
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                            <div className="flex gap-2">
                            <input
                                type="text"
                                value={salonDetails.address}
                                onChange={(e) => handleInputChange('address', e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors"
                                placeholder="Enter full address"
                            />
                                <button type="button" onClick={()=> setShowAddressPicker(true)} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Pick on Map</button>
                            </div>
                            {!(salonDetails.addressPicked === true || salonDetails.addressPicked === 'true') && (
                                <div className="text-xs text-red-600 mt-1">Please pick the address on the map</div>
                            )}
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Background Image</label>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleBackgroundUpload}
                                disabled={bgUploading}
                                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#D4AF37] file:text-white hover:file:bg-[#B8941F] transition-colors"
                            />
                            {salonDetails.background_image && (
                                <div className="mt-3">
                                    <img src={salonDetails.background_image} alt="Background" className="max-h-40 rounded" />
                                </div>
                            )}
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Salon Logo</label>
                            <div className="space-y-4">
                                <div>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleLogoUpload}
                                        disabled={uploading}
                                        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#D4AF37] file:text-white hover:file:bg-[#B8941F] transition-colors"
                                    />
                                    {uploading && (
                                        <div className="mt-2 flex items-center text-sm text-gray-600">
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-[#D4AF37] mr-2"></div>
                                            Processing image...
                                        </div>
                                    )}
                                </div>
                                
                                {/* Logo Preview - match background image style */}
                                {getLogoSrc() && (
                                    <div className="mt-3">
                                        <img 
                                            src={getLogoSrc() || ''} 
                                            alt="Logo" 
                                            className="max-h-40 rounded object-contain"
                                            onError={(e) => { 
                                                const target = e.currentTarget as HTMLImageElement;
                                                target.style.display = 'none';
                                                // Show fallback message when server image fails
                                                const fallback = target.nextElementSibling as HTMLElement;
                                                if (fallback) fallback.classList.remove('hidden');
                                            }}
                                        />
                                        <div className="hidden text-gray-500 text-sm text-center py-4">
                                            <svg className="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                            <p>Logo preview not available</p>
                                            <p className="text-xs text-gray-400 mt-1">Upload and save to see preview</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </>
            )}

            {showCreateModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-gray-800">Add New Salon</h3>
                            <button onClick={() => setShowCreateModal(false)} className="text-gray-500 hover:text-gray-700">✕</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input className="px-3 py-2 border rounded-lg" placeholder="Store Name" value={createForm.name} onChange={(e)=>handleCreateChange('name', e.target.value)} />
                            <input className="px-3 py-2 border rounded-lg" placeholder="Tag Line" value={createForm.tag_line} onChange={(e)=>handleCreateChange('tag_line', e.target.value)} />
                            <input className="px-3 py-2 border rounded-lg" placeholder="Primary Phone" value={createForm.phone1} onChange={(e)=>handleCreateChange('phone1', e.target.value)} />
                            <input className="px-3 py-2 border rounded-lg" placeholder="Secondary Phone" value={createForm.phone2} onChange={(e)=>handleCreateChange('phone2', e.target.value)} />
                            <input className="px-3 py-2 border rounded-lg" placeholder="Primary Email" value={createForm.email1} onChange={(e)=>handleCreateChange('email1', e.target.value)} />
                            <input className="px-3 py-2 border rounded-lg" placeholder="Secondary Email" value={createForm.email2} onChange={(e)=>handleCreateChange('email2', e.target.value)} />
                            <input className="md:col-span-2 px-3 py-2 border rounded-lg" placeholder="Address" value={createForm.address} onChange={(e)=>handleCreateChange('address', e.target.value)} />
                            <textarea className="md:col-span-2 px-3 py-2 border rounded-lg" placeholder="Description" value={createForm.description} onChange={(e)=>handleCreateChange('description', e.target.value)} />
                        </div>
                        <div className="flex justify-end gap-3 pt-4">
                            <button type="button" onClick={() => setShowCreateModal(false)} className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">Cancel</button>
                            <button type="button" disabled={creating} onClick={createSalon} className="bg-[#D4AF37] hover:bg-[#B8941F] text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200 disabled:opacity-50">
                                {creating ? 'Creating...' : 'Create'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {showAddressPicker && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-gray-800">Find Address</h3>
                            <button onClick={()=> setShowAddressPicker(false)} className="text-gray-500 hover:text-gray-700">✕</button>
                        </div>
                        <div className="mb-3 text-sm text-gray-600">Click anywhere on the map to drop a pin and auto-fill the address.</div>
                        <div className="mb-3">
                            <button type="button" onClick={useCurrentLocation} className="px-3 py-2 bg-green-600 text-white rounded hover:bg-green-700 text-sm">Use My Current Location</button>
                        </div>
                        <div id="address-picker-map" className="w-full h-80 rounded-lg border"></div>
                        {selectedAddress && (
                            <div className="mt-3 flex items-center justify-between">
                                <div className="text-sm text-gray-800 truncate pr-3">{selectedAddress}</div>
                                <button type="button" onClick={() => { handleInputChange('address', selectedAddress); handleInputChange('addressPicked', true as any); setShowAddressPicker(false); }} className="px-4 py-2 bg-[#D4AF37] text-white rounded-lg">Use this address</button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default StoreInfo; 