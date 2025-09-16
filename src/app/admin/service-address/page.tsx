'use client';

import React, { useState } from 'react';
import {
  MapPinIcon,
  GlobeAltIcon,
  Cog6ToothIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  FunnelIcon,
  PencilIcon,
  EyeIcon,
  TrashIcon,
  BuildingOfficeIcon,
  PhoneIcon,
  EnvelopeIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  MapIcon,
  TruckIcon,
  WrenchScrewdriverIcon
} from '@heroicons/react/24/outline';

interface ServiceAddress {
  id: string;
  addressId: string;
  name: string;
  description: string;
  type: 'Primary' | 'Secondary' | 'Emergency' | 'Temporary';
  status: 'Active' | 'Inactive' | 'Pending Verification' | 'Suspended';
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  coordinates: {
    latitude: number;
    longitude: number;
  };
  serviceArea: {
    radius: number; // in miles
    coverage: string[];
    priority: 'High' | 'Medium' | 'Low';
  };
  contact: {
    name: string;
    phone: string;
    email: string;
    alternatePhone?: string;
  };
  operatingHours: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
  services: string[];
  lastVerified: string;
  createdDate: string;
}

interface GeographicZone {
  id: string;
  name: string;
  type: 'Region' | 'District' | 'Zone' | 'Territory';
  addresses: string[];
  manager: string;
  coverage: {
    area: number; // square miles
    population: number;
    servicePoints: number;
  };
  coordinates: {
    center: { lat: number; lng: number };
    bounds: { north: number; south: number; east: number; west: number };
  };
}

