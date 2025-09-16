'use client';

import React, { useState, useMemo } from 'react';
import {
  MagnifyingGlassIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  FunnelIcon,
  ArrowDownTrayIcon,
  BuildingStorefrontIcon,
  CubeIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  XMarkIcon,
  MapPinIcon,
  UserIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';

// Interfaces
interface StoreroomItem {
  id: string;
  itemCode: string;
  itemName: string;
  description: string;
  category: string;
  unitOfMeasure: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  reorderPoint: number;
  unitCost: number;
  totalValue: number;
  lastUpdated: string;
  supplier: string;
  location: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock' | 'Overstock';
}

interface Storeroom {
  id: string;
  name: string;
  code: string;
  location: string;
  manager: string;
  capacity: number;
  currentUtilization: number;
  totalItems: number;
  totalValue: number;
  status: 'Active' | 'Inactive' | 'Maintenance';
  description: string;
  createdDate: string;
  lastAudit: string;
  items: StoreroomItem[];
}

// Mock Data
const mockStorerooms: Storeroom[] = [
  {
    id: '1',
    name: 'Main Warehouse',
    code: 'MW-001',
    location: 'Building A, Floor 1',
    manager: 'John Smith',
    capacity: 10000,
    currentUtilization: 7500,
    totalItems: 245,
    totalValue: 125000,
    status: 'Active',
    description: 'Primary storage facility for general maintenance items',
    createdDate: '2023-01-15',
    lastAudit: '2024-01-10',
    items: [
      {
        id: '1',
        itemCode: 'BRG-001',
        itemName: 'Ball Bearing 6205',
        description: 'Deep groove ball bearing, 25x52x15mm',
        category: 'Bearings',
        unitOfMeasure: 'pcs',
        currentStock: 150,
        minStock: 50,
        maxStock: 300,
        reorderPoint: 75,
        unitCost: 25.50,
        totalValue: 3825,
        lastUpdated: '2024-01-15',
        supplier: 'SKF Industrial',
        location: 'A1-B2-S3',
        status: 'In Stock'
      },
      {
        id: '2',
        itemCode: 'FLT-002',
        itemName: 'Oil Filter OF-450',
        description: 'Hydraulic oil filter cartridge',
        category: 'Filters',
        unitOfMeasure: 'pcs',
        currentStock: 25,
        minStock: 30,
        maxStock: 100,
        reorderPoint: 40,
        unitCost: 45.00,
        totalValue: 1125,
        lastUpdated: '2024-01-14',
        supplier: 'Parker Hannifin',
        location: 'A2-B1-S5',
        status: 'Low Stock'
      }
    ]
  },
  {
    id: '2',
    name: 'Electrical Parts Store',
    code: 'EPS-002',
    location: 'Building B, Floor 2',
    manager: 'Sarah Johnson',
    capacity: 5000,
    currentUtilization: 3200,
    totalItems: 180,
    totalValue: 85000,
    status: 'Active',
    description: 'Specialized storage for electrical components and spare parts',
    createdDate: '2023-02-20',
    lastAudit: '2024-01-08',
    items: [
      {
        id: '3',
        itemCode: 'MTR-003',
        itemName: '3-Phase Motor 5HP',
        description: 'Industrial electric motor, 1800 RPM',
        category: 'Motors',
        unitOfMeasure: 'pcs',
        currentStock: 8,
        minStock: 5,
        maxStock: 15,
        reorderPoint: 7,
        unitCost: 850.00,
        totalValue: 6800,
        lastUpdated: '2024-01-12',
        supplier: 'Siemens',
        location: 'B2-A1-S1',
        status: 'In Stock'
      }
    ]
  },
  {
    id: '3',
    name: 'Chemical Storage',
    code: 'CS-003',
    location: 'Building C, Ground Floor',
    manager: 'Mike Wilson',
    capacity: 3000,
    currentUtilization: 2800,
    totalItems: 95,
    totalValue: 45000,
    status: 'Active',
    description: 'Secure storage for chemicals and hazardous materials',
    createdDate: '2023-03-10',
    lastAudit: '2024-01-05',
    items: []
  }
];

const StoreroomsPage: React.FC = () => {
  const [storerooms, setStorerooms] = useState<Storeroom[]>(mockStorerooms);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedStoreroom, setSelectedStoreroom] = useState<Storeroom | null>(null);
  const [showStoreroomModal, setShowStoreroomModal] = useState(false);
  const [showItemModal, setShowItemModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<StoreroomItem | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [activeTab, setActiveTab] = useState<'overview' | 'items'>('overview');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createForm, setCreateForm] = useState({
    name: '',
    code: '',
    location: '',
    manager: '',
    capacity: '',
    description: '',
    status: 'Active' as 'Active' | 'Inactive' | 'Maintenance'
  });

  // Form handling functions
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setCreateForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const generateStoreroomId = () => {
    const maxId = Math.max(...storerooms.map(s => parseInt(s.id)));
    return (maxId + 1).toString();
  };

  const handleCreateStoreroom = async () => {
    // Validation
    if (!createForm.name.trim() || !createForm.code.trim() || !createForm.location.trim() || 
        !createForm.manager.trim() || !createForm.capacity.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    // Check for duplicate code
    if (storerooms.some(s => s.code.toLowerCase() === createForm.code.toLowerCase())) {
      alert('Storeroom code already exists');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newStoreroom: Storeroom = {
        id: generateStoreroomId(),
        name: createForm.name.trim(),
        code: createForm.code.trim().toUpperCase(),
        location: createForm.location.trim(),
        manager: createForm.manager.trim(),
        capacity: parseInt(createForm.capacity),
        currentUtilization: 0,
        totalItems: 0,
        totalValue: 0,
        status: createForm.status,
        description: createForm.description.trim(),
        createdDate: new Date().toISOString().split('T')[0],
        lastAudit: '',
        items: []
      };

      setStorerooms(prev => [...prev, newStoreroom]);
      setShowCreateForm(false);
      setCreateForm({
        name: '',
        code: '',
        location: '',
        manager: '',
        capacity: '',
        description: '',
        status: 'Active'
      });
    } catch (error) {
      console.error('Error creating storeroom:', error);
      alert('Failed to create storeroom. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter storerooms
  const filteredStorerooms = useMemo(() => {
    return storerooms.filter(storeroom => {
      const matchesSearch = storeroom.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           storeroom.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           storeroom.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           storeroom.manager.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || storeroom.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [storerooms, searchTerm, statusFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredStorerooms.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedStorerooms = filteredStorerooms.slice(startIndex, startIndex + itemsPerPage);

  // Helper functions
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-green-600 bg-green-100';
      case 'Inactive': return 'text-gray-600 bg-gray-100';
      case 'Maintenance': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getItemStatusColor = (status: string) => {
    switch (status) {
      case 'In Stock': return 'text-green-600 bg-green-100';
      case 'Low Stock': return 'text-yellow-600 bg-yellow-100';
      case 'Out of Stock': return 'text-red-600 bg-red-100';
      case 'Overstock': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getUtilizationPercentage = (current: number, capacity: number) => {
    return Math.round((current / capacity) * 100);
  };

  // Calculate summary statistics
  const totalStorerooms = storerooms.length;
  const activeStorerooms = storerooms.filter(s => s.status === 'Active').length;
  const totalValue = storerooms.reduce((sum, s) => sum + s.totalValue, 0);
  const totalItems = storerooms.reduce((sum, s) => sum + s.totalItems, 0);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Storerooms</h1>
            <p className="text-gray-600 mt-2">Manage inventory locations and stock levels</p>
          </div>
          <div className="flex space-x-3">
            <button className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
              <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
              Export
            </button>
            <button 
              onClick={() => setShowCreateForm(true)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              Add Storeroom
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <BuildingStorefrontIcon className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Storerooms</p>
              <p className="text-2xl font-bold text-gray-900">{totalStorerooms}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <CheckCircleIcon className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Storerooms</p>
              <p className="text-2xl font-bold text-gray-900">{activeStorerooms}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <CubeIcon className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Items</p>
              <p className="text-2xl font-bold text-gray-900">{totalItems.toLocaleString()}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="h-8 w-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Value</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalValue)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div className="flex-1 max-w-lg">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search storerooms..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <FunnelIcon className="h-5 w-5 text-gray-400" />
              <select
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Maintenance">Maintenance</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Storerooms Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Storeroom
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Manager
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Utilization
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Items
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Value
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedStorerooms.map((storeroom) => {
                const utilizationPercent = getUtilizationPercentage(storeroom.currentUtilization, storeroom.capacity);
                return (
                  <tr key={storeroom.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{storeroom.name}</div>
                        <div className="text-sm text-gray-500">{storeroom.code}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <MapPinIcon className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">{storeroom.location}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <UserIcon className="h-4 w-4 text-gray-400 mr-2" />
                        <span className="text-sm text-gray-900">{storeroom.manager}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            utilizationPercent > 90 ? 'bg-red-600' :
                            utilizationPercent > 75 ? 'bg-yellow-600' : 'bg-green-600'
                          }`}
                          style={{ width: `${utilizationPercent}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500 mt-1">{utilizationPercent}%</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {storeroom.totalItems}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatCurrency(storeroom.totalValue)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(storeroom.status)}`}>
                        {storeroom.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => {
                            setSelectedStoreroom(storeroom);
                            setShowStoreroomModal(true);
                          }}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <EyeIcon className="h-4 w-4" />
                        </button>
                        <button className="text-green-600 hover:text-green-900">
                          <PencilIcon className="h-4 w-4" />
                        </button>
                        <button className="text-red-600 hover:text-red-900">
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
            <div className="flex-1 flex justify-between sm:hidden">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
              >
                Previous
              </button>
              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
              >
                Next
              </button>
            </div>
            <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p className="text-sm text-gray-700">
                  Showing <span className="font-medium">{startIndex + 1}</span> to{' '}
                  <span className="font-medium">{Math.min(startIndex + itemsPerPage, filteredStorerooms.length)}</span> of{' '}
                  <span className="font-medium">{filteredStorerooms.length}</span> results
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                  >
                    Previous
                  </button>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                        page === currentPage
                          ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                          : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                  >
                    Next
                  </button>
                </nav>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Storeroom Details Modal */}
      {showStoreroomModal && selectedStoreroom && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                {selectedStoreroom.name} Details
              </h3>
              <button
                onClick={() => setShowStoreroomModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            {/* Tab Navigation */}
            <div className="border-b border-gray-200 mb-6">
              <nav className="-mb-px flex space-x-8">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'overview'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('items')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'items'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Items ({selectedStoreroom.items.length})
                </button>
              </nav>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Basic Information</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm text-gray-500">Code</label>
                        <p className="text-sm font-medium text-gray-900">{selectedStoreroom.code}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Location</label>
                        <p className="text-sm font-medium text-gray-900">{selectedStoreroom.location}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Manager</label>
                        <p className="text-sm font-medium text-gray-900">{selectedStoreroom.manager}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Status</label>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedStoreroom.status)}`}>
                          {selectedStoreroom.status}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Capacity & Utilization</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm text-gray-500">Capacity</label>
                        <p className="text-sm font-medium text-gray-900">{selectedStoreroom.capacity.toLocaleString()} sq ft</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Current Utilization</label>
                        <p className="text-sm font-medium text-gray-900">{selectedStoreroom.currentUtilization.toLocaleString()} sq ft</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Utilization Rate</label>
                        <div className="flex items-center space-x-2">
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                getUtilizationPercentage(selectedStoreroom.currentUtilization, selectedStoreroom.capacity) > 90 ? 'bg-red-600' :
                                getUtilizationPercentage(selectedStoreroom.currentUtilization, selectedStoreroom.capacity) > 75 ? 'bg-yellow-600' : 'bg-green-600'
                              }`}
                              style={{ width: `${getUtilizationPercentage(selectedStoreroom.currentUtilization, selectedStoreroom.capacity)}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-gray-900">
                            {getUtilizationPercentage(selectedStoreroom.currentUtilization, selectedStoreroom.capacity)}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Description</h4>
                  <p className="text-sm text-gray-700">{selectedStoreroom.description}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="text-sm text-gray-500">Total Items</label>
                    <p className="text-lg font-semibold text-gray-900">{selectedStoreroom.totalItems}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Total Value</label>
                    <p className="text-lg font-semibold text-gray-900">{formatCurrency(selectedStoreroom.totalValue)}</p>
                  </div>
                  <div>
                    <label className="text-sm text-gray-500">Last Audit</label>
                    <p className="text-lg font-semibold text-gray-900">{formatDate(selectedStoreroom.lastAudit)}</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'items' && (
              <div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Item
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Category
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Stock
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Value
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {selectedStoreroom.items.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{item.itemName}</div>
                              <div className="text-sm text-gray-500">{item.itemCode}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {item.category}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">{item.currentStock} {item.unitOfMeasure}</div>
                            <div className="text-xs text-gray-500">Min: {item.minStock} | Max: {item.maxStock}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatCurrency(item.totalValue)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getItemStatusColor(item.status)}`}>
                              {item.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button
                              onClick={() => {
                                setSelectedItem(item);
                                setShowItemModal(true);
                              }}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <EyeIcon className="h-4 w-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {selectedStoreroom.items.length === 0 && (
                  <div className="text-center py-8">
                    <CubeIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No items</h3>
                    <p className="mt-1 text-sm text-gray-500">This storeroom doesn't have any items yet.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Item Details Modal */}
      {showItemModal && selectedItem && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                {selectedItem.itemName} Details
              </h3>
              <button
                onClick={() => setShowItemModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Item Information</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-gray-500">Item Code</label>
                      <p className="text-sm font-medium text-gray-900">{selectedItem.itemCode}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Category</label>
                      <p className="text-sm font-medium text-gray-900">{selectedItem.category}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Unit of Measure</label>
                      <p className="text-sm font-medium text-gray-900">{selectedItem.unitOfMeasure}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Supplier</label>
                      <p className="text-sm font-medium text-gray-900">{selectedItem.supplier}</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Stock Information</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-gray-500">Current Stock</label>
                      <p className="text-sm font-medium text-gray-900">{selectedItem.currentStock}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Minimum Stock</label>
                      <p className="text-sm font-medium text-gray-900">{selectedItem.minStock}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Maximum Stock</label>
                      <p className="text-sm font-medium text-gray-900">{selectedItem.maxStock}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Reorder Point</label>
                      <p className="text-sm font-medium text-gray-900">{selectedItem.reorderPoint}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-3">Description</h4>
                <p className="text-sm text-gray-700">{selectedItem.description}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="text-sm text-gray-500">Unit Cost</label>
                  <p className="text-lg font-semibold text-gray-900">{formatCurrency(selectedItem.unitCost)}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Total Value</label>
                  <p className="text-lg font-semibold text-gray-900">{formatCurrency(selectedItem.totalValue)}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-500">Last Updated</label>
                  <p className="text-lg font-semibold text-gray-900">{formatDate(selectedItem.lastUpdated)}</p>
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-500">Status</label>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getItemStatusColor(selectedItem.status)}`}>
                  {selectedItem.status}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Storeroom Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Create New Storeroom</h3>
              <button
                onClick={() => setShowCreateForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Basic Information */}
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-3">Basic Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Storeroom Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={createForm.name}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter storeroom name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Storeroom Code *
                    </label>
                    <input
                      type="text"
                      name="code"
                      value={createForm.code}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter storeroom code"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Location *
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={createForm.location}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter location"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Manager *
                    </label>
                    <input
                      type="text"
                      name="manager"
                      value={createForm.manager}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter manager name"
                    />
                  </div>
                </div>
              </div>

              {/* Capacity & Status */}
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-3">Capacity & Status</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Capacity *
                    </label>
                    <input
                      type="number"
                      name="capacity"
                      value={createForm.capacity}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter capacity"
                      min="1"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Status
                    </label>
                    <select
                      name="status"
                      value={createForm.status}
                      onChange={handleFormChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                      <option value="Maintenance">Maintenance</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  value={createForm.description}
                  onChange={handleFormChange}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter description (optional)"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCreateStoreroom}
                  disabled={isSubmitting}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Creating...' : 'Create Storeroom'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StoreroomsPage;