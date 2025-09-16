'use client';

import React, { useState } from 'react';
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  CalendarIcon,
  ClockIcon,
  UserIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon,
  DocumentTextIcon,
  ChartBarIcon,
  CogIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
  ArrowPathIcon,
  MapPinIcon,
  CubeIcon,
  BanknotesIcon,
  ClipboardDocumentListIcon,
  ListBulletIcon,
  Squares2X2Icon,
  WrenchScrewdriverIcon,
  ExclamationCircleIcon,
  InformationCircleIcon,
  BeakerIcon,
  DocumentMagnifyingGlassIcon,
  ShieldExclamationIcon
} from '@heroicons/react/24/outline';

// Corrective Maintenance interface based on CORRECTIVE_MAINTENANCE table schema
interface CorrectiveMaintenance {
  cm_id: number;
  cm_num: string;
  wo_num?: string;
  asset_num: string;
  asset_description: string;
  location: string;
  location_description?: string;
  failure_date: string;
  failure_time?: string;
  reported_by: string;
  failure_description: string;
  failure_symptoms: string;
  failure_cause?: string;
  root_cause_analysis?: string;
  corrective_action: string;
  preventive_action?: string;
  priority: 1 | 2 | 3 | 4 | 5;
  status: 'REPORTED' | 'INVESTIGATING' | 'DIAGNOSED' | 'REPAIRING' | 'TESTING' | 'COMPLETED' | 'CLOSED';
  failure_type: 'MECHANICAL' | 'ELECTRICAL' | 'HYDRAULIC' | 'PNEUMATIC' | 'THERMAL' | 'CORROSION' | 'WEAR' | 'OTHER';
  failure_mode: 'SUDDEN' | 'GRADUAL' | 'INTERMITTENT' | 'PROGRESSIVE';
  downtime_start?: string;
  downtime_end?: string;
  total_downtime_hours?: number;
  repair_start_date?: string;
  repair_end_date?: string;
  labor_hours?: number;
  material_cost?: number;
  total_cost?: number;
  technician_assigned?: string;
  supervisor?: string;
  parts_used?: string;
  tools_used?: string;
  safety_impact: 'NONE' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  environmental_impact: 'NONE' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  production_impact: 'NONE' | 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  lessons_learned?: string;
  follow_up_actions?: string;
  created_date: string;
  created_by: string;
  modified_date?: string;
  modified_by?: string;
}

