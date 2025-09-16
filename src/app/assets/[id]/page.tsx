'use client';

import React, { useState, useEffect } from 'react';
import {
  ArrowLeftIcon as ArrowLeft,
  PencilIcon as Edit,
  TrashIcon as Trash,
  DocumentTextIcon as Document,
  ChartBarIcon as Chart,
  CogIcon as Settings,
  ClockIcon as Clock,
  MapPinIcon as MapPin,
  BuildingOfficeIcon as Building,
  CurrencyDollarIcon as CurrencyDollar,
  WrenchScrewdriverIcon as Wrench,
  ExclamationTriangleIcon as AlertTriangle,
  CheckCircleIcon as CheckCircle,
  XCircleIcon as XCircle,
  InformationCircleIcon as Info,
  CalendarIcon as Calendar,
  UserIcon as User,
  LinkIcon as Link,
  EyeIcon as Eye,
  PlusIcon as Plus
} from '@heroicons/react/24/outline';
import { useRouter, useParams } from 'next/navigation';

// TypeScript interfaces based on database schema
interface Asset {
  asset_id: number;
  asset_num: string;
  description: string;
  long_description?: string;
  status: 'ACTIVE' | 'INACTIVE' | 'MAINTENANCE' | 'RETIRED';
  asset_type: string;
  parent_asset_id?: number;
  location: string;
  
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
  manufacturer?: string;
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
  
  // Audit Fields
  created_date: string;
  created_by: string;
  modified_date?: string;
  modified_by?: string;
}

interface AssetSpecification {
  spec_id: number;
  attribute_name: string;
  attribute_value: string;
  uom?: string;
  is_required: boolean;
  display_sequence: number;
}

interface AssetMeter {
  meter_id: number;
  meter_name: string;
  description?: string;
  meter_type: 'GAUGE' | 'COUNTER' | 'CHARACTERISTIC';
  uom?: string;
  reading_type: 'ABSOLUTE' | 'DELTA' | 'CONTINUOUS';
  last_reading?: number;
  last_reading_date?: string;
  min_value?: number;
  max_value?: number;
  is_active: boolean;
}

interface MeterReading {
  reading_id: number;
  reading_value: number;
  reading_date: string;
  inspector: string;
  notes?: string;
  reading_source: 'MANUAL' | 'AUTOMATIC' | 'IMPORTED';
  quality_flag: 1 | 2 | 3; // 1=Good, 2=Questionable, 3=Bad
}

interface AssetRelationship {
  relationship_id: number;
  parent_asset_num: string;
  child_asset_num: string;
  relationship_type: string;
  description?: string;
}

interface WorkOrder {
  wo_id: number;
  wo_num: string;
  description: string;
  status: string;
  priority: number;
  created_date: string;
  target_end_date?: string;
}

// Mock data
const mockAsset: Asset = {
  asset_id: 1,
  asset_num: 'PUMP-001',
  description: 'Centrifugal Water Pump #1',
  long_description: 'Primary water circulation pump for cooling system. This pump is critical for maintaining optimal temperature in the production process.',
  status: 'ACTIVE',
  asset_type: 'Rotating Equipment',
  location: 'Plant A - Pump House',
  manufacturer: 'Grundfos',
  model: 'CR 32-4',
  serial_number: 'GF2024001',
  criticality: 4,
  purchase_price: 15000.00,
  purchase_date: '2023-01-15',
  installation_date: '2023-02-01',
  warranty_start_date: '2023-02-01',
  warranty_end_date: '2025-02-01',
  depreciation_method: 'Straight Line',
  salvage_value: 1500.00,
  commission_date: '2023-02-05',
  expected_life_years: 15,
  operating_hours: 8760.5,
  last_inspection_date: '2024-11-01',
  next_inspection_date: '2025-02-01',
  hierarchy_path: 'SITE01/PLANTA/PUMPHOUSE/PUMP001',
  classification_code: 'PUMP-CENTRIFUGAL',
  lifecycle_status: 'ACTIVE',
  created_date: '2023-01-10T10:30:00Z',
  created_by: 'admin',
  modified_date: '2024-11-15T14:20:00Z',
  modified_by: 'maintenance_mgr'
};