const serviceAddressData: ServiceAddress[] = [
  {
    id: '1',
    addressId: 'SA001',
    name: 'Downtown Service Center',
    description: 'Primary service location for downtown metropolitan area',
    type: 'Primary',
    status: 'Active',
    address: {
      street: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA'
    },
    coordinates: {
      latitude: 40.7589,
      longitude: -73.9851
    },
    serviceArea: {
      radius: 15,
      coverage: ['Manhattan', 'Brooklyn Heights', 'Long Island City'],
      priority: 'High'
    },
    contact: {
      name: 'Robert Johnson',
      phone: '+1-212-555-0101',
      email: 'robert.johnson@company.com',
      alternatePhone: '+1-212-555-0102'
    },
    operatingHours: {
      monday: '8:00 AM - 6:00 PM',
      tuesday: '8:00 AM - 6:00 PM',
      wednesday: '8:00 AM - 6:00 PM',
      thursday: '8:00 AM - 6:00 PM',
      friday: '8:00 AM - 6:00 PM',
      saturday: '9:00 AM - 4:00 PM',
      sunday: 'Closed'
    },
    services: ['Maintenance', 'Repair', 'Installation', 'Emergency Response'],
    lastVerified: '2024-01-15',
    createdDate: '2020-03-10'
  },
  {
    id: '2',
    addressId: 'SA002',
    name: 'West Side Branch',
    description: 'Secondary service location covering west side districts',
    type: 'Secondary',
    status: 'Active',
    address: {
      street: '456 West Avenue',
      city: 'New York',
      state: 'NY',
      zipCode: '10025',
      country: 'USA'
    },
    coordinates: {
      latitude: 40.7831,
      longitude: -73.9712
    },
    serviceArea: {
      radius: 10,
      coverage: ['Upper West Side', 'Morningside Heights', 'Hamilton Heights'],
      priority: 'Medium'
    },
    contact: {
      name: 'Maria Garcia',
      phone: '+1-212-555-0201',
      email: 'maria.garcia@company.com'
    },
    operatingHours: {
      monday: '9:00 AM - 5:00 PM',
      tuesday: '9:00 AM - 5:00 PM',
      wednesday: '9:00 AM - 5:00 PM',
      thursday: '9:00 AM - 5:00 PM',
      friday: '9:00 AM - 5:00 PM',
      saturday: 'Closed',
      sunday: 'Closed'
    },
    services: ['Maintenance', 'Repair', 'Consultation'],
    lastVerified: '2024-01-10',
    createdDate: '2021-07-22'
  },
  {
    id: '3',
    addressId: 'SA003',
    name: 'Emergency Response Unit',
    description: '24/7 emergency service coverage for critical incidents',
    type: 'Emergency',
    status: 'Active',
    address: {
      street: '789 Emergency Lane',
      city: 'New York',
      state: 'NY',
      zipCode: '10019',
      country: 'USA'
    },
    coordinates: {
      latitude: 40.7614,
      longitude: -73.9776
    },
    serviceArea: {
      radius: 25,
      coverage: ['All NYC Boroughs', 'Emergency Zones'],
      priority: 'High'
    },
    contact: {
      name: 'David Chen',
      phone: '+1-212-555-0301',
      email: 'david.chen@company.com',
      alternatePhone: '+1-212-555-0911'
    },
    operatingHours: {
      monday: '24 Hours',
      tuesday: '24 Hours',
      wednesday: '24 Hours',
      thursday: '24 Hours',
      friday: '24 Hours',
      saturday: '24 Hours',
      sunday: '24 Hours'
    },
    services: ['Emergency Response', 'Critical Repairs', 'Disaster Recovery'],
    lastVerified: '2024-01-20',
    createdDate: '2019-11-05'
  },
  {
    id: '4',
    addressId: 'SA004',
    name: 'Temporary Service Point',
    description: 'Temporary service location for construction project support',
    type: 'Temporary',
    status: 'Pending Verification',
    address: {
      street: '321 Construction Blvd',
      city: 'New York',
      state: 'NY',
      zipCode: '10013',
      country: 'USA'
    },
    coordinates: {
      latitude: 40.7205,
      longitude: -74.0052
    },
    serviceArea: {
      radius: 5,
      coverage: ['Financial District', 'Tribeca'],
      priority: 'Low'
    },
    contact: {
      name: 'Jennifer Wilson',
      phone: '+1-212-555-0401',
      email: 'jennifer.wilson@company.com'
    },
    operatingHours: {
      monday: '7:00 AM - 4:00 PM',
      tuesday: '7:00 AM - 4:00 PM',
      wednesday: '7:00 AM - 4:00 PM',
      thursday: '7:00 AM - 4:00 PM',
      friday: '7:00 AM - 4:00 PM',
      saturday: 'Closed',
      sunday: 'Closed'
    },
    services: ['Installation', 'Project Support'],
    lastVerified: '2024-01-05',
    createdDate: '2024-01-01'
  }
];

const geographicZones: GeographicZone[] = [
  {
    id: '1',
    name: 'Manhattan Central',
    type: 'District',
    addresses: ['SA001', 'SA003'],
    manager: 'John Smith',
    coverage: {
      area: 22.8,
      population: 1650000,
      servicePoints: 2
    },
    coordinates: {
      center: { lat: 40.7831, lng: -73.9712 },
      bounds: { north: 40.8176, south: 40.7489, east: -73.9441, west: -73.9903 }
    }
  },
  {
    id: '2',
    name: 'West Side Territory',
    type: 'Territory',
    addresses: ['SA002'],
    manager: 'Sarah Davis',
    coverage: {
      area: 15.2,
      population: 850000,
      servicePoints: 1
    },
    coordinates: {
      center: { lat: 40.7831, lng: -73.9712 },
      bounds: { north: 40.8200, south: 40.7462, east: -73.9441, west: -74.0200 }
    }
  }
];