// Mock data
const mockCorrectiveMaintenanceRecords: CorrectiveMaintenance[] = [
  {
    cm_id: 1,
    cm_num: 'CM-2024-001',
    wo_num: 'WO-2024-001',
    asset_num: 'PUMP-001',
    asset_description: 'Centrifugal Water Pump #1',
    location: 'PLANT-A-PUMPHOUSE',
    location_description: 'Plant A - Pump House',
    failure_date: '2024-02-10T08:30:00',
    failure_time: '08:30',
    reported_by: 'Operator John',
    failure_description: 'Pump seal failure causing water leakage',
    failure_symptoms: 'Visible water leak from pump seal area, reduced pump efficiency, unusual noise',
    failure_cause: 'Worn mechanical seal due to normal wear and tear',
    root_cause_analysis: 'Analysis shows seal reached end of service life (18 months). No abnormal operating conditions detected.',
    corrective_action: 'Replace mechanical seal, gaskets, and O-rings. Check pump alignment and vibration levels.',
    preventive_action: 'Implement seal condition monitoring program. Schedule seal replacement every 15 months.',
    priority: 2,
    status: 'COMPLETED',
    failure_type: 'MECHANICAL',
    failure_mode: 'GRADUAL',
    downtime_start: '2024-02-10T09:00:00',
    downtime_end: '2024-02-10T16:30:00',
    total_downtime_hours: 7.5,
    repair_start_date: '2024-02-10T10:00:00',
    repair_end_date: '2024-02-10T16:00:00',
    labor_hours: 6,
    material_cost: 450,
    total_cost: 950,
    technician_assigned: 'Mike Johnson',
    supervisor: 'Sarah Wilson',
    parts_used: 'Mechanical seal kit, Gasket set, O-ring set',
    tools_used: 'Seal puller, Torque wrench, Alignment tools',
    safety_impact: 'LOW',
    environmental_impact: 'LOW',
    production_impact: 'MEDIUM',
    lessons_learned: 'Regular seal inspection could have predicted failure earlier',
    follow_up_actions: 'Install vibration monitoring sensor, Update PM schedule',
    created_date: '2024-02-10T08:30:00',
    created_by: 'Operator John',
    modified_date: '2024-02-10T16:30:00',
    modified_by: 'Mike Johnson'
  },
  {
    cm_id: 2,
    cm_num: 'CM-2024-002',
    wo_num: 'WO-2024-005',
    asset_num: 'MOTOR-001',
    asset_description: 'Electric Motor 50HP',
    location: 'PLANT-A-PRODLINE1',
    location_description: 'Plant A - Production Line 1',
    failure_date: '2024-02-08T14:15:00',
    failure_time: '14:15',
    reported_by: 'Operator Lisa',
    failure_description: 'Motor overheating and tripping on thermal protection',
    failure_symptoms: 'High motor temperature, frequent thermal trips, reduced performance',
    failure_cause: 'Blocked cooling fan and dirty motor housing reducing heat dissipation',
    root_cause_analysis: 'Inadequate cleaning schedule allowed dust accumulation. Cooling fan partially blocked by debris.',
    corrective_action: 'Clean motor housing, clear cooling fan, check and clean air intake filters',
    preventive_action: 'Increase cleaning frequency, install air filtration system, monitor motor temperature',
    priority: 1,
    status: 'COMPLETED',
    failure_type: 'THERMAL',
    failure_mode: 'PROGRESSIVE',
    downtime_start: '2024-02-08T14:30:00',
    downtime_end: '2024-02-08T18:00:00',
    total_downtime_hours: 3.5,
    repair_start_date: '2024-02-08T15:00:00',
    repair_end_date: '2024-02-08T17:30:00',
    labor_hours: 2.5,
    material_cost: 50,
    total_cost: 175,
    technician_assigned: 'David Brown',
    supervisor: 'Sarah Wilson',
    parts_used: 'Air filters, Cleaning supplies',
    tools_used: 'Compressed air, Cleaning brushes, Temperature gun',
    safety_impact: 'MEDIUM',
    environmental_impact: 'NONE',
    production_impact: 'HIGH',
    lessons_learned: 'Environmental conditions require more frequent cleaning than standard schedule',
    follow_up_actions: 'Install temperature monitoring, Revise cleaning schedule, Add air filtration',
    created_date: '2024-02-08T14:15:00',
    created_by: 'Operator Lisa',
    modified_date: '2024-02-08T18:00:00',
    modified_by: 'David Brown'
  },
  {
    cm_id: 3,
    cm_num: 'CM-2024-003',
    asset_num: 'VALVE-001',
    asset_description: 'Control Valve 6 inch',
    location: 'PLANT-A-STEAMDIST',
    location_description: 'Plant A - Steam Distribution',
    failure_date: '2024-02-12T11:45:00',
    failure_time: '11:45',
    reported_by: 'Control Room Operator',
    failure_description: 'Control valve stuck in partially open position',
    failure_symptoms: 'Valve not responding to control signals, stuck at 45% open position',
    failure_cause: 'Actuator diaphragm failure due to age and steam exposure',
    root_cause_analysis: 'Diaphragm material degraded due to high temperature steam exposure over 5 years of service.',
    corrective_action: 'Replace actuator diaphragm, calibrate valve position, test control response',
    preventive_action: 'Schedule diaphragm replacement every 4 years, implement position feedback monitoring',
    priority: 1,
    status: 'REPAIRING',
    failure_type: 'PNEUMATIC',
    failure_mode: 'SUDDEN',
    downtime_start: '2024-02-12T12:00:00',
    repair_start_date: '2024-02-12T13:00:00',
    labor_hours: 4,
    material_cost: 300,
    technician_assigned: 'Tom Wilson',
    supervisor: 'Sarah Wilson',
    parts_used: 'Actuator diaphragm, Gasket set',
    tools_used: 'Pneumatic tools, Calibration equipment',
    safety_impact: 'HIGH',
    environmental_impact: 'MEDIUM',
    production_impact: 'CRITICAL',
    created_date: '2024-02-12T11:45:00',
    created_by: 'Control Room Operator'
  },
  {
    cm_id: 4,
    cm_num: 'CM-2024-004',
    asset_num: 'CONV-001',
    asset_description: 'Conveyor Belt System 1',
    location: 'PLANT-A-PRODLINE1',
    location_description: 'Plant A - Production Line 1',
    failure_date: '2024-02-09T16:20:00',
    failure_time: '16:20',
    reported_by: 'Production Supervisor',
    failure_description: 'Conveyor belt slipping and making grinding noise',
    failure_symptoms: 'Belt slipping on drive pulley, metallic grinding noise, reduced conveyor speed',
    failure_cause: 'Worn drive pulley surface and loose belt tension',
    root_cause_analysis: 'Drive pulley lagging worn due to abrasive material transport. Belt tension not maintained per schedule.',
    corrective_action: 'Replace pulley lagging, adjust belt tension, align pulleys',
    preventive_action: 'Implement weekly belt tension checks, monitor pulley wear, use wear-resistant lagging',
    priority: 2,
    status: 'COMPLETED',
    failure_type: 'MECHANICAL',
    failure_mode: 'GRADUAL',
    downtime_start: '2024-02-09T16:30:00',
    downtime_end: '2024-02-10T08:00:00',
    total_downtime_hours: 15.5,
    repair_start_date: '2024-02-10T06:00:00',
    repair_end_date: '2024-02-10T08:00:00',
    labor_hours: 2,
    material_cost: 200,
    total_cost: 350,
    technician_assigned: 'Mike Johnson',
    supervisor: 'Sarah Wilson',
    parts_used: 'Pulley lagging, Belt tensioning hardware',
    tools_used: 'Belt tension gauge, Alignment tools, Vulcanizing equipment',
    safety_impact: 'LOW',
    environmental_impact: 'NONE',
    production_impact: 'HIGH',
    lessons_learned: 'Regular tension monitoring prevents premature pulley wear',
    follow_up_actions: 'Install automatic belt tension monitoring system',
    created_date: '2024-02-09T16:20:00',
    created_by: 'Production Supervisor',
    modified_date: '2024-02-10T08:00:00',
    modified_by: 'Mike Johnson'
  },
  {
    cm_id: 5,
    cm_num: 'CM-2024-005',
    asset_num: 'COMP-001',
    asset_description: 'Air Compressor 100CFM',
    location: 'PLANT-A-UTILITY',
    location_description: 'Plant A - Utility Room',
    failure_date: '2024-02-11T09:30:00',
    failure_time: '09:30',
    reported_by: 'Maintenance Tech',
    failure_description: 'Compressor pressure relief valve continuously venting',
    failure_symptoms: 'Continuous air venting from relief valve, unable to build pressure above 80 PSI',
    failure_cause: 'Relief valve seat damaged by debris in compressed air system',
    root_cause_analysis: 'Inadequate air filtration allowed debris to reach relief valve, causing seat damage.',
    corrective_action: 'Replace relief valve, install additional air filtration, clean air receiver tank',
    preventive_action: 'Upgrade air filtration system, implement filter change schedule, add air quality monitoring',
    priority: 2,
    status: 'INVESTIGATING',
    failure_type: 'PNEUMATIC',
    failure_mode: 'SUDDEN',
    downtime_start: '2024-02-11T09:45:00',
    repair_start_date: '2024-02-11T10:30:00',
    labor_hours: 3,
    material_cost: 150,
    technician_assigned: 'David Brown',
    supervisor: 'Sarah Wilson',
    parts_used: 'Relief valve, Air filters',
    tools_used: 'Pressure testing equipment, Air quality analyzer',
    safety_impact: 'MEDIUM',
    environmental_impact: 'LOW',
    production_impact: 'MEDIUM',
    created_date: '2024-02-11T09:30:00',
    created_by: 'Maintenance Tech'
  }
];

