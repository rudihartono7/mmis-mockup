'use client';

import React, { useState } from 'react';
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  BuildingOfficeIcon,
  MapPinIcon,
  CubeIcon,
  ChartBarIcon,
  DocumentTextIcon,
  ChevronRightIcon,
  ChevronDownIcon,
  HomeIcon,
  WrenchScrewdriverIcon,
  CogIcon
} from '@heroicons/react/24/outline';

// Mock data based on LOCATIONS table schema
const mockLocations = [
  {
    id: 'LOC001',
    location: 'MAIN-PLANT',
    description: 'Main Manufacturing Plant',
    type: 'OPERATING',
    status: 'ACTIVE',
    parent: null,
    siteid: 'SITE001',
    orgid: 'ORG001',
    glaccount: '1200-001',
    failurecode: null,
    disabled: false,
    children: ['LOC002', 'LOC003', 'LOC004'],
    assetcount: 45,
    workordercount: 12,
    address: '123 Industrial Blvd',
    city: 'Manufacturing City',
    stateprovince: 'CA',
    postalcode: '90210',
    country: 'USA',
    createddate: '2024-01-01',
    createdby: 'admin'
  },
  {
    id: 'LOC002',
    location: 'PROD-LINE-1',
    description: 'Production Line 1',
    type: 'OPERATING',
    status: 'ACTIVE',
    parent: 'MAIN-PLANT',
    siteid: 'SITE001',
    orgid: 'ORG001',
    glaccount: '1200-002',
    failurecode: null,
    disabled: false,
    children: ['LOC005', 'LOC006'],
    assetcount: 15,
    workordercount: 5,
    address: null,
    city: null,
    stateprovince: null,
    postalcode: null,
    country: null,
    createddate: '2024-01-02',
    createdby: 'admin'
  },
  {
    id: 'LOC003',
    location: 'PROD-LINE-2',
    description: 'Production Line 2',
    type: 'OPERATING',
    status: 'ACTIVE',
    parent: 'MAIN-PLANT',
    siteid: 'SITE001',
    orgid: 'ORG001',
    glaccount: '1200-003',
    failurecode: null,
    disabled: false,
    children: ['LOC007', 'LOC008'],
    assetcount: 18,
    workordercount: 7,
    address: null,
    city: null,
    stateprovince: null,
    postalcode: null,
    country: null,
    createddate: '2024-01-02',
    createdby: 'admin'
  },
  {
    id: 'LOC004',
    location: 'WAREHOUSE',
    description: 'Main Warehouse',
    type: 'STOREROOM',
    status: 'ACTIVE',
    parent: 'MAIN-PLANT',
    siteid: 'SITE001',
    orgid: 'ORG001',
    glaccount: '1200-004',
    failurecode: null,
    disabled: false,
    children: [],
    assetcount: 12,
    workordercount: 0,
    address: null,
    city: null,
    stateprovince: null,
    postalcode: null,
    country: null,
    createddate: '2024-01-03',
    createdby: 'admin'
  },
  {
    id: 'LOC005',
    location: 'STATION-A1',
    description: 'Assembly Station A1',
    type: 'OPERATING',
    status: 'ACTIVE',
    parent: 'PROD-LINE-1',
    siteid: 'SITE001',
    orgid: 'ORG001',
    glaccount: '1200-005',
    failurecode: null,
    disabled: false,
    children: [],
    assetcount: 8,
    workordercount: 3,
    address: null,
    city: null,
    stateprovince: null,
    postalcode: null,
    country: null,
    createddate: '2024-01-04',
    createdby: 'admin'
  },
  {
    id: 'LOC006',
    location: 'STATION-A2',
    description: 'Assembly Station A2',
    type: 'OPERATING',
    status: 'ACTIVE',
    parent: 'PROD-LINE-1',
    siteid: 'SITE001',
    orgid: 'ORG001',
    glaccount: '1200-006',
    failurecode: null,
    disabled: false,
    children: [],
    assetcount: 7,
    workordercount: 2,
    address: null,
    city: null,
    stateprovince: null,
    postalcode: null,
    country: null,
    createddate: '2024-01-04',
    createdby: 'admin'
  },
  {
    id: 'LOC007',
    location: 'STATION-B1',
    description: 'Assembly Station B1',
    type: 'OPERATING',
    status: 'ACTIVE',
    parent: 'PROD-LINE-2',
    siteid: 'SITE001',
    orgid: 'ORG001',
    glaccount: '1200-007',
    failurecode: null,
    disabled: false,
    children: [],
    assetcount: 9,
    workordercount: 4,
    address: null,
    city: null,
    stateprovince: null,
    postalcode: null,
    country: null,
    createddate: '2024-01-05',
    createdby: 'admin'
  },
  {
    id: 'LOC008',
    location: 'STATION-B2',
    description: 'Assembly Station B2',
    type: 'OPERATING',
    status: 'MAINTENANCE',
    parent: 'PROD-LINE-2',
    siteid: 'SITE001',
    orgid: 'ORG001',
    glaccount: '1200-008',
    failurecode: 'MECH-001',
    disabled: false,
    children: [],
    assetcount: 9,
    workordercount: 3,
    address: null,
    city: null,
    stateprovince: null,
    postalcode: null,
    country: null,
    createddate: '2024-01-05',
    createdby: 'admin'
  }
];

// Mock assets assigned to locations
const mockLocationAssets = {
  'MAIN-PLANT': [
    { id: 'AST001', assetnum: 'PUMP-001', description: 'Main Water Pump', status: 'OPERATING' },
    { id: 'AST002', assetnum: 'COMP-001', description: 'Air Compressor', status: 'OPERATING' },
    { id: 'AST003', assetnum: 'HVAC-001', description: 'HVAC System', status: 'OPERATING' }
  ],
  'PROD-LINE-1': [
    { id: 'AST004', assetnum: 'CONV-001', description: 'Conveyor Belt 1', status: 'OPERATING' },
    { id: 'AST005', assetnum: 'ROBOT-001', description: 'Assembly Robot 1', status: 'OPERATING' }
  ],
  'STATION-A1': [
    { id: 'AST006', assetnum: 'TOOL-001', description: 'Pneumatic Tool', status: 'OPERATING' },
    { id: 'AST007', assetnum: 'SENSOR-001', description: 'Quality Sensor', status: 'OPERATING' }
  ]
};

const locationTypes = ['All', 'OPERATING', 'STOREROOM', 'LABOR', 'VENDOR'];
const statuses = ['All', 'ACTIVE', 'INACTIVE', 'MAINTENANCE', 'DECOMMISSIONED'];

