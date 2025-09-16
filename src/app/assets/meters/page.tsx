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
  ScaleIcon,
  WrenchScrewdriverIcon,
  BoltIcon,
  SignalIcon
} from '@heroicons/react/24/outline';

// Interfaces
interface MeterReading {
  id: string;
  readingDate: string;
  value: number;
  readingType: 'Manual' | 'Automatic' | 'Estimated';
  readBy: string;
  notes?: string;
  previousValue?: number;
  consumption?: number;
}

interface MaintenanceRecord {
  id: string;
  date: string;
  type: 'Calibration' | 'Repair' | 'Inspection' | 'Replacement';
  description: string;
  technician: string;
  cost?: number;
  nextDueDate?: string;
}

interface Meter {
  id: string;
  meterNumber: string;
  serialNumber: string;
  manufacturer: string;
  model: string;
  meterType: 'Electric' | 'Water' | 'Gas' | 'Steam' | 'Compressed Air' | 'Flow' | 'Pressure' | 'Temperature';
  location: {
    building: string;
    floor: string;
    room: string;
    coordinates?: string;
  };
  assetId: string;
  assetName: string;
  meterGroupId?: string;
  meterGroupName?: string;
  installDate: string;
  commissionDate: string;
  warrantyExpiry?: string;
  lastCalibrationDate?: string;
  nextCalibrationDue?: string;
  calibrationInterval: number; // in months
  accuracy: string;
  range: {
    min: number;
    max: number;
  };
  unitOfMeasure: string;
  readingFrequency: 'Hourly' | 'Daily' | 'Weekly' | 'Monthly' | 'Quarterly' | 'Annually';
  autoReading: boolean;
  communicationProtocol?: string;
  ipAddress?: string;
  currentReading: {
    value: number;
    date: string;
    readBy: string;
  };
  previousReading: {
    value: number;
    date: string;
  };
  consumption: {
    current: number;
    average: number;
    trend: 'Increasing' | 'Decreasing' | 'Stable';
  };
  alerts: {
    lowThreshold?: number;
    highThreshold?: number;
    criticalThreshold?: number;
    hasActiveAlerts: boolean;
  };
  status: 'Active' | 'Inactive' | 'Maintenance' | 'Calibration' | 'Faulty' | 'Decommissioned';
  condition: 'Excellent' | 'Good' | 'Fair' | 'Poor' | 'Critical';
  responsible: {
    department: string;
    person: string;
    email: string;
  };
  totalReadings: number;
  lastMaintenanceDate?: string;
  nextMaintenanceDate?: string;
  createdDate: string;
  lastUpdated: string;
  readings: MeterReading[];
  maintenanceHistory: MaintenanceRecord[];
}

