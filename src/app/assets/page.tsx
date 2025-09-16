'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  MagnifyingGlassIcon as Search,
  FunnelIcon as Filter,
  PlusIcon as Plus,
  PencilIcon as Edit,
  EyeIcon as Eye,
  MapPinIcon as MapPin,
  ChartBarIcon as Activity,
  ExclamationTriangleIcon as AlertTriangle,
  CheckCircleIcon as CheckCircle,
  ClockIcon as Clock,
  CogIcon as Settings
} from '@heroicons/react/24/outline';

// Mock data based on ASSETS table schema
interface Asset {
  asset_id: number;
  asset_num: string;
  description: string;
  long_description?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE' | 'RETIRED';
  asset_type: string;
  location: string;
  manufacturer?: string;
  model?: string;
  serial_number?: string;
  criticality: 1 | 2 | 3 | 4 | 5;
  purchase_date?: string;
  installation_date?: string;
  last_inspection_date?: string;
  next_inspection_date?: string;
  operating_hours?: number;
  hierarchy_path: string;
  created_date: string;
  created_by: string;
}

const mockAssets: Asset[] = [
  {
    asset_id: 1,
    asset_num: 'PUMP-001',
    description: 'Centrifugal Water Pump #1',
    long_description: 'Primary water circulation pump for cooling system',
    status: 'ACTIVE',
    asset_type: 'Rotating Equipment',
    location: 'Plant A - Pump House',
    manufacturer: 'Grundfos',
    model: 'CR 32-4',
    serial_number: 'GF2024001',
    criticality: 4,
    purchase_date: '2023-01-15',
    installation_date: '2023-02-01',
    last_inspection_date: '2024-11-01',
    next_inspection_date: '2025-02-01',
    operating_hours: 8760,
    hierarchy_path: 'SITE01/PLANTA/PUMPHOUSE/PUMP001',
    created_date: '2023-01-10',
    created_by: 'admin'
  },
  {
    asset_id: 2,
    asset_num: 'MOTOR-001',
    description: 'Electric Motor 50HP',
    long_description: 'Main drive motor for conveyor system',
    status: 'MAINTENANCE',
    asset_type: 'Electrical Equipment',
    location: 'Plant A - Production Line 1',
    manufacturer: 'Siemens',
    model: 'IE3-50HP',
    serial_number: 'SM2024002',
    criticality: 5,
    purchase_date: '2023-03-20',
    installation_date: '2023-04-05',
    last_inspection_date: '2024-10-15',
    next_inspection_date: '2025-01-15',
    operating_hours: 7200,
    hierarchy_path: 'SITE01/PLANTA/PRODLINE1/MOTOR001',
    created_date: '2023-03-15',
    created_by: 'admin'
  },
  {
    asset_id: 3,
    asset_num: 'VALVE-001',
    description: 'Control Valve 6 inch',
    long_description: 'Main process control valve for steam line',
    status: 'ACTIVE',
    asset_type: 'Instrumentation',
    location: 'Plant A - Steam Distribution',
    manufacturer: 'Fisher',
    model: 'ED-6000',
    serial_number: 'FS2024003',
    criticality: 3,
    purchase_date: '2023-05-10',
    installation_date: '2023-05-25',
    last_inspection_date: '2024-09-20',
    next_inspection_date: '2024-12-20',
    operating_hours: 6500,
    hierarchy_path: 'SITE01/PLANTA/STEAMDIST/VALVE001',
    created_date: '2023-05-05',
    created_by: 'admin'
  },
  {
    asset_id: 4,
    asset_num: 'COMP-001',
    description: 'Air Compressor 100CFM',
    long_description: 'Main plant air compressor for pneumatic systems',
    status: 'ACTIVE',
    asset_type: 'Rotating Equipment',
    location: 'Plant A - Utility Room',
    manufacturer: 'Atlas Copco',
    model: 'GA-100',
    serial_number: 'AC2024004',
    criticality: 4,
    purchase_date: '2023-07-01',
    installation_date: '2023-07-15',
    last_inspection_date: '2024-11-10',
    next_inspection_date: '2025-02-10',
    operating_hours: 5800,
    hierarchy_path: 'SITE01/PLANTA/UTILITY/COMP001',
    created_date: '2023-06-25',
    created_by: 'admin'
  },
  {
    asset_id: 5,
    asset_num: 'TANK-001',
    description: 'Storage Tank 5000L',
    long_description: 'Chemical storage tank for process water treatment',
    status: 'INACTIVE',
    asset_type: 'Static Equipment',
    location: 'Plant A - Chemical Storage',
    manufacturer: 'Polytech',
    model: 'PT-5000',
    serial_number: 'PT2024005',
    criticality: 2,
    purchase_date: '2023-09-15',
    installation_date: '2023-10-01',
    last_inspection_date: '2024-08-15',
    next_inspection_date: '2024-11-15',
    operating_hours: 0,
    hierarchy_path: 'SITE01/PLANTA/CHEMSTORAGE/TANK001',
    created_date: '2023-09-10',
    created_by: 'admin'
  }
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'ACTIVE':
      return <CheckCircle className="w-4 h-4 text-green-500" />;
    case 'MAINTENANCE':
      return <Settings className="w-4 h-4 text-yellow-500" />;
    case 'INACTIVE':
      return <Clock className="w-4 h-4 text-gray-500" />;
    case 'RETIRED':
      return <AlertTriangle className="w-4 h-4 text-red-500" />;
    default:
      return <CheckCircle className="w-4 h-4 text-gray-500" />;
  }
};