export default function LocationsPage() {
  const [activeTab, setActiveTab] = useState('hierarchy');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<any>(null);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set(['MAIN-PLANT']));
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter locations
  const filteredLocations = mockLocations.filter(location => {
    const matchesSearch = location.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         location.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'All' || location.type === selectedType;
    const matchesStatus = selectedStatus === 'All' || location.status === selectedStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredLocations.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedLocations = filteredLocations.slice(startIndex, startIndex + itemsPerPage);

  const handleViewLocation = (location: any) => {
    setSelectedLocation(location);
    setShowLocationModal(true);
  };

  const toggleNode = (locationId: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(locationId)) {
      newExpanded.delete(locationId);
    } else {
      newExpanded.add(locationId);
    }
    setExpandedNodes(newExpanded);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-800';
      case 'INACTIVE': return 'bg-gray-100 text-gray-800';
      case 'MAINTENANCE': return 'bg-yellow-100 text-yellow-800';
      case 'DECOMMISSIONED': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'OPERATING': return <CogIcon className="h-4 w-4" />;
      case 'STOREROOM': return <CubeIcon className="h-4 w-4" />;
      case 'LABOR': return <WrenchScrewdriverIcon className="h-4 w-4" />;
      case 'VENDOR': return <BuildingOfficeIcon className="h-4 w-4" />;
      default: return <MapPinIcon className="h-4 w-4" />;
    }
  };

  const buildLocationTree = (locations: any[], parentId: string | null = null, level: number = 0): any[] => {
    return locations
      .filter(loc => loc.parent === parentId)
      .map(location => ({
        ...location,
        level,
        children: buildLocationTree(locations, location.location, level + 1)
      }));
  };

  const renderLocationTree = (locations: any[]) => {
    return locations.map(location => (
      <div key={location.id}>
        <div 
          className={`flex items-center py-2 px-4 hover:bg-gray-50 cursor-pointer ${
            location.level > 0 ? `ml-${location.level * 6}` : ''
          }`}
          style={{ paddingLeft: `${location.level * 24 + 16}px` }}
        >
          {location.children.length > 0 && (
            <button
              onClick={() => toggleNode(location.location)}
              className="mr-2 p-1 hover:bg-gray-200 rounded"
            >
              {expandedNodes.has(location.location) ? (
                <ChevronDownIcon className="h-4 w-4" />
              ) : (
                <ChevronRightIcon className="h-4 w-4" />
              )}
            </button>
          )}
          {location.children.length === 0 && <div className="w-6 mr-2" />}
          
          <div className="flex-shrink-0 h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
            {getTypeIcon(location.type)}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-gray-900">{location.location}</div>
                <div className="text-sm text-gray-500 truncate">{location.description}</div>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-xs text-gray-500">
                  <div>Assets: {location.assetcount}</div>
                  <div>WOs: {location.workordercount}</div>
                </div>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(location.status)}`}>
                  {location.status}
                </span>
                <div className="flex space-x-1">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleViewLocation(location);
                    }}
                    className="text-blue-600 hover:text-blue-900"
                    title="View Details"
                  >
                    <EyeIcon className="h-4 w-4" />
                  </button>
                  <button className="text-green-600 hover:text-green-900" title="Edit">
                    <PencilIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {expandedNodes.has(location.location) && location.children.length > 0 && (
          <div>
            {renderLocationTree(location.children)}
          </div>
        )}
      </div>
    ));
  };

  const locationTree = buildLocationTree(mockLocations);
  const totalAssets = mockLocations.reduce((sum, loc) => sum + loc.assetcount, 0);
  const totalWorkOrders = mockLocations.reduce((sum, loc) => sum + loc.workordercount, 0);
  const activeLocations = mockLocations.filter(loc => loc.status === 'ACTIVE').length;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Locations Management</h1>
            <p className="text-gray-600">Manage location hierarchy, assets, and reports</p>
          </div>
          <div className="flex space-x-3">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2">
              <PlusIcon className="h-5 w-5" />
              <span>Add Location</span>
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2">
              <DocumentTextIcon className="h-5 w-5" />
              <span>Generate Report</span>
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <MapPinIcon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Total Locations</p>
                <p className="text-2xl font-semibold text-gray-900">{mockLocations.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <HomeIcon className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Active Locations</p>
                <p className="text-2xl font-semibold text-gray-900">{activeLocations}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CubeIcon className="h-8 w-8 text-purple-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Total Assets</p>
                <p className="text-2xl font-semibold text-gray-900">{totalAssets}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <WrenchScrewdriverIcon className="h-8 w-8 text-orange-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Active Work Orders</p>
                <p className="text-2xl font-semibold text-gray-900">{totalWorkOrders}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('hierarchy')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'hierarchy'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Location Hierarchy
            </button>
            <button
              onClick={() => setActiveTab('list')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'list'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Location List
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'reports'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Location Reports
            </button>
          </nav>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search locations..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center space-x-2"
          >
            <FunnelIcon className="h-5 w-5" />
            <span>Filters</span>
          </button>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="bg-gray-50 p-4 rounded-lg mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {locationTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {statuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Content based on active tab */}
      {activeTab === 'hierarchy' && (
        <div className="bg-white rounded-lg shadow">
          <div className="p-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Location Hierarchy Tree</h3>
            <p className="text-sm text-gray-500">Click to expand/collapse location nodes</p>
          </div>
          <div className="max-h-96 overflow-y-auto">
            {renderLocationTree(locationTree)}
          </div>
        </div>
      )}

      {activeTab === 'list' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Parent</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assets</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Work Orders</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedLocations.map((location) => (
                  <tr key={location.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          {getTypeIcon(location.type)}
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{location.location}</div>
                          <div className="text-sm text-gray-500 max-w-xs truncate">{location.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {location.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(location.status)}`}>
                        {location.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {location.parent || '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {location.assetcount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {location.workordercount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleViewLocation(location)}
                          className="text-blue-600 hover:text-blue-900"
                          title="View Details"
                        >
                          <EyeIcon className="h-4 w-4" />
                        </button>
                        <button className="text-green-600 hover:text-green-900" title="Edit">
                          <PencilIcon className="h-4 w-4" />
                        </button>
                        <button className="text-red-600 hover:text-red-900" title="Delete">
                          <TrashIcon className="h-4 w-4" />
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
                  <span className="font-medium">{Math.min(startIndex + itemsPerPage, filteredLocations.length)}</span> of{' '}
                  <span className="font-medium">{filteredLocations.length}</span> results
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                  >
                    Previous
                  </button>
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((page) => (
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
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Location Type Distribution */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Location Type Distribution</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-blue-500 rounded mr-3"></div>
                  <span className="text-sm text-gray-700">Operating</span>
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {mockLocations.filter(loc => loc.type === 'OPERATING').length} locations
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-500 rounded mr-3"></div>
                  <span className="text-sm text-gray-700">Storeroom</span>
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {mockLocations.filter(loc => loc.type === 'STOREROOM').length} locations
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-yellow-500 rounded mr-3"></div>
                  <span className="text-sm text-gray-700">Labor</span>
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {mockLocations.filter(loc => loc.type === 'LABOR').length} locations
                </span>
              </div>
            </div>
          </div>

          {/* Asset Distribution by Location */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Asset Distribution</h3>
            <div className="space-y-3">
              {mockLocations
                .sort((a, b) => b.assetcount - a.assetcount)
                .slice(0, 5)
                .map((location, index) => (
                  <div key={location.id} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-500 w-6">{index + 1}.</span>
                      <span className="text-sm text-gray-900">{location.location}</span>
                    </div>
                    <span className="text-sm font-medium text-blue-600">{location.assetcount} assets</span>
                  </div>
                ))}
            </div>
          </div>

          {/* Work Order Activity */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Work Order Activity</h3>
            <div className="space-y-3">
              {mockLocations
                .filter(loc => loc.workordercount > 0)
                .sort((a, b) => b.workordercount - a.workordercount)
                .map((location, index) => (
                  <div key={location.id} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-500 w-6">{index + 1}.</span>
                      <span className="text-sm text-gray-900">{location.location}</span>
                    </div>
                    <span className="text-sm font-medium text-orange-600">{location.workordercount} WOs</span>
                  </div>
                ))}
            </div>
          </div>

          {/* Location Status Summary */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Location Status Summary</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-500 rounded mr-3"></div>
                  <span className="text-sm text-gray-700">Active</span>
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {mockLocations.filter(loc => loc.status === 'ACTIVE').length} locations
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-yellow-500 rounded mr-3"></div>
                  <span className="text-sm text-gray-700">Maintenance</span>
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {mockLocations.filter(loc => loc.status === 'MAINTENANCE').length} locations
                </span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-gray-500 rounded mr-3"></div>
                  <span className="text-sm text-gray-700">Inactive</span>
                </div>
                <span className="text-sm font-medium text-gray-900">
                  {mockLocations.filter(loc => loc.status === 'INACTIVE').length} locations
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Location Details Modal */}
      {showLocationModal && selectedLocation && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">Location Details</h3>
              <button
                onClick={() => setShowLocationModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <span className="sr-only">Close</span>
                ✕
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 border-b pb-2">Basic Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Location:</span>
                    <p className="text-gray-900">{selectedLocation.location}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Status:</span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedLocation.status)}`}>
                      {selectedLocation.status}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="font-medium text-gray-700">Description:</span>
                    <p className="text-gray-900">{selectedLocation.description}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Type:</span>
                    <p className="text-gray-900">{selectedLocation.type}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Parent:</span>
                    <p className="text-gray-900">{selectedLocation.parent || 'None'}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Site ID:</span>
                    <p className="text-gray-900">{selectedLocation.siteid}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">GL Account:</span>
                    <p className="text-gray-900">{selectedLocation.glaccount}</p>
                  </div>
                </div>
              </div>

              {/* Address Information */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 border-b pb-2">Address Information</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Address:</span>
                    <p className="text-gray-900">{selectedLocation.address || 'Not specified'}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">City:</span>
                    <p className="text-gray-900">{selectedLocation.city || 'Not specified'}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">State/Province:</span>
                    <p className="text-gray-900">{selectedLocation.stateprovince || 'Not specified'}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Postal Code:</span>
                    <p className="text-gray-900">{selectedLocation.postalcode || 'Not specified'}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Country:</span>
                    <p className="text-gray-900">{selectedLocation.country || 'Not specified'}</p>
                  </div>
                </div>
              </div>

              {/* Statistics */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 border-b pb-2">Statistics</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Assets:</span>
                    <p className="text-gray-900">{selectedLocation.assetcount}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Work Orders:</span>
                    <p className="text-gray-900">{selectedLocation.workordercount}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Child Locations:</span>
                    <p className="text-gray-900">{selectedLocation.children?.length || 0}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Created:</span>
                    <p className="text-gray-900">{selectedLocation.createddate}</p>
                  </div>
                </div>
              </div>

              {/* Assigned Assets */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 border-b pb-2">Assigned Assets</h4>
                <div className="max-h-40 overflow-y-auto">
                  {mockLocationAssets[selectedLocation.location] ? (
                    <div className="space-y-2">
                      {mockLocationAssets[selectedLocation.location].map((asset: any) => (
                        <div key={asset.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{asset.assetnum}</div>
                            <div className="text-xs text-gray-500">{asset.description}</div>
                          </div>
                          <span className="text-xs px-2 py-1 bg-green-100 text-green-800 rounded">
                            {asset.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">No assets assigned to this location</p>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setShowLocationModal(false)}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
              >
                Close
              </button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Edit Location
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}