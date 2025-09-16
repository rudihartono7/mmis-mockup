'use client';

import React, { useState } from 'react';
import {
  DocumentPlusIcon as DocumentPlus,
  ArrowLeftIcon as ArrowLeft,
  CheckIcon as Check,
  XMarkIcon as XMark,
  CalendarIcon as Calendar,
  CurrencyDollarIcon as CurrencyDollar,
  CogIcon as Settings,
  ClockIcon as Clock,
  MapPinIcon as MapPin,
  BuildingOfficeIcon as Building,
  UserIcon as User,
  InformationCircleIcon as Info
} from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';

// TypeScript interfaces based on ASSETS table schema
interface AssetSpecification {
  spec_id?: number;
  attribute_name: string;
  attribute_value: string;
  uom_id?: number;
  is_required: boolean;
  display_sequence: number;
}

interface AssetMeter {
  meter_id?: number;
  meter_name: string;
  description: string;
  meter_type: 'GAUGE' | 'COUNTER' | 'CHARACTERISTIC';
  uom_id?: number;
  reading_type: 'ABSOLUTE' | 'DELTA' | 'CONTINUOUS';
  rollover_value?: number;
  min_value?: number;
  max_value?: number;
  precision_digits: number;
  is_active: boolean;
}

interface ServiceAddress {
  address_id?: number;
  address_line1: string;
  address_line2?: string;
  address_line3?: string;
  city: string;
  state_province: string;
  postal_code: string;
  country: string;
  time_zone?: string;
}

interface SparePart {
  child_asset_id: string;
  asset_tag: string;
  asset_name: string;
  relationship_type: string;
  description?: string;
  quantity?: number;
}

interface AssetFormData {
  // Basic Information
  asset_num: string;
  description: string;
  long_description: string;
  status: 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE' | 'RETIRED';
  asset_type_id: number;
  parent_asset_id?: number;
  location_id: number;
  
  // Financial Information
  purchase_price?: number;
  purchase_date?: string;
  installation_date?: string;
  warranty_start_date?: string;
  warranty_end_date?: string;
  depreciation_method?: string;
  salvage_value?: number;
  
  // Technical Information
  serial_number?: string;
  model?: string;
  manufacturer_id?: number;
  criticality: 1 | 2 | 3 | 4 | 5;
  
  // Operational Information
  commission_date?: string;
  expected_life_years?: number;
  operating_hours: number;
  last_inspection_date?: string;
  next_inspection_date?: string;
  
  // Hierarchy and Classification
  hierarchy_path: string;
  classification_code?: string;
  
  // Status and Lifecycle
  lifecycle_status: 'PLANNING' | 'ACTIVE' | 'MAINTENANCE' | 'RETIRED';
  retirement_date?: string;
  disposal_date?: string;
  
  // Asset Specifications
  specifications: AssetSpecification[];
  
  // Asset Meters
  meters: AssetMeter[];
  
  // Service Address
  service_address?: ServiceAddress;
  
  // Spare Parts
  spare_parts: SparePart[];
}

// Mock data for dropdowns
const assetTypes = [
  { id: 1, name: 'Rotating Equipment', code: 'ROT' },
  { id: 2, name: 'Static Equipment', code: 'STA' },
  { id: 3, name: 'Electrical Equipment', code: 'ELE' },
  { id: 4, name: 'Instrumentation', code: 'INS' },
  { id: 5, name: 'Building & Structure', code: 'BLD' }
];

const locations = [
  { id: 1, name: 'Plant A - Pump House', code: 'PA-PH' },
  { id: 2, name: 'Plant A - Production Line 1', code: 'PA-PL1' },
  { id: 3, name: 'Plant A - Steam Distribution', code: 'PA-SD' },
  { id: 4, name: 'Plant A - Utility Room', code: 'PA-UR' },
  { id: 5, name: 'Plant A - Chemical Storage', code: 'PA-CS' }
];

const manufacturers = [
  { id: 1, name: 'Grundfos' },
  { id: 2, name: 'Siemens' },
  { id: 3, name: 'Fisher' },
  { id: 4, name: 'Atlas Copco' },
  { id: 5, name: 'Polytech' }
];

const depreciationMethods = [
  'Straight Line',
  'Declining Balance',
  'Sum of Years Digits',
  'Units of Production'
];

