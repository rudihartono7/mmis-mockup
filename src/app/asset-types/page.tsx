'use client';

import React, { useState } from 'react';
import {
  MagnifyingGlassIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  CubeIcon,
  BuildingOfficeIcon,
  TruckIcon,
  CpuChipIcon,
  BoltIcon,
  XMarkIcon,
  ArrowDownTrayIcon,
  CogIcon
} from '@heroicons/react/24/outline';

interface AssetType {
  type_id: number;
  type_code: string;
  type_name: string;
  type_description?: string;
  category: string;
  subcategory?: string;
  classification: 'CRITICAL' | 'IMPORTANT' | 'STANDARD' | 'NON_CRITICAL';
  maintenance_strategy: 'PREVENTIVE' | 'PREDICTIVE' | 'REACTIVE' | 'RUN_TO_FAILURE';
  expected_life_years?: number;
  depreciation_method?: 'STRAIGHT_LINE' | 'DECLINING_BALANCE' | 'UNITS_OF_PRODUCTION';
  depreciation_rate?: number;
  manufacturer?: string;
  model?: string;
  specifications?: string;
  operating_conditions?: string;
  safety_requirements?: string;
  environmental_impact?: string;
  spare_parts_list?: string;
  maintenance_procedures?: string;
  calibration_required: boolean;
  calibration_frequency?: number;
  calibration_unit?: 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS';
  warranty_period?: number;
  warranty_unit?: 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS';
  supplier?: string;
  cost_center?: string;
  gl_account?: string;
  asset_count?: number;
  active_count?: number;
  status: 'ACTIVE' | 'INACTIVE' | 'OBSOLETE';
  created_date: string;
  created_by: string;
  modified_date?: string;
  modified_by?: string;
}

interface AssetClassification {
  classification_id: number;
  classification_code: string;
  classification_name: string;
  description?: string;
  parent_classification?: string;
  level: number;
  criticality_score: number;
  risk_level: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  maintenance_priority: number;
  downtime_impact: 'MINIMAL' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  safety_impact: 'NONE' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  environmental_impact: 'NONE' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  production_impact: 'NONE' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  financial_impact: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  regulatory_requirements?: string;
  inspection_frequency?: number;
  inspection_unit?: 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS';
  pm_frequency?: number;
  pm_unit?: 'DAYS' | 'WEEKS' | 'MONTHS' | 'YEARS';
  condition_monitoring: boolean;
  predictive_maintenance: boolean;
  spare_parts_strategy: 'STOCK' | 'ORDER_ON_DEMAND' | 'CONSIGNMENT' | 'NONE';
  status: 'ACTIVE' | 'INACTIVE';
  created_date: string;
  created_by: string;
  modified_date?: string;
  modified_by?: string;
}

