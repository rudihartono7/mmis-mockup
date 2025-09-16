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
  XMarkIcon as X,
  DocumentTextIcon as Document,
  CogIcon as Cog
} from '@heroicons/react/24/outline';

// Mock data based on ITEM_SPECS table schema
interface ItemSpec {
  spec_id: number;
  spec_code: string;
  spec_name: string;
  spec_description?: string;
  spec_type: 'TEXT' | 'NUMBER' | 'BOOLEAN' | 'DATE' | 'LIST';
  data_type: 'VARCHAR' | 'INTEGER' | 'DECIMAL' | 'BOOLEAN' | 'DATE' | 'ENUM';
  max_length?: number;
  min_value?: number;
  max_value?: number;
  default_value?: string;
  is_required: boolean;
  is_searchable: boolean;
  display_order: number;
  validation_rule?: string;
  list_values?: string;
  category_id?: number;
  category_name?: string;
  is_active: boolean;
  created_date: string;
  created_by: string;
  modified_date?: string;
  modified_by?: string;
}

const mockSpecs: ItemSpec[] = [
  {
    spec_id: 1,
    spec_code: 'MATERIAL',
    spec_name: 'Material',
    spec_description: 'Material composition of the item',
    spec_type: 'LIST',
    data_type: 'ENUM',
    list_values: 'Steel,Aluminum,Plastic,Rubber,Ceramic,Composite',
    is_required: true,
    is_searchable: true,
    display_order: 1,
    category_id: 1,
    category_name: 'Mechanical Parts',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    spec_id: 2,
    spec_code: 'DIAMETER',
    spec_name: 'Diameter',
    spec_description: 'Outer diameter in millimeters',
    spec_type: 'NUMBER',
    data_type: 'DECIMAL',
    min_value: 0.1,
    max_value: 5000,
    is_required: false,
    is_searchable: true,
    display_order: 2,
    validation_rule: '^[0-9]+(\\.[0-9]+)?$',
    category_id: 1,
    category_name: 'Mechanical Parts',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    spec_id: 3,
    spec_code: 'LENGTH',
    spec_name: 'Length',
    spec_description: 'Length in millimeters',
    spec_type: 'NUMBER',
    data_type: 'DECIMAL',
    min_value: 0.1,
    max_value: 10000,
    is_required: false,
    is_searchable: true,
    display_order: 3,
    validation_rule: '^[0-9]+(\\.[0-9]+)?$',
    category_id: 1,
    category_name: 'Mechanical Parts',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    spec_id: 4,
    spec_code: 'WEIGHT',
    spec_name: 'Weight',
    spec_description: 'Weight in kilograms',
    spec_type: 'NUMBER',
    data_type: 'DECIMAL',
    min_value: 0.001,
    max_value: 50000,
    is_required: false,
    is_searchable: false,
    display_order: 4,
    validation_rule: '^[0-9]+(\\.[0-9]+)?$',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    spec_id: 5,
    spec_code: 'VOLTAGE',
    spec_name: 'Voltage Rating',
    spec_description: 'Electrical voltage rating in volts',
    spec_type: 'LIST',
    data_type: 'ENUM',
    list_values: '12V,24V,110V,220V,380V,440V,480V,600V',
    is_required: true,
    is_searchable: true,
    display_order: 1,
    category_id: 5,
    category_name: 'Electrical Components',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    spec_id: 6,
    spec_code: 'CURRENT',
    spec_name: 'Current Rating',
    spec_description: 'Maximum current rating in amperes',
    spec_type: 'NUMBER',
    data_type: 'DECIMAL',
    min_value: 0.1,
    max_value: 10000,
    is_required: true,
    is_searchable: true,
    display_order: 2,
    validation_rule: '^[0-9]+(\\.[0-9]+)?$',
    category_id: 5,
    category_name: 'Electrical Components',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    spec_id: 7,
    spec_code: 'POWER',
    spec_name: 'Power Rating',
    spec_description: 'Power rating in watts or kilowatts',
    spec_type: 'NUMBER',
    data_type: 'DECIMAL',
    min_value: 0.1,
    max_value: 100000,
    is_required: false,
    is_searchable: true,
    display_order: 3,
    validation_rule: '^[0-9]+(\\.[0-9]+)?$',
    category_id: 5,
    category_name: 'Electrical Components',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    spec_id: 8,
    spec_code: 'FREQUENCY',
    spec_name: 'Frequency',
    spec_description: 'Operating frequency in Hz',
    spec_type: 'LIST',
    data_type: 'ENUM',
    list_values: '50Hz,60Hz,400Hz,Variable',
    is_required: false,
    is_searchable: true,
    display_order: 4,
    category_id: 5,
    category_name: 'Electrical Components',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    spec_id: 9,
    spec_code: 'TEMP_RANGE',
    spec_name: 'Temperature Range',
    spec_description: 'Operating temperature range in Celsius',
    spec_type: 'TEXT',
    data_type: 'VARCHAR',
    max_length: 50,
    default_value: '-40°C to +85°C',
    is_required: false,
    is_searchable: false,
    display_order: 5,
    validation_rule: '^-?[0-9]+°C to -?[0-9]+°C$',
    category_id: 8,
    category_name: 'Instrumentation',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    spec_id: 10,
    spec_code: 'ACCURACY',
    spec_name: 'Accuracy',
    spec_description: 'Measurement accuracy percentage',
    spec_type: 'TEXT',
    data_type: 'VARCHAR',
    max_length: 20,
    default_value: '±0.1%',
    is_required: false,
    is_searchable: false,
    display_order: 6,
    validation_rule: '^±[0-9]+(\\.[0-9]+)?%$',
    category_id: 8,
    category_name: 'Instrumentation',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    spec_id: 11,
    spec_code: 'PRESSURE_RATING',
    spec_name: 'Pressure Rating',
    spec_description: 'Maximum working pressure in bar',
    spec_type: 'NUMBER',
    data_type: 'DECIMAL',
    min_value: 0.1,
    max_value: 1000,
    is_required: false,
    is_searchable: true,
    display_order: 7,
    validation_rule: '^[0-9]+(\\.[0-9]+)?$',
    category_id: 1,
    category_name: 'Mechanical Parts',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    spec_id: 12,
    spec_code: 'VISCOSITY',
    spec_name: 'Viscosity',
    spec_description: 'Kinematic viscosity at 40°C in cSt',
    spec_type: 'NUMBER',
    data_type: 'DECIMAL',
    min_value: 1,
    max_value: 10000,
    is_required: true,
    is_searchable: true,
    display_order: 1,
    validation_rule: '^[0-9]+(\\.[0-9]+)?$',
    category_id: 11,
    category_name: 'Chemicals & Lubricants',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    spec_id: 13,
    spec_code: 'FLASH_POINT',
    spec_name: 'Flash Point',
    spec_description: 'Flash point temperature in Celsius',
    spec_type: 'NUMBER',
    data_type: 'INTEGER',
    min_value: -50,
    max_value: 500,
    is_required: true,
    is_searchable: false,
    display_order: 2,
    validation_rule: '^-?[0-9]+$',
    category_id: 11,
    category_name: 'Chemicals & Lubricants',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    spec_id: 14,
    spec_code: 'PROTECTION_LEVEL',
    spec_name: 'Protection Level',
    spec_description: 'Safety protection level or standard',
    spec_type: 'LIST',
    data_type: 'ENUM',
    list_values: 'EN166,EN388,EN407,EN511,ANSI Z87.1,CSA Z94.3',
    is_required: true,
    is_searchable: true,
    display_order: 1,
    category_id: 13,
    category_name: 'Safety Equipment',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    spec_id: 15,
    spec_code: 'SIZE',
    spec_name: 'Size',
    spec_description: 'Standard size designation',
    spec_type: 'LIST',
    data_type: 'ENUM',
    list_values: 'XS,S,M,L,XL,XXL,XXXL',
    is_required: true,
    is_searchable: true,
    display_order: 2,
    category_id: 13,
    category_name: 'Safety Equipment',
    is_active: false,
    created_date: '2024-01-15',
    created_by: 'admin',
    modified_date: '2024-02-01',
    modified_by: 'admin'
  }
];