// Mock Data
const mockMeters: Meter[] = [
  {
    id: '1',
    meterNumber: 'EM-PLA-001',
    serialNumber: 'SN123456789',
    manufacturer: 'Schneider Electric',
    model: 'PM8000',
    meterType: 'Electric',
    location: {
      building: 'Production Building A',
      floor: 'Ground Floor',
      room: 'Production Line A - Station 1',
      coordinates: '40.7128,-74.0060'
    },
    assetId: 'AST-001',
    assetName: 'Conveyor Motor 1',
    meterGroupId: '1',
    meterGroupName: 'Production Line A - Energy Consumption',
    installDate: '2023-01-20',
    commissionDate: '2023-01-25',
    warrantyExpiry: '2026-01-20',
    lastCalibrationDate: '2023-12-15',
    nextCalibrationDue: '2024-12-15',
    calibrationInterval: 12,
    accuracy: '±0.5%',
    range: {
      min: 0,
      max: 5000
    },
    unitOfMeasure: 'kWh',
    readingFrequency: 'Daily',
    autoReading: true,
    communicationProtocol: 'Modbus TCP',
    ipAddress: '192.168.1.101',
    currentReading: {
      value: 1250.5,
      date: '2024-01-15',
      readBy: 'System Auto'
    },
    previousReading: {
      value: 1225.3,
      date: '2024-01-14'
    },
    consumption: {
      current: 25.2,
      average: 28.5,
      trend: 'Decreasing'
    },
    alerts: {
      highThreshold: 50,
      criticalThreshold: 75,
      hasActiveAlerts: false
    },
    status: 'Active',
    condition: 'Good',
    responsible: {
      department: 'Production',
      person: 'John Smith',
      email: 'john.smith@company.com'
    },
    totalReadings: 365,
    lastMaintenanceDate: '2023-12-15',
    nextMaintenanceDate: '2024-06-15',
    createdDate: '2023-01-15',
    lastUpdated: '2024-01-15',
    readings: [
      {
        id: '1',
        readingDate: '2024-01-15',
        value: 1250.5,
        readingType: 'Automatic',
        readBy: 'System Auto',
        previousValue: 1225.3,
        consumption: 25.2
      }
    ],
    maintenanceHistory: [
      {
        id: '1',
        date: '2023-12-15',
        type: 'Calibration',
        description: 'Annual calibration and accuracy verification',
        technician: 'Mike Wilson',
        cost: 250,
        nextDueDate: '2024-12-15'
      }
     ]
   },
  {
    id: '2',
    meterNumber: 'WM-BA-001',
    serialNumber: 'WM987654321',
    manufacturer: 'Kamstrup',
    model: 'MULTICAL 21',
    meterType: 'Water',
    location: {
      building: 'Building A',
      floor: 'Basement',
      room: 'Main Water Inlet',
      coordinates: '40.7129,-74.0061'
    },
    assetId: 'AST-003',
    assetName: 'Main Water Supply',
    meterGroupId: '2',
    meterGroupName: 'Water Consumption - Building A',
    installDate: '2023-02-05',
    commissionDate: '2023-02-10',
    warrantyExpiry: '2028-02-05',
    lastCalibrationDate: '2023-08-15',
    nextCalibrationDue: '2025-08-15',
    calibrationInterval: 24,
    accuracy: '±2%',
    range: {
      min: 0,
      max: 2000
    },
    unitOfMeasure: 'm³',
    readingFrequency: 'Weekly',
    autoReading: false,
    currentReading: {
      value: 425.8,
      date: '2024-01-14',
      readBy: 'Sarah Johnson'
    },
    previousReading: {
      value: 420.5,
      date: '2024-01-07'
    },
    consumption: {
      current: 5.3,
      average: 6.2,
      trend: 'Decreasing'
    },
    alerts: {
      highThreshold: 15,
      criticalThreshold: 25,
      hasActiveAlerts: false
    },
    status: 'Active',
    condition: 'Excellent',
    responsible: {
      department: 'Facilities',
      person: 'Sarah Johnson',
      email: 'sarah.johnson@company.com'
    },
    totalReadings: 52,
    lastMaintenanceDate: '2023-08-15',
    nextMaintenanceDate: '2024-08-15',
    createdDate: '2023-02-01',
    lastUpdated: '2024-01-14',
    readings: [],
    maintenanceHistory: []
  },
  {
    id: '3',
    meterNumber: 'GM-BOILER-001',
    serialNumber: 'GM555666777',
    manufacturer: 'Honeywell',
    model: 'ST700',
    meterType: 'Gas',
    location: {
      building: 'Utility Building',
      floor: 'Ground Floor',
      room: 'Boiler Room',
      coordinates: '40.7130,-74.0062'
    },
    assetId: 'AST-004',
    assetName: 'Main Boiler',
    installDate: '2023-03-10',
    commissionDate: '2023-03-15',
    warrantyExpiry: '2026-03-10',
    lastCalibrationDate: '2023-09-10',
    nextCalibrationDue: '2024-09-10',
    calibrationInterval: 12,
    accuracy: '±1%',
    range: {
      min: 0,
      max: 1000
    },
    unitOfMeasure: 'SCFM',
    readingFrequency: 'Daily',
    autoReading: true,
    communicationProtocol: 'BACnet',
    ipAddress: '192.168.1.103',
    currentReading: {
      value: 185.2,
      date: '2024-01-15',
      readBy: 'System Auto'
    },
    previousReading: {
      value: 180.8,
      date: '2024-01-14'
    },
    consumption: {
      current: 4.4,
      average: 5.1,
      trend: 'Stable'
    },
    alerts: {
      lowThreshold: 50,
      highThreshold: 200,
      hasActiveAlerts: false
    },
    status: 'Maintenance',
    condition: 'Fair',
    responsible: {
      department: 'Maintenance',
      person: 'Mike Wilson',
      email: 'mike.wilson@company.com'
    },
    totalReadings: 310,
    lastMaintenanceDate: '2024-01-10',
    nextMaintenanceDate: '2024-04-10',
    createdDate: '2023-03-05',
    lastUpdated: '2024-01-15',
    readings: [],
    maintenanceHistory: []
  }
];

