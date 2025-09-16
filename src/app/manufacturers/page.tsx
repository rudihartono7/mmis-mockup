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
  BuildingOfficeIcon,
  CogIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  XMarkIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  GlobeAltIcon,
  UserIcon,
  CalendarIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';

// Interfaces
interface EquipmentModel {
  id: string;
  modelNumber: string;
  modelName: string;
  description: string;
  category: string;
  specifications: {
    power?: string;
    voltage?: string;
    capacity?: string;
    dimensions?: string;
    weight?: string;
    operatingTemp?: string;
    [key: string]: string | undefined;
  };
  warrantyPeriod: string;
  serviceInterval: string;
  manualUrl?: string;
  imageUrl?: string;
  status: 'Active' | 'Discontinued' | 'Under Review';
  createdDate: string;
  lastUpdated: string;
}

interface Manufacturer {
  id: string;
  name: string;
  code: string;
  description: string;
  contactInfo: {
    address: string;
    city: string;
    country: string;
    phone: string;
    email: string;
    website: string;
  };
  contactPerson: {
    name: string;
    title: string;
    phone: string;
    email: string;
  };
  certifications: string[];
  specialties: string[];
  status: 'Active' | 'Inactive' | 'Preferred';
  rating: number;
  totalModels: number;
  createdDate: string;
  lastUpdated: string;
  models: EquipmentModel[];
}

// Mock Data
const mockManufacturers: Manufacturer[] = [
  {
    id: '1',
    name: 'Siemens AG',
    code: 'SIEMENS',
    description: 'Global technology company focusing on industry, energy, and healthcare',
    contactInfo: {
      address: 'Werner-von-Siemens-Straße 1',
      city: 'Munich',
      country: 'Germany',
      phone: '+49 89 636 00',
      email: 'info@siemens.com',
      website: 'https://www.siemens.com'
    },
    contactPerson: {
      name: 'Hans Mueller',
      title: 'Sales Manager',
      phone: '+49 89 636 1234',
      email: 'hans.mueller@siemens.com'
    },
    certifications: ['ISO 9001', 'ISO 14001', 'OHSAS 18001'],
    specialties: ['Motors', 'Drives', 'Automation', 'Power Systems'],
    status: 'Preferred',
    rating: 4.8,
    totalModels: 15,
    createdDate: '2023-01-15',
    lastUpdated: '2024-01-10',
    models: [
      {
        id: '1',
        modelNumber: '1LE1001-1CB23-4AA4',
        modelName: 'SIMOTICS GP Motor 5.5kW',
        description: 'Three-phase asynchronous motor for general purpose applications',
        category: 'Electric Motors',
        specifications: {
          power: '5.5 kW',
          voltage: '400V',
          speed: '1450 RPM',
          efficiency: 'IE3',
          dimensions: '200 x 300 x 250 mm',
          weight: '45 kg',
          operatingTemp: '-20°C to +40°C'
        },
        warrantyPeriod: '24 months',
        serviceInterval: '8760 hours',
        manualUrl: 'https://siemens.com/manuals/1LE1001',
        status: 'Active',
        createdDate: '2023-02-01',
        lastUpdated: '2024-01-05'
      },
      {
        id: '2',
        modelNumber: 'G120C-4/32A',
        modelName: 'SINAMICS G120C Drive',
        description: 'Compact frequency converter for pump and fan applications',
        category: 'Variable Frequency Drives',
        specifications: {
          power: '15 kW',
          voltage: '380-480V',
          current: '32A',
          dimensions: '185 x 275 x 195 mm',
          weight: '3.2 kg',
          operatingTemp: '-10°C to +50°C'
        },
        warrantyPeriod: '18 months',
        serviceInterval: '17520 hours',
        status: 'Active',
        createdDate: '2023-03-15',
        lastUpdated: '2024-01-08'
      }
    ]
  },
  {
    id: '2',
    name: 'ABB Ltd',
    code: 'ABB',
    description: 'Leading technology company in electrification and automation',
    contactInfo: {
      address: 'Affolternstrasse 44',
      city: 'Zurich',
      country: 'Switzerland',
      phone: '+41 43 317 71 11',
      email: 'contact@abb.com',
      website: 'https://www.abb.com'
    },
    contactPerson: {
      name: 'Erik Larsson',
      title: 'Regional Sales Director',
      phone: '+41 43 317 7200',
      email: 'erik.larsson@abb.com'
    },
    certifications: ['ISO 9001', 'ISO 14001', 'ISO 45001'],
    specialties: ['Robotics', 'Power Grids', 'Electrification', 'Process Automation'],
    status: 'Active',
    rating: 4.6,
    totalModels: 12,
    createdDate: '2023-01-20',
    lastUpdated: '2024-01-12',
    models: [
      {
        id: '3',
        modelNumber: 'M3BP 132 SMB 4',
        modelName: 'ABB Process Performance Motor',
        description: 'High-efficiency motor for industrial applications',
        category: 'Electric Motors',
        specifications: {
          power: '7.5 kW',
          voltage: '400V',
          speed: '1485 RPM',
          efficiency: 'IE4',
          dimensions: '210 x 320 x 280 mm',
          weight: '52 kg'
        },
        warrantyPeriod: '36 months',
        serviceInterval: '8760 hours',
        status: 'Active',
        createdDate: '2023-02-10',
        lastUpdated: '2024-01-07'
      }
    ]
  },
  {
    id: '3',
    name: 'Schneider Electric',
    code: 'SCHNEIDER',
    description: 'Global specialist in energy management and automation',
    contactInfo: {
      address: '35 rue Joseph Monier',
      city: 'Rueil-Malmaison',
      country: 'France',
      phone: '+33 1 41 29 70 00',
      email: 'info@schneider-electric.com',
      website: 'https://www.schneider-electric.com'
    },
    contactPerson: {
      name: 'Marie Dubois',
      title: 'Account Manager',
      phone: '+33 1 41 29 7100',
      email: 'marie.dubois@schneider-electric.com'
    },
    certifications: ['ISO 9001', 'ISO 14001'],
    specialties: ['Energy Management', 'Industrial Automation', 'Data Centers'],
    status: 'Active',
    rating: 4.4,
    totalModels: 8,
    createdDate: '2023-02-05',
    lastUpdated: '2024-01-15',
    models: []
  }
];