const getSpecTypeBadge = (type: string) => {
  const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
  switch (type) {
    case 'TEXT':
      return `${baseClasses} bg-blue-100 text-blue-800`;
    case 'NUMBER':
      return `${baseClasses} bg-green-100 text-green-800`;
    case 'BOOLEAN':
      return `${baseClasses} bg-yellow-100 text-yellow-800`;
    case 'DATE':
      return `${baseClasses} bg-purple-100 text-purple-800`;
    case 'LIST':
      return `${baseClasses} bg-orange-100 text-orange-800`;
    default:
      return `${baseClasses} bg-gray-100 text-gray-800`;
  }
};

const getDataTypeBadge = (type: string) => {
  const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
  switch (type) {
    case 'VARCHAR':
      return `${baseClasses} bg-indigo-100 text-indigo-800`;
    case 'INTEGER':
      return `${baseClasses} bg-emerald-100 text-emerald-800`;
    case 'DECIMAL':
      return `${baseClasses} bg-teal-100 text-teal-800`;
    case 'BOOLEAN':
      return `${baseClasses} bg-amber-100 text-amber-800`;
    case 'DATE':
      return `${baseClasses} bg-violet-100 text-violet-800`;
    case 'ENUM':
      return `${baseClasses} bg-rose-100 text-rose-800`;
    default:
      return `${baseClasses} bg-gray-100 text-gray-800`;
  }
};