const MetersPage: React.FC = () => {
  const [meters, setMeters] = useState<Meter[]>(mockMeters);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [locationFilter, setLocationFilter] = useState<string>('All');
  const [selectedMeter, setSelectedMeter] = useState<Meter | null>(null);
  const [showMeterModal, setShowMeterModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [activeTab, setActiveTab] = useState<'overview' | 'readings' | 'maintenance' | 'alerts'>('overview');
  
  // Create form state
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createForm, setCreateForm] = useState({
    meterNumber: '',
    serialNumber: '',
    manufacturer: '',
    model: '',
    meterType: 'Electric' as const,
    location: {
      building: '',
      floor: '',
      room: '',
      coordinates: ''
    },
    assetId: '',
    assetName: '',
    meterGroupId: '',
    meterGroupName: '',
    installDate: '',
    commissionDate: '',
    warrantyExpiry: '',
    calibrationInterval: 12,
    accuracy: '',
    range: {
      min: 0,
      max: 1000
    },
    unitOfMeasure: '',
    readingFrequency: 'Daily' as const,
    autoReading: false,
    communicationProtocol: '',
    ipAddress: '',
    alerts: {
      lowThreshold: 0,
      highThreshold: 0,
      criticalThreshold: 0
    },
    status: 'Active' as const,
    condition: 'Good' as const,
    responsible: {
      department: '',
      person: '',
      email: ''
    }
  });

  // Form handling functions
  const handleFormChange = (field: string, value: any, parent?: string) => {
    setCreateForm(prev => {
      if (parent) {
        return {
          ...prev,
          [parent]: {
            ...(prev[parent as keyof typeof prev] as any),
            [field]: value
          }
        };
      }
      return {
        ...prev,
        [field]: value
      };
    });
  };

  const generateMeterId = () => {
    const timestamp = Date.now().toString();
    return `MTR-${timestamp.slice(-6)}`;
  };

  const handleCreateMeter = async () => {
    // Validation
    if (!createForm.meterNumber.trim() || !createForm.serialNumber.trim() || 
        !createForm.manufacturer.trim() || !createForm.model.trim() ||
        !createForm.location.building.trim() || !createForm.assetId.trim() ||
        !createForm.assetName.trim() || !createForm.unitOfMeasure.trim()) {
      alert('Please fill in all required fields');
      return;
    }

    // Check for duplicate meter number
    const existingMeter = meters.find(meter => 
      meter.meterNumber.toLowerCase() === createForm.meterNumber.toLowerCase()
    );
    if (existingMeter) {
      alert('A meter with this meter number already exists');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newMeter: Meter = {
        id: generateMeterId(),
        meterNumber: createForm.meterNumber,
        serialNumber: createForm.serialNumber,
        manufacturer: createForm.manufacturer,
        model: createForm.model,
        meterType: createForm.meterType,
        location: createForm.location,
        assetId: createForm.assetId,
        assetName: createForm.assetName,
        meterGroupId: createForm.meterGroupId || undefined,
        meterGroupName: createForm.meterGroupName || undefined,
        installDate: createForm.installDate,
        commissionDate: createForm.commissionDate,
        warrantyExpiry: createForm.warrantyExpiry || undefined,
        lastCalibrationDate: undefined,
        nextCalibrationDue: undefined,
        calibrationInterval: createForm.calibrationInterval,
        accuracy: createForm.accuracy,
        range: createForm.range,
        unitOfMeasure: createForm.unitOfMeasure,
        readingFrequency: createForm.readingFrequency,
        autoReading: createForm.autoReading,
        communicationProtocol: createForm.communicationProtocol || undefined,
        ipAddress: createForm.ipAddress || undefined,
        currentReading: {
          value: 0,
          date: new Date().toISOString().split('T')[0],
          readBy: 'System'
        },
        previousReading: {
          value: 0,
          date: new Date().toISOString().split('T')[0]
        },
        consumption: {
          current: 0,
          average: 0,
          trend: 'Stable'
        },
        alerts: {
          ...createForm.alerts,
          hasActiveAlerts: false
        },
        status: createForm.status,
        condition: createForm.condition,
        responsible: createForm.responsible,
        totalReadings: 0,
        lastMaintenanceDate: undefined,
        nextMaintenanceDate: undefined,
        createdDate: new Date().toISOString().split('T')[0],
        lastUpdated: new Date().toISOString().split('T')[0],
        readings: [],
        maintenanceHistory: []
      };

      setMeters(prev => [newMeter, ...prev]);
      setShowCreateForm(false);
      
      // Reset form
      setCreateForm({
        meterNumber: '',
        serialNumber: '',
        manufacturer: '',
        model: '',
        meterType: 'Electric',
        location: {
          building: '',
          floor: '',
          room: '',
          coordinates: ''
        },
        assetId: '',
        assetName: '',
        meterGroupId: '',
        meterGroupName: '',
        installDate: '',
        commissionDate: '',
        warrantyExpiry: '',
        calibrationInterval: 12,
        accuracy: '',
        range: {
          min: 0,
          max: 1000
        },
        unitOfMeasure: '',
        readingFrequency: 'Daily',
        autoReading: false,
        communicationProtocol: '',
        ipAddress: '',
        alerts: {
          lowThreshold: 0,
          highThreshold: 0,
          criticalThreshold: 0
        },
        status: 'Active',
        condition: 'Good',
        responsible: {
          department: '',
          person: '',
          email: ''
        }
      });

      alert('Meter created successfully!');
    } catch (error) {
      console.error('Error creating meter:', error);
      alert('Failed to create meter. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter meters
  const filteredMeters = useMemo(() => {
    return meters.filter(meter => {
      const matchesSearch = meter.meterNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           meter.serialNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           meter.assetName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           meter.location.building.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           meter.manufacturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           meter.model.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'All' || meter.meterType === typeFilter;
      const matchesStatus = statusFilter === 'All' || meter.status === statusFilter;
      const matchesLocation = locationFilter === 'All' || meter.location.building === locationFilter;
      return matchesSearch && matchesType && matchesStatus && matchesLocation;
    });
  }, [meters, searchTerm, typeFilter, statusFilter, locationFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredMeters.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedMeters = filteredMeters.slice(startIndex, startIndex + itemsPerPage);

  // Helper functions
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'text-green-600 bg-green-100';
      case 'Inactive': return 'text-gray-600 bg-gray-100';
      case 'Maintenance': return 'text-orange-600 bg-orange-100';
      case 'Calibration': return 'text-blue-600 bg-blue-100';
      case 'Faulty': return 'text-red-600 bg-red-100';
      case 'Decommissioned': return 'text-gray-800 bg-gray-200';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'Excellent': return 'text-green-600 bg-green-100';
      case 'Good': return 'text-blue-600 bg-blue-100';
      case 'Fair': return 'text-yellow-600 bg-yellow-100';
      case 'Poor': return 'text-orange-600 bg-orange-100';
      case 'Critical': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'Increasing': return <ChartBarIcon className="h-4 w-4 text-red-500" />;
      case 'Decreasing': return <ChartBarIcon className="h-4 w-4 text-green-500 transform rotate-180" />;
      case 'Stable': return <ChartBarIcon className="h-4 w-4 text-blue-500" />;
      default: return <ChartBarIcon className="h-4 w-4 text-gray-500" />;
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
  const totalMeters = meters.length;
  const activeMeters = meters.filter(m => m.status === 'Active').length;
  const maintenanceMeters = meters.filter(m => m.status === 'Maintenance' || m.status === 'Calibration').length;
  const faultyMeters = meters.filter(m => m.status === 'Faulty').length;
  const autoReadingMeters = meters.filter(m => m.autoReading).length;
  const alertsCount = meters.filter(m => m.alerts.hasActiveAlerts).length;

  // Get unique locations for filter
  const uniqueLocations = Array.from(new Set(meters.map(m => m.location.building)));

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Meters</h1>
            <p className="text-gray-600 mt-2">Monitor and manage individual meters across all assets and locations</p>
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
              Add Meter
            </button>
          </div>
         </div>
       </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <ScaleIcon className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Meters</p>
              <p className="text-2xl font-bold text-gray-900">{totalMeters}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <CheckCircleIcon className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active</p>
              <p className="text-2xl font-bold text-gray-900">{activeMeters}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <WrenchScrewdriverIcon className="h-8 w-8 text-orange-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Maintenance</p>
              <p className="text-2xl font-bold text-gray-900">{maintenanceMeters}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="h-8 w-8 text-red-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Faulty</p>
              <p className="text-2xl font-bold text-gray-900">{faultyMeters}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <SignalIcon className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Auto Reading</p>
              <p className="text-2xl font-bold text-gray-900">{autoReadingMeters}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <BoltIcon className="h-8 w-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Alerts</p>
              <p className="text-2xl font-bold text-gray-900">{alertsCount}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white p-6 rounded-lg shadow-sm border mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <div className="flex-1 max-w-lg">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search meters..."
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
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <option value="All">All Types</option>
                <option value="Electric">Electric</option>
                <option value="Water">Water</option>
                <option value="Gas">Gas</option>
                <option value="Steam">Steam</option>
                <option value="Compressed Air">Compressed Air</option>
                <option value="Flow">Flow</option>
                <option value="Pressure">Pressure</option>
                <option value="Temperature">Temperature</option>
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
                <option value="Maintenance">Maintenance</option>
                <option value="Calibration">Calibration</option>
                <option value="Faulty">Faulty</option>
                <option value="Decommissioned">Decommissioned</option>
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <select
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
              >
                <option value="All">All Locations</option>
                {uniqueLocations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Meters Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Meter
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type & Asset
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Current Reading
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Consumption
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
              {paginatedMeters.map((meter) => (
                <tr key={meter.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{meter.meterNumber}</div>
                      <div className="text-sm text-gray-500">{meter.serialNumber}</div>
                      <div className="text-sm text-gray-500">{meter.manufacturer} {meter.model}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{meter.meterType}</div>
                      <div className="text-sm text-gray-500">{meter.assetName}</div>
                      <div className="text-sm text-gray-500">{meter.assetId}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{meter.location.building}</div>
                    <div className="text-sm text-gray-500">{meter.location.room}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {formatNumber(meter.currentReading.value)} {meter.unitOfMeasure}
                    </div>
                    <div className="text-sm text-gray-500">{formatDate(meter.currentReading.date)}</div>
                    <div className="text-sm text-gray-500">
                      {meter.autoReading ? (
                        <span className="inline-flex items-center">
                          <SignalIcon className="h-3 w-3 mr-1 text-green-500" />
                          Auto
                        </span>
                      ) : (
                        <span className="inline-flex items-center">
                          <UserIcon className="h-3 w-3 mr-1 text-blue-500" />
                          Manual
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-sm font-medium text-gray-900">
                        {formatNumber(meter.consumption.current)} {meter.unitOfMeasure}
                      </div>
                      <div className="ml-2">
                        {getTrendIcon(meter.consumption.trend)}
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">
                      Avg: {formatNumber(meter.consumption.average)}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="space-y-1">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(meter.status)}`}>
                        {meter.status}
                      </span>
                      <div>
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getConditionColor(meter.condition)}`}>
                          {meter.condition}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          setSelectedMeter(meter);
                          setShowMeterModal(true);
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
                  <span className="font-medium">{Math.min(startIndex + itemsPerPage, filteredMeters.length)}</span> of{' '}
                  <span className="font-medium">{filteredMeters.length}</span> results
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

      {/* Meter Details Modal */}
      {showMeterModal && selectedMeter && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Meter Details</h3>
              <button
                onClick={() => setShowMeterModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-md font-medium text-gray-900 mb-3">Basic Information</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Meter Number:</span>
                      <span className="text-sm font-medium text-gray-900">{selectedMeter.meterNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Serial Number:</span>
                      <span className="text-sm font-medium text-gray-900">{selectedMeter.serialNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Type:</span>
                      <span className="text-sm font-medium text-gray-900">{selectedMeter.meterType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Manufacturer:</span>
                      <span className="text-sm font-medium text-gray-900">{selectedMeter.manufacturer}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Model:</span>
                      <span className="text-sm font-medium text-gray-900">{selectedMeter.model}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Unit:</span>
                      <span className="text-sm font-medium text-gray-900">{selectedMeter.unitOfMeasure}</span>
                    </div>
                  </div>
                </div>

                {/* Asset Information */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-md font-medium text-gray-900 mb-3">Asset Information</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Asset ID:</span>
                      <span className="text-sm font-medium text-gray-900">{selectedMeter.assetId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Asset Name:</span>
                      <span className="text-sm font-medium text-gray-900">{selectedMeter.assetName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Location:</span>
                      <span className="text-sm font-medium text-gray-900">
                        {selectedMeter.location.building} - {selectedMeter.location.room}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Status Information */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-md font-medium text-gray-900 mb-3">Status & Condition</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Status:</span>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedMeter.status)}`}>
                        {selectedMeter.status}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Condition:</span>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getConditionColor(selectedMeter.condition)}`}>
                        {selectedMeter.condition}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Auto Reading:</span>
                      <span className="text-sm font-medium text-gray-900">
                        {selectedMeter.autoReading ? 'Enabled' : 'Disabled'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Installation Date:</span>
                      <span className="text-sm font-medium text-gray-900">
                        {formatDate(selectedMeter.installDate)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Last Calibration:</span>
                      <span className="text-sm font-medium text-gray-900">
                        {selectedMeter.lastCalibrationDate ? formatDate(selectedMeter.lastCalibrationDate) : 'N/A'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Next Calibration:</span>
                      <span className="text-sm font-medium text-gray-900">
                        {selectedMeter.nextCalibrationDue ? formatDate(selectedMeter.nextCalibrationDue) : 'N/A'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Readings and Consumption */}
              <div className="space-y-4">
                {/* Current Reading */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-md font-medium text-gray-900 mb-3">Current Reading</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Value:</span>
                      <span className="text-sm font-medium text-gray-900">
                        {formatNumber(selectedMeter.currentReading.value)} {selectedMeter.unitOfMeasure}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Date:</span>
                      <span className="text-sm font-medium text-gray-900">
                        {formatDate(selectedMeter.currentReading.date)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Read By:</span>
                      <span className="text-sm font-medium text-gray-900">
                        {selectedMeter.currentReading.readBy}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Consumption */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-md font-medium text-gray-900 mb-3">Consumption Analysis</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Current Period:</span>
                      <div className="flex items-center">
                        <span className="text-sm font-medium text-gray-900 mr-2">
                          {formatNumber(selectedMeter.consumption.current)} {selectedMeter.unitOfMeasure}
                        </span>
                        {getTrendIcon(selectedMeter.consumption.trend)}
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Average:</span>
                      <span className="text-sm font-medium text-gray-900">
                        {formatNumber(selectedMeter.consumption.average)} {selectedMeter.unitOfMeasure}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Trend:</span>
                      <span className="text-sm font-medium text-gray-900">
                        {selectedMeter.consumption.trend}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Recent Readings */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-md font-medium text-gray-900 mb-3">Recent Readings</h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {selectedMeter.readings.slice(0, 5).map((reading, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-gray-600">{formatDate(reading.readingDate)}</span>
                        <span className="font-medium text-gray-900">
                          {formatNumber(reading.value)} {selectedMeter.unitOfMeasure}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Maintenance History */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-md font-medium text-gray-900 mb-3">Recent Maintenance</h4>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {selectedMeter.maintenanceHistory.slice(0, 3).map((maintenance, index) => (
                      <div key={index} className="border-l-2 border-blue-200 pl-3">
                        <div className="text-sm font-medium text-gray-900">{maintenance.type}</div>
                        <div className="text-xs text-gray-600">{formatDate(maintenance.date)}</div>
                        <div className="text-xs text-gray-500">{maintenance.description}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowMeterModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700">
                Edit Meter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Meter Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Create New Meter</h2>
              <button
                onClick={() => setShowCreateForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleCreateMeter(); }} className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Meter Number *</label>
                    <input
                      type="text"
                      value={createForm.meterNumber}
                      onChange={(e) => handleFormChange('meterNumber', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., EM-PLA-001"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Serial Number *</label>
                    <input
                      type="text"
                      value={createForm.serialNumber}
                      onChange={(e) => handleFormChange('serialNumber', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., SN123456789"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Manufacturer *</label>
                    <input
                      type="text"
                      value={createForm.manufacturer}
                      onChange={(e) => handleFormChange('manufacturer', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Schneider Electric"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Model *</label>
                    <input
                      type="text"
                      value={createForm.model}
                      onChange={(e) => handleFormChange('model', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., PM8000"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Meter Type *</label>
                    <select
                      value={createForm.meterType}
                      onChange={(e) => handleFormChange('meterType', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    >
                      <option value="Electric">Electric</option>
                      <option value="Water">Water</option>
                      <option value="Gas">Gas</option>
                      <option value="Steam">Steam</option>
                      <option value="Compressed Air">Compressed Air</option>
                      <option value="Flow">Flow</option>
                      <option value="Pressure">Pressure</option>
                      <option value="Temperature">Temperature</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Location & Asset</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Building *</label>
                    <input
                      type="text"
                      value={createForm.location.building}
                      onChange={(e) => handleFormChange('building', e.target.value, 'location')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Production Building A"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Floor</label>
                    <input
                      type="text"
                      value={createForm.location.floor}
                      onChange={(e) => handleFormChange('floor', e.target.value, 'location')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Ground Floor"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Room</label>
                    <input
                      type="text"
                      value={createForm.location.room}
                      onChange={(e) => handleFormChange('room', e.target.value, 'location')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Production Line A - Station 1"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Asset ID *</label>
                    <input
                      type="text"
                      value={createForm.assetId}
                      onChange={(e) => handleFormChange('assetId', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., AST-001"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Asset Name *</label>
                    <input
                      type="text"
                      value={createForm.assetName}
                      onChange={(e) => handleFormChange('assetName', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Conveyor Motor 1"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Technical Specifications */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Technical Specifications</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Unit of Measure *</label>
                    <input
                      type="text"
                      value={createForm.unitOfMeasure}
                      onChange={(e) => handleFormChange('unitOfMeasure', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., kWh, m³, SCFM"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Accuracy</label>
                    <input
                      type="text"
                      value={createForm.accuracy}
                      onChange={(e) => handleFormChange('accuracy', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., ±0.5%"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Range Min</label>
                      <input
                        type="number"
                        value={createForm.range.min}
                        onChange={(e) => handleFormChange('min', parseFloat(e.target.value) || 0, 'range')}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Range Max</label>
                      <input
                        type="number"
                        value={createForm.range.max}
                        onChange={(e) => handleFormChange('max', parseFloat(e.target.value) || 1000, 'range')}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Reading Frequency</label>
                    <select
                      value={createForm.readingFrequency}
                      onChange={(e) => handleFormChange('readingFrequency', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Hourly">Hourly</option>
                      <option value="Daily">Daily</option>
                      <option value="Weekly">Weekly</option>
                      <option value="Monthly">Monthly</option>
                      <option value="Quarterly">Quarterly</option>
                      <option value="Annually">Annually</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Configuration & Dates</h3>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Install Date</label>
                    <input
                      type="date"
                      value={createForm.installDate}
                      onChange={(e) => handleFormChange('installDate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Commission Date</label>
                    <input
                      type="date"
                      value={createForm.commissionDate}
                      onChange={(e) => handleFormChange('commissionDate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Warranty Expiry</label>
                    <input
                      type="date"
                      value={createForm.warrantyExpiry}
                      onChange={(e) => handleFormChange('warrantyExpiry', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Calibration Interval (months)</label>
                    <input
                      type="number"
                      value={createForm.calibrationInterval}
                      onChange={(e) => handleFormChange('calibrationInterval', parseInt(e.target.value) || 12)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      min="1"
                    />
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="autoReading"
                      checked={createForm.autoReading}
                      onChange={(e) => handleFormChange('autoReading', e.target.checked)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="autoReading" className="ml-2 block text-sm text-gray-900">
                      Auto Reading Enabled
                    </label>
                  </div>
                </div>
              </div>

              {/* Responsible Person */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900">Responsible Person</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                    <input
                      type="text"
                      value={createForm.responsible.department}
                      onChange={(e) => handleFormChange('department', e.target.value, 'responsible')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Production"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Person</label>
                    <input
                      type="text"
                      value={createForm.responsible.person}
                      onChange={(e) => handleFormChange('person', e.target.value, 'responsible')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., John Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      value={createForm.responsible.email}
                      onChange={(e) => handleFormChange('email', e.target.value, 'responsible')}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="john.smith@company.com"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-4 pt-6 border-t">
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating...
                    </>
                  ) : (
                    'Create Meter'
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MetersPage;