export default function RegisterAssetPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('basic');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const [formData, setFormData] = useState<AssetFormData>({
    asset_num: '',
    description: '',
    long_description: '',
    status: 'ACTIVE',
    asset_type_id: 0,
    location_id: 0,
    criticality: 3,
    operating_hours: 0,
    hierarchy_path: '',
    lifecycle_status: 'PLANNING',
    specifications: [],
    meters: [],
    service_address: {
      address_line1: '',
      city: '',
      state_province: '',
      postal_code: '',
      country: 'USA'
    },
    spare_parts: []
  });

  const handleInputChange = (field: keyof AssetFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};
    
    // Required fields validation
    if (!formData.asset_num.trim()) newErrors.asset_num = 'Asset number is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.asset_type_id) newErrors.asset_type_id = 'Asset type is required';
    if (!formData.location_id) newErrors.location_id = 'Location is required';
    if (!formData.hierarchy_path.trim()) newErrors.hierarchy_path = 'Hierarchy path is required';
    
    // Date validations
    if (formData.purchase_date && formData.installation_date) {
      if (new Date(formData.purchase_date) > new Date(formData.installation_date)) {
        newErrors.installation_date = 'Installation date must be after purchase date';
      }
    }
    
    if (formData.warranty_start_date && formData.warranty_end_date) {
      if (new Date(formData.warranty_start_date) >= new Date(formData.warranty_end_date)) {
        newErrors.warranty_end_date = 'Warranty end date must be after start date';
      }
    }
    
    // Numeric validations
    if (formData.purchase_price && formData.purchase_price < 0) {
      newErrors.purchase_price = 'Purchase price must be positive';
    }
    
    if (formData.expected_life_years && formData.expected_life_years <= 0) {
      newErrors.expected_life_years = 'Expected life must be greater than 0';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Success - redirect to assets list
      router.push('/assets');
    } catch (error) {
      console.error('Error creating asset:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const tabs = [
    { id: 'basic', name: 'Basic Information', icon: Info },
    { id: 'financial', name: 'Financial', icon: CurrencyDollar },
    { id: 'technical', name: 'Technical', icon: Settings },
    { id: 'operational', name: 'Operational', icon: Clock },
    { id: 'hierarchy', name: 'Hierarchy', icon: Building },
    { id: 'specifications', name: 'Specifications', icon: Settings },
     { id: 'meters', name: 'Meters', icon: Clock },
     { id: 'address', name: 'Service Address', icon: MapPin },
     { id: 'spare-parts', name: 'Spare Parts', icon: Settings }
  ];

  const renderBasicInfo = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Asset Number *
        </label>
        <input
          type="text"
          value={formData.asset_num}
          onChange={(e) => handleInputChange('asset_num', e.target.value)}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.asset_num ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="e.g., PUMP-001"
        />
        {errors.asset_num && <p className="text-red-500 text-sm mt-1">{errors.asset_num}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Status *
        </label>
        <select
          value={formData.status}
          onChange={(e) => handleInputChange('status', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="ACTIVE">Active</option>
          <option value="INACTIVE">Inactive</option>
          <option value="MAINTENANCE">Maintenance</option>
          <option value="RETIRED">Retired</option>
        </select>
      </div>
      
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description *
        </label>
        <input
          type="text"
          value={formData.description}
          onChange={(e) => handleInputChange('description', e.target.value)}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.description ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Brief description of the asset"
        />
        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
      </div>
      
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Long Description
        </label>
        <textarea
          value={formData.long_description}
          onChange={(e) => handleInputChange('long_description', e.target.value)}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Detailed description of the asset"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Asset Type *
        </label>
        <select
          value={formData.asset_type_id}
          onChange={(e) => handleInputChange('asset_type_id', parseInt(e.target.value))}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.asset_type_id ? 'border-red-500' : 'border-gray-300'
          }`}
        >
          <option value={0}>Select Asset Type</option>
          {assetTypes.map(type => (
            <option key={type.id} value={type.id}>{type.name}</option>
          ))}
        </select>
        {errors.asset_type_id && <p className="text-red-500 text-sm mt-1">{errors.asset_type_id}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Location *
        </label>
        <select
          value={formData.location_id}
          onChange={(e) => handleInputChange('location_id', parseInt(e.target.value))}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.location_id ? 'border-red-500' : 'border-gray-300'
          }`}
        >
          <option value={0}>Select Location</option>
          {locations.map(location => (
            <option key={location.id} value={location.id}>{location.name}</option>
          ))}
        </select>
        {errors.location_id && <p className="text-red-500 text-sm mt-1">{errors.location_id}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Criticality (1-5) *
        </label>
        <select
          value={formData.criticality}
          onChange={(e) => handleInputChange('criticality', parseInt(e.target.value))}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value={1}>1 - Low</option>
          <option value={2}>2 - Minor</option>
          <option value={3}>3 - Moderate</option>
          <option value={4}>4 - High</option>
          <option value={5}>5 - Critical</option>
        </select>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Lifecycle Status *
        </label>
        <select
          value={formData.lifecycle_status}
          onChange={(e) => handleInputChange('lifecycle_status', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="PLANNING">Planning</option>
          <option value="ACTIVE">Active</option>
          <option value="MAINTENANCE">Maintenance</option>
          <option value="RETIRED">Retired</option>
        </select>
      </div>
    </div>
  );

  const renderFinancialInfo = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Purchase Price
        </label>
        <input
          type="number"
          step="0.01"
          value={formData.purchase_price || ''}
          onChange={(e) => handleInputChange('purchase_price', parseFloat(e.target.value) || undefined)}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.purchase_price ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="0.00"
        />
        {errors.purchase_price && <p className="text-red-500 text-sm mt-1">{errors.purchase_price}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Salvage Value
        </label>
        <input
          type="number"
          step="0.01"
          value={formData.salvage_value || ''}
          onChange={(e) => handleInputChange('salvage_value', parseFloat(e.target.value) || undefined)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="0.00"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Purchase Date
        </label>
        <input
          type="date"
          value={formData.purchase_date || ''}
          onChange={(e) => handleInputChange('purchase_date', e.target.value || undefined)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Installation Date
        </label>
        <input
          type="date"
          value={formData.installation_date || ''}
          onChange={(e) => handleInputChange('installation_date', e.target.value || undefined)}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.installation_date ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.installation_date && <p className="text-red-500 text-sm mt-1">{errors.installation_date}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Warranty Start Date
        </label>
        <input
          type="date"
          value={formData.warranty_start_date || ''}
          onChange={(e) => handleInputChange('warranty_start_date', e.target.value || undefined)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Warranty End Date
        </label>
        <input
          type="date"
          value={formData.warranty_end_date || ''}
          onChange={(e) => handleInputChange('warranty_end_date', e.target.value || undefined)}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.warranty_end_date ? 'border-red-500' : 'border-gray-300'
          }`}
        />
        {errors.warranty_end_date && <p className="text-red-500 text-sm mt-1">{errors.warranty_end_date}</p>}
      </div>
      
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Depreciation Method
        </label>
        <select
          value={formData.depreciation_method || ''}
          onChange={(e) => handleInputChange('depreciation_method', e.target.value || undefined)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Select Depreciation Method</option>
          {depreciationMethods.map(method => (
            <option key={method} value={method}>{method}</option>
          ))}
        </select>
      </div>
    </div>
  );

  const renderTechnicalInfo = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Serial Number
        </label>
        <input
          type="text"
          value={formData.serial_number || ''}
          onChange={(e) => handleInputChange('serial_number', e.target.value || undefined)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter serial number"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Model
        </label>
        <input
          type="text"
          value={formData.model || ''}
          onChange={(e) => handleInputChange('model', e.target.value || undefined)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter model number"
        />
      </div>
      
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Manufacturer
        </label>
        <select
          value={formData.manufacturer_id || 0}
          onChange={(e) => handleInputChange('manufacturer_id', parseInt(e.target.value) || undefined)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value={0}>Select Manufacturer</option>
          {manufacturers.map(manufacturer => (
            <option key={manufacturer.id} value={manufacturer.id}>{manufacturer.name}</option>
          ))}
        </select>
      </div>
      
      <div className="md:col-span-2">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Classification Code
        </label>
        <input
          type="text"
          value={formData.classification_code || ''}
          onChange={(e) => handleInputChange('classification_code', e.target.value || undefined)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter classification code"
        />
      </div>
    </div>
  );

  const renderOperationalInfo = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Commission Date
        </label>
        <input
          type="date"
          value={formData.commission_date || ''}
          onChange={(e) => handleInputChange('commission_date', e.target.value || undefined)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Expected Life (Years)
        </label>
        <input
          type="number"
          value={formData.expected_life_years || ''}
          onChange={(e) => handleInputChange('expected_life_years', parseInt(e.target.value) || undefined)}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.expected_life_years ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="Enter expected life in years"
        />
        {errors.expected_life_years && <p className="text-red-500 text-sm mt-1">{errors.expected_life_years}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Operating Hours
        </label>
        <input
          type="number"
          step="0.01"
          value={formData.operating_hours}
          onChange={(e) => handleInputChange('operating_hours', parseFloat(e.target.value) || 0)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="0.00"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Last Inspection Date
        </label>
        <input
          type="date"
          value={formData.last_inspection_date || ''}
          onChange={(e) => handleInputChange('last_inspection_date', e.target.value || undefined)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Next Inspection Date
        </label>
        <input
          type="date"
          value={formData.next_inspection_date || ''}
          onChange={(e) => handleInputChange('next_inspection_date', e.target.value || undefined)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Retirement Date
        </label>
        <input
          type="date"
          value={formData.retirement_date || ''}
          onChange={(e) => handleInputChange('retirement_date', e.target.value || undefined)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>
    </div>
  );

  const renderHierarchyInfo = () => (
    <div className="grid grid-cols-1 gap-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Hierarchy Path *
        </label>
        <input
          type="text"
          value={formData.hierarchy_path}
          onChange={(e) => handleInputChange('hierarchy_path', e.target.value)}
          className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
            errors.hierarchy_path ? 'border-red-500' : 'border-gray-300'
          }`}
          placeholder="e.g., SITE01/PLANTA/PUMPHOUSE/PUMP001"
        />
        {errors.hierarchy_path && <p className="text-red-500 text-sm mt-1">{errors.hierarchy_path}</p>}
        <p className="text-sm text-gray-500 mt-1">
          Use forward slashes (/) to separate hierarchy levels
        </p>
      </div>
      
      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="font-medium text-gray-900 mb-2">Hierarchy Preview</h4>
        <div className="text-sm text-gray-600">
          {formData.hierarchy_path ? (
            <div className="flex items-center space-x-2">
              {formData.hierarchy_path.split('/').map((level, index, array) => (
                <React.Fragment key={index}>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
                    {level}
                  </span>
                  {index < array.length - 1 && (
                    <span className="text-gray-400">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          ) : (
            <span className="text-gray-400">Enter hierarchy path to see preview</span>
          )}
        </div>
      </div>
    </div>
  );

  const addSpecification = () => {
    const newSpec: AssetSpecification = {
      attribute_name: '',
      attribute_value: '',
      is_required: false,
      display_sequence: formData.specifications.length + 1
    };
    handleInputChange('specifications', [...formData.specifications, newSpec]);
  };

  const removeSpecification = (index: number) => {
    const updatedSpecs = formData.specifications.filter((_, i) => i !== index);
    handleInputChange('specifications', updatedSpecs);
  };

  const updateSpecification = (index: number, field: keyof AssetSpecification, value: any) => {
    const updatedSpecs = formData.specifications.map((spec, i) => 
      i === index ? { ...spec, [field]: value } : spec
    );
    handleInputChange('specifications', updatedSpecs);
  };

  // Spare Parts Management Functions
  const addSparePart = () => {
    const newSparePart: SparePart = {
      child_asset_id: '',
      asset_tag: '',
      asset_name: '',
      relationship_type: 'SPARE_PART',
      description: '',
      quantity: 1
    };
    setFormData(prev => ({
      ...prev,
      spare_parts: [...prev.spare_parts, newSparePart]
    }));
  };

  const removeSparePart = (index: number) => {
    setFormData(prev => ({
      ...prev,
      spare_parts: prev.spare_parts.filter((_, i) => i !== index)
    }));
  };

  const updateSparePart = (index: number, field: keyof SparePart, value: any) => {
    setFormData(prev => ({
      ...prev,
      spare_parts: prev.spare_parts.map((part, i) => 
        i === index ? { ...part, [field]: value } : part
      )
    }));
  };

  const renderSparePartsInfo = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-900">Spare Parts & Related Assets</h3>
        <button
          type="button"
          onClick={addSparePart}
          className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
        >
          Add Spare Part
        </button>
      </div>
      
      {formData.spare_parts.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <Settings className="h-12 w-12 mx-auto mb-4 text-gray-300" />
          <p>No spare parts linked yet</p>
          <p className="text-sm">Click "Add Spare Part" to link related assets</p>
        </div>
      ) : (
        <div className="space-y-4">
          {formData.spare_parts.map((part, index) => (
            <div key={index} className="bg-gray-50 p-4 rounded-lg border">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Asset Tag *
                  </label>
                  <input
                    type="text"
                    value={part.asset_tag}
                    onChange={(e) => updateSparePart(index, 'asset_tag', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., SPARE-001"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Asset Name *
                  </label>
                  <input
                    type="text"
                    value={part.asset_name}
                    onChange={(e) => updateSparePart(index, 'asset_name', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Spare part name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Relationship Type
                  </label>
                  <select
                    value={part.relationship_type}
                    onChange={(e) => updateSparePart(index, 'relationship_type', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="SPARE_PART">Spare Part</option>
                    <option value="COMPONENT_OF">Component Of</option>
                    <option value="RELATED_TO">Related To</option>
                    <option value="REPLACEMENT_FOR">Replacement For</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantity
                  </label>
                  <input
                    type="number"
                    value={part.quantity || 1}
                    onChange={(e) => updateSparePart(index, 'quantity', parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="1"
                    placeholder="1"
                  />
                </div>
                
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <input
                    type="text"
                    value={part.description || ''}
                    onChange={(e) => updateSparePart(index, 'description', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Relationship description"
                  />
                </div>
              </div>
              
              <div className="mt-4 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => removeSparePart(index)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <XMark className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const addMeter = () => {
     const newMeter: AssetMeter = {
       meter_name: '',
       description: '',
       meter_type: 'GAUGE',
       reading_type: 'ABSOLUTE',
       precision_digits: 2,
       is_active: true
     };
     handleInputChange('meters', [...formData.meters, newMeter]);
   };

   const removeMeter = (index: number) => {
     const updatedMeters = formData.meters.filter((_, i) => i !== index);
     handleInputChange('meters', updatedMeters);
   };

   const updateMeter = (index: number, field: keyof AssetMeter, value: any) => {
     const updatedMeters = formData.meters.map((meter, i) => 
       i === index ? { ...meter, [field]: value } : meter
     );
     handleInputChange('meters', updatedMeters);
   };

   const renderSpecificationsInfo = () => (
     <div className="space-y-6">
       <div className="flex items-center justify-between">
         <h3 className="text-lg font-medium text-gray-900">Asset Specifications</h3>
         <button
           type="button"
           onClick={addSpecification}
           className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
         >
           Add Specification
         </button>
       </div>
       
       {formData.specifications.length === 0 ? (
         <div className="text-center py-8 text-gray-500">
           <Settings className="h-12 w-12 mx-auto mb-4 text-gray-300" />
           <p>No specifications added yet</p>
           <p className="text-sm">Click "Add Specification" to define asset attributes</p>
         </div>
       ) : (
         <div className="space-y-4">
           {formData.specifications.map((spec, index) => (
             <div key={index} className="bg-gray-50 p-4 rounded-lg border">
               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">
                     Attribute Name
                   </label>
                   <input
                     type="text"
                     value={spec.attribute_name}
                     onChange={(e) => updateSpecification(index, 'attribute_name', e.target.value)}
                     className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                     placeholder="e.g., Power Rating"
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">
                     Attribute Value
                   </label>
                   <input
                     type="text"
                     value={spec.attribute_value}
                     onChange={(e) => updateSpecification(index, 'attribute_value', e.target.value)}
                     className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                     placeholder="e.g., 15 kW"
                   />
                 </div>
                 
                 <div className="flex items-end space-x-2">
                   <div className="flex-1">
                     <label className="flex items-center">
                       <input
                         type="checkbox"
                         checked={spec.is_required}
                         onChange={(e) => updateSpecification(index, 'is_required', e.target.checked)}
                         className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                       />
                       <span className="ml-2 text-sm text-gray-700">Required</span>
                     </label>
                   </div>
                   <button
                     type="button"
                     onClick={() => removeSpecification(index)}
                     className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                   >
                     <XMark className="h-4 w-4" />
                   </button>
                 </div>
               </div>
             </div>
           ))}
         </div>
       )}
     </div>
   );

   const renderMetersInfo = () => (
     <div className="space-y-6">
       <div className="flex items-center justify-between">
         <h3 className="text-lg font-medium text-gray-900">Asset Meters</h3>
         <button
           type="button"
           onClick={addMeter}
           className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
         >
           Add Meter
         </button>
       </div>
       
       {formData.meters.length === 0 ? (
         <div className="text-center py-8 text-gray-500">
           <Clock className="h-12 w-12 mx-auto mb-4 text-gray-300" />
           <p>No meters added yet</p>
           <p className="text-sm">Click "Add Meter" to define monitoring points</p>
         </div>
       ) : (
         <div className="space-y-4">
           {formData.meters.map((meter, index) => (
             <div key={index} className="bg-gray-50 p-4 rounded-lg border">
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">
                     Meter Name
                   </label>
                   <input
                     type="text"
                     value={meter.meter_name}
                     onChange={(e) => updateMeter(index, 'meter_name', e.target.value)}
                     className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                     placeholder="e.g., Operating Hours"
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">
                     Description
                   </label>
                   <input
                     type="text"
                     value={meter.description}
                     onChange={(e) => updateMeter(index, 'description', e.target.value)}
                     className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                     placeholder="Meter description"
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">
                     Meter Type
                   </label>
                   <select
                     value={meter.meter_type}
                     onChange={(e) => updateMeter(index, 'meter_type', e.target.value)}
                     className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                   >
                     <option value="GAUGE">Gauge</option>
                     <option value="COUNTER">Counter</option>
                     <option value="CHARACTERISTIC">Characteristic</option>
                   </select>
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">
                     Reading Type
                   </label>
                   <select
                     value={meter.reading_type}
                     onChange={(e) => updateMeter(index, 'reading_type', e.target.value)}
                     className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                   >
                     <option value="ABSOLUTE">Absolute</option>
                     <option value="DELTA">Delta</option>
                     <option value="CONTINUOUS">Continuous</option>
                   </select>
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">
                     Min Value
                   </label>
                   <input
                     type="number"
                     value={meter.min_value || ''}
                     onChange={(e) => updateMeter(index, 'min_value', e.target.value ? parseFloat(e.target.value) : undefined)}
                     className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                     placeholder="Minimum value"
                   />
                 </div>
                 
                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">
                     Max Value
                   </label>
                   <input
                     type="number"
                     value={meter.max_value || ''}
                     onChange={(e) => updateMeter(index, 'max_value', e.target.value ? parseFloat(e.target.value) : undefined)}
                     className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                     placeholder="Maximum value"
                   />
                 </div>
               </div>
               
               <div className="mt-4 flex items-center justify-between">
                 <div className="flex items-center space-x-4">
                   <label className="flex items-center">
                     <input
                       type="checkbox"
                       checked={meter.is_active}
                       onChange={(e) => updateMeter(index, 'is_active', e.target.checked)}
                       className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                     />
                     <span className="ml-2 text-sm text-gray-700">Active</span>
                   </label>
                   
                   <div className="flex items-center space-x-2">
                     <label className="text-sm text-gray-700">Precision:</label>
                     <input
                       type="number"
                       value={meter.precision_digits}
                       onChange={(e) => updateMeter(index, 'precision_digits', parseInt(e.target.value) || 2)}
                       className="w-16 px-2 py-1 border border-gray-300 rounded text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                       min="0"
                       max="6"
                     />
                   </div>
                 </div>
                 
                 <button
                   type="button"
                   onClick={() => removeMeter(index)}
                   className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                 >
                   <XMark className="h-4 w-4" />
                 </button>
               </div>
             </div>
           ))}
         </div>
       )}
     </div>
   );

   const renderServiceAddressInfo = () => (
     <div className="space-y-6">
       <div className="flex items-center justify-between">
         <h3 className="text-lg font-medium text-gray-900">Service Address</h3>
         <MapPin className="h-6 w-6 text-blue-600" />
       </div>
       
       <div className="bg-white p-6 rounded-lg border">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
           <div className="md:col-span-2">
             <label className="block text-sm font-medium text-gray-700 mb-2">
               Address Line 1 *
             </label>
             <input
               type="text"
               value={formData.service_address?.address_line1 || ''}
               onChange={(e) => handleInputChange('service_address', {
                 ...formData.service_address,
                 address_line1: e.target.value
               })}
               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
               placeholder="Street address, P.O. box, company name, c/o"
               required
             />
           </div>
           
           <div className="md:col-span-2">
             <label className="block text-sm font-medium text-gray-700 mb-2">
               Address Line 2
             </label>
             <input
               type="text"
               value={formData.service_address?.address_line2 || ''}
               onChange={(e) => handleInputChange('service_address', {
                 ...formData.service_address,
                 address_line2: e.target.value
               })}
               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
               placeholder="Apartment, suite, unit, building, floor, etc."
             />
           </div>
           
           <div className="md:col-span-2">
             <label className="block text-sm font-medium text-gray-700 mb-2">
               Address Line 3
             </label>
             <input
               type="text"
               value={formData.service_address?.address_line3 || ''}
               onChange={(e) => handleInputChange('service_address', {
                 ...formData.service_address,
                 address_line3: e.target.value
               })}
               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
               placeholder="Additional address information"
             />
           </div>
           
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">
               City *
             </label>
             <input
               type="text"
               value={formData.service_address?.city || ''}
               onChange={(e) => handleInputChange('service_address', {
                 ...formData.service_address,
                 city: e.target.value
               })}
               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
               placeholder="City"
               required
             />
           </div>
           
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">
               State/Province *
             </label>
             <input
               type="text"
               value={formData.service_address?.state_province || ''}
               onChange={(e) => handleInputChange('service_address', {
                 ...formData.service_address,
                 state_province: e.target.value
               })}
               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
               placeholder="State or Province"
               required
             />
           </div>
           
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">
               Postal Code *
             </label>
             <input
               type="text"
               value={formData.service_address?.postal_code || ''}
               onChange={(e) => handleInputChange('service_address', {
                 ...formData.service_address,
                 postal_code: e.target.value
               })}
               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
               placeholder="ZIP or postal code"
               required
             />
           </div>
           
           <div>
             <label className="block text-sm font-medium text-gray-700 mb-2">
               Country *
             </label>
             <select
               value={formData.service_address?.country || 'USA'}
               onChange={(e) => handleInputChange('service_address', {
                 ...formData.service_address,
                 country: e.target.value
               })}
               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
               required
             >
               <option value="USA">United States</option>
               <option value="CAN">Canada</option>
               <option value="MEX">Mexico</option>
               <option value="GBR">United Kingdom</option>
               <option value="DEU">Germany</option>
               <option value="FRA">France</option>
               <option value="JPN">Japan</option>
               <option value="AUS">Australia</option>
               <option value="IND">India</option>
               <option value="CHN">China</option>
             </select>
           </div>
           
           <div className="md:col-span-2">
             <label className="block text-sm font-medium text-gray-700 mb-2">
               Time Zone
             </label>
             <select
               value={formData.service_address?.time_zone || ''}
               onChange={(e) => handleInputChange('service_address', {
                 ...formData.service_address,
                 time_zone: e.target.value
               })}
               className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
             >
               <option value="">Select Time Zone</option>
               <option value="America/New_York">Eastern Time (ET)</option>
               <option value="America/Chicago">Central Time (CT)</option>
               <option value="America/Denver">Mountain Time (MT)</option>
               <option value="America/Los_Angeles">Pacific Time (PT)</option>
               <option value="Europe/London">Greenwich Mean Time (GMT)</option>
               <option value="Europe/Paris">Central European Time (CET)</option>
               <option value="Asia/Tokyo">Japan Standard Time (JST)</option>
               <option value="Australia/Sydney">Australian Eastern Time (AET)</option>
             </select>
           </div>
         </div>
       </div>
     </div>
   );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'basic': return renderBasicInfo();
      case 'financial': return renderFinancialInfo();
      case 'technical': return renderTechnicalInfo();
      case 'operational': return renderOperationalInfo();
      case 'hierarchy': return renderHierarchyInfo();
      case 'specifications': return renderSpecificationsInfo();
       case 'meters': return renderMetersInfo();
       case 'address': return renderServiceAddressInfo();
       case 'spare-parts': return renderSparePartsInfo();
       default: return renderBasicInfo();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => router.back()}
                className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <DocumentPlus className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">Register New Asset</h1>
                  <p className="text-sm text-gray-500">Create a new asset record</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Tab Navigation */}
          <div className="bg-white rounded-lg shadow-sm">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex space-x-8 px-6">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                        activeTab === tab.id
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{tab.name}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
            
            {/* Tab Content */}
            <div className="p-6">
              {renderTabContent()}
            </div>
          </div>

          {/* Form Actions */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-end space-x-4">
              <button
                type="button"
                onClick={() => router.back()}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                <XMark className="h-4 w-4 mr-2 inline" />
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2 inline-block"></div>
                    Creating Asset...
                  </>
                ) : (
                  <>
                    <Check className="h-4 w-4 mr-2 inline" />
                    Create Asset
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}