export default function SpecsPage() {
  const [specs, setSpecs] = useState<ItemSpec[]>(mockSpecs);
  const [filteredSpecs, setFilteredSpecs] = useState<ItemSpec[]>(mockSpecs);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [requiredFilter, setRequiredFilter] = useState('ALL');
  const [selectedSpec, setSelectedSpec] = useState<ItemSpec | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter specs based on search and filters
  useEffect(() => {
    let filtered = specs;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(spec => 
        spec.spec_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        spec.spec_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (spec.spec_description && spec.spec_description.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (spec.category_name && spec.category_name.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Type filter
    if (typeFilter !== 'ALL') {
      filtered = filtered.filter(spec => spec.spec_type === typeFilter);
    }

    // Category filter
    if (categoryFilter !== 'ALL') {
      filtered = filtered.filter(spec => spec.category_id?.toString() === categoryFilter);
    }

    // Status filter
    if (statusFilter !== 'ALL') {
      const isActive = statusFilter === 'ACTIVE';
      filtered = filtered.filter(spec => spec.is_active === isActive);
    }

    // Required filter
    if (requiredFilter !== 'ALL') {
      const isRequired = requiredFilter === 'REQUIRED';
      filtered = filtered.filter(spec => spec.is_required === isRequired);
    }

    setFilteredSpecs(filtered);
    setCurrentPage(1);
  }, [specs, searchTerm, typeFilter, categoryFilter, statusFilter, requiredFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredSpecs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentSpecs = filteredSpecs.slice(startIndex, endIndex);

  const handleViewDetails = (spec: ItemSpec) => {
    setSelectedSpec(spec);
    setShowDetails(true);
  };

  const handleToggleStatus = (specId: number) => {
    setSpecs(prev => prev.map(spec => 
      spec.spec_id === specId 
        ? { ...spec, is_active: !spec.is_active, modified_date: new Date().toISOString().split('T')[0], modified_by: 'admin' }
        : spec
    ));
  };

  // Get unique categories for filter
  const categories = Array.from(new Set(specs.filter(spec => spec.category_name).map(spec => ({ id: spec.category_id, name: spec.category_name }))));

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Item Specifications</h1>
          <p className="text-gray-600 mt-1">Define and manage technical specifications for inventory items</p>
        </div>
        <button 
          onClick={() => setShowCreateForm(true)}
          className="bg-[#FF0808] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Specification
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search specifications..."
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
            <option value="TEXT">Text</option>
            <option value="NUMBER">Number</option>
            <option value="BOOLEAN">Boolean</option>
            <option value="DATE">Date</option>
            <option value="LIST">List</option>
          </select>

          {/* Category Filter */}
          <select
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="ALL">All Categories</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id?.toString()}>
                {cat.name}
              </option>
            ))}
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

          {/* Required Filter */}
          <select
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            value={requiredFilter}
            onChange={(e) => setRequiredFilter(e.target.value)}
          >
            <option value="ALL">All Fields</option>
            <option value="REQUIRED">Required</option>
            <option value="OPTIONAL">Optional</option>
          </select>

          {/* Filter Button */}
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-200 transition-colors">
            <Filter className="w-4 h-4" />
            Advanced
          </button>
        </div>
      </div>

      {/* Specifications Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Specification</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Data Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Required</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentSpecs.map((spec) => (
                <tr key={spec.spec_id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="flex-shrink-0">
                        {spec.spec_type === 'LIST' ? (
                          <Document className="w-5 h-5 text-orange-500" />
                        ) : (
                          <Cog className="w-5 h-5 text-blue-500" />
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{spec.spec_code}</div>
                        <div className="text-sm text-gray-500">{spec.spec_name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={getSpecTypeBadge(spec.spec_type)}>
                      {spec.spec_type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={getDataTypeBadge(spec.data_type)}>
                      {spec.data_type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {spec.category_name || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${spec.is_required ? 'bg-red-500' : 'bg-gray-400'}`}></div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        spec.is_required 
                          ? 'bg-red-100 text-red-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {spec.is_required ? 'Required' : 'Optional'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${spec.is_active ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        spec.is_active 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {spec.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDetails(spec)}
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
                        onClick={() => handleToggleStatus(spec.spec_id)}
                        className={`flex items-center gap-1 ${
                          spec.is_active 
                            ? 'text-red-600 hover:text-red-800' 
                            : 'text-green-600 hover:text-green-800'
                        }`}
                      >
                        {spec.is_active ? (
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
                <span className="font-medium">{Math.min(endIndex, filteredSpecs.length)}</span> of{' '}
                <span className="font-medium">{filteredSpecs.length}</span> results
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

      {/* Specification Details Modal */}
      {showDetails && selectedSpec && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Specification Details</h2>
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
                    <label className="text-sm font-medium text-gray-500">Specification Code</label>
                    <p className="text-sm text-gray-900">{selectedSpec.spec_code}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Specification Name</label>
                    <p className="text-sm text-gray-900">{selectedSpec.spec_name}</p>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-500">Description</label>
                  <p className="text-sm text-gray-900">{selectedSpec.spec_description || '-'}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Specification Type</label>
                    <span className={getSpecTypeBadge(selectedSpec.spec_type)}>
                      {selectedSpec.spec_type}
                    </span>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Data Type</label>
                    <span className={getDataTypeBadge(selectedSpec.data_type)}>
                      {selectedSpec.data_type}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Required</label>
                    <div className="flex items-center gap-2 mt-1">
                      <div className={`w-2 h-2 rounded-full ${selectedSpec.is_required ? 'bg-red-500' : 'bg-gray-400'}`}></div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        selectedSpec.is_required 
                          ? 'bg-red-100 text-red-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {selectedSpec.is_required ? 'Required' : 'Optional'}
                      </span>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Searchable</label>
                    <div className="flex items-center gap-2 mt-1">
                      <div className={`w-2 h-2 rounded-full ${selectedSpec.is_searchable ? 'bg-blue-500' : 'bg-gray-400'}`}></div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        selectedSpec.is_searchable 
                          ? 'bg-blue-100 text-blue-800' 
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {selectedSpec.is_searchable ? 'Searchable' : 'Not Searchable'}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Display Order</label>
                    <p className="text-sm text-gray-900">{selectedSpec.display_order}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Category</label>
                    <p className="text-sm text-gray-900">{selectedSpec.category_name || '-'}</p>
                  </div>
                </div>
                
                {selectedSpec.max_length && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">Maximum Length</label>
                    <p className="text-sm text-gray-900">{selectedSpec.max_length} characters</p>
                  </div>
                )}
                
                {(selectedSpec.min_value !== undefined || selectedSpec.max_value !== undefined) && (
                  <div className="grid grid-cols-2 gap-4">
                    {selectedSpec.min_value !== undefined && (
                      <div>
                        <label className="text-sm font-medium text-gray-500">Minimum Value</label>
                        <p className="text-sm text-gray-900">{selectedSpec.min_value}</p>
                      </div>
                    )}
                    {selectedSpec.max_value !== undefined && (
                      <div>
                        <label className="text-sm font-medium text-gray-500">Maximum Value</label>
                        <p className="text-sm text-gray-900">{selectedSpec.max_value}</p>
                      </div>
                    )}
                  </div>
                )}
                
                {selectedSpec.default_value && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">Default Value</label>
                    <p className="text-sm text-gray-900 font-mono bg-gray-50 p-2 rounded">{selectedSpec.default_value}</p>
                  </div>
                )}
                
                {selectedSpec.validation_rule && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">Validation Rule</label>
                    <p className="text-sm text-gray-900 font-mono bg-gray-50 p-2 rounded">{selectedSpec.validation_rule}</p>
                  </div>
                )}
                
                {selectedSpec.list_values && (
                  <div>
                    <label className="text-sm font-medium text-gray-500">List Values</label>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {selectedSpec.list_values.split(',').map((value, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-xs">
                          {value.trim()}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                <div>
                  <label className="text-sm font-medium text-gray-500">Status</label>
                  <div className="flex items-center gap-2 mt-1">
                    <div className={`w-2 h-2 rounded-full ${selectedSpec.is_active ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      selectedSpec.is_active 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {selectedSpec.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Created Date</label>
                    <p className="text-sm text-gray-900">{selectedSpec.created_date}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Created By</label>
                    <p className="text-sm text-gray-900">{selectedSpec.created_by}</p>
                  </div>
                </div>
                
                {selectedSpec.modified_date && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Modified Date</label>
                      <p className="text-sm text-gray-900">{selectedSpec.modified_date}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Modified By</label>
                      <p className="text-sm text-gray-900">{selectedSpec.modified_by}</p>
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
                  Edit Specification
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Specification Form Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Create New Specification</h2>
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
                    <label className="block text-sm font-medium text-gray-700 mb-1">Specification Code *</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      placeholder="e.g., MATERIAL"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Specification Name *</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      placeholder="e.g., Material"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                    rows={3}
                    placeholder="Description of the specification"
                  ></textarea>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Specification Type *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent" required>
                      <option value="">Select Type</option>
                      <option value="TEXT">Text</option>
                      <option value="NUMBER">Number</option>
                      <option value="BOOLEAN">Boolean</option>
                      <option value="DATE">Date</option>
                      <option value="LIST">List</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Data Type *</label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent" required>
                      <option value="">Select Data Type</option>
                      <option value="VARCHAR">VARCHAR</option>
                      <option value="INTEGER">INTEGER</option>
                      <option value="DECIMAL">DECIMAL</option>
                      <option value="BOOLEAN">BOOLEAN</option>
                      <option value="DATE">DATE</option>
                      <option value="ENUM">ENUM</option>
                    </select>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Max Length</label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      placeholder="e.g., 255"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Min Value</label>
                    <input
                      type="number"
                      step="any"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      placeholder="e.g., 0"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Max Value</label>
                    <input
                      type="number"
                      step="any"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      placeholder="e.g., 1000"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Default Value</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      placeholder="Default value"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Display Order</label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      placeholder="e.g., 1"
                      defaultValue={1}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Validation Rule (Regex)</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                    placeholder="e.g., ^[0-9]+(\\.[0-9]+)?$"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">List Values (comma-separated)</label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                    placeholder="e.g., Steel,Aluminum,Plastic,Rubber"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent">
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="is_required"
                      className="h-4 w-4 text-[#FF0808] focus:ring-[#FF0808] border-gray-300 rounded"
                    />
                    <label htmlFor="is_required" className="ml-2 block text-sm text-gray-900">
                      Required
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="is_searchable"
                      className="h-4 w-4 text-[#FF0808] focus:ring-[#FF0808] border-gray-300 rounded"
                    />
                    <label htmlFor="is_searchable" className="ml-2 block text-sm text-gray-900">
                      Searchable
                    </label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="is_active"
                      className="h-4 w-4 text-[#FF0808] focus:ring-[#FF0808] border-gray-300 rounded"
                      defaultChecked
                    />
                    <label htmlFor="is_active" className="ml-2 block text-sm text-gray-900">
                      Active
                    </label>
                  </div>
                </div>
              </form>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowCreateForm(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-[#FF0808] text-white rounded-lg hover:bg-red-700">
                  Create Specification
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}