const mockAssetTypes: AssetType[] = [
  {
    type_id: 1,
    type_code: 'PUMP-CENT',
    type_name: 'Centrifugal Pump',
    type_description: 'Standard centrifugal pumps for water and fluid transfer',
    category: 'ROTATING_EQUIPMENT',
    subcategory: 'PUMPS',
    classification: 'CRITICAL',
    maintenance_strategy: 'PREVENTIVE',
    expected_life_years: 15,
    depreciation_method: 'STRAIGHT_LINE',
    depreciation_rate: 6.67,
    manufacturer: 'Grundfos',
    model: 'CR Series',
    specifications: 'Flow: 10-500 GPM, Head: 50-800 ft, Power: 5-100 HP',
    operating_conditions: 'Temperature: -10°C to 120°C, Pressure: up to 25 bar',
    safety_requirements: 'Lockout/Tagout procedures, PPE required for maintenance',
    environmental_impact: 'Energy consumption, potential fluid leakage',
    spare_parts_list: 'Impeller, Mechanical seal, Bearings, O-rings, Gaskets',
    maintenance_procedures: 'Monthly vibration check, Quarterly alignment, Annual overhaul',
    calibration_required: false,
    warranty_period: 24,
    warranty_unit: 'MONTHS',
    supplier: 'Industrial Pump Supply Co.',
    cost_center: 'MAINT-001',
    gl_account: '1500-001',
    asset_count: 25,
    active_count: 23,
    status: 'ACTIVE',
    created_date: '2024-01-15T10:00:00',
    created_by: 'System Admin'
  },
  {
    type_id: 2,
    type_code: 'MOTOR-AC',
    type_name: 'AC Electric Motor',
    type_description: 'Three-phase AC induction motors for general industrial use',
    category: 'ELECTRICAL_EQUIPMENT',
    subcategory: 'MOTORS',
    classification: 'IMPORTANT',
    maintenance_strategy: 'PREDICTIVE',
    expected_life_years: 20,
    depreciation_method: 'STRAIGHT_LINE',
    depreciation_rate: 5.0,
    manufacturer: 'ABB',
    model: 'M3BP Series',
    specifications: 'Power: 1-500 HP, Voltage: 230/460V, Speed: 1800/3600 RPM',
    operating_conditions: 'Temperature: -20°C to 60°C, Humidity: up to 95%',
    safety_requirements: 'Electrical safety procedures, Arc flash protection',
    environmental_impact: 'Energy consumption, electromagnetic emissions',
    spare_parts_list: 'Bearings, Terminal box, Fan, Coupling',
    maintenance_procedures: 'Monthly thermography, Quarterly vibration analysis, Annual electrical testing',
    calibration_required: false,
    warranty_period: 36,
    warranty_unit: 'MONTHS',
    supplier: 'Electric Motor Solutions',
    cost_center: 'MAINT-002',
    gl_account: '1500-002',
    asset_count: 45,
    active_count: 42,
    status: 'ACTIVE',
    created_date: '2024-01-15T10:30:00',
    created_by: 'System Admin'
  }
];

const mockAssetClassifications: AssetClassification[] = [
  {
    classification_id: 1,
    classification_code: 'CRIT-PROD',
    classification_name: 'Critical Production Equipment',
    description: 'Equipment critical to production with high downtime impact',
    level: 1,
    criticality_score: 95,
    risk_level: 'CRITICAL',
    maintenance_priority: 1,
    downtime_impact: 'CRITICAL',
    safety_impact: 'HIGH',
    environmental_impact: 'MEDIUM',
    production_impact: 'CRITICAL',
    financial_impact: 'CRITICAL',
    regulatory_requirements: 'Monthly inspection required, Annual certification',
    inspection_frequency: 1,
    inspection_unit: 'MONTHS',
    pm_frequency: 2,
    pm_unit: 'WEEKS',
    condition_monitoring: true,
    predictive_maintenance: true,
    spare_parts_strategy: 'STOCK',
    status: 'ACTIVE',
    created_date: '2024-01-10T09:00:00',
    created_by: 'System Admin'
  },
  {
    classification_id: 2,
    classification_code: 'IMP-UTIL',
    classification_name: 'Important Utility Equipment',
    description: 'Utility equipment important for operations but with backup available',
    level: 2,
    criticality_score: 75,
    risk_level: 'HIGH',
    maintenance_priority: 2,
    downtime_impact: 'HIGH',
    safety_impact: 'MEDIUM',
    environmental_impact: 'LOW',
    production_impact: 'HIGH',
    financial_impact: 'HIGH',
    regulatory_requirements: 'Quarterly inspection, Bi-annual testing',
    inspection_frequency: 3,
    inspection_unit: 'MONTHS',
    pm_frequency: 1,
    pm_unit: 'MONTHS',
    condition_monitoring: true,
    predictive_maintenance: false,
    spare_parts_strategy: 'ORDER_ON_DEMAND',
    status: 'ACTIVE',
    created_date: '2024-01-10T09:30:00',
    created_by: 'System Admin'
  }
];