const ManufacturersPage: React.FC = () => {
  const [manufacturers, setManufacturers] = useState<Manufacturer[]>(mockManufacturers);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selectedManufacturer, setSelectedManufacturer] = useState<Manufacturer | null>(null);
  const [selectedModel, setSelectedModel] = useState<EquipmentModel | null>(null);
  const [showManufacturerModal, setShowManufacturerModal] = useState(false);
  const [showModelModal, setShowModelModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [activeTab, setActiveTab] = useState<'overview' | 'models'>('overview');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createForm, setCreateForm] = useState({
    name: '',
    code: '',
    description: '',
    contactInfo: {
      address: '',
      city: '',
      country: '',
      phone: '',
      email: '',
      website: ''
    },
    contactPerson: {
      name: '',
      title: '',
      phone: '',
      email: ''
    },
    certifications: '',
    specialties: '',
    status: 'Active' as 'Active' | 'Inactive' | 'Preferred',
    rating: 0
  });

  // Form handling functions
  const handleFormChange = (field: string, value: any) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setCreateForm(prev => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof typeof prev] as any),
          [child]: value
        }
      }));
    } else {
      setCreateForm(prev => ({ ...prev, [field]: value }));
    }
  };

  const generateManufacturerId = () => {
    const maxId = Math.max(...manufacturers.map(m => parseInt(m.id)));
    return String(maxId + 1);
  };

  const handleCreateManufacturer = async () => {
    // Validation
    if (!createForm.name.trim()) {
      alert('Manufacturer name is required');
      return;
    }
    if (!createForm.code.trim()) {
      alert('Manufacturer code is required');
      return;
    }

    // Check for duplicate code
    if (manufacturers.some(m => m.code.toLowerCase() === createForm.code.toLowerCase())) {
      alert('Manufacturer code already exists');
      return;
    }

    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newManufacturer: Manufacturer = {
        id: generateManufacturerId(),
        name: createForm.name,
        code: createForm.code,
        description: createForm.description,
        contactInfo: createForm.contactInfo,
        contactPerson: createForm.contactPerson,
        certifications: createForm.certifications ? createForm.certifications.split(',').map(c => c.trim()) : [],
        specialties: createForm.specialties ? createForm.specialties.split(',').map(s => s.trim()) : [],
        status: createForm.status,
        rating: createForm.rating,
        totalModels: 0,
        createdDate: new Date().toISOString().split('T')[0],
        lastUpdated: new Date().toISOString().split('T')[0],
        models: []
      };

      setManufacturers(prev => [newManufacturer, ...prev]);
      setShowCreateForm(false);
      
      // Reset form
      setCreateForm({
        name: '',
        code: '',
        description: '',
        contactInfo: {
          address: '',
          city: '',
          country: '',
          phone: '',
          email: '',
          website: ''
        },
        contactPerson: {
          name: '',
          title: '',
          phone: '',
          email: ''
        },
        certifications: '',
        specialties: '',
        status: 'Active',
        rating: 0
      });

      alert('Manufacturer created successfully!');
    } catch (error) {
      alert('Error creating manufacturer. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter manufacturers
  const filteredManufacturers = useMemo(() => {
    return manufacturers.filter(manufacturer => {
      const matchesSearch = manufacturer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           manufacturer.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           manufacturer.contactInfo.country.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           manufacturer.specialties.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesStatus = statusFilter === 'All' || manufacturer.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [manufacturers, searchTerm, statusFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredManufacturers.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedManufacturers = filteredManufacturers.slice(startIndex, startIndex + itemsPerPage);

  // Helper functions
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-green-600 bg-green-100';
      case 'Inactive': return 'text-gray-600 bg-gray-100';
      case 'Preferred': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getModelStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-green-600 bg-green-100';
      case 'Discontinued': return 'text-red-600 bg-red-100';
      case 'Under Review': return 'text-yellow-600 bg-yellow-100';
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

  const getRatingStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span key={i} className={`text-sm ${i <= rating ? 'text-yellow-400' : 'text-gray-300'}`}>
          ★
        </span>
      );
    }
    return stars;
  };

  // Calculate summary statistics
  const totalManufacturers = manufacturers.length;
  const activeManufacturers = manufacturers.filter(m => m.status === 'Active').length;
  const preferredManufacturers = manufacturers.filter(m => m.status === 'Preferred').length;
  const totalModels = manufacturers.reduce((sum, m) => sum + m.totalModels, 0);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Manufacturers & Models</h1>
            <p className="text-gray-600 mt-2">Manage equipment manufacturers and their product models</p>
          </div>
          <div className="flex space-x-3">
            <button className="flex items-center px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
              <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
              Export
            </button>
            <button 
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              onClick={() => setShowCreateForm(true)}
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              Add Manufacturer
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <BuildingOfficeIcon className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Manufacturers</p>
              <p className="text-2xl font-bold text-gray-900">{totalManufacturers}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <CheckCircleIcon className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active</p>
              <p className="text-2xl font-bold text-gray-900">{activeManufacturers}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Preferred</p>
              <p className="text-2xl font-bold text-gray-900">{preferredManufacturers}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <CogIcon className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Models</p>
              <p className="text-2xl font-bold text-gray-900">{totalModels}</p>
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
                placeholder="Search manufacturers..."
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
                <option value="Preferred">Preferred</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Manufacturers Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Manufacturer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Specialties
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Models
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rating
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
              {paginatedManufacturers.map((manufacturer) => (
                <tr key={manufacturer.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{manufacturer.name}</div>
                      <div className="text-sm text-gray-500">{manufacturer.code}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <MapPinIcon className="h-4 w-4 text-gray-400 mr-2" />
                      <div>
                        <div className="text-sm text-gray-900">{manufacturer.contactInfo.city}</div>
                        <div className="text-sm text-gray-500">{manufacturer.contactInfo.country}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {manufacturer.specialties.slice(0, 2).map((specialty, index) => (
                        <span key={index} className="inline-flex px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">
                          {specialty}
                        </span>
                      ))}
                      {manufacturer.specialties.length > 2 && (
                        <span className="inline-flex px-2 py-1 text-xs font-medium bg-gray-100 text-gray-800 rounded-full">
                          +{manufacturer.specialties.length - 2}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {manufacturer.totalModels}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getRatingStars(manufacturer.rating)}
                      <span className="ml-2 text-sm text-gray-600">({manufacturer.rating})</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(manufacturer.status)}`}>
                      {manufacturer.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          setSelectedManufacturer(manufacturer);
                          setShowManufacturerModal(true);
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
                  <span className="font-medium">{Math.min(startIndex + itemsPerPage, filteredManufacturers.length)}</span> of{' '}
                  <span className="font-medium">{filteredManufacturers.length}</span> results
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

      {/* Manufacturer Details Modal */}
      {showManufacturerModal && selectedManufacturer && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-5xl shadow-lg rounded-md bg-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                {selectedManufacturer.name} Details
              </h3>
              <button
                onClick={() => setShowManufacturerModal(false)}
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
                  onClick={() => setActiveTab('models')}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === 'models'
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Models ({selectedManufacturer.models.length})
                </button>
              </nav>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Company Information</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm text-gray-500">Code</label>
                        <p className="text-sm font-medium text-gray-900">{selectedManufacturer.code}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Status</label>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedManufacturer.status)}`}>
                          {selectedManufacturer.status}
                        </span>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Rating</label>
                        <div className="flex items-center">
                          {getRatingStars(selectedManufacturer.rating)}
                          <span className="ml-2 text-sm text-gray-600">({selectedManufacturer.rating})</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Contact Information</h4>
                    <div className="space-y-3">
                      <div>
                        <label className="text-sm text-gray-500">Address</label>
                        <p className="text-sm font-medium text-gray-900">
                          {selectedManufacturer.contactInfo.address}<br/>
                          {selectedManufacturer.contactInfo.city}, {selectedManufacturer.contactInfo.country}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Phone</label>
                        <p className="text-sm font-medium text-gray-900">{selectedManufacturer.contactInfo.phone}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Email</label>
                        <p className="text-sm font-medium text-gray-900">{selectedManufacturer.contactInfo.email}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Website</label>
                        <a href={selectedManufacturer.contactInfo.website} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-blue-600 hover:text-blue-800">
                          {selectedManufacturer.contactInfo.website}
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Description</h4>
                  <p className="text-sm text-gray-700">{selectedManufacturer.description}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Specialties</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedManufacturer.specialties.map((specialty, index) => (
                        <span key={index} className="inline-flex px-3 py-1 text-sm font-medium bg-blue-100 text-blue-800 rounded-full">
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-gray-900 mb-3">Certifications</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedManufacturer.certifications.map((cert, index) => (
                        <span key={index} className="inline-flex px-3 py-1 text-sm font-medium bg-green-100 text-green-800 rounded-full">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Contact Person</h4>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-gray-500">Name</label>
                        <p className="text-sm font-medium text-gray-900">{selectedManufacturer.contactPerson.name}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Title</label>
                        <p className="text-sm font-medium text-gray-900">{selectedManufacturer.contactPerson.title}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Phone</label>
                        <p className="text-sm font-medium text-gray-900">{selectedManufacturer.contactPerson.phone}</p>
                      </div>
                      <div>
                        <label className="text-sm text-gray-500">Email</label>
                        <p className="text-sm font-medium text-gray-900">{selectedManufacturer.contactPerson.email}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'models' && (
              <div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Model
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Category
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Specifications
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Warranty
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
                      {selectedManufacturer.models.map((model) => (
                        <tr key={model.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{model.modelName}</div>
                              <div className="text-sm text-gray-500">{model.modelNumber}</div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {model.category}
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-900">
                              {model.specifications.power && <div>Power: {model.specifications.power}</div>}
                              {model.specifications.voltage && <div>Voltage: {model.specifications.voltage}</div>}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {model.warrantyPeriod}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getModelStatusColor(model.status)}`}>
                              {model.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button
                              onClick={() => {
                                setSelectedModel(model);
                                setShowModelModal(true);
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
                {selectedManufacturer.models.length === 0 && (
                  <div className="text-center py-8">
                    <CogIcon className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No models</h3>
                    <p className="mt-1 text-sm text-gray-500">This manufacturer doesn't have any models yet.</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Model Details Modal */}
      {showModelModal && selectedModel && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-3xl shadow-lg rounded-md bg-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                {selectedModel.modelName} Details
              </h3>
              <button
                onClick={() => setShowModelModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Model Information</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-gray-500">Model Number</label>
                      <p className="text-sm font-medium text-gray-900">{selectedModel.modelNumber}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Category</label>
                      <p className="text-sm font-medium text-gray-900">{selectedModel.category}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Status</label>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getModelStatusColor(selectedModel.status)}`}>
                        {selectedModel.status}
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Service Information</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm text-gray-500">Warranty Period</label>
                      <p className="text-sm font-medium text-gray-900">{selectedModel.warrantyPeriod}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Service Interval</label>
                      <p className="text-sm font-medium text-gray-900">{selectedModel.serviceInterval}</p>
                    </div>
                    <div>
                      <label className="text-sm text-gray-500">Last Updated</label>
                      <p className="text-sm font-medium text-gray-900">{formatDate(selectedModel.lastUpdated)}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-3">Description</h4>
                <p className="text-sm text-gray-700">{selectedModel.description}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-3">Technical Specifications</h4>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {Object.entries(selectedModel.specifications).map(([key, value]) => (
                      value && (
                        <div key={key}>
                          <label className="text-sm text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</label>
                          <p className="text-sm font-medium text-gray-900">{value}</p>
                        </div>
                      )
                    ))}
                  </div>
                </div>
              </div>
              {selectedModel.manualUrl && (
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Documentation</h4>
                  <a
                    href={selectedModel.manualUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <DocumentTextIcon className="h-4 w-4 mr-2" />
                    View Manual
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Create Manufacturer Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Create New Manufacturer</h2>
              <button
                onClick={() => setShowCreateForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Manufacturer Name *
                  </label>
                  <input
                    type="text"
                    value={createForm.name}
                    onChange={(e) => handleFormChange('name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter manufacturer name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Manufacturer Code *
                  </label>
                  <input
                    type="text"
                    value={createForm.code}
                    onChange={(e) => handleFormChange('code', e.target.value.toUpperCase())}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter manufacturer code"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={createForm.description}
                    onChange={(e) => handleFormChange('description', e.target.value)}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter manufacturer description"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    value={createForm.status}
                    onChange={(e) => handleFormChange('status', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Preferred">Preferred</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Rating (0-5)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="5"
                    step="0.1"
                    value={createForm.rating}
                    onChange={(e) => handleFormChange('rating', parseFloat(e.target.value) || 0)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter rating"
                  />
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Contact Information</h3>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <input
                    type="text"
                    value={createForm.contactInfo.address}
                    onChange={(e) => handleFormChange('contactInfo.address', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter address"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      City
                    </label>
                    <input
                      type="text"
                      value={createForm.contactInfo.city}
                      onChange={(e) => handleFormChange('contactInfo.city', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter city"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Country
                    </label>
                    <input
                      type="text"
                      value={createForm.contactInfo.country}
                      onChange={(e) => handleFormChange('contactInfo.country', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter country"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={createForm.contactInfo.phone}
                      onChange={(e) => handleFormChange('contactInfo.phone', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter phone number"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={createForm.contactInfo.email}
                      onChange={(e) => handleFormChange('contactInfo.email', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter email address"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Website
                  </label>
                  <input
                    type="url"
                    value={createForm.contactInfo.website}
                    onChange={(e) => handleFormChange('contactInfo.website', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Enter website URL"
                  />
                </div>

                {/* Contact Person */}
                <h4 className="text-md font-medium text-gray-900 mt-6 mb-3">Contact Person</h4>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Name
                    </label>
                    <input
                      type="text"
                      value={createForm.contactPerson.name}
                      onChange={(e) => handleFormChange('contactPerson.name', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter contact person name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Title
                    </label>
                    <input
                      type="text"
                      value={createForm.contactPerson.title}
                      onChange={(e) => handleFormChange('contactPerson.title', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter job title"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Phone
                    </label>
                    <input
                      type="tel"
                      value={createForm.contactPerson.phone}
                      onChange={(e) => handleFormChange('contactPerson.phone', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter contact phone"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email
                    </label>
                    <input
                      type="email"
                      value={createForm.contactPerson.email}
                      onChange={(e) => handleFormChange('contactPerson.email', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter contact email"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="mt-6 space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Additional Information</h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Certifications (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={createForm.certifications}
                    onChange={(e) => handleFormChange('certifications', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., ISO 9001, ISO 14001"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Specialties (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={createForm.specialties}
                    onChange={(e) => handleFormChange('specialties', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., Motors, Drives, Automation"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleCreateManufacturer}
                disabled={isSubmitting}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Creating...' : 'Create Manufacturer'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManufacturersPage;