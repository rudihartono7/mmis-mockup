'use client';

import React, { useState } from 'react';
import {
  BuildingOfficeIcon,
  MapPinIcon,
  Cog6ToothIcon,
  ChartBarIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  FunnelIcon,
  PencilIcon,
  EyeIcon,
  TrashIcon,
  BuildingOffice2Icon,
  GlobeAltIcon,
  PhoneIcon,
  EnvelopeIcon,
  UserIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';

interface Site {
  id: string;
  siteId: string;
  name: string;
  description: string;
  type: 'Manufacturing' | 'Warehouse' | 'Office' | 'Service Center';
  status: 'Active' | 'Inactive' | 'Under Construction' | 'Decommissioned';
  address: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  contact: {
    manager: string;
    phone: string;
    email: string;
  };
  coordinates: {
    latitude: number;
    longitude: number;
  };
  establishedDate: string;
  totalArea: number;
  buildingCount: number;
  employeeCount: number;
  operatingHours: string;
}

interface SiteHierarchy {
  id: string;
  siteId: string;
  parentId?: string;
  name: string;
  type: 'Site' | 'Building' | 'Floor' | 'Area' | 'Room';
  level: number;
  children?: SiteHierarchy[];
}

const siteData: Site[] = [
  {
    id: '1',
    siteId: 'SITE001',
    name: 'Main Manufacturing Plant',
    description: 'Primary production facility for industrial equipment',
    type: 'Manufacturing',
    status: 'Active',
    address: {
      street: '1234 Industrial Blvd',
      city: 'Detroit',
      state: 'Michigan',
      zipCode: '48201',
      country: 'USA'
    },
    contact: {
      manager: 'John Smith',
      phone: '+1-313-555-0123',
      email: 'john.smith@company.com'
    },
    coordinates: {
      latitude: 42.3314,
      longitude: -83.0458
    },
    establishedDate: '1995-03-15',
    totalArea: 250000,
    buildingCount: 8,
    employeeCount: 450,
    operatingHours: '24/7'
  },
  {
    id: '2',
    siteId: 'SITE002',
    name: 'West Coast Distribution Center',
    description: 'Regional distribution and logistics hub',
    type: 'Warehouse',
    status: 'Active',
    address: {
      street: '5678 Logistics Way',
      city: 'Los Angeles',
      state: 'California',
      zipCode: '90210',
      country: 'USA'
    },
    contact: {
      manager: 'Sarah Johnson',
      phone: '+1-213-555-0456',
      email: 'sarah.johnson@company.com'
    },
    coordinates: {
      latitude: 34.0522,
      longitude: -118.2437
    },
    establishedDate: '2008-11-20',
    totalArea: 180000,
    buildingCount: 3,
    employeeCount: 125,
    operatingHours: 'Mon-Fri 6AM-10PM'
  },
  {
    id: '3',
    siteId: 'SITE003',
    name: 'Corporate Headquarters',
    description: 'Executive offices and administrative center',
    type: 'Office',
    status: 'Active',
    address: {
      street: '999 Executive Plaza',
      city: 'New York',
      state: 'New York',
      zipCode: '10001',
      country: 'USA'
    },
    contact: {
      manager: 'Michael Davis',
      phone: '+1-212-555-0789',
      email: 'michael.davis@company.com'
    },
    coordinates: {
      latitude: 40.7128,
      longitude: -74.0060
    },
    establishedDate: '1985-01-10',
    totalArea: 45000,
    buildingCount: 1,
    employeeCount: 200,
    operatingHours: 'Mon-Fri 8AM-6PM'
  },
  {
    id: '4',
    siteId: 'SITE004',
    name: 'Southeast Service Center',
    description: 'Regional maintenance and repair facility',
    type: 'Service Center',
    status: 'Under Construction',
    address: {
      street: '2468 Service Road',
      city: 'Atlanta',
      state: 'Georgia',
      zipCode: '30309',
      country: 'USA'
    },
    contact: {
      manager: 'Lisa Chen',
      phone: '+1-404-555-0321',
      email: 'lisa.chen@company.com'
    },
    coordinates: {
      latitude: 33.7490,
      longitude: -84.3880
    },
    establishedDate: '2024-06-01',
    totalArea: 75000,
    buildingCount: 2,
    employeeCount: 0,
    operatingHours: 'TBD'
  }
];

const hierarchyData: SiteHierarchy[] = [
  {
    id: '1',
    siteId: 'SITE001',
    name: 'Main Manufacturing Plant',
    type: 'Site',
    level: 0,
    children: [
      {
        id: '1-1',
        siteId: 'SITE001',
        parentId: '1',
        name: 'Production Building A',
        type: 'Building',
        level: 1,
        children: [
          {
            id: '1-1-1',
            siteId: 'SITE001',
            parentId: '1-1',
            name: 'Assembly Line 1',
            type: 'Area',
            level: 2
          },
          {
            id: '1-1-2',
            siteId: 'SITE001',
            parentId: '1-1',
            name: 'Assembly Line 2',
            type: 'Area',
            level: 2
          }
        ]
      },
      {
        id: '1-2',
        siteId: 'SITE001',
        parentId: '1',
        name: 'Warehouse Building',
        type: 'Building',
        level: 1,
        children: [
          {
            id: '1-2-1',
            siteId: 'SITE001',
            parentId: '1-2',
            name: 'Raw Materials Storage',
            type: 'Area',
            level: 2
          },
          {
            id: '1-2-2',
            siteId: 'SITE001',
            parentId: '1-2',
            name: 'Finished Goods Storage',
            type: 'Area',
            level: 2
          }
        ]
      }
    ]
  }
];

export default function SiteManagement() {
  const [activeTab, setActiveTab] = useState<'sites' | 'hierarchy' | 'configuration'>('sites');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSite, setSelectedSite] = useState<Site | null>(null);
  const [showSiteDetails, setShowSiteDetails] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Inactive': return 'bg-red-100 text-red-800';
      case 'Under Construction': return 'bg-yellow-100 text-yellow-800';
      case 'Decommissioned': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Manufacturing': return 'bg-blue-100 text-blue-800';
      case 'Warehouse': return 'bg-purple-100 text-purple-800';
      case 'Office': return 'bg-green-100 text-green-800';
      case 'Service Center': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredSites = siteData.filter(site =>
    site.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    site.siteId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    site.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    site.address.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const renderHierarchyNode = (node: SiteHierarchy, depth: number = 0) => {
    const indentClass = `ml-${depth * 4}`;
    
    return (
      <div key={node.id} className={`${indentClass} border-l-2 border-gray-200 pl-4 py-2`}>
        <div className="flex items-center gap-2">
          <BuildingOffice2Icon className="h-4 w-4 text-gray-500" />
          <span className="font-medium text-gray-900">{node.name}</span>
          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
            node.type === 'Site' ? 'bg-blue-100 text-blue-800' :
            node.type === 'Building' ? 'bg-green-100 text-green-800' :
            node.type === 'Floor' ? 'bg-yellow-100 text-yellow-800' :
            node.type === 'Area' ? 'bg-purple-100 text-purple-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            {node.type}
          </span>
        </div>
        {node.children && node.children.map(child => renderHierarchyNode(child, depth + 1))}
      </div>
    );
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Site Management</h1>
            <p className="text-gray-600 mt-2">Manage sites, configurations, and organizational hierarchy</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <PlusIcon className="h-5 w-5" />
            Add Site
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('sites')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'sites'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <BuildingOfficeIcon className="h-5 w-5" />
                Site Management
              </div>
            </button>
            <button
              onClick={() => setActiveTab('hierarchy')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'hierarchy'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <ChartBarIcon className="h-5 w-5" />
                Site Hierarchy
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
                Site Configuration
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
      {activeTab === 'sites' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Site Information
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
                    Manager
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Employees
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredSites.map((site) => (
                  <tr key={site.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{site.name}</div>
                        <div className="text-sm text-gray-500">{site.siteId}</div>
                        <div className="text-xs text-gray-400">{site.description}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(site.type)}`}>
                        {site.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{site.address.city}, {site.address.state}</div>
                      <div className="text-xs text-gray-500">{site.address.country}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(site.status)}`}>
                        {site.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{site.contact.manager}</div>
                      <div className="text-xs text-gray-500">{site.contact.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {site.employeeCount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button 
                          onClick={() => {
                            setSelectedSite(site);
                            setShowSiteDetails(true);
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

      {activeTab === 'hierarchy' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Site Organizational Hierarchy</h3>
            <p className="text-sm text-gray-600">View and manage the organizational structure of your sites</p>
          </div>
          <div className="space-y-4">
            {hierarchyData.map(node => renderHierarchyNode(node))}
          </div>
        </div>
      )}

      {activeTab === 'configuration' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Site Configuration</h3>
            <p className="text-sm text-gray-600">Configure global site settings and preferences</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">General Settings</h4>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Default Time Zone</label>
                  <select className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>UTC-5 (Eastern Time)</option>
                    <option>UTC-6 (Central Time)</option>
                    <option>UTC-7 (Mountain Time)</option>
                    <option>UTC-8 (Pacific Time)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Default Currency</label>
                  <select className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>USD - US Dollar</option>
                    <option>EUR - Euro</option>
                    <option>GBP - British Pound</option>
                    <option>CAD - Canadian Dollar</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Measurement Units</label>
                  <select className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Imperial (ft, lb, °F)</option>
                    <option>Metric (m, kg, °C)</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900">Security Settings</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Require Site Access Authorization</label>
                  <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Enable Geofencing</label>
                  <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                </div>
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-gray-700">Audit Site Access</label>
                  <input type="checkbox" className="rounded border-gray-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex justify-end space-x-3">
              <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50">
                Cancel
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Save Configuration
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Site Details Modal */}
      {showSiteDetails && selectedSite && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">{selectedSite.name}</h2>
                <button 
                  onClick={() => setShowSiteDetails(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Site Information</h3>
                    <div className="space-y-2 text-sm">
                      <div><span className="font-medium text-gray-700">Site ID:</span> {selectedSite.siteId}</div>
                      <div><span className="font-medium text-gray-700">Type:</span> {selectedSite.type}</div>
                      <div><span className="font-medium text-gray-700">Status:</span> 
                        <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedSite.status)}`}>
                          {selectedSite.status}
                        </span>
                      </div>
                      <div><span className="font-medium text-gray-700">Established:</span> {selectedSite.establishedDate}</div>
                      <div><span className="font-medium text-gray-700">Operating Hours:</span> {selectedSite.operatingHours}</div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Contact Information</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <UserIcon className="h-4 w-4 text-gray-500" />
                        <span>{selectedSite.contact.manager}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <PhoneIcon className="h-4 w-4 text-gray-500" />
                        <span>{selectedSite.contact.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <EnvelopeIcon className="h-4 w-4 text-gray-500" />
                        <span>{selectedSite.contact.email}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Address</h3>
                    <div className="text-sm text-gray-700">
                      <div>{selectedSite.address.street}</div>
                      <div>{selectedSite.address.city}, {selectedSite.address.state} {selectedSite.address.zipCode}</div>
                      <div>{selectedSite.address.country}</div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Facility Details</h3>
                    <div className="space-y-2 text-sm">
                      <div><span className="font-medium text-gray-700">Total Area:</span> {selectedSite.totalArea.toLocaleString()} sq ft</div>
                      <div><span className="font-medium text-gray-700">Buildings:</span> {selectedSite.buildingCount}</div>
                      <div><span className="font-medium text-gray-700">Employees:</span> {selectedSite.employeeCount}</div>
                      <div><span className="font-medium text-gray-700">Coordinates:</span> {selectedSite.coordinates.latitude}, {selectedSite.coordinates.longitude}</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex justify-end space-x-3">
                  <button 
                    onClick={() => setShowSiteDetails(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    Close
                  </button>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Edit Site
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