const mockSpecifications: AssetSpecification[] = [
  { spec_id: 1, attribute_name: 'Flow Rate', attribute_value: '150', uom: 'GPM', is_required: true, display_sequence: 1 },
  { spec_id: 2, attribute_name: 'Head', attribute_value: '120', uom: 'ft', is_required: true, display_sequence: 2 },
  { spec_id: 3, attribute_name: 'Power Rating', attribute_value: '25', uom: 'HP', is_required: true, display_sequence: 3 },
  { spec_id: 4, attribute_name: 'Suction Size', attribute_value: '6', uom: 'inch', is_required: false, display_sequence: 4 },
  { spec_id: 5, attribute_name: 'Discharge Size', attribute_value: '4', uom: 'inch', is_required: false, display_sequence: 5 },
  { spec_id: 6, attribute_name: 'Material', attribute_value: 'Cast Iron', uom: '', is_required: false, display_sequence: 6 }
];

const mockMeters: AssetMeter[] = [
  {
    meter_id: 1,
    meter_name: 'Operating Hours',
    description: 'Total operating hours counter',
    meter_type: 'COUNTER',
    uom: 'hours',
    reading_type: 'CONTINUOUS',
    last_reading: 8760.5,
    last_reading_date: '2024-11-15T08:00:00Z',
    is_active: true
  },
  {
    meter_id: 2,
    meter_name: 'Vibration',
    description: 'Pump vibration level',
    meter_type: 'GAUGE',
    uom: 'mm/s',
    reading_type: 'ABSOLUTE',
    last_reading: 2.1,
    last_reading_date: '2024-11-15T08:00:00Z',
    min_value: 0,
    max_value: 10,
    is_active: true
  },
  {
    meter_id: 3,
    meter_name: 'Temperature',
    description: 'Bearing temperature',
    meter_type: 'GAUGE',
    uom: '°C',
    reading_type: 'ABSOLUTE',
    last_reading: 65.2,
    last_reading_date: '2024-11-15T08:00:00Z',
    min_value: 0,
    max_value: 100,
    is_active: true
  }
];

const mockRelationships: AssetRelationship[] = [
  {
    relationship_id: 1,
    parent_asset_num: 'PUMP-001',
    child_asset_num: 'MOTOR-001',
    relationship_type: 'COMPONENT_OF',
    description: 'Drive motor for pump'
  },
  {
    relationship_id: 2,
    parent_asset_num: 'SYSTEM-COOLING',
    child_asset_num: 'PUMP-001',
    relationship_type: 'PARENT_CHILD',
    description: 'Part of cooling system'
  }
];

const mockWorkOrders: WorkOrder[] = [
  {
    wo_id: 1001,
    wo_num: 'WO-2024-1001',
    description: 'Quarterly pump inspection',
    status: 'COMPLETED',
    priority: 3,
    created_date: '2024-11-01T09:00:00Z',
    target_end_date: '2024-11-05T17:00:00Z'
  },
  {
    wo_id: 1002,
    wo_num: 'WO-2024-1002',
    description: 'Replace pump seals',
    status: 'IN_PROGRESS',
    priority: 4,
    created_date: '2024-11-10T14:30:00Z',
    target_end_date: '2024-11-20T17:00:00Z'
  },
  {
    wo_id: 1003,
    wo_num: 'WO-2024-1003',
    description: 'Annual overhaul',
    status: 'PLANNED',
    priority: 2,
    created_date: '2024-11-12T10:15:00Z',
    target_end_date: '2025-01-15T17:00:00Z'
  }
];