const CorrectiveMaintenancePage = () => {
  const [cmRecords] = useState(mockCorrectiveMaintenanceRecords);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');
  const [failureTypeFilter, setFailureTypeFilter] = useState('ALL');
  const [impactFilter, setImpactFilter] = useState('ALL');
  const [selectedRecord, setSelectedRecord] = useState<CorrectiveMaintenance | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter records based on search and filters
  const filteredRecords = cmRecords.filter(cm => {
    const matchesSearch = cm.cm_num.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cm.asset_num.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cm.failure_description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         cm.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || cm.status === statusFilter;
    const matchesPriority = priorityFilter === 'ALL' || cm.priority.toString() === priorityFilter;
    const matchesFailureType = failureTypeFilter === 'ALL' || cm.failure_type === failureTypeFilter;
    const matchesImpact = impactFilter === 'ALL' || 
                         cm.safety_impact === impactFilter || 
                         cm.production_impact === impactFilter || 
                         cm.environmental_impact === impactFilter;
    
    return matchesSearch && matchesStatus && matchesPriority && matchesFailureType && matchesImpact;
  });

  // Pagination
  const totalPages = Math.ceil(filteredRecords.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedRecords = filteredRecords.slice(startIndex, startIndex + itemsPerPage);

  // Helper functions
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'REPORTED': return 'text-blue-600 bg-blue-100';
      case 'INVESTIGATING': return 'text-yellow-600 bg-yellow-100';
      case 'DIAGNOSED': return 'text-purple-600 bg-purple-100';
      case 'REPAIRING': return 'text-orange-600 bg-orange-100';
      case 'TESTING': return 'text-indigo-600 bg-indigo-100';
      case 'COMPLETED': return 'text-green-600 bg-green-100';
      case 'CLOSED': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityColor = (priority: number) => {
    switch (priority) {
      case 1: return 'text-red-600 bg-red-100';
      case 2: return 'text-orange-600 bg-orange-100';
      case 3: return 'text-yellow-600 bg-yellow-100';
      case 4: return 'text-blue-600 bg-blue-100';
      case 5: return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getFailureTypeColor = (failureType: string) => {
    switch (failureType) {
      case 'MECHANICAL': return 'text-blue-600 bg-blue-100';
      case 'ELECTRICAL': return 'text-yellow-600 bg-yellow-100';
      case 'HYDRAULIC': return 'text-cyan-600 bg-cyan-100';
      case 'PNEUMATIC': return 'text-green-600 bg-green-100';
      case 'THERMAL': return 'text-red-600 bg-red-100';
      case 'CORROSION': return 'text-orange-600 bg-orange-100';
      case 'WEAR': return 'text-purple-600 bg-purple-100';
      case 'OTHER': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'CRITICAL': return 'text-red-600 bg-red-100';
      case 'HIGH': return 'text-orange-600 bg-orange-100';
      case 'MEDIUM': return 'text-yellow-600 bg-yellow-100';
      case 'LOW': return 'text-blue-600 bg-blue-100';
      case 'NONE': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const formatDateTime = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString();
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  const formatCurrency = (amount?: number) => {
    if (!amount) return 'N/A';
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const getPriorityText = (priority: number) => {
    switch (priority) {
      case 1: return 'Critical';
      case 2: return 'High';
      case 3: return 'Medium';
      case 4: return 'Low';
      case 5: return 'Very Low';
      default: return 'Unknown';
    }
  };

  const handleViewDetails = (record: CorrectiveMaintenance) => {
    setSelectedRecord(record);
    setShowDetailsModal(true);
  };

  const handleEditRecord = (record: CorrectiveMaintenance) => {
    console.log('Edit corrective maintenance record:', record.cm_num);
  };

  const handleDeleteRecord = (record: CorrectiveMaintenance) => {
    console.log('Delete corrective maintenance record:', record.cm_num);
  };

  const handleCreateWorkOrder = (record: CorrectiveMaintenance) => {
    console.log('Create work order for:', record.cm_num);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Corrective Maintenance</h1>
            <p className="text-gray-600 mt-1">Track and analyze equipment failures and corrective actions</p>
          </div>
          <div className="flex space-x-3">
            <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center">
              <DocumentTextIcon className="h-5 w-5 mr-2" />
              Export
            </button>
            <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center">
              <ChartBarIcon className="h-5 w-5 mr-2" />
              Failure Analysis
            </button>
            <button className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 flex items-center">
              <PlusIcon className="h-5 w-5 mr-2" />
              Report Failure
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <WrenchScrewdriverIcon className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Failures</p>
                <p className="text-2xl font-bold text-gray-900">{cmRecords.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <ExclamationTriangleIcon className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Investigating</p>
                <p className="text-2xl font-bold text-gray-900">
                  {cmRecords.filter(cm => cm.status === 'INVESTIGATING').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <CogIcon className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Repairing</p>
                <p className="text-2xl font-bold text-gray-900">
                  {cmRecords.filter(cm => cm.status === 'REPAIRING').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <CheckCircleIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-gray-900">
                  {cmRecords.filter(cm => cm.status === 'COMPLETED').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <ClockIcon className="h-6 w-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg Downtime</p>
                <p className="text-2xl font-bold text-gray-900">
                  {(cmRecords.reduce((sum, cm) => sum + (cm.total_downtime_hours || 0), 0) / cmRecords.length).toFixed(1)}h
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BanknotesIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Cost</p>
                <p className="text-2xl font-bold text-gray-900">
                  {formatCurrency(cmRecords.reduce((sum, cm) => sum + (cm.total_cost || 0), 0))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg shadow mb-6">
        <div className="p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
            <div className="flex items-center space-x-4 mb-4 lg:mb-0">
              <div className="relative flex-1 lg:w-80">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search corrective maintenance records..."
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="ALL">All Status</option>
                <option value="REPORTED">Reported</option>
                <option value="INVESTIGATING">Investigating</option>
                <option value="DIAGNOSED">Diagnosed</option>
                <option value="REPAIRING">Repairing</option>
                <option value="TESTING">Testing</option>
                <option value="COMPLETED">Completed</option>
                <option value="CLOSED">Closed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
              >
                <option value="ALL">All Priorities</option>
                <option value="1">Critical</option>
                <option value="2">High</option>
                <option value="3">Medium</option>
                <option value="4">Low</option>
                <option value="5">Very Low</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Failure Type</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                value={failureTypeFilter}
                onChange={(e) => setFailureTypeFilter(e.target.value)}
              >
                <option value="ALL">All Types</option>
                <option value="MECHANICAL">Mechanical</option>
                <option value="ELECTRICAL">Electrical</option>
                <option value="HYDRAULIC">Hydraulic</option>
                <option value="PNEUMATIC">Pneumatic</option>
                <option value="THERMAL">Thermal</option>
                <option value="CORROSION">Corrosion</option>
                <option value="WEAR">Wear</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Impact Level</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                value={impactFilter}
                onChange={(e) => setImpactFilter(e.target.value)}
              >
                <option value="ALL">All Impacts</option>
                <option value="CRITICAL">Critical</option>
                <option value="HIGH">High</option>
                <option value="MEDIUM">Medium</option>
                <option value="LOW">Low</option>
                <option value="NONE">None</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Technician</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-orange-500 focus:border-transparent">
                <option value="ALL">All Technicians</option>
                <option value="Mike Johnson">Mike Johnson</option>
                <option value="David Brown">David Brown</option>
                <option value="Tom Wilson">Tom Wilson</option>
              </select>
            </div>
            <div className="flex items-end">
              <button className="w-full bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center justify-center">
                <FunnelIcon className="h-5 w-5 mr-2" />
                More Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Corrective Maintenance Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  CM Record
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Asset
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Failure Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Priority
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Failure Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Impact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Downtime
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedRecords.map((record) => (
                <tr key={record.cm_id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{record.cm_num}</div>
                      <div className="text-sm text-gray-500">{formatDate(record.failure_date)}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{record.asset_num}</div>
                      <div className="text-sm text-gray-500">{record.location}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900 truncate max-w-xs">
                      {record.failure_description}
                    </div>
                    <div className="text-sm text-gray-500">by {record.reported_by}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(record.status)}`}>
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(record.priority)}`}>
                      {getPriorityText(record.priority)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getFailureTypeColor(record.failure_type)}`}>
                      {record.failure_type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-1">
                      <span className={`inline-flex px-1 py-1 text-xs font-semibold rounded ${getImpactColor(record.production_impact)}`} title="Production Impact">
                        P
                      </span>
                      <span className={`inline-flex px-1 py-1 text-xs font-semibold rounded ${getImpactColor(record.safety_impact)}`} title="Safety Impact">
                        S
                      </span>
                      <span className={`inline-flex px-1 py-1 text-xs font-semibold rounded ${getImpactColor(record.environmental_impact)}`} title="Environmental Impact">
                        E
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {record.total_downtime_hours ? `${record.total_downtime_hours}h` : 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleViewDetails(record)}
                        className="text-blue-600 hover:text-blue-900"
                        title="View Details"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleEditRecord(record)}
                        className="text-green-600 hover:text-green-900"
                        title="Edit Record"
                      >
                        <PencilIcon className="h-4 w-4" />
                      </button>
                      {!record.wo_num && (
                        <button
                          onClick={() => handleCreateWorkOrder(record)}
                          className="text-purple-600 hover:text-purple-900"
                          title="Create Work Order"
                        >
                          <WrenchScrewdriverIcon className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteRecord(record)}
                        className="text-red-600 hover:text-red-900"
                        title="Delete Record"
                      >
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
                <span className="font-medium">{Math.min(startIndex + itemsPerPage, filteredRecords.length)}</span> of{' '}
                <span className="font-medium">{filteredRecords.length}</span> results
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                      page === currentPage
                        ? 'z-10 bg-orange-50 border-orange-500 text-orange-600'
                        : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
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
      </div>

      {/* Details Modal */}
      {showDetailsModal && selectedRecord && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-10 mx-auto p-5 border w-11/12 max-w-7xl shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">Corrective Maintenance Details - {selectedRecord.cm_num}</h3>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <span className="sr-only">Close</span>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Basic Information</h4>
                <div className="space-y-2 text-sm">
                  <div><span className="font-medium">CM Record:</span> {selectedRecord.cm_num}</div>
                  <div><span className="font-medium">Work Order:</span> {selectedRecord.wo_num || 'Not Created'}</div>
                  <div><span className="font-medium">Asset:</span> {selectedRecord.asset_num}</div>
                  <div><span className="font-medium">Asset Description:</span> {selectedRecord.asset_description}</div>
                  <div><span className="font-medium">Location:</span> {selectedRecord.location}</div>
                  <div><span className="font-medium">Failure Date:</span> {formatDateTime(selectedRecord.failure_date)}</div>
                  <div><span className="font-medium">Reported By:</span> {selectedRecord.reported_by}</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Failure Analysis</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <span className="font-medium mr-2">Status:</span>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedRecord.status)}`}>
                      {selectedRecord.status}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium mr-2">Priority:</span>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(selectedRecord.priority)}`}>
                      {getPriorityText(selectedRecord.priority)}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium mr-2">Failure Type:</span>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getFailureTypeColor(selectedRecord.failure_type)}`}>
                      {selectedRecord.failure_type}
                    </span>
                  </div>
                  <div><span className="font-medium">Failure Mode:</span> {selectedRecord.failure_mode}</div>
                  <div><span className="font-medium">Failure Cause:</span> {selectedRecord.failure_cause}</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Impact Assessment</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <span className="font-medium mr-2">Safety Impact:</span>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getImpactColor(selectedRecord.safety_impact)}`}>
                      {selectedRecord.safety_impact}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium mr-2">Production Impact:</span>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getImpactColor(selectedRecord.production_impact)}`}>
                      {selectedRecord.production_impact}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium mr-2">Environmental Impact:</span>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getImpactColor(selectedRecord.environmental_impact)}`}>
                      {selectedRecord.environmental_impact}
                    </span>
                  </div>
                  <div><span className="font-medium">Downtime Start:</span> {formatDateTime(selectedRecord.downtime_start)}</div>
                  <div><span className="font-medium">Downtime End:</span> {formatDateTime(selectedRecord.downtime_end)}</div>
                  <div><span className="font-medium">Total Downtime:</span> {selectedRecord.total_downtime_hours || 'N/A'} hours</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Repair Details</h4>
                <div className="space-y-2 text-sm">
                  <div><span className="font-medium">Technician:</span> {selectedRecord.technician_assigned || 'Not Assigned'}</div>
                  <div><span className="font-medium">Supervisor:</span> {selectedRecord.supervisor || 'N/A'}</div>
                  <div><span className="font-medium">Repair Start:</span> {formatDateTime(selectedRecord.repair_start_date)}</div>
                  <div><span className="font-medium">Repair End:</span> {formatDateTime(selectedRecord.repair_end_date)}</div>
                  <div><span className="font-medium">Labor Hours:</span> {selectedRecord.labor_hours || 'N/A'}</div>
                  <div><span className="font-medium">Material Cost:</span> {formatCurrency(selectedRecord.material_cost)}</div>
                  <div><span className="font-medium">Total Cost:</span> {formatCurrency(selectedRecord.total_cost)}</div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Failure Description & Symptoms</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-medium">Description:</span>
                    <p className="mt-1 text-gray-700 bg-gray-50 p-3 rounded-lg">{selectedRecord.failure_description}</p>
                  </div>
                  <div>
                    <span className="font-medium">Symptoms:</span>
                    <p className="mt-1 text-gray-700 bg-gray-50 p-3 rounded-lg">{selectedRecord.failure_symptoms}</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Root Cause & Actions</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-medium">Root Cause Analysis:</span>
                    <p className="mt-1 text-gray-700 bg-blue-50 p-3 rounded-lg">{selectedRecord.root_cause_analysis || 'Not completed'}</p>
                  </div>
                  <div>
                    <span className="font-medium">Corrective Action:</span>
                    <p className="mt-1 text-gray-700 bg-green-50 p-3 rounded-lg">{selectedRecord.corrective_action}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {selectedRecord.preventive_action && (
              <div className="mt-6">
                <h4 className="font-semibold text-gray-900 mb-3">Preventive Actions</h4>
                <p className="text-sm text-gray-700 bg-yellow-50 p-3 rounded-lg">{selectedRecord.preventive_action}</p>
              </div>
            )}
            
            {(selectedRecord.parts_used || selectedRecord.tools_used) && (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {selectedRecord.parts_used && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Parts Used</h4>
                    <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{selectedRecord.parts_used}</p>
                  </div>
                )}
                {selectedRecord.tools_used && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Tools Used</h4>
                    <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{selectedRecord.tools_used}</p>
                  </div>
                )}
              </div>
            )}
            
            {(selectedRecord.lessons_learned || selectedRecord.follow_up_actions) && (
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {selectedRecord.lessons_learned && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Lessons Learned</h4>
                    <p className="text-sm text-gray-700 bg-purple-50 p-3 rounded-lg">{selectedRecord.lessons_learned}</p>
                  </div>
                )}
                {selectedRecord.follow_up_actions && (
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Follow-up Actions</h4>
                    <p className="text-sm text-gray-700 bg-orange-50 p-3 rounded-lg">{selectedRecord.follow_up_actions}</p>
                  </div>
                )}
              </div>
            )}
            
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setShowDetailsModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>
              <button
                onClick={() => handleEditRecord(selectedRecord)}
                className="px-4 py-2 bg-orange-600 text-white rounded-md text-sm font-medium hover:bg-orange-700"
              >
                Edit Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CorrectiveMaintenancePage;