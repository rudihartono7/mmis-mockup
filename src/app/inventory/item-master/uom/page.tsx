'use client';

import React, { useState, useEffect } from 'react';
import { 
  MagnifyingGlassIcon as Search,
  FunnelIcon as Filter,
  PlusIcon as Plus,
  PencilIcon as Edit,
  EyeIcon as Eye,
  TrashIcon as Trash,
  CheckIcon as Check,
  XMarkIcon as X
} from '@heroicons/react/24/outline';

// Mock data based on UOM table schema
interface UnitOfMeasure {
  uom_id: number;
  uom_code: string;
  uom_name: string;
  description?: string;
  uom_type: 'LENGTH' | 'WEIGHT' | 'VOLUME' | 'AREA' | 'TIME' | 'QUANTITY' | 'TEMPERATURE' | 'PRESSURE' | 'OTHER';
  base_unit?: string;
  conversion_factor?: number;
  is_active: boolean;
  created_date: string;
  created_by: string;
  modified_date?: string;
  modified_by?: string;
}

const mockUOMs: UnitOfMeasure[] = [
  {
    uom_id: 1,
    uom_code: 'M',
    uom_name: 'Meter',
    description: 'Standard unit of length measurement',
    uom_type: 'LENGTH',
    conversion_factor: 1.0,
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    uom_id: 2,
    uom_code: 'CM',
    uom_name: 'Centimeter',
    description: 'Centimeter - 1/100 of a meter',
    uom_type: 'LENGTH',
    base_unit: 'M',
    conversion_factor: 0.01,
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    uom_id: 3,
    uom_code: 'KG',
    uom_name: 'Kilogram',
    description: 'Standard unit of weight measurement',
    uom_type: 'WEIGHT',
    conversion_factor: 1.0,
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    uom_id: 4,
    uom_code: 'G',
    uom_name: 'Gram',
    description: 'Gram - 1/1000 of a kilogram',
    uom_type: 'WEIGHT',
    base_unit: 'KG',
    conversion_factor: 0.001,
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    uom_id: 5,
    uom_code: 'L',
    uom_name: 'Liter',
    description: 'Standard unit of volume measurement',
    uom_type: 'VOLUME',
    conversion_factor: 1.0,
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    uom_id: 6,
    uom_code: 'ML',
    uom_name: 'Milliliter',
    description: 'Milliliter - 1/1000 of a liter',
    uom_type: 'VOLUME',
    base_unit: 'L',
    conversion_factor: 0.001,
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    uom_id: 7,
    uom_code: 'PCS',
    uom_name: 'Pieces',
    description: 'Count of individual items',
    uom_type: 'QUANTITY',
    conversion_factor: 1.0,
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    uom_id: 8,
    uom_code: 'SET',
    uom_name: 'Set',
    description: 'Collection of related items',
    uom_type: 'QUANTITY',
    conversion_factor: 1.0,
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    uom_id: 9,
    uom_code: 'HR',
    uom_name: 'Hour',
    description: 'Unit of time measurement',
    uom_type: 'TIME',
    conversion_factor: 1.0,
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    uom_id: 10,
    uom_code: 'MIN',
    uom_name: 'Minute',
    description: 'Minute - 1/60 of an hour',
    uom_type: 'TIME',
    base_unit: 'HR',
    conversion_factor: 0.0167,
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    uom_id: 11,
    uom_code: 'SQM',
    uom_name: 'Square Meter',
    description: 'Standard unit of area measurement',
    uom_type: 'AREA',
    conversion_factor: 1.0,
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    uom_id: 12,
    uom_code: 'BAR',
    uom_name: 'Bar',
    description: 'Unit of pressure measurement',
    uom_type: 'PRESSURE',
    conversion_factor: 1.0,
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    uom_id: 13,
    uom_code: 'DEGC',
    uom_name: 'Degree Celsius',
    description: 'Unit of temperature measurement',
    uom_type: 'TEMPERATURE',
    conversion_factor: 1.0,
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    uom_id: 14,
    uom_code: 'FT',
    uom_name: 'Feet',
    description: 'Imperial unit of length',
    uom_type: 'LENGTH',
    base_unit: 'M',
    conversion_factor: 0.3048,
    is_active: false,
    created_date: '2024-01-15',
    created_by: 'admin',
    modified_date: '2024-02-01',
    modified_by: 'admin'
  }
];

const getUOMTypeBadge = (type: string) => {
  const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
  switch (type) {
    case 'LENGTH':
      return `${baseClasses} bg-blue-100 text-blue-800`;
    case 'WEIGHT':
      return `${baseClasses} bg-green-100 text-green-800`;
    case 'VOLUME':
      return `${baseClasses} bg-purple-100 text-purple-800`;
    case 'AREA':
      return `${baseClasses} bg-yellow-100 text-yellow-800`;
    case 'TIME':
      return `${baseClasses} bg-indigo-100 text-indigo-800`;
    case 'QUANTITY':
      return `${baseClasses} bg-gray-100 text-gray-800`;
    case 'TEMPERATURE':
      return `${baseClasses} bg-red-100 text-red-800`;
    case 'PRESSURE':
      return `${baseClasses} bg-orange-100 text-orange-800`;
    default:
      return `${baseClasses} bg-gray-100 text-gray-800`;
  }
};