export default function AssetTypesPage() {
  const [assetTypes] = useState(mockAssetTypes);
  const [classifications] = useState(mockAssetClassifications);
  const [activeTab, setActiveTab] = useState<'types' | 'classifications'>('types');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [classificationFilter, setClassificationFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedAssetType, setSelectedAssetType] = useState<AssetType | null>(null);
  const [selectedClassification, setSelectedClassification] = useState<AssetClassification | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter asset types based on search and filters
  const filteredAssetTypes = assetTypes.filter(type => {
    const matchesSearch = type.type_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         type.type_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (type.type_description && type.type_description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = categoryFilter === 'ALL' || type.category === categoryFilter;
    const matchesClassification = classificationFilter === 'ALL' || type.classification === classificationFilter;
    const matchesStatus = statusFilter === 'ALL' || type.status === statusFilter;
    return matchesSearch && matchesCategory && matchesClassification && matchesStatus;
  });

  // Filter classifications based on search and filters
  const filteredClassifications = classifications.filter(classification => {
    const matchesSearch = classification.classification_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         classification.classification_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (classification.description && classification.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = statusFilter === 'ALL' || classification.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Pagination logic
  const totalItems = activeTab === 'types' ? filteredAssetTypes.length : filteredClassifications.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = activeTab === 'types' 
    ? filteredAssetTypes.slice(startIndex, endIndex)
    : filteredClassifications.slice(startIndex, endIndex);

  const handleViewDetails = (item: AssetType | AssetClassification) => {
    if (activeTab === 'types') {
      setSelectedAssetType(item as AssetType);
      setSelectedClassification(null);
    } else {
      setSelectedClassification(item as AssetClassification);
      setSelectedAssetType(null);
    }
    setShowDetailsModal(true);
  };

  const handleCloseModal = () => {
    setShowDetailsModal(false);
    setSelectedAssetType(null);
    setSelectedClassification(null);
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  const getClassificationBadgeColor = (classification: string) => {
    switch (classification) {
      case 'CRITICAL': return 'bg-red-100 text-red-800';
      case 'IMPORTANT': return 'bg-orange-100 text-orange-800';
      case 'STANDARD': return 'bg-blue-100 text-blue-800';
      case 'NON_CRITICAL': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getRiskLevelBadgeColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'CRITICAL': return 'bg-red-100 text-red-800';
      case 'HIGH': return 'bg-orange-100 text-orange-800';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800';
      case 'LOW': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-800';
      case 'INACTIVE': return 'bg-yellow-100 text-yellow-800';
      case 'OBSOLETE': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Asset Types & Classifications</h1>
        <p className="text-gray-600">Manage asset type definitions and classification hierarchies</p>
      </div>

      {/* Tab Navigation */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => {
                setActiveTab('types');
                setCurrentPage(1);
              }}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'types'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <CubeIcon className="h-5 w-5 inline mr-2" />
              Asset Types
            </button>
            <button
              onClick={() => {
                setActiveTab('classifications');
                setCurrentPage(1);
              }}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'classifications'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <BuildingOfficeIcon className="h-5 w-5 inline mr-2" />
              Classifications
            </button>
          </nav>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 bg-white p-4 rounded-lg shadow">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          {/* Category Filter (Asset Types only) */}
          {activeTab === 'types' && (
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="ALL">All Categories</option>
              <option value="ROTATING_EQUIPMENT">Rotating Equipment</option>
              <option value="ELECTRICAL_EQUIPMENT">Electrical Equipment</option>
              <option value="CONTROL_EQUIPMENT">Control Equipment</option>
              <option value="MATERIAL_HANDLING">Material Handling</option>
              <option value="UTILITY_EQUIPMENT">Utility Equipment</option>
            </select>
          )}

          {/* Classification Filter (Asset Types only) */}
          {activeTab === 'types' && (
            <select
              value={classificationFilter}
              onChange={(e) => setClassificationFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="ALL">All Classifications</option>
              <option value="CRITICAL">Critical</option>
              <option value="IMPORTANT">Important</option>
              <option value="STANDARD">Standard</option>
              <option value="NON_CRITICAL">Non-Critical</option>
            </select>
          )}

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="ALL">All Status</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
            {activeTab === 'types' && <option value="OBSOLETE">Obsolete</option>}
          </select>
        </div>

        <div className="mt-4 flex justify-between items-center">
          <div className="text-sm text-gray-600">
            Showing {startIndex + 1}-{Math.min(endIndex, totalItems)} of {totalItems} {activeTab === 'types' ? 'asset types' : 'classifications'}
          </div>
          <div className="flex space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
              Export
            </button>
            <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
              <PlusIcon className="h-4 w-4 mr-2" />
              Add {activeTab === 'types' ? 'Asset Type' : 'Classification'}
            </button>
          </div>
        </div>
      </div>

      {/* Content Table */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              {activeTab === 'types' ? (
                <>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type Code</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Classification</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Asset Count</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </>
              ) : (
                <>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Level</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Risk Level</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Criticality Score</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {currentItems.map((item, index) => (
              <tr key={activeTab === 'types' ? (item as AssetType).type_id : (item as AssetClassification).classification_id} className="hover:bg-gray-50">
                {activeTab === 'types' ? (
                  <>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {(item as AssetType).type_code}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {(item as AssetType).type_name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {(item as AssetType).category.replace(/_/g, ' ')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getClassificationBadgeColor((item as AssetType).classification)}`}>
                        {(item as AssetType).classification}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {(item as AssetType).asset_count || 0}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadgeColor((item as AssetType).status)}`}>
                        {(item as AssetType).status}
                      </span>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {(item as AssetClassification).classification_code}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {(item as AssetClassification).classification_name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      Level {(item as AssetClassification).level}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRiskLevelBadgeColor((item as AssetClassification).risk_level)}`}>
                        {(item as AssetClassification).risk_level}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {(item as AssetClassification).criticality_score}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadgeColor((item as AssetClassification).status)}`}>
                        {(item as AssetClassification).status}
                      </span>
                    </td>
                  </>
                )}
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleViewDetails(item)}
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
        <div className="mt-6 flex items-center justify-between">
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
                <span className="font-medium">{Math.min(endIndex, totalItems)}</span> of{' '}
                <span className="font-medium">{totalItems}</span> results
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNum = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                        currentPage === pageNum
                          ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                          : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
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
      )}

      {/* Details Modal */}
      {showDetailsModal && (selectedAssetType || selectedClassification) && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">
                {activeTab === 'types' ? 'Asset Type Details' : 'Classification Details'}
              </h3>
              <button
                onClick={handleCloseModal}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              {selectedAssetType && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Type Code</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedAssetType.type_code}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Type Name</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedAssetType.type_name}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Category</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedAssetType.category}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Classification</label>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getClassificationBadgeColor(selectedAssetType.classification)}`}>
                        {selectedAssetType.classification}
                      </span>
                    </div>
                  </div>
                  
                  {selectedAssetType.type_description && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Description</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedAssetType.type_description}</p>
                    </div>
                  )}
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Manufacturer</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedAssetType.manufacturer || 'N/A'}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Model</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedAssetType.model || 'N/A'}</p>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Specifications</label>
                    <p className="mt-1 text-sm text-gray-900">{selectedAssetType.specifications || 'N/A'}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Asset Count</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedAssetType.asset_count || 0}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Active Count</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedAssetType.active_count || 0}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Created Date</label>
                      <p className="mt-1 text-sm text-gray-900">{formatDate(selectedAssetType.created_date)}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Created By</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedAssetType.created_by}</p>
                    </div>
                  </div>
                </div>
              )}
              
              {selectedClassification && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Classification Code</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedClassification.classification_code}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Classification Name</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedClassification.classification_name}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Level</label>
                      <p className="mt-1 text-sm text-gray-900">Level {selectedClassification.level}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Risk Level</label>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getRiskLevelBadgeColor(selectedClassification.risk_level)}`}>
                        {selectedClassification.risk_level}
                      </span>
                    </div>
                  </div>
                  
                  {selectedClassification.description && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Description</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedClassification.description}</p>
                    </div>
                  )}
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Criticality Score</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedClassification.criticality_score}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Maintenance Priority</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedClassification.maintenance_priority}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Downtime Impact</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedClassification.downtime_impact}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Safety Impact</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedClassification.safety_impact}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Created Date</label>
                      <p className="mt-1 text-sm text-gray-900">{formatDate(selectedClassification.created_date)}</p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700">Created By</label>
                      <p className="mt-1 text-sm text-gray-900">{selectedClassification.created_by}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}