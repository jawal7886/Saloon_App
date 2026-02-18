import React, { useState, useEffect, useRef } from 'react';

interface Country {
  name: string;
  code: string;
  dial_code: string;
  flag: string;
}

interface CountryCodeSelectProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  placeholder?: string;
}

const CountryCodeSelect = ({ 
  value, 
  onChange, 
  className = "",
  placeholder = "Select country"
}: CountryCodeSelectProps) => {
  const [isOpen, setIsOpen] = useState(false as boolean);
  const [countries, setCountries] = useState([] as any[]);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef(null as any);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await fetch('https://restcountries.com/v3.1/all?fields=name,cca2,idd,flag');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Check if data is an array before processing
        if (!Array.isArray(data)) {
          throw new Error('API response is not an array');
        }
        
        const formattedCountries: Country[] = data
          .filter((country: any) => country.idd?.root && country.idd?.suffixes)
          .map((country: any) => ({
            name: country.name.common,
            code: country.cca2,
            dial_code: `${country.idd.root}${country.idd.suffixes[0]}`,
            flag: `https://flagcdn.com/w20/${country.cca2.toLowerCase()}.png`
          }))
          .sort((a: Country, b: Country) => a.name.localeCompare(b.name));
        
        setCountries(formattedCountries as any);
      } catch (error) {
        console.error('Failed to fetch countries:', error);
        // Fallback to common countries
        setCountries([
          { name: 'Pakistan', code: 'PK', dial_code: '+92', flag: 'https://flagcdn.com/w20/pk.png' },
          { name: 'United States', code: 'US', dial_code: '+1', flag: 'https://flagcdn.com/w20/us.png' },
          { name: 'United Kingdom', code: 'GB', dial_code: '+44', flag: 'https://flagcdn.com/w20/gb.png' },
          { name: 'Canada', code: 'CA', dial_code: '+1', flag: 'https://flagcdn.com/w20/ca.png' },
          { name: 'India', code: 'IN', dial_code: '+91', flag: 'https://flagcdn.com/w20/in.png' },
          { name: 'Australia', code: 'AU', dial_code: '+61', flag: 'https://flagcdn.com/w20/au.png' },
          { name: 'Germany', code: 'DE', dial_code: '+49', flag: 'https://flagcdn.com/w20/de.png' },
          { name: 'France', code: 'FR', dial_code: '+33', flag: 'https://flagcdn.com/w20/fr.png' },
          { name: 'Saudi Arabia', code: 'SA', dial_code: '+966', flag: 'https://flagcdn.com/w20/sa.png' },
          { name: 'UAE', code: 'AE', dial_code: '+971', flag: 'https://flagcdn.com/w20/ae.png' }
        ] as any);
      }
    };

    fetchCountries();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !(dropdownRef.current as any).contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedCountry = (countries as any[]).find((country: any) => country.dial_code === value) || (countries as any[])[0];

  const filteredCountries = (countries as any[]).filter((country: any) =>
    country.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    country.dial_code.includes(searchTerm)
  );

  const handleSelect = (country: Country) => {
    onChange(country.dial_code);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 border border-gray-300 rounded-lg bg-white hover:border-[#D4AF37] focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37] focus:ring-opacity-20 transition-colors"
      >
        <div className="flex items-center space-x-2">
          {selectedCountry && (
            <>
              <img 
                src={selectedCountry.flag} 
                alt={selectedCountry.name}
                className="w-5 h-5 rounded-sm"
                onError={(e) => {
                  (e.currentTarget as any).style.display = 'none';
                }}
              />
              <span className="text-gray-900 font-medium">{selectedCountry.dial_code}</span>
            </>
          )}
        </div>
        <svg 
          className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl min-w-[18rem] md:min-w-[22rem] w-auto left-0">
          <div className="p-2 border-b border-gray-100 sticky top-0 bg-white">
            <input
              type="text"
              placeholder="Search"
              value={searchTerm}
              onChange={(e) => setSearchTerm((e.target as any).value)}
              className="w-full px-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] text-sm"
              autoFocus
            />
          </div>
          <div className="max-h-72 overflow-y-auto">
            {filteredCountries.length === 0 ? (
              <div className="px-4 py-2 text-gray-500 text-sm">No countries found</div>
            ) : (
              (filteredCountries as any[]).map((country: any) => (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => handleSelect(country)}
                  className="w-full flex items-center space-x-3 px-4 py-2.5 hover:bg-gray-50 focus:bg-gray-50 focus:outline-none transition-colors"
                >
                  <img 
                    src={country.flag} 
                    alt={country.name}
                    className="w-5 h-5 rounded-sm flex-shrink-0"
                    onError={(e) => {
                      (e.currentTarget as any).style.display = 'none';
                    }}
                  />
                  <span className="text-gray-900 font-semibold w-16">{country.dial_code}</span>
                  <span className="text-gray-600 text-sm truncate">{country.name}</span>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CountryCodeSelect;