export default function ServiceAddressManagement() {
  const [activeTab, setActiveTab] = useState<'addresses' | 'mapping' | 'configuration'>('addresses');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAddress, setSelectedAddress] = useState<ServiceAddress | null>(null);
  const [showAddressDetails, setShowAddressDetails] = useState(false);
  const [selectedZone, setSelectedZone] = useState<GeographicZone | null>(null);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Inactive': return 'bg-red-100 text-red-800';
      case 'Pending Verification': return 'bg-yellow-100 text-yellow-800';
      case 'Suspended': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Primary': return 'bg-blue-100 text-blue-800';
      case 'Secondary': return 'bg-purple-100 text-purple-800';
      case 'Emergency': return 'bg-red-100 text-red-800';
      case 'Temporary': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredAddresses = serviceAddressData.filter(address =>
    address.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    address.addressId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    address.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    address.address.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Service Address Management</h1>
            <p className="text-gray-600 mt-2">Manage service addresses, geographic mapping, and coverage areas</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <PlusIcon className="h-5 w-5" />
            Add Service Address
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('addresses')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'addresses'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <MapPinIcon className="h-5 w-5" />
                Service Addresses
              </div>
            </button>
            <button
              onClick={() => setActiveTab('mapping')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'mapping'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <MapIcon className="h-5 w-5" />
                Geographic Mapping
              </div>
            </button>
            <button
              onClick={() => setActiveTab('configuration')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'configuration'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <Cog6ToothIcon className="h-5 w-5" />
                Address Configuration
              </div>
            </button>
          </nav>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder={`Search ${activeTab}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <FunnelIcon className="h-5 w-5" />
            Filter
          </button>
        </div>
      </div>

      {/* Content based on active tab */}
      {activeTab === 'addresses' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Address Information
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Service Area
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Contact
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAddresses.map((address) => (
                  <tr key={address.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{address.name}</div>
                        <div className="text-sm text-gray-500">{address.addressId}</div>
                        <div className="text-xs text-gray-400">{address.description}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(address.type)}`}>
                        {address.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{address.address.city}, {address.address.state}</div>
                      <div className="text-xs text-gray-500">{address.address.zipCode}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(address.status)}`}>
                        {address.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{address.serviceArea.radius} miles</div>
                      <div className={`text-xs inline-flex px-2 py-1 rounded-full ${getPriorityColor(address.serviceArea.priority)}`}>
                        {address.serviceArea.priority} Priority
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{address.contact.name}</div>
                      <div className="text-xs text-gray-500">{address.contact.phone}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => {
                            setSelectedAddress(address);
                            setShowAddressDetails(true);
                          }}
                          className="text-blue-600 hover:text-blue-900"
                        >
                          <EyeIcon className="h-4 w-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900">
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
        </div>
      )}

      {activeTab === 'mapping' && (
        <div className="space-y-6">
          {/* Geographic Zones */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Geographic Zones</h3>
              <p className="text-sm text-gray-600">Manage service coverage zones and territories</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {geographicZones.map((zone) => (
                <div key={zone.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-medium text-gray-900">{zone.name}</h4>
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      zone.type === 'Region' ? 'bg-blue-100 text-blue-800' :
                      zone.type === 'District' ? 'bg-green-100 text-green-800' :
                      zone.type === 'Zone' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {zone.type}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div><span className="font-medium">Manager:</span> {zone.manager}</div>
                    <div><span className="font-medium">Area:</span> {zone.coverage.area} sq mi</div>
                    <div><span className="font-medium">Population:</span> {zone.coverage.population.toLocaleString()}</div>
                    <div><span className="font-medium">Service Points:</span> {zone.coverage.servicePoints}</div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <button 
                      onClick={() => setSelectedZone(zone)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Coverage Map Placeholder */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Service Coverage Map</h3>
              <p className="text-sm text-gray-600">Interactive map showing service areas and coverage zones</p>
            </div>
            <div className="bg-gray-100 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <MapIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Interactive map would be displayed here</p>
                <p className="text-sm text-gray-400">Showing service addresses, coverage areas, and geographic zones</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'configuration' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Address Configuration</h3>
            <p className="text-sm text-gray-600">Configure address validation, geocoding, and service area settings</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Address Validation</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Enable Address Validation</label>
                  <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Require Geocoding</label>
                  <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Auto-correct Addresses</label>
                  <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Validation Provider</label>
                  <select className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Google Maps API</option>
                    <option>USPS Address Validation</option>
                    <option>HERE Geocoding API</option>
                    <option>MapBox Geocoding</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Service Area Settings</h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Default Service Radius (miles)</label>
                  <input 
                    type="number" 
                    defaultValue="10" 
                    className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Coverage Calculation Method</label>
                  <select className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Radius-based</option>
                    <option>Drive-time based</option>
                    <option>Polygon-based</option>
                    <option>Zip code based</option>
                  </select>
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Allow Overlapping Coverage</label>
                  <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Auto-assign Priority</label>
                  <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex justify-end space-x-3">
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                Reset to Defaults
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Save Configuration
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Address Details Modal */}
      {showAddressDetails && selectedAddress && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{selectedAddress.name}</h2>
                <button 
                  onClick={() => setShowAddressDetails(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Address Information</h3>
                    <div className="space-y-2 text-sm">
                      <div><span className="font-medium text-gray-700">Address ID:</span> {selectedAddress.addressId}</div>
                      <div><span className="font-medium text-gray-700">Type:</span> 
                        <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(selectedAddress.type)}`}>
                          {selectedAddress.type}
                        </span>
                      </div>
                      <div><span className="font-medium text-gray-700">Status:</span> 
                        <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedAddress.status)}`}>
                          {selectedAddress.status}
                        </span>
                      </div>
                      <div><span className="font-medium text-gray-700">Created:</span> {selectedAddress.createdDate}</div>
                      <div><span className="font-medium text-gray-700">Last Verified:</span> {selectedAddress.lastVerified}</div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Contact Information</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <BuildingOfficeIcon className="h-4 w-4 text-gray-500" />
                        <span>{selectedAddress.contact.name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <PhoneIcon className="h-4 w-4 text-gray-500" />
                        <span>{selectedAddress.contact.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <EnvelopeIcon className="h-4 w-4 text-gray-500" />
                        <span>{selectedAddress.contact.email}</span>
                      </div>
                      {selectedAddress.contact.alternatePhone && (
                        <div className="flex items-center gap-2">
                          <PhoneIcon className="h-4 w-4 text-gray-500" />
                          <span>{selectedAddress.contact.alternatePhone} (Alt)</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Services Offered</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedAddress.services.map((service, index) => (
                        <span key={index} className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                          {service}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Physical Address</h3>
                    <div className="text-sm text-gray-700">
                      <div>{selectedAddress.address.street}</div>
                      <div>{selectedAddress.address.city}, {selectedAddress.address.state} {selectedAddress.address.zipCode}</div>
                      <div>{selectedAddress.address.country}</div>
                      <div className="mt-2 text-xs text-gray-500">
                        Coordinates: {selectedAddress.coordinates.latitude}, {selectedAddress.coordinates.longitude}
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Service Area</h3>
                    <div className="space-y-2 text-sm">
                      <div><span className="font-medium text-gray-700">Radius:</span> {selectedAddress.serviceArea.radius} miles</div>
                      <div><span className="font-medium text-gray-700">Priority:</span> 
                        <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(selectedAddress.serviceArea.priority)}`}>
                          {selectedAddress.serviceArea.priority}
                        </span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Coverage Areas:</span>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {selectedAddress.serviceArea.coverage.map((area, index) => (
                            <span key={index} className="inline-flex px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded">
                              {area}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Operating Hours</h3>
                    <div className="space-y-1 text-sm">
                      {Object.entries(selectedAddress.operatingHours).map(([day, hours]) => (
                        <div key={day} className="flex justify-between">
                          <span className="capitalize font-medium text-gray-700">{day}:</span>
                          <span className="text-gray-600">{hours}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex justify-end space-x-3">
                  <button 
                    onClick={() => setShowAddressDetails(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Close
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Edit Address
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}