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
  ClockIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XMarkIcon,
  CalendarIcon,
  CogIcon,
  DocumentTextIcon,
  UserIcon,
  BuildingOfficeIcon,
  MapPinIcon,
  TagIcon,
  BeakerIcon,
  ScaleIcon
} from '@heroicons/react/24/outline';

// Interfaces
interface MeterReading {
  id: string;
  readingDate: string;
  value: number;
  readingType: 'Manual' | 'Automatic' | 'Estimated';
  readBy: string;
  notes?: string;
}

interface Meter {
  id: string;
  meterNumber: string;
  serialNumber: string;
  manufacturer: string;
  model: string;
  location: string;
  assetId: string;
  assetName: string;
  installDate: string;
  lastReading: number;
  lastReadingDate: string;
  status: 'Active' | 'Inactive' | 'Maintenance' | 'Calibration';
  unitOfMeasure: string;
  readingFrequency: string;
  nextReadingDue: string;
  totalReadings: number;
}

interface MeterGroup {
  id: string;
  groupName: string;
  groupCode: string;
  description: string;
  category: 'Production' | 'Utilities' | 'Environmental' | 'Safety' | 'Quality';
  unitOfMeasure: string;
  readingFrequency: 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Annually';
  autoCalculation: boolean;
  calculationFormula?: string;
  alertThresholds: {
    low?: number;
    high?: number;
    critical?: number;
  };
  responsible: {
    department: string;
    person: string;
    email: string;
  };
  status: 'Active' | 'Inactive' | 'Under Review';
  totalMeters: number;
  activeMeters: number;
  lastReading: {
    date: string;
    totalValue: number;
    averageValue: number;
  };
  createdDate: string;
  lastUpdated: string;
  meters: Meter[];
}

// Mock Data
const mockMeterGroups: MeterGroup[] = [
  {
    id: '1',
    groupName: 'Production Line A - Energy Consumption',
    groupCode: 'PLA-ENERGY',
    description: 'Energy meters monitoring electricity consumption for Production Line A equipment',
    category: 'Production',
    unitOfMeasure: 'kWh',
    readingFrequency: 'Daily',
    autoCalculation: true,
    calculationFormula: 'SUM(meter_readings)',
    alertThresholds: {
      high: 5000,
      critical: 7000
    },
    responsible: {
      department: 'Production',
      person: 'John Smith',
      email: 'john.smith@company.com'
    },
    status: 'Active',
    totalMeters: 8,
    activeMeters: 7,
    lastReading: {
      date: '2024-01-15',
      totalValue: 4250.5,
      averageValue: 531.3
    },
    createdDate: '2023-01-15',
    lastUpdated: '2024-01-15',
    meters: [
      {
        id: '1',
        meterNumber: 'EM-PLA-001',
        serialNumber: 'SN123456789',
        manufacturer: 'Schneider Electric',
        model: 'PM8000',
        location: 'Production Line A - Station 1',
        assetId: 'AST-001',
        assetName: 'Conveyor Motor 1',
        installDate: '2023-01-20',
        lastReading: 1250.5,
        lastReadingDate: '2024-01-15',
        status: 'Active',
        unitOfMeasure: 'kWh',
        readingFrequency: 'Daily',
        nextReadingDue: '2024-01-16',
        totalReadings: 365
      },
      {
        id: '2',
        meterNumber: 'EM-PLA-002',
        serialNumber: 'SN123456790',
        manufacturer: 'ABB',
        model: 'M2M',
        location: 'Production Line A - Station 2',
        assetId: 'AST-002',
        assetName: 'Press Machine 1',
        installDate: '2023-01-22',
        lastReading: 890.2,
        lastReadingDate: '2024-01-15',
        status: 'Active',
        unitOfMeasure: 'kWh',
        readingFrequency: 'Daily',
        nextReadingDue: '2024-01-16',
        totalReadings: 363
      }
    ]
  },
  {
    id: '2',
    groupName: 'Water Consumption - Building A',
    groupCode: 'WATER-BLDG-A',
    description: 'Water meters for monitoring consumption in Building A facilities',
    category: 'Utilities',
    unitOfMeasure: 'm³',
    readingFrequency: 'Weekly',
    autoCalculation: true,
    calculationFormula: 'SUM(meter_readings)',
    alertThresholds: {
      high: 1000,
      critical: 1500
    },
    responsible: {
      department: 'Facilities',
      person: 'Sarah Johnson',
      email: 'sarah.johnson@company.com'
    },
    status: 'Active',
    totalMeters: 5,
    activeMeters: 5,
    lastReading: {
      date: '2024-01-14',
      totalValue: 850.2,
      averageValue: 170.04
    },
    createdDate: '2023-02-01',
    lastUpdated: '2024-01-14',
    meters: [
      {
        id: '3',
        meterNumber: 'WM-BA-001',
        serialNumber: 'WM987654321',
        manufacturer: 'Kamstrup',
        model: 'MULTICAL 21',
        location: 'Building A - Main Inlet',
        assetId: 'AST-003',
        assetName: 'Main Water Supply',
        installDate: '2023-02-05',
        lastReading: 425.8,
        lastReadingDate: '2024-01-14',
        status: 'Active',
        unitOfMeasure: 'm³',
        readingFrequency: 'Weekly',
        nextReadingDue: '2024-01-21',
        totalReadings: 52
      }
    ]
  },
  {
    id: '3',
    groupName: 'Compressed Air System',
    groupCode: 'AIR-COMP',
    description: 'Flow meters monitoring compressed air consumption across production areas',
    category: 'Production',
    unitOfMeasure: 'SCFM',
    readingFrequency: 'Daily',
    autoCalculation: false,
    alertThresholds: {
      low: 50,
      high: 200
    },
    responsible: {
      department: 'Maintenance',
      person: 'Mike Wilson',
      email: 'mike.wilson@company.com'
    },
    status: 'Active',
    totalMeters: 12,
    activeMeters: 10,
    lastReading: {
      date: '2024-01-15',
      totalValue: 1850.0,
      averageValue: 185.0
    },
    createdDate: '2023-03-10',
    lastUpdated: '2024-01-15',
    meters: []
  },
  {
    id: '4',
    groupName: 'Environmental Monitoring - Emissions',
    groupCode: 'ENV-EMISSIONS',
    description: 'Environmental meters tracking emissions and air quality parameters',
    category: 'Environmental',
    unitOfMeasure: 'ppm',
    readingFrequency: 'Daily',
    autoCalculation: true,
    calculationFormula: 'AVG(meter_readings)',
    alertThresholds: {
      high: 100,
      critical: 150
    },
    responsible: {
      department: 'Environmental',
      person: 'Lisa Chen',
      email: 'lisa.chen@company.com'
    },
    status: 'Under Review',
    totalMeters: 6,
    activeMeters: 4,
    lastReading: {
      date: '2024-01-15',
      totalValue: 45.2,
      averageValue: 11.3
    },
    createdDate: '2023-04-15',
    lastUpdated: '2024-01-10',
    meters: []
  }
];

const MeterGroupPage: React.FC = () => {
  const [meterGroups] = useState<MeterGroup[]>(mockMeterGroups);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedGroup, setSelectedGroup] = useState<MeterGroup | null>(null);
  const [selectedMeter, setSelectedMeter] = useState<Meter | null>(null);
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [showMeterModal, setShowMeterModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [activeTab, setActiveTab] = useState<'overview' | 'meters' | 'readings'>('overview');

  // Filter meter groups
  const filteredGroups = useMemo(() => {
    return meterGroups.filter(group => {
      const matchesSearch = group.groupName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           group.groupCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           group.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           group.responsible.department.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || group.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || group.status === statusFilter;
      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [meterGroups, searchTerm, categoryFilter, statusFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredGroups.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedGroups = filteredGroups.slice(startIndex, startIndex + itemsPerPage);

  // Helper functions
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-green-600 bg-green-100';
      case 'Inactive': return 'text-gray-600 bg-gray-100';
      case 'Under Review': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getMeterStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-green-600 bg-green-100';
      case 'Inactive': return 'text-gray-600 bg-gray-100';
      case 'Maintenance': return 'text-orange-600 bg-orange-100';
      case 'Calibration': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Production': return 'text-blue-600 bg-blue-100';
      case 'Utilities': return 'text-green-600 bg-green-100';
      case 'Environmental': return 'text-emerald-600 bg-emerald-100';
      case 'Safety': return 'text-red-600 bg-red-100';
      case 'Quality': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 1,
      maximumFractionDigits: 2
    }).format(num);
  };

  // Calculate summary statistics
  const totalGroups = meterGroups.length;
  const activeGroups = meterGroups.filter(g => g.status === 'Active').length;
  const totalMeters = meterGroups.reduce((sum, g) => sum + g.totalMeters, 0);
  const activeMeters = meterGroups.reduce((sum, g) => sum + g.activeMeters, 0);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Meter Groups</h1>
            <p className="text-gray-600 mt-2">Manage and monitor meter groups for asset measurement and tracking</p>
          </div>
          <div className="flex space-x-3">
            <button className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
              <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
              Export
            </button>
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <PlusIcon className="h-5 w-5 mr-2" />
              Add Meter Group
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <TagIcon className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Groups</p>
              <p className="text-2xl font-bold text-gray-900">{totalGroups}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <CheckCircleIcon className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Groups</p>
              <p className="text-2xl font-bold text-gray-900">{activeGroups}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <ScaleIcon className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Meters</p>
              <p className="text-2xl font-bold text-gray-900">{totalMeters}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <ChartBarIcon className="h-8 w-8 text-emerald-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active Meters</p>
              <p className="text-2xl font-bold text-gray-900">{activeMeters}</p>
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
                placeholder="Search meter groups..."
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
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="All">All Categories</option>
                <option value="Production">Production</option>
                <option value="Utilities">Utilities</option>
                <option value="Environmental">Environmental</option>
                <option value="Safety">Safety</option>
                <option value="Quality">Quality</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <select
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Under Review">Under Review</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Meter Groups Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Group
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Meters
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Reading
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Responsible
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
              {paginatedGroups.map((group) => (
                <tr key={group.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{group.groupName}</div>
                      <div className="text-sm text-gray-500">{group.groupCode}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(group.category)}`}>
                      {group.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      <span className="font-medium">{group.activeMeters}</span>/{group.totalMeters} active
                    </div>
                    <div className="text-sm text-gray-500">{group.unitOfMeasure}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {formatNumber(group.lastReading.totalValue)} {group.unitOfMeasure}
                    </div>
                    <div className="text-sm text-gray-500">{formatDate(group.lastReading.date)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <UserIcon className="h-4 w-4 text-gray-400 mr-2" />
                      <div>
                        <div className="text-sm text-gray-900">{group.responsible.person}</div>
                        <div className="text-sm text-gray-500">{group.responsible.department}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(group.status)}`}>
                      {group.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          setSelectedGroup(group);
                          setShowGroupModal(true);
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
              ))}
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
                  <span className="font-medium">{Math.min(startIndex + itemsPerPage, filteredGroups.length)}</span> of{' '}
                  <span className="font-medium">{filteredGroups.length}</span> results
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

      {/* Group Details Modal */}
      {showGroupModal && selectedGroup && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-5xl shadow-lg rounded-md bg-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                {selectedGroup.groupName} Details
              </h3>
              <button
                onClick={() => setShowGroupModal(false)}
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
                  onClick={() => setActiveTab('meters')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'meters'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Meters ({selectedGroup.meters.length})
                </button>
                <button
                  onClick={() => setActiveTab('readings')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'readings'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Readings
                </button>
              </nav>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Group Information</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm text-gray-500">Group Code</label>
                        <p className="text-sm font-medium text-gray-900">{selectedGroup.groupCode}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Category</label>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(selectedGroup.category)}`}>
                          {selectedGroup.category}
                        </span>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Status</label>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedGroup.status)}`}>
                          {selectedGroup.status}
                        </span>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Unit of Measure</label>
                        <p className="text-sm font-medium text-gray-900">{selectedGroup.unitOfMeasure}</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Reading Configuration</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm text-gray-500">Reading Frequency</label>
                        <p className="text-sm font-medium text-gray-900">{selectedGroup.readingFrequency}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Auto Calculation</label>
                        <p className="text-sm font-medium text-gray-900">{selectedGroup.autoCalculation ? 'Enabled' : 'Disabled'}</p>
                      </div>
                      {selectedGroup.calculationFormula && (
                        <div>
                          <label className="text-sm text-gray-500">Formula</label>
                          <p className="text-sm font-medium text-gray-900 font-mono bg-gray-100 px-2 py-1 rounded">
                            {selectedGroup.calculationFormula}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Description</h4>
                  <p className="text-sm text-gray-700">{selectedGroup.description}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Alert Thresholds</h4>
                    <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                      {selectedGroup.alertThresholds.low && (
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Low:</span>
                          <span className="text-sm font-medium text-yellow-600">
                            {formatNumber(selectedGroup.alertThresholds.low)} {selectedGroup.unitOfMeasure}
                          </span>
                        </div>
                      )}
                      {selectedGroup.alertThresholds.high && (
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">High:</span>
                          <span className="text-sm font-medium text-orange-600">
                            {formatNumber(selectedGroup.alertThresholds.high)} {selectedGroup.unitOfMeasure}
                          </span>
                        </div>
                      )}
                      {selectedGroup.alertThresholds.critical && (
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Critical:</span>
                          <span className="text-sm font-medium text-red-600">
                            {formatNumber(selectedGroup.alertThresholds.critical)} {selectedGroup.unitOfMeasure}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Responsible Person</h4>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <div className="space-y-2">
                        <div>
                          <label className="text-sm text-gray-500">Name</label>
                          <p className="text-sm font-medium text-gray-900">{selectedGroup.responsible.person}</p>
                        </div>
                        <div>
                          <label className="text-sm text-gray-500">Department</label>
                          <p className="text-sm font-medium text-gray-900">{selectedGroup.responsible.department}</p>
                        </div>
                        <div>
                          <label className="text-sm text-gray-500">Email</label>
                          <p className="text-sm font-medium text-gray-900">{selectedGroup.responsible.email}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Last Reading Summary</h4>
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="text-sm text-gray-600">Total Value</label>
                        <p className="text-lg font-bold text-blue-900">
                          {formatNumber(selectedGroup.lastReading.totalValue)} {selectedGroup.unitOfMeasure}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">Average Value</label>
                        <p className="text-lg font-bold text-blue-900">
                          {formatNumber(selectedGroup.lastReading.averageValue)} {selectedGroup.unitOfMeasure}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-600">Reading Date</label>
                        <p className="text-lg font-bold text-blue-900">{formatDate(selectedGroup.lastReading.date)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'meters' && (
              <div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Meter
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Asset
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Location
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Last Reading
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Next Due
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
                      {selectedGroup.meters.map((meter) => (
                        <tr key={meter.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{meter.meterNumber}</div>
                              <div className="text-sm text-gray-500">{meter.manufacturer} {meter.model}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{meter.assetName}</div>
                              <div className="text-sm text-gray-500">{meter.assetId}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {meter.location}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              {formatNumber(meter.lastReading)} {meter.unitOfMeasure}
                            </div>
                            <div className="text-sm text-gray-500">{formatDate(meter.lastReadingDate)}</div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {formatDate(meter.nextReadingDue)}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getMeterStatusColor(meter.status)}`}>
                              {meter.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button
                              onClick={() => {
                                setSelectedMeter(meter);
                                setShowMeterModal(true);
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
                {selectedGroup.meters.length === 0 && (
                  <div className="text-center py-8">
                    <ScaleIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No meters</h3>
                    <p className="mt-1 text-sm text-gray-500">This group doesn't have any meters assigned yet.</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'readings' && (
              <div className="text-center py-8">
                <ChartBarIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">Reading History</h3>
                <p className="mt-1 text-sm text-gray-500">Reading history and trends will be displayed here.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Meter Details Modal */}
      {showMeterModal && selectedMeter && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-3xl shadow-lg rounded-md bg-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                {selectedMeter.meterNumber} Details
              </h3>
              <button
                onClick={() => setShowMeterModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Meter Information</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-gray-500">Serial Number</label>
                      <p className="text-sm font-medium text-gray-900">{selectedMeter.serialNumber}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Manufacturer</label>
                      <p className="text-sm font-medium text-gray-900">{selectedMeter.manufacturer}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Model</label>
                      <p className="text-sm font-medium text-gray-900">{selectedMeter.model}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Status</label>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getMeterStatusColor(selectedMeter.status)}`}>
                        {selectedMeter.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Asset Information</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-gray-500">Asset Name</label>
                      <p className="text-sm font-medium text-gray-900">{selectedMeter.assetName}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Asset ID</label>
                      <p className="text-sm font-medium text-gray-900">{selectedMeter.assetId}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Location</label>
                      <p className="text-sm font-medium text-gray-900">{selectedMeter.location}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Install Date</label>
                      <p className="text-sm font-medium text-gray-900">{formatDate(selectedMeter.installDate)}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Reading Information</h4>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                    <div>
                      <label className="text-sm text-gray-500">Last Reading</label>
                      <p className="text-sm font-medium text-gray-900">
                        {formatNumber(selectedMeter.lastReading)} {selectedMeter.unitOfMeasure}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Last Reading Date</label>
                      <p className="text-sm font-medium text-gray-900">{formatDate(selectedMeter.lastReadingDate)}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Next Reading Due</label>
                      <p className="text-sm font-medium text-gray-900">{formatDate(selectedMeter.nextReadingDue)}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Total Readings</label>
                      <p className="text-sm font-medium text-gray-900">{selectedMeter.totalReadings}</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Configuration</h4>
                  <div className="bg-gray-50 p-4 rounded-lg space-y-3">
                    <div>
                      <label className="text-sm text-gray-500">Unit of Measure</label>
                      <p className="text-sm font-medium text-gray-900">{selectedMeter.unitOfMeasure}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Reading Frequency</label>
                      <p className="text-sm font-medium text-gray-900">{selectedMeter.readingFrequency}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MeterGroupPage;