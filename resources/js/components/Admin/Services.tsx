import React, { useEffect, useState } from 'react';

interface Service {
    id: string;
    name: string;
    description: string;
    price: number;
    duration: string;
    category: string;
    image: string;
    isActive: boolean;
}

interface ServicesProps {
    salonDetails: any;
    serviceLoading: boolean;
    showServiceForm: boolean;
    editingService: Service | null;
    deletingService: Service | null;
    showDeleteForm: boolean;
    serviceFormData: any;
    handleAddService: () => void;
    handleEditService: (service: Service) => void;
    handleDeleteServiceClick: (service: Service) => void;
    handleDeleteService: (serviceId: string) => void;
    handleServiceFormChange: (field: string, value: any) => void;
    handleServiceSubmit: (e?: any) => void;
    toggleServiceStatus: (serviceId: string) => void;
    setShowServiceForm: (show: boolean) => void;
    setEditingService: (service: Service | null) => void;
    setShowDeleteForm: (show: boolean) => void;
    setDeletingService: (service: Service | null) => void;
}

const Services = ({
    salonDetails,
    serviceLoading,
    showServiceForm,
    editingService,
    deletingService,
    showDeleteForm,
    serviceFormData,
    handleAddService,
    handleEditService,
    handleDeleteServiceClick,
    handleDeleteService,
    handleServiceFormChange,
    handleServiceSubmit,
    toggleServiceStatus,
    setShowServiceForm,
    setEditingService,
    setShowDeleteForm,
    setDeletingService
}) => {
    const [categories, setCategories] = useState([] as string[]);
    const durationOptions = [10, 15, 20, 25, 30, 35, 40, 45, 50, 60, 75, 90, 105, 120];

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await fetch('/api/categories', { headers: { 'Accept': 'application/json' } });
                if (res.ok) {
                    const data = await res.json();
                    setCategories(Array.isArray(data) ? data.map((c: any) => c.name) : []);
                } else {
                    setCategories([]);
                }
            } catch (_) {
                setCategories([]);
            }
        };
        fetchCategories();
    }, []);
    const handleImageFileSelect = (file: File | null) => {
        if (!file) {
            handleServiceFormChange('image', '');
            return;
        }
        if (!file.type || !file.type.startsWith('image/')) {
            return;
        }
        // Enforce max image size 1 MB
        const MAX_BYTES = 1 * 1024 * 1024;
        if (file.size > MAX_BYTES) {
            alert('Image is too large. Please select an image up to 1 MB.');
            return;
        }
        const reader = new FileReader();
        reader.onloadend = () => {
            const base64DataUrl = reader.result as string;
            handleServiceFormChange('image', base64DataUrl);
        };
        reader.readAsDataURL(file);
    };

    return (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#D4AF37] to-[#B8941F] rounded-xl flex items-center justify-center shadow-lg">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                            Services Management
                        </h2>
                        <p className="text-gray-600 text-sm font-medium">
                            Manage your salon services
                        </p>
                    </div>
                </div>
                <button
                    onClick={handleAddService}
                    className="bg-gradient-to-r from-[#D4AF37] to-[#B8941F] hover:from-[#B8941F] hover:to-[#A0851A] text-white px-4 py-2 rounded-xl font-semibold transition-all duration-200 flex items-center gap-2 text-sm shadow-lg hover:shadow-xl transform hover:scale-105 w-full sm:w-auto justify-center sm:justify-start"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <span className="hidden sm:inline">Add Service</span>
                    <span className="sm:hidden">Add Service</span>
                </button>
            </div>

            {/* Service Form Modal */}
            {showServiceForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
                    <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 w-full max-w-2xl mx-auto max-h-[95vh] sm:max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-4 sm:mb-6">
                            <h3 className="text-lg sm:text-xl font-bold text-gray-800 truncate">
                                {editingService ? 'Edit Service' : 'Add New Service'}
                            </h3>
                            <button
                                onClick={() => {
                                    setShowServiceForm(false);
                                    setEditingService(null);
                                    handleServiceFormChange('name', '');
                                    handleServiceFormChange('category', '');
                                    handleServiceFormChange('price', '');
                                    handleServiceFormChange('duration', '');
                                    handleServiceFormChange('image', '');
                                    handleServiceFormChange('description', '');
                                    handleServiceFormChange('isActive', true);
                                }}
                                className="text-gray-500 hover:text-gray-700 flex-shrink-0 p-1"
                            >
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        <form 
                            id="serviceForm"
                            onSubmit={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                handleServiceSubmit(e);
                                return false;
                            }}
                            className="space-y-4" 
                            noValidate
                            action="javascript:void(0)"
                            method="POST"
                        >
                            <div className="mb-3 sm:mb-4 p-2 sm:p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                <p className="text-xs sm:text-sm text-blue-700">
                                    <span className="text-red-500">*</span> Required fields
                                </p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                                <div>
                                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                                        Service Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={serviceFormData.name}
                                        onChange={(e) => handleServiceFormChange('name', e.target.value)}
                                        className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors text-sm sm:text-base"
                                        placeholder="Enter service name"
                                        required
                                        minLength={2}
                                        maxLength={255}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                                        Category <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={serviceFormData.category}
                                        onChange={(e) => handleServiceFormChange('category', e.target.value)}
                                        className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors text-sm sm:text-base"
                                        required
                                    >
                                        <option value="">Select a category</option>
                                        {categories.map((c) => (
                                            <option key={c} value={c}>{c.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                                        Price ($) <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        inputMode="decimal"
                                        pattern="^\\d*(\\.\\d{0,2})?$"
                                        step="0.01"
                                        min="0"
                                        value={serviceFormData.price}
                                        onChange={(e) => handleServiceFormChange('price', e.target.value)}
                                        className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors text-sm sm:text-base"
                                        placeholder="0.00"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">
                                        Duration <span className="text-red-500">*</span>
                                    </label>
                                    <select
                                        value={serviceFormData.duration}
                                        onChange={(e) => handleServiceFormChange('duration', e.target.value)}
                                        className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors bg-white text-sm sm:text-base"
                                        required
                                    >
                                        <option value="">Select duration</option>
                                        {durationOptions.map((m) => (
                                            <option key={m} value={`${m} min`}>{`${m} min`}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Image</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => handleImageFileSelect(e.target.files && e.target.files.length > 0 ? e.target.files[0] : null)}
                                        className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors text-sm sm:text-base"
                                    />
                                    {serviceFormData.image && (
                                        <div className="mt-2 sm:mt-3 flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3">
                                            <img
                                                src={serviceFormData.image}
                                                alt="Selected preview"
                                                className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded flex-shrink-0"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => handleServiceFormChange('image', '')}
                                                className="px-2 sm:px-3 py-1 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-xs sm:text-sm"
                                            >
                                                Clear
                                            </button>
                                        </div>
                                    )}
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Description <span className="text-red-500">*</span></label>
                                    <textarea
                                        rows={3}
                                        value={serviceFormData.description}
                                        onChange={(e) => handleServiceFormChange('description', e.target.value)}
                                        className="w-full px-2 sm:px-3 py-1.5 sm:py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] transition-colors text-sm sm:text-base"
                                        placeholder="Describe the service..."
                                        maxLength={1000}
                                        required
                                    />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="flex items-center">
                                        <input
                                            type="checkbox"
                                            checked={serviceFormData.isActive}
                                            onChange={(e) => handleServiceFormChange('isActive', e.target.checked)}
                                            className="mr-2 rounded border-gray-300 text-[#D4AF37] focus:ring-[#D4AF37]"
                                        />
                                        <span className="text-xs sm:text-sm font-medium text-gray-700">Active Service</span>
                                    </label>
                                </div>
                            </div>
                            <div className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-3 pt-3 sm:pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowServiceForm(false);
                                        setEditingService(null);
                                        handleServiceFormChange('name', '');
                                        handleServiceFormChange('category', '');
                                        handleServiceFormChange('price', '');
                                        handleServiceFormChange('duration', '');
                                        handleServiceFormChange('image', '');
                                        handleServiceFormChange('description', '');
                                        handleServiceFormChange('isActive', true);
                                    }}
                                    className="px-3 sm:px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-sm sm:text-base w-full sm:w-auto"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    disabled={serviceLoading}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        handleServiceSubmit(e);
                                    }}
                                    className="bg-[#D4AF37] hover:bg-[#B8941F] text-white px-4 sm:px-6 py-2 rounded-lg font-semibold transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-auto"
                                >
                                    {serviceLoading ? (
                                        <>
                                            <svg className="animate-spin h-3 w-3 sm:h-4 sm:w-4" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            <span className="hidden sm:inline">{editingService ? 'Updating...' : 'Adding...'}</span>
                                            <span className="sm:hidden">{editingService ? 'Update...' : 'Add...'}</span>
                                        </>
                                    ) : (
                                        <>
                                            <span className="hidden sm:inline">{editingService ? 'Update Service' : 'Add Service'}</span>
                                            <span className="sm:hidden">{editingService ? 'Update' : 'Add'}</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Add Category Modal removed; using enum select */}

            {/* View modal removed as per request */}

            {/* Delete Service Confirmation Modal */}
            {showDeleteForm && deletingService && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
                    <div className="bg-white rounded-xl shadow-lg p-4 sm:p-6 w-full max-w-md mx-auto">
                        <div className="flex justify-between items-center mb-4 sm:mb-6">
                            <h3 className="text-lg sm:text-xl font-bold text-red-600 flex items-center gap-2">
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                </svg>
                                <span className="truncate">Delete Service</span>
                            </h3>
                            <button
                                onClick={() => {
                                    setShowDeleteForm(false);
                                    setDeletingService(null);
                                }}
                                className="text-gray-500 hover:text-gray-700 flex-shrink-0 p-1"
                            >
                                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                        
                        <div className="space-y-3 sm:space-y-4">
                            {/* Service Preview */}
                            <div className="bg-gray-50 rounded-lg p-3 sm:p-4">
                                <div className="flex items-center gap-2 sm:gap-3">
                                    {deletingService.image && (
                                        <img 
                                            src={deletingService.image} 
                                            alt={deletingService.name}
                                            className="w-12 h-12 sm:w-16 sm:h-16 object-cover rounded-lg flex-shrink-0"
                                        />
                                    )}
                                    <div className="min-w-0 flex-1">
                                        <h4 className="font-semibold text-gray-900 text-sm sm:text-base truncate">{deletingService.name}</h4>
                                        <p className="text-xs sm:text-sm text-gray-600 truncate">{deletingService.category}</p>
                                        <p className="text-xs sm:text-sm text-gray-600">${deletingService.price} • {deletingService.duration}</p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="bg-red-50 border border-red-200 rounded-lg p-3 sm:p-4">
                                <div className="flex items-start gap-2 sm:gap-3">
                                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                    </svg>
                                    <div className="min-w-0">
                                        <h4 className="font-medium text-red-800 text-sm sm:text-base">Warning</h4>
                                        <p className="text-xs sm:text-sm text-red-700 mt-1">
                                            Are you sure you want to delete "{deletingService.name}"? This action cannot be undone and will permanently remove the service from your salon.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            
                            {/* Action Buttons */}
                            <div className="flex flex-col sm:flex-row justify-end gap-2 sm:gap-3 pt-3 sm:pt-4">
                                <button
                                    onClick={() => {
                                        setShowDeleteForm(false);
                                        setDeletingService(null);
                                    }}
                                    className="px-3 sm:px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors text-sm sm:text-base w-full sm:w-auto"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => handleDeleteService(deletingService.id)}
                                    disabled={serviceLoading}
                                    className="bg-red-600 hover:bg-red-700 text-white px-4 sm:px-6 py-2 rounded-lg font-semibold transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base w-full sm:w-auto"
                                >
                                    {serviceLoading ? (
                                        <>
                                            <svg className="animate-spin h-3 w-3 sm:h-4 sm:w-4" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            <span className="hidden sm:inline">Deleting...</span>
                                            <span className="sm:hidden">Delete...</span>
                                        </>
                                    ) : (
                                        <>
                                            <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                            <span className="hidden sm:inline">Delete Service</span>
                                            <span className="sm:hidden">Delete</span>
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="space-y-4">
                {salonDetails.services.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-48 text-gray-400">
                        <svg className="w-10 h-10 mb-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <p className="text-lg font-medium">No services added yet</p>
                        <p className="text-sm">Click "Add Service" to get started</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
                        {salonDetails.services.map((service: Service) => (
                            <div
                                key={service.id}
                                className="relative rounded-xl overflow-hidden shadow-lg group flex flex-col justify-end min-h-[180px] sm:min-h-[200px] lg:min-h-[220px] h-full"
                                style={{
                                    backgroundImage: `url(${service.image || '/assets/placeholder.jpg'})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                }}
                            >
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent transition-opacity group-hover:opacity-90"></div>
                                
                                {/* Default state - just service name */}
                                <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4 opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                                    <h3 className="text-white font-bold text-sm sm:text-base lg:text-lg drop-shadow truncate">{service.name}</h3>
                                </div>
                                {/* Admin action buttons */}
                                <div className="absolute top-1 sm:top-2 right-1 sm:right-2 flex gap-1 sm:gap-2 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            handleEditService(service);
                                        }}
                                        disabled={serviceLoading}
                                        className="bg-white/90 hover:bg-[#D4AF37] text-[#D4AF37] hover:text-white rounded-full p-1.5 sm:p-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                                        title="Edit Service"
                                    >
                                        {serviceLoading ? (
                                            <svg className="w-3 h-3 sm:w-4 sm:h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                        ) : (
                                            <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                            </svg>
                                        )}
                                    </button>
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            handleDeleteServiceClick(service);
                                        }}
                                        disabled={serviceLoading}
                                        className="bg-white/90 hover:bg-red-500 text-red-500 hover:text-white rounded-full p-1.5 sm:p-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
                                        title="Delete Service"
                                    >
                                        {serviceLoading ? (
                                            <svg className="w-3 h-3 sm:w-4 sm:h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                        ) : (
                                            <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        )}
                                    </button>
                                </div>
                                {/* Card content - only visible on hover */}
                                <div className="relative z-10 p-2 sm:p-4 flex flex-col justify-end h-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <h3 className="text-white font-bold text-sm sm:text-base lg:text-lg mb-1 drop-shadow truncate">{service.name}</h3>
                                    <p className="text-white text-xs sm:text-sm mb-1 sm:mb-2 drop-shadow truncate">{service.category}</p>
                                    <p className="text-white text-xs mb-1 sm:mb-2 line-clamp-2 hidden sm:block">{service.description}</p>
                                    <div className="flex items-center justify-between gap-1 sm:gap-2">
                                        <span className="text-[#D4AF37] font-semibold text-sm sm:text-base">${service.price}</span>
                                        <span className="text-white text-xs ml-1 sm:ml-2 truncate">{service.duration}</span>
                                        <button
                                            onClick={(e) => {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                toggleServiceStatus(service.id);
                                            }}
                                            disabled={serviceLoading}
                                            className={`ml-1 sm:ml-2 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-xs font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${service.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}
                                        >
                                            {serviceLoading ? (
                                                <svg className="w-2.5 h-2.5 sm:w-3 sm:h-3 animate-spin inline" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                            ) : (
                                                <>
                                                    <span className="hidden sm:inline">{service.isActive ? 'Active' : 'Inactive'}</span>
                                                    <span className="sm:hidden">{service.isActive ? 'A' : 'I'}</span>
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                                {!service.isActive && (
                                    <div className="absolute inset-0 bg-gray-600/70 flex items-center justify-center">
                                        <span className="text-white text-xs font-semibold bg-gray-800 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded">Inactive</span>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Services; 