const getStatusBadge = (status: string) => {
  const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
  switch (status) {
    case 'ACTIVE':
      return `${baseClasses} bg-green-100 text-green-800`;
    case 'MAINTENANCE':
      return `${baseClasses} bg-yellow-100 text-yellow-800`;
    case 'INACTIVE':
      return `${baseClasses} bg-gray-100 text-gray-800`;
    case 'RETIRED':
      return `${baseClasses} bg-red-100 text-red-800`;
    default:
      return `${baseClasses} bg-gray-100 text-gray-800`;
  }
};

const getCriticalityBadge = (criticality: number) => {
  const baseClasses = "px-2 py-1 rounded text-xs font-medium";
  if (criticality >= 4) {
    return `${baseClasses} bg-red-100 text-red-800`;
  } else if (criticality === 3) {
    return `${baseClasses} bg-yellow-100 text-yellow-800`;
  } else {
    return `${baseClasses} bg-green-100 text-green-800`;
  }
};

export default function AssetsPage() {
  const router = useRouter();
  const [assets, setAssets] = useState<Asset[]>(mockAssets);
  const [filteredAssets, setFilteredAssets] = useState<Asset[]>(mockAssets);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [criticalityFilter, setCriticalityFilter] = useState('ALL');
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Create form state
  const [createForm, setCreateForm] = useState({
    asset_num: '',
    description: '',
    long_description: '',
    status: 'ACTIVE' as Asset['status'],
    asset_type: '',
    location: '',
    manufacturer: '',
    model: '',
    serial_number: '',
    criticality: 3 as Asset['criticality'],
    purchase_date: '',
    installation_date: '',
    operating_hours: 0,
    hierarchy_path: ''
  });

  // Filter assets based on search and filters
  useEffect(() => {
    let filtered = assets;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(asset => 
        asset.asset_num.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        asset.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (asset.manufacturer && asset.manufacturer.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Status filter
    if (statusFilter !== 'ALL') {
      filtered = filtered.filter(asset => asset.status === statusFilter);
    }

    // Type filter
    if (typeFilter !== 'ALL') {
      filtered = filtered.filter(asset => asset.asset_type === typeFilter);
    }

    // Criticality filter
    if (criticalityFilter !== 'ALL') {
      filtered = filtered.filter(asset => asset.criticality.toString() === criticalityFilter);
    }

    setFilteredAssets(filtered);
    setCurrentPage(1);
  }, [assets, searchTerm, statusFilter, typeFilter, criticalityFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredAssets.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentAssets = filteredAssets.slice(startIndex, endIndex);

  const handleViewDetails = (asset: Asset) => {
    router.push(`/assets/${asset.asset_id}`);
  };

  // Handle form changes
  const handleFormChange = (field: string, value: any) => {
    setCreateForm(prev => ({ ...prev, [field]: value }));
  };

  // Handle create asset
  const handleCreateAsset = async () => {
    if (!createForm.asset_num || !createForm.description || !createForm.asset_type || !createForm.location) {
      alert('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Generate new asset ID
      const newAssetId = Math.max(...assets.map(a => a.asset_id)) + 1;
      
      // Create new asset
      const newAsset: Asset = {
        asset_id: newAssetId,
        ...createForm,
        created_date: new Date().toISOString().split('T')[0],
        created_by: 'current_user'
      };
      
      // Add to assets list
      setAssets(prev => [newAsset, ...prev]);
      
      // Reset form and close modal
      setCreateForm({
        asset_num: '',
        description: '',
        long_description: '',
        status: 'ACTIVE',
        asset_type: '',
        location: '',
        manufacturer: '',
        model: '',
        serial_number: '',
        criticality: 3,
        purchase_date: '',
        installation_date: '',
        operating_hours: 0,
        hierarchy_path: ''
      });
      setShowCreateForm(false);
      
      alert('Asset created successfully!');
    } catch (error) {
      alert('Error creating asset. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const uniqueTypes = [...new Set(assets.map(asset => asset.asset_type))];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Assets Registry</h1>
          <p className="text-gray-600 mt-1">Manage and monitor all organizational assets</p>
        </div>
        <button 
          onClick={() => router.push('/assets/register')}
          className="bg-[#FF0808] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Asset
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search assets..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Status Filter */}
          <select
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">All Status</option>
            <option value="ACTIVE">Active</option>
            <option value="MAINTENANCE">Maintenance</option>
            <option value="INACTIVE">Inactive</option>
            <option value="RETIRED">Retired</option>
          </select>

          {/* Type Filter */}
          <select
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
          >
            <option value="ALL">All Types</option>
            {uniqueTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>

          {/* Criticality Filter */}
          <select
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            value={criticalityFilter}
            onChange={(e) => setCriticalityFilter(e.target.value)}
          >
            <option value="ALL">All Criticality</option>
            <option value="5">Critical (5)</option>
            <option value="4">High (4)</option>
            <option value="3">Medium (3)</option>
            <option value="2">Low (2)</option>
            <option value="1">Very Low (1)</option>
          </select>

          {/* Filter Button */}
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-200 transition-colors">
            <Filter className="w-4 h-4" />
            Advanced
          </button>
        </div>
      </div>

      {/* Assets Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Asset</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Criticality</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Manufacturer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Operating Hours</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Next Inspection</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentAssets.map((asset) => (
                <tr key={asset.asset_id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{asset.asset_num}</div>
                      <div className="text-sm text-gray-500">{asset.description}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(asset.status)}
                      <span className={getStatusBadge(asset.status)}>{asset.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{asset.asset_type}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-900">{asset.location}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={getCriticalityBadge(asset.criticality)}>Level {asset.criticality}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {asset.manufacturer || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <Activity className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-900">{asset.operating_hours?.toLocaleString() || 0} hrs</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {asset.next_inspection_date || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDetails(asset)}
                        className="text-[#FF0808] hover:text-red-700 flex items-center gap-1"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                      <button className="text-gray-600 hover:text-gray-800 flex items-center gap-1">
                        <Edit className="w-4 h-4" />
                        Edit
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
                <span className="font-medium">{Math.min(endIndex, filteredAssets.length)}</span> of{' '}
                <span className="font-medium">{filteredAssets.length}</span> results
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

      {/* Asset Details Modal */}
      {showDetails && selectedAsset && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Asset Details</h2>
                <button
                  onClick={() => setShowDetails(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Asset Number</label>
                      <p className="text-sm text-gray-900">{selectedAsset.asset_num}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Description</label>
                      <p className="text-sm text-gray-900">{selectedAsset.description}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Long Description</label>
                      <p className="text-sm text-gray-900">{selectedAsset.long_description || '-'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Status</label>
                      <div className="flex items-center gap-2 mt-1">
                        {getStatusIcon(selectedAsset.status)}
                        <span className={getStatusBadge(selectedAsset.status)}>{selectedAsset.status}</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Asset Type</label>
                      <p className="text-sm text-gray-900">{selectedAsset.asset_type}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Criticality</label>
                      <span className={getCriticalityBadge(selectedAsset.criticality)}>Level {selectedAsset.criticality}</span>
                    </div>
                  </div>
                </div>

                {/* Technical Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Technical Information</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Manufacturer</label>
                      <p className="text-sm text-gray-900">{selectedAsset.manufacturer || '-'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Model</label>
                      <p className="text-sm text-gray-900">{selectedAsset.model || '-'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Serial Number</label>
                      <p className="text-sm text-gray-900">{selectedAsset.serial_number || '-'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Purchase Date</label>
                      <p className="text-sm text-gray-900">{selectedAsset.purchase_date || '-'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Installation Date</label>
                      <p className="text-sm text-gray-900">{selectedAsset.installation_date || '-'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Operating Hours</label>
                      <p className="text-sm text-gray-900">{selectedAsset.operating_hours?.toLocaleString() || 0} hours</p>
                    </div>
                  </div>
                </div>

                {/* Location Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Location Information</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Location</label>
                      <p className="text-sm text-gray-900">{selectedAsset.location}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Hierarchy Path</label>
                      <p className="text-sm text-gray-900 font-mono">{selectedAsset.hierarchy_path}</p>
                    </div>
                  </div>
                </div>

                {/* Maintenance Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Maintenance Information</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Last Inspection</label>
                      <p className="text-sm text-gray-900">{selectedAsset.last_inspection_date || '-'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Next Inspection</label>
                      <p className="text-sm text-gray-900">{selectedAsset.next_inspection_date || '-'}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowDetails(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Close
                </button>
                <button className="px-4 py-2 bg-[#FF0808] text-white rounded-lg hover:bg-red-700">
                  Edit Asset
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Asset Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Create New Asset</h2>
                <button
                  onClick={() => setShowCreateForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Asset Number *</label>
                      <input
                        type="text"
                        value={createForm.asset_num}
                        onChange={(e) => handleFormChange('asset_num', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        placeholder="Enter asset number"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                      <input
                        type="text"
                        value={createForm.description}
                        onChange={(e) => handleFormChange('description', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        placeholder="Enter asset description"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Long Description</label>
                      <textarea
                        value={createForm.long_description}
                        onChange={(e) => handleFormChange('long_description', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        placeholder="Enter detailed description"
                        rows={3}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <select
                        value={createForm.status}
                        onChange={(e) => handleFormChange('status', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      >
                        <option value="ACTIVE">Active</option>
                        <option value="INACTIVE">Inactive</option>
                        <option value="MAINTENANCE">Maintenance</option>
                        <option value="RETIRED">Retired</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Asset Type *</label>
                      <select
                        value={createForm.asset_type}
                        onChange={(e) => handleFormChange('asset_type', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        required
                      >
                        <option value="">Select asset type</option>
                        <option value="Rotating Equipment">Rotating Equipment</option>
                        <option value="Electrical Equipment">Electrical Equipment</option>
                        <option value="Instrumentation">Instrumentation</option>
                        <option value="Static Equipment">Static Equipment</option>
                        <option value="HVAC System">HVAC System</option>
                        <option value="Safety System">Safety System</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Criticality</label>
                      <select
                        value={createForm.criticality}
                        onChange={(e) => handleFormChange('criticality', parseInt(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      >
                        <option value={1}>Very Low (1)</option>
                        <option value={2}>Low (2)</option>
                        <option value={3}>Medium (3)</option>
                        <option value={4}>High (4)</option>
                        <option value={5}>Critical (5)</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Technical Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Technical Information</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Manufacturer</label>
                      <input
                        type="text"
                        value={createForm.manufacturer}
                        onChange={(e) => handleFormChange('manufacturer', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        placeholder="Enter manufacturer"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Model</label>
                      <input
                        type="text"
                        value={createForm.model}
                        onChange={(e) => handleFormChange('model', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        placeholder="Enter model"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Serial Number</label>
                      <input
                        type="text"
                        value={createForm.serial_number}
                        onChange={(e) => handleFormChange('serial_number', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        placeholder="Enter serial number"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Purchase Date</label>
                      <input
                        type="date"
                        value={createForm.purchase_date}
                        onChange={(e) => handleFormChange('purchase_date', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Installation Date</label>
                      <input
                        type="date"
                        value={createForm.installation_date}
                        onChange={(e) => handleFormChange('installation_date', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Operating Hours</label>
                      <input
                        type="number"
                        value={createForm.operating_hours}
                        onChange={(e) => handleFormChange('operating_hours', parseInt(e.target.value) || 0)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        placeholder="Enter operating hours"
                        min="0"
                      />
                    </div>
                  </div>
                </div>

                {/* Location Information */}
                <div className="space-y-4 md:col-span-2">
                  <h3 className="text-lg font-semibold text-gray-900">Location Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                      <input
                        type="text"
                        value={createForm.location}
                        onChange={(e) => handleFormChange('location', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        placeholder="Enter location"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Hierarchy Path</label>
                      <input
                        type="text"
                        value={createForm.hierarchy_path}
                        onChange={(e) => handleFormChange('hierarchy_path', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        placeholder="e.g., SITE01/PLANTA/AREA/ASSET"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowCreateForm(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateAsset}
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-[#FF0808] text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Creating...
                    </>
                  ) : (
                    'Create Asset'
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}