export default function UOMPage() {
  const [uoms, setUOMs] = useState<UnitOfMeasure[]>(mockUOMs);
  const [filteredUOMs, setFilteredUOMs] = useState<UnitOfMeasure[]>(mockUOMs);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedUOM, setSelectedUOM] = useState<UnitOfMeasure | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Create form state
  const [createForm, setCreateForm] = useState({
    uom_code: '',
    uom_name: '',
    description: '',
    uom_type: '' as UnitOfMeasure['uom_type'] | '',
    base_unit: '',
    conversion_factor: 1.0,
    is_active: true
  });

  // Filter UOMs based on search and filters
  useEffect(() => {
    let filtered = uoms;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(uom => 
        uom.uom_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        uom.uom_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (uom.description && uom.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Type filter
    if (typeFilter !== 'ALL') {
      filtered = filtered.filter(uom => uom.uom_type === typeFilter);
    }

    // Status filter
    if (statusFilter !== 'ALL') {
      const isActive = statusFilter === 'ACTIVE';
      filtered = filtered.filter(uom => uom.is_active === isActive);
    }

    setFilteredUOMs(filtered);
    setCurrentPage(1);
  }, [uoms, searchTerm, typeFilter, statusFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredUOMs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentUOMs = filteredUOMs.slice(startIndex, endIndex);

  const handleViewDetails = (uom: UnitOfMeasure) => {
    setSelectedUOM(uom);
    setShowDetails(true);
  };

  // Form handling functions
  const handleFormChange = (field: string, value: any) => {
    setCreateForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const generateUOMId = () => {
    const maxId = Math.max(...uoms.map(uom => uom.uom_id), 0);
    return maxId + 1;
  };

  const handleCreateUOM = async () => {
    // Validation
    if (!createForm.uom_code.trim()) {
      alert('UoM Code is required');
      return;
    }
    if (!createForm.uom_name.trim()) {
      alert('UoM Name is required');
      return;
    }
    if (!createForm.uom_type) {
      alert('UoM Type is required');
      return;
    }

    // Check for duplicate UoM code
    if (uoms.some(uom => uom.uom_code.toLowerCase() === createForm.uom_code.toLowerCase())) {
      alert('UoM Code already exists');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newUOM: UnitOfMeasure = {
        uom_id: generateUOMId(),
        uom_code: createForm.uom_code.toUpperCase(),
        uom_name: createForm.uom_name,
        description: createForm.description || undefined,
        uom_type: createForm.uom_type as UnitOfMeasure['uom_type'],
        base_unit: createForm.base_unit || undefined,
        conversion_factor: createForm.conversion_factor,
        is_active: createForm.is_active,
        created_date: new Date().toISOString().split('T')[0],
        created_by: 'admin'
      };

      setUOMs(prev => [newUOM, ...prev]);
      
      // Reset form
      setCreateForm({
        uom_code: '',
        uom_name: '',
        description: '',
        uom_type: '',
        base_unit: '',
        conversion_factor: 1.0,
        is_active: true
      });
      
      setShowCreateForm(false);
      alert('UoM created successfully!');
    } catch (error) {
      alert('Error creating UoM. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleStatus = (uomId: number) => {
    setUOMs(prev => prev.map(uom => 
      uom.uom_id === uomId 
        ? { ...uom, is_active: !uom.is_active, modified_date: new Date().toISOString().split('T')[0], modified_by: 'admin' }
        : uom
    ));
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Unit of Measure (UoM)</h1>
          <p className="text-gray-600 mt-1">Manage units of measurement for inventory items</p>
        </div>
        <button 
          onClick={() => setShowCreateForm(true)}
          className="bg-[#FF0808] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add UoM
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search UoM..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Type Filter */}
          <select
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="ALL">All Types</option>
            <option value="LENGTH">Length</option>
            <option value="WEIGHT">Weight</option>
            <option value="VOLUME">Volume</option>
            <option value="AREA">Area</option>
            <option value="TIME">Time</option>
            <option value="QUANTITY">Quantity</option>
            <option value="TEMPERATURE">Temperature</option>
            <option value="PRESSURE">Pressure</option>
            <option value="OTHER">Other</option>
          </select>

          {/* Status Filter */}
          <select
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">All Status</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>

          {/* Filter Button */}
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-200 transition-colors">
            <Filter className="w-4 h-4" />
            Advanced
          </button>
        </div>
      </div>

      {/* UOM Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Base Unit</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Conversion Factor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentUOMs.map((uom) => (
                <tr key={uom.uom_id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{uom.uom_code}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{uom.uom_name}</div>
                      <div className="text-sm text-gray-500">{uom.description || '-'}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={getUOMTypeBadge(uom.uom_type)}>{uom.uom_type}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {uom.base_unit || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {uom.conversion_factor || 1.0}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${uom.is_active ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        uom.is_active 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {uom.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDetails(uom)}
                        className="text-[#FF0808] hover:text-red-700 flex items-center gap-1"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                      <button className="text-gray-600 hover:text-gray-800 flex items-center gap-1">
                        <Edit className="w-4 h-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleToggleStatus(uom.uom_id)}
                        className={`flex items-center gap-1 ${
                          uom.is_active 
                            ? 'text-red-600 hover:text-red-800' 
                            : 'text-green-600 hover:text-green-800'
                        }`}
                      >
                        {uom.is_active ? (
                          <>
                            <X className="w-4 h-4" />
                            Deactivate
                          </>
                        ) : (
                          <>
                            <Check className="w-4 h-4" />
                            Activate
                          </>
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
          <div className="flex-1 flex justify-between sm:hidden">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Showing <span className="font-medium">{startIndex + 1}</span> to{' '}
                <span className="font-medium">{Math.min(endIndex, filteredUOMs.length)}</span> of{' '}
                <span className="font-medium">{filteredUOMs.length}</span> results
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                      page === currentPage
                        ? 'z-10 bg-[#FF0808] border-[#FF0808] text-white'
                        : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* UOM Details Modal */}
      {showDetails && selectedUOM && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Unit of Measure Details</h2>
                <button
                  onClick={() => setShowDetails(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">UoM Code</label>
                    <p className="text-sm text-gray-900">{selectedUOM.uom_code}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">UoM Name</label>
                    <p className="text-sm text-gray-900">{selectedUOM.uom_name}</p>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-500">Description</label>
                  <p className="text-sm text-gray-900">{selectedUOM.description || '-'}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Type</label>
                    <span className={getUOMTypeBadge(selectedUOM.uom_type)}>{selectedUOM.uom_type}</span>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Status</label>
                    <div className="flex items-center gap-2 mt-1">
                      <div className={`w-2 h-2 rounded-full ${selectedUOM.is_active ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        selectedUOM.is_active 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {selectedUOM.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Base Unit</label>
                    <p className="text-sm text-gray-900">{selectedUOM.base_unit || 'Base Unit'}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Conversion Factor</label>
                    <p className="text-sm text-gray-900">{selectedUOM.conversion_factor || 1.0}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Created Date</label>
                    <p className="text-sm text-gray-900">{selectedUOM.created_date}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Created By</label>
                    <p className="text-sm text-gray-900">{selectedUOM.created_by}</p>
                  </div>
                </div>
                
                {selectedUOM.modified_date && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Modified Date</label>
                      <p className="text-sm text-gray-900">{selectedUOM.modified_date}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Modified By</label>
                      <p className="text-sm text-gray-900">{selectedUOM.modified_by}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowDetails(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Close
                </button>
                <button className="px-4 py-2 bg-[#FF0808] text-white rounded-lg hover:bg-red-700">
                  Edit UoM
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create UOM Form Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Create New Unit of Measure</h2>
                <button
                  onClick={() => setShowCreateForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">UoM Code *</label>
                    <input
                      type="text"
                      value={createForm.uom_code}
                      onChange={(e) => handleFormChange('uom_code', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      placeholder="e.g., KG, M, L"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">UoM Name *</label>
                    <input
                      type="text"
                      value={createForm.uom_name}
                      onChange={(e) => handleFormChange('uom_name', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      placeholder="e.g., Kilogram, Meter, Liter"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    value={createForm.description}
                    onChange={(e) => handleFormChange('description', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                    rows={3}
                    placeholder="Description of the unit of measure"
                  ></textarea>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
                  <select 
                    value={createForm.uom_type}
                    onChange={(e) => handleFormChange('uom_type', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent" 
                    required
                  >
                    <option value="">Select Type</option>
                    <option value="LENGTH">Length</option>
                    <option value="WEIGHT">Weight</option>
                    <option value="VOLUME">Volume</option>
                    <option value="AREA">Area</option>
                    <option value="TIME">Time</option>
                    <option value="QUANTITY">Quantity</option>
                    <option value="TEMPERATURE">Temperature</option>
                    <option value="PRESSURE">Pressure</option>
                    <option value="OTHER">Other</option>
                  </select>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Base Unit</label>
                    <input
                      type="text"
                      value={createForm.base_unit}
                      onChange={(e) => handleFormChange('base_unit', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      placeholder="e.g., M, KG (if this is a derived unit)"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Conversion Factor</label>
                    <input
                      type="number"
                      step="0.000001"
                      value={createForm.conversion_factor}
                      onChange={(e) => handleFormChange('conversion_factor', parseFloat(e.target.value) || 1.0)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      placeholder="1.0"
                    />
                  </div>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="is_active"
                    checked={createForm.is_active}
                    onChange={(e) => handleFormChange('is_active', e.target.checked)}
                    className="h-4 w-4 text-[#FF0808] focus:ring-[#FF0808] border-gray-300 rounded"
                  />
                  <label htmlFor="is_active" className="ml-2 block text-sm text-gray-900">
                    Active
                  </label>
                </div>
              </form>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowCreateForm(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleCreateUOM}
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-[#FF0808] text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
                >
                  {isSubmitting ? 'Creating...' : 'Create UoM'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}