export default function AssetDetailPage() {
  const router = useRouter();
  const params = useParams();
  const [activeTab, setActiveTab] = useState('overview');
  const [asset, setAsset] = useState<Asset | null>(null);
  const [specifications, setSpecifications] = useState<AssetSpecification[]>([]);
  const [meters, setMeters] = useState<AssetMeter[]>([]);
  const [relationships, setRelationships] = useState<AssetRelationship[]>([]);
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API call
    const fetchAssetData = async () => {
      setLoading(true);
      try {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setAsset(mockAsset);
        setSpecifications(mockSpecifications);
        setMeters(mockMeters);
        setRelationships(mockRelationships);
        setWorkOrders(mockWorkOrders);
      } catch (error) {
        console.error('Error fetching asset data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAssetData();
  }, [params.id]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ACTIVE': return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'MAINTENANCE': return <Wrench className="h-5 w-5 text-yellow-500" />;
      case 'INACTIVE': return <XCircle className="h-5 w-5 text-gray-500" />;
      case 'RETIRED': return <XCircle className="h-5 w-5 text-red-500" />;
      default: return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';
    switch (status) {
      case 'ACTIVE': return `${baseClasses} bg-green-100 text-green-800`;
      case 'MAINTENANCE': return `${baseClasses} bg-yellow-100 text-yellow-800`;
      case 'INACTIVE': return `${baseClasses} bg-gray-100 text-gray-800`;
      case 'RETIRED': return `${baseClasses} bg-red-100 text-red-800`;
      default: return `${baseClasses} bg-blue-100 text-blue-800`;
    }
  };

  const getCriticalityBadge = (criticality: number) => {
    const colors = {
      1: 'bg-green-100 text-green-800',
      2: 'bg-blue-100 text-blue-800',
      3: 'bg-yellow-100 text-yellow-800',
      4: 'bg-orange-100 text-orange-800',
      5: 'bg-red-100 text-red-800'
    };
    return `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[criticality as keyof typeof colors]}`;
  };

  const getPriorityBadge = (priority: number) => {
    const colors = {
      1: 'bg-green-100 text-green-800',
      2: 'bg-blue-100 text-blue-800',
      3: 'bg-yellow-100 text-yellow-800',
      4: 'bg-orange-100 text-orange-800',
      5: 'bg-red-100 text-red-800'
    };
    return `inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${colors[priority as keyof typeof colors]}`;
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatCurrency = (amount?: number) => {
    if (!amount) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: Info },
    { id: 'specifications', name: 'Specifications', icon: Settings },
    { id: 'meters', name: 'Meters', icon: Chart },
    { id: 'relationships', name: 'Relationships', icon: Link },
    { id: 'workorders', name: 'Work Orders', icon: Wrench },
    { id: 'documents', name: 'Documents', icon: Document }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading asset details...</p>
        </div>
      </div>
    );
  }

  if (!asset) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto" />
          <p className="mt-4 text-gray-600">Asset not found</p>
          <button
            onClick={() => router.push('/assets')}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to Assets
          </button>
        </div>
      </div>
    );
  }

  const renderOverview = () => (
    <div className="space-y-6">
      {/* Basic Information */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-500">Asset Number</label>
            <p className="mt-1 text-sm text-gray-900 font-mono">{asset.asset_num}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Status</label>
            <div className="mt-1">
              <span className={getStatusBadge(asset.status)}>{asset.status}</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Criticality</label>
            <div className="mt-1">
              <span className={getCriticalityBadge(asset.criticality)}>Level {asset.criticality}</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Asset Type</label>
            <p className="mt-1 text-sm text-gray-900">{asset.asset_type}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Location</label>
            <p className="mt-1 text-sm text-gray-900">{asset.location}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Lifecycle Status</label>
            <div className="mt-1">
              <span className={getStatusBadge(asset.lifecycle_status)}>{asset.lifecycle_status}</span>
            </div>
          </div>
        </div>
        
        {asset.long_description && (
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-500">Description</label>
            <p className="mt-1 text-sm text-gray-900">{asset.long_description}</p>
          </div>
        )}
      </div>

      {/* Technical Information */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Technical Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-500">Manufacturer</label>
            <p className="mt-1 text-sm text-gray-900">{asset.manufacturer || 'N/A'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Model</label>
            <p className="mt-1 text-sm text-gray-900">{asset.model || 'N/A'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Serial Number</label>
            <p className="mt-1 text-sm text-gray-900 font-mono">{asset.serial_number || 'N/A'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Classification Code</label>
            <p className="mt-1 text-sm text-gray-900 font-mono">{asset.classification_code || 'N/A'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Operating Hours</label>
            <p className="mt-1 text-sm text-gray-900">{asset.operating_hours.toLocaleString()} hrs</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Expected Life</label>
            <p className="mt-1 text-sm text-gray-900">{asset.expected_life_years || 'N/A'} years</p>
          </div>
        </div>
      </div>

      {/* Financial Information */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Financial Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-500">Purchase Price</label>
            <p className="mt-1 text-sm text-gray-900">{formatCurrency(asset.purchase_price)}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Salvage Value</label>
            <p className="mt-1 text-sm text-gray-900">{formatCurrency(asset.salvage_value)}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Depreciation Method</label>
            <p className="mt-1 text-sm text-gray-900">{asset.depreciation_method || 'N/A'}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Purchase Date</label>
            <p className="mt-1 text-sm text-gray-900">{formatDate(asset.purchase_date)}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Installation Date</label>
            <p className="mt-1 text-sm text-gray-900">{formatDate(asset.installation_date)}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Warranty Period</label>
            <p className="mt-1 text-sm text-gray-900">
              {asset.warranty_start_date && asset.warranty_end_date
                ? `${formatDate(asset.warranty_start_date)} - ${formatDate(asset.warranty_end_date)}`
                : 'N/A'
              }
            </p>
          </div>
        </div>
      </div>

      {/* Operational Information */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Operational Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-500">Commission Date</label>
            <p className="mt-1 text-sm text-gray-900">{formatDate(asset.commission_date)}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Last Inspection</label>
            <p className="mt-1 text-sm text-gray-900">{formatDate(asset.last_inspection_date)}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Next Inspection</label>
            <p className="mt-1 text-sm text-gray-900">{formatDate(asset.next_inspection_date)}</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-500">Retirement Date</label>
            <p className="mt-1 text-sm text-gray-900">{formatDate(asset.retirement_date)}</p>
          </div>
        </div>
      </div>

      {/* Hierarchy */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Asset Hierarchy</h3>
        <div className="flex items-center space-x-2 text-sm">
          {asset.hierarchy_path.split('/').map((level, index, array) => (
            <React.Fragment key={index}>
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded font-mono">
                {level}
              </span>
              {index < array.length - 1 && (
                <span className="text-gray-400">→</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSpecifications = () => (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Asset Specifications</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Attribute
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Value
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Unit
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Required
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {specifications.map((spec) => (
              <tr key={spec.spec_id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {spec.attribute_name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {spec.attribute_value}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {spec.uom || '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {spec.is_required ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                      Required
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      Optional
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderMeters = () => (
    <div className="space-y-6">
      {meters.map((meter) => (
        <div key={meter.meter_id} className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h4 className="text-lg font-medium text-gray-900">{meter.meter_name}</h4>
              {meter.description && (
                <p className="text-sm text-gray-500">{meter.description}</p>
              )}
            </div>
            <div className="flex items-center space-x-2">
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                meter.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
              }`}>
                {meter.is_active ? 'Active' : 'Inactive'}
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                {meter.meter_type}
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-500">Last Reading</label>
              <p className="mt-1 text-lg font-semibold text-gray-900">
                {meter.last_reading?.toLocaleString()} {meter.uom}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">Reading Date</label>
              <p className="mt-1 text-sm text-gray-900">{formatDate(meter.last_reading_date)}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">Reading Type</label>
              <p className="mt-1 text-sm text-gray-900">{meter.reading_type}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500">Range</label>
              <p className="mt-1 text-sm text-gray-900">
                {meter.min_value !== undefined && meter.max_value !== undefined
                  ? `${meter.min_value} - ${meter.max_value} ${meter.uom}`
                  : 'N/A'
                }
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderRelationships = () => (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="px-6 py-4 border-b border-gray-200">
        <h3 className="text-lg font-medium text-gray-900">Asset Relationships</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Relationship Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Parent Asset
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Child Asset
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Description
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {relationships.map((rel) => (
              <tr key={rel.relationship_id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {rel.relationship_type.replace('_', ' ')}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 font-mono">
                  {rel.parent_asset_num}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 font-mono">
                  {rel.child_asset_num}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {rel.description || '-'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-blue-600 hover:text-blue-900 mr-3">
                    <Eye className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderWorkOrders = () => (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <h3 className="text-lg font-medium text-gray-900">Related Work Orders</h3>
        <button className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Create Work Order
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Work Order
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Description
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Priority
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Created Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Target Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {workOrders.map((wo) => (
              <tr key={wo.wo_id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 font-mono">
                  {wo.wo_num}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {wo.description}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={getStatusBadge(wo.status)}>{wo.status}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={getPriorityBadge(wo.priority)}>P{wo.priority}</span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatDate(wo.created_date)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatDate(wo.target_end_date)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button className="text-blue-600 hover:text-blue-900 mr-3">
                    <Eye className="h-4 w-4" />
                  </button>
                  <button className="text-gray-600 hover:text-gray-900">
                    <Edit className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderDocuments = () => (
    <div className="bg-white rounded-lg shadow-sm p-6">
      <div className="text-center py-12">
        <Document className="h-12 w-12 text-gray-400 mx-auto" />
        <h3 className="mt-4 text-lg font-medium text-gray-900">No Documents</h3>
        <p className="mt-2 text-sm text-gray-500">
          No documents have been uploaded for this asset yet.
        </p>
        <button className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
          <Plus className="h-4 w-4 mr-2" />
          Upload Document
        </button>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview': return renderOverview();
      case 'specifications': return renderSpecifications();
      case 'meters': return renderMeters();
      case 'relationships': return renderRelationships();
      case 'workorders': return renderWorkOrders();
      case 'documents': return renderDocuments();
      default: return renderOverview();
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
                {getStatusIcon(asset.status)}
                <div>
                  <h1 className="text-xl font-semibold text-gray-900">{asset.asset_num}</h1>
                  <p className="text-sm text-gray-500">{asset.description}</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                <Edit className="h-4 w-4 mr-2" />
                Edit
              </button>
              <button className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Create Work Order
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="bg-white rounded-lg shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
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
        </div>

        {/* Tab Content */}
        {renderTabContent()}
      </div>
    </div>
  );
}