'use client';

import React, { useState, useMemo } from 'react';
import {
  MagnifyingGlassIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  FunnelIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  XMarkIcon,
  DocumentTextIcon,
  WrenchScrewdriverIcon,
  CogIcon,
  BoltIcon
} from '@heroicons/react/24/outline';

// Interfaces
interface FailureCode {
  id: string;
  code: string;
  description: string;
  category: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  equipmentType: string;
  component: string;
  symptoms: string[];
  possibleCauses: string[];
  recommendedActions: string[];
  estimatedRepairTime: number; // in hours
  requiredSkills: string[];
  requiredParts: string[];
  safetyPrecautions: string[];
  status: 'Active' | 'Inactive' | 'Under Review';
  createdBy: string;
  createdDate: string;
  lastModified: string;
  usageCount: number;
  averageResolutionTime: number; // in hours
}

// Mock data
const mockFailureCodes: FailureCode[] = [
  {
    id: 'FC001',
    code: 'ELC-001',
    description: 'Motor Overheating',
    category: 'Electrical',
    severity: 'High',
    equipmentType: 'Motor',
    component: 'Stator Windings',
    symptoms: ['Excessive heat generation', 'Burning smell', 'Reduced performance'],
    possibleCauses: ['Overload', 'Poor ventilation', 'Bearing failure', 'Voltage imbalance'],
    recommendedActions: ['Check load conditions', 'Inspect cooling system', 'Measure winding resistance', 'Replace if necessary'],
    estimatedRepairTime: 4,
    requiredSkills: ['Electrical Technician', 'Motor Specialist'],
    requiredParts: ['Motor bearings', 'Thermal protection relay'],
    safetyPrecautions: ['Lock out power supply', 'Use PPE', 'Check for hot surfaces'],
    status: 'Active',
    createdBy: 'John Smith',
    createdDate: '2024-01-15',
    lastModified: '2024-01-20',
    usageCount: 45,
    averageResolutionTime: 3.5
  },
  {
    id: 'FC002',
    code: 'MEC-002',
    description: 'Bearing Failure',
    category: 'Mechanical',
    severity: 'Critical',
    equipmentType: 'Pump',
    component: 'Shaft Bearing',
    symptoms: ['Unusual noise', 'Vibration', 'Shaft misalignment'],
    possibleCauses: ['Lack of lubrication', 'Contamination', 'Overload', 'Normal wear'],
    recommendedActions: ['Replace bearing', 'Check lubrication system', 'Align shaft', 'Balance rotor'],
    estimatedRepairTime: 6,
    requiredSkills: ['Mechanical Technician', 'Alignment Specialist'],
    requiredParts: ['Bearing assembly', 'Seals', 'Lubricant'],
    safetyPrecautions: ['Isolate equipment', 'Use lifting equipment', 'Wear safety glasses'],
    status: 'Active',
    createdBy: 'Sarah Johnson',
    createdDate: '2024-01-10',
    lastModified: '2024-01-25',
    usageCount: 32,
    averageResolutionTime: 5.2
  },
  {
    id: 'FC003',
    code: 'HYD-003',
    description: 'Hydraulic Leak',
    category: 'Hydraulic',
    severity: 'Medium',
    equipmentType: 'Hydraulic System',
    component: 'Hydraulic Hose',
    symptoms: ['Fluid leakage', 'Pressure drop', 'Reduced performance'],
    possibleCauses: ['Hose deterioration', 'Fitting looseness', 'Pressure spike', 'Abrasion'],
    recommendedActions: ['Replace hose', 'Tighten fittings', 'Check pressure settings', 'Inspect routing'],
    estimatedRepairTime: 2,
    requiredSkills: ['Hydraulic Technician'],
    requiredParts: ['Hydraulic hose', 'Fittings', 'Hydraulic fluid'],
    safetyPrecautions: ['Depressurize system', 'Use spill containment', 'Wear chemical gloves'],
    status: 'Active',
    createdBy: 'Mike Wilson',
    createdDate: '2024-01-08',
    lastModified: '2024-01-22',
    usageCount: 28,
    averageResolutionTime: 1.8
  },
  {
    id: 'FC004',
    code: 'PNU-004',
    description: 'Air Compressor Failure',
    category: 'Pneumatic',
    severity: 'High',
    equipmentType: 'Compressor',
    component: 'Compression Chamber',
    symptoms: ['No air pressure', 'Excessive noise', 'Oil in air lines'],
    possibleCauses: ['Valve failure', 'Piston ring wear', 'Head gasket failure', 'Oil pump failure'],
    recommendedActions: ['Rebuild compressor', 'Replace valves', 'Check oil system', 'Test pressure'],
    estimatedRepairTime: 8,
    requiredSkills: ['Pneumatic Technician', 'Compressor Specialist'],
    requiredParts: ['Valve kit', 'Piston rings', 'Head gasket', 'Oil filter'],
    safetyPrecautions: ['Release air pressure', 'Lock out electrical', 'Use proper lifting'],
    status: 'Active',
    createdBy: 'David Brown',
    createdDate: '2024-01-05',
    lastModified: '2024-01-18',
    usageCount: 18,
    averageResolutionTime: 7.5
  },
  {
    id: 'FC005',
    code: 'INS-005',
    description: 'Sensor Calibration Drift',
    category: 'Instrumentation',
    severity: 'Medium',
    equipmentType: 'Temperature Sensor',
    component: 'RTD Element',
    symptoms: ['Inaccurate readings', 'Erratic behavior', 'Out of range values'],
    possibleCauses: ['Sensor aging', 'Environmental factors', 'Electrical interference', 'Physical damage'],
    recommendedActions: ['Recalibrate sensor', 'Replace if necessary', 'Check wiring', 'Shield from interference'],
    estimatedRepairTime: 3,
    requiredSkills: ['Instrumentation Technician', 'Calibration Specialist'],
    requiredParts: ['RTD sensor', 'Calibration equipment', 'Shielded cable'],
    safetyPrecautions: ['Verify safe shutdown', 'Use calibrated equipment', 'Follow lockout procedures'],
    status: 'Active',
    createdBy: 'Lisa Davis',
    createdDate: '2024-01-12',
    lastModified: '2024-01-28',
    usageCount: 22,
    averageResolutionTime: 2.5
  },
  {
    id: 'FC006',
    code: 'CTL-006',
    description: 'PLC Communication Error',
    category: 'Control System',
    severity: 'Critical',
    equipmentType: 'PLC',
    component: 'Communication Module',
    symptoms: ['Communication timeout', 'Data corruption', 'System unresponsive'],
    possibleCauses: ['Network issues', 'Module failure', 'Software corruption', 'Cable problems'],
    recommendedActions: ['Check network connectivity', 'Replace module', 'Reload program', 'Test cables'],
    estimatedRepairTime: 5,
    requiredSkills: ['Control Systems Engineer', 'Network Technician'],
    requiredParts: ['Communication module', 'Network cable', 'Backup software'],
    safetyPrecautions: ['Backup system state', 'Coordinate with operations', 'Test in safe mode'],
    status: 'Under Review',
    createdBy: 'Robert Taylor',
    createdDate: '2024-01-20',
    lastModified: '2024-01-30',
    usageCount: 12,
    averageResolutionTime: 4.8
  }
];

const FailuresCodePage: React.FC = () => {
  const [failureCodes, setFailureCodes] = useState<FailureCode[]>(mockFailureCodes);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [selectedFailureCode, setSelectedFailureCode] = useState<FailureCode | null>(null);
  const [showFailureCodeModal, setShowFailureCodeModal] = useState(false);
  
  // Create form state
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createForm, setCreateForm] = useState<Partial<FailureCode>>({
    code: '',
    description: '',
    category: '',
    severity: 'Medium',
    equipmentType: '',
    component: '',
    symptoms: [],
    possibleCauses: [],
    recommendedActions: [],
    estimatedRepairTime: 0,
    requiredSkills: [],
    requiredParts: [],
    safetyPrecautions: [],
    status: 'Active'
  });

  // Form handling functions
  const handleFormChange = (field: string, value: any) => {
    setCreateForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArrayFieldChange = (field: string, index: number, value: string) => {
    setCreateForm(prev => {
      const currentArray = prev[field as keyof typeof prev] as string[] || [];
      const newArray = [...currentArray];
      newArray[index] = value;
      return {
        ...prev,
        [field]: newArray
      };
    });
  };

  const addArrayItem = (field: string) => {
    setCreateForm(prev => {
      const currentArray = prev[field as keyof typeof prev] as string[] || [];
      return {
        ...prev,
        [field]: [...currentArray, '']
      };
    });
  };

  const removeArrayItem = (field: string, index: number) => {
    setCreateForm(prev => {
      const currentArray = prev[field as keyof typeof prev] as string[] || [];
      const newArray = currentArray.filter((_, i) => i !== index);
      return {
        ...prev,
        [field]: newArray
      };
    });
  };

  const generateFailureCodeId = () => {
    const maxId = Math.max(...failureCodes.map(code => parseInt(code.id.replace('FC', ''))));
    return `FC${String(maxId + 1).padStart(3, '0')}`;
  };

  const handleCreateFailureCode = async () => {
    try {
      setIsSubmitting(true);

      // Validation
      if (!createForm.code || !createForm.description || !createForm.category || !createForm.equipmentType || !createForm.component) {
        alert('Please fill in all required fields');
        return;
      }

      // Check for duplicate code
      if (failureCodes.some(code => code.code === createForm.code)) {
        alert('Failure code already exists');
        return;
      }

      // Create new failure code
      const newFailureCode: FailureCode = {
        id: generateFailureCodeId(),
        code: createForm.code!,
        description: createForm.description!,
        category: createForm.category!,
        severity: createForm.severity as 'Critical' | 'High' | 'Medium' | 'Low',
        equipmentType: createForm.equipmentType!,
        component: createForm.component!,
        symptoms: createForm.symptoms || [],
        possibleCauses: createForm.possibleCauses || [],
        recommendedActions: createForm.recommendedActions || [],
        estimatedRepairTime: createForm.estimatedRepairTime || 0,
        requiredSkills: createForm.requiredSkills || [],
        requiredParts: createForm.requiredParts || [],
        safetyPrecautions: createForm.safetyPrecautions || [],
        status: createForm.status as 'Active' | 'Inactive' | 'Under Review',
        createdBy: 'Current User',
        createdDate: new Date().toISOString().split('T')[0],
        lastModified: new Date().toISOString().split('T')[0],
        usageCount: 0,
        averageResolutionTime: createForm.estimatedRepairTime || 0
      };

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Update state
      setFailureCodes(prev => [...prev, newFailureCode]);
      setShowCreateForm(false);

      // Reset form
      setCreateForm({
        code: '',
        description: '',
        category: '',
        severity: 'Medium',
        equipmentType: '',
        component: '',
        symptoms: [],
        possibleCauses: [],
        recommendedActions: [],
        estimatedRepairTime: 0,
        requiredSkills: [],
        requiredParts: [],
        safetyPrecautions: [],
        status: 'Active'
      });

      alert('Failure code created successfully!');
    } catch (error) {
      alert('Error creating failure code. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter and search logic
  const filteredFailureCodes = useMemo(() => {
    return failureCodes.filter(code => {
      const matchesSearch = code.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           code.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           code.equipmentType.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           code.component.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'All' || code.category === categoryFilter;
      const matchesSeverity = severityFilter === 'All' || code.severity === severityFilter;
      const matchesStatus = statusFilter === 'All' || code.status === statusFilter;
      
      return matchesSearch && matchesCategory && matchesSeverity && matchesStatus;
    });
  }, [failureCodes, searchTerm, categoryFilter, severityFilter, statusFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredFailureCodes.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedFailureCodes = filteredFailureCodes.slice(startIndex, startIndex + itemsPerPage);

  // Summary statistics
  const totalCodes = failureCodes.length;
  const activeCodes = failureCodes.filter(code => code.status === 'Active').length;
  const criticalCodes = failureCodes.filter(code => code.severity === 'Critical').length;
  const underReviewCodes = failureCodes.filter(code => code.status === 'Under Review').length;
  const avgResolutionTime = failureCodes.reduce((sum, code) => sum + code.averageResolutionTime, 0) / failureCodes.length;
  const totalUsage = failureCodes.reduce((sum, code) => sum + code.usageCount, 0);

  // Get unique values for filters
  const uniqueCategories = [...new Set(failureCodes.map(code => code.category))];

  // Helper functions
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'bg-red-100 text-red-800';
      case 'High': return 'bg-orange-100 text-orange-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Inactive': return 'bg-gray-100 text-gray-800';
      case 'Under Review': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Electrical': return <BoltIcon className="h-4 w-4" />;
      case 'Mechanical': return <CogIcon className="h-4 w-4" />;
      case 'Hydraulic': return <WrenchScrewdriverIcon className="h-4 w-4" />;
      case 'Pneumatic': return <WrenchScrewdriverIcon className="h-4 w-4" />;
      case 'Instrumentation': return <DocumentTextIcon className="h-4 w-4" />;
      case 'Control System': return <CogIcon className="h-4 w-4" />;
      default: return <DocumentTextIcon className="h-4 w-4" />;
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Failure Codes</h1>
            <p className="mt-2 text-gray-600">
              Manage and maintain failure codes for equipment troubleshooting and maintenance
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              <DocumentTextIcon className="h-4 w-4 mr-2" />
              Export
            </button>
            <button 
              onClick={() => setShowCreateForm(true)}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
            >
              <PlusIcon className="h-4 w-4 mr-2" />
              Add Failure Code
            </button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <DocumentTextIcon className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Codes</p>
              <p className="text-2xl font-bold text-gray-900">{totalCodes}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <CheckCircleIcon className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Active</p>
              <p className="text-2xl font-bold text-gray-900">{activeCodes}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <ExclamationTriangleIcon className="h-8 w-8 text-red-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Critical</p>
              <p className="text-2xl font-bold text-gray-900">{criticalCodes}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <ClockIcon className="h-8 w-8 text-orange-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Under Review</p>
              <p className="text-2xl font-bold text-gray-900">{underReviewCodes}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <ClockIcon className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Avg Resolution</p>
              <p className="text-2xl font-bold text-gray-900">{avgResolutionTime.toFixed(1)}h</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <WrenchScrewdriverIcon className="h-8 w-8 text-yellow-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Usage</p>
              <p className="text-2xl font-bold text-gray-900">{totalUsage}</p>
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
                placeholder="Search failure codes..."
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
                {uniqueCategories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center space-x-2">
              <select
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
              >
                <option value="All">All Severity</option>
                <option value="Critical">Critical</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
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

      {/* Failure Codes Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Code & Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category & Equipment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Severity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Usage & Resolution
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
              {paginatedFailureCodes.map((code) => (
                <tr key={code.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{code.code}</div>
                      <div className="text-sm text-gray-500">{code.description}</div>
                      <div className="text-sm text-gray-400">Component: {code.component}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      {getCategoryIcon(code.category)}
                      <div className="ml-2">
                        <div className="text-sm font-medium text-gray-900">{code.category}</div>
                        <div className="text-sm text-gray-500">{code.equipmentType}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getSeverityColor(code.severity)}`}>
                      {code.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">Used: {code.usageCount} times</div>
                      <div className="text-sm text-gray-500">Avg: {code.averageResolutionTime}h</div>
                      <div className="text-sm text-gray-500">Est: {code.estimatedRepairTime}h</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(code.status)}`}>
                      {code.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => {
                          setSelectedFailureCode(code);
                          setShowFailureCodeModal(true);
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
                  <span className="font-medium">{Math.min(startIndex + itemsPerPage, filteredFailureCodes.length)}</span> of{' '}
                  <span className="font-medium">{filteredFailureCodes.length}</span> results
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

      {/* Failure Code Details Modal */}
      {showFailureCodeModal && selectedFailureCode && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-6xl shadow-lg rounded-md bg-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Failure Code Details</h3>
              <button
                onClick={() => setShowFailureCodeModal(false)}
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
                      <span className="text-sm text-gray-600">Code:</span>
                      <span className="text-sm font-medium text-gray-900">{selectedFailureCode.code}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Description:</span>
                      <span className="text-sm font-medium text-gray-900">{selectedFailureCode.description}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Category:</span>
                      <div className="flex items-center">
                        {getCategoryIcon(selectedFailureCode.category)}
                        <span className="text-sm font-medium text-gray-900 ml-1">{selectedFailureCode.category}</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Severity:</span>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getSeverityColor(selectedFailureCode.severity)}`}>
                        {selectedFailureCode.severity}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Equipment Type:</span>
                      <span className="text-sm font-medium text-gray-900">{selectedFailureCode.equipmentType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Component:</span>
                      <span className="text-sm font-medium text-gray-900">{selectedFailureCode.component}</span>
                    </div>
                  </div>
                </div>

                {/* Symptoms */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-md font-medium text-gray-900 mb-3">Symptoms</h4>
                  <ul className="space-y-1">
                    {selectedFailureCode.symptoms.map((symptom, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start">
                        <span className="text-red-500 mr-2">•</span>
                        {symptom}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Possible Causes */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-md font-medium text-gray-900 mb-3">Possible Causes</h4>
                  <ul className="space-y-1">
                    {selectedFailureCode.possibleCauses.map((cause, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start">
                        <span className="text-orange-500 mr-2">•</span>
                        {cause}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Actions and Requirements */}
              <div className="space-y-4">
                {/* Recommended Actions */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-md font-medium text-gray-900 mb-3">Recommended Actions</h4>
                  <ul className="space-y-1">
                    {selectedFailureCode.recommendedActions.map((action, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start">
                        <span className="text-green-500 mr-2">•</span>
                        {action}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Required Skills */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-md font-medium text-gray-900 mb-3">Required Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedFailureCode.requiredSkills.map((skill, index) => (
                      <span key={index} className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Required Parts */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-md font-medium text-gray-900 mb-3">Required Parts</h4>
                  <ul className="space-y-1">
                    {selectedFailureCode.requiredParts.map((part, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start">
                        <span className="text-blue-500 mr-2">•</span>
                        {part}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Safety Precautions */}
                <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                  <h4 className="text-md font-medium text-red-900 mb-3">Safety Precautions</h4>
                  <ul className="space-y-1">
                    {selectedFailureCode.safetyPrecautions.map((precaution, index) => (
                      <li key={index} className="text-sm text-red-700 flex items-start">
                        <ExclamationTriangleIcon className="h-4 w-4 text-red-500 mr-2 mt-0.5 flex-shrink-0" />
                        {precaution}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Statistics */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="text-md font-medium text-gray-900 mb-3">Usage Statistics</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm text-gray-600">Usage Count</div>
                      <div className="text-lg font-semibold text-gray-900">{selectedFailureCode.usageCount}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Avg Resolution Time</div>
                      <div className="text-lg font-semibold text-gray-900">{selectedFailureCode.averageResolutionTime}h</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Estimated Repair Time</div>
                      <div className="text-lg font-semibold text-gray-900">{selectedFailureCode.estimatedRepairTime}h</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-600">Status</div>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedFailureCode.status)}`}>
                        {selectedFailureCode.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setShowFailureCodeModal(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Close
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700">
                Edit Code
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Failure Code Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Create New Failure Code</h3>
              <button
                onClick={() => setShowCreateForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">Basic Information</h4>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Code *</label>
                    <input
                      type="text"
                      value={createForm.code || ''}
                      onChange={(e) => handleFormChange('code', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., ELC-001"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                    <textarea
                      value={createForm.description || ''}
                      onChange={(e) => handleFormChange('description', e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Brief description of the failure"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
                    <select
                      value={createForm.category || ''}
                      onChange={(e) => handleFormChange('category', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">Select Category</option>
                      <option value="Electrical">Electrical</option>
                      <option value="Mechanical">Mechanical</option>
                      <option value="Hydraulic">Hydraulic</option>
                      <option value="Pneumatic">Pneumatic</option>
                      <option value="Instrumentation">Instrumentation</option>
                      <option value="Control System">Control System</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Severity</label>
                    <select
                      value={createForm.severity || 'Medium'}
                      onChange={(e) => handleFormChange('severity', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                      <option value="Critical">Critical</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Equipment Type *</label>
                    <input
                      type="text"
                      value={createForm.equipmentType || ''}
                      onChange={(e) => handleFormChange('equipmentType', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Motor, Pump, Compressor"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Component *</label>
                    <input
                      type="text"
                      value={createForm.component || ''}
                      onChange={(e) => handleFormChange('component', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., Stator Windings, Shaft Bearing"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Repair Time (hours)</label>
                    <input
                      type="number"
                      value={createForm.estimatedRepairTime || 0}
                      onChange={(e) => handleFormChange('estimatedRepairTime', parseFloat(e.target.value) || 0)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      min="0"
                      step="0.5"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      value={createForm.status || 'Active'}
                      onChange={(e) => handleFormChange('status', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="Active">Active</option>
                      <option value="Inactive">Inactive</option>
                      <option value="Under Review">Under Review</option>
                    </select>
                  </div>
                </div>

                {/* Detailed Information */}
                <div className="space-y-4">
                  <h4 className="font-semibold text-gray-900">Detailed Information</h4>
                  
                  {/* Symptoms */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Symptoms</label>
                    {(createForm.symptoms || []).map((symptom, index) => (
                      <div key={index} className="flex items-center space-x-2 mb-2">
                        <input
                          type="text"
                          value={symptom}
                          onChange={(e) => handleArrayFieldChange('symptoms', index, e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Describe symptom"
                        />
                        <button
                          onClick={() => removeArrayItem('symptoms', index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <XMarkIcon className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => addArrayItem('symptoms')}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      + Add Symptom
                    </button>
                  </div>

                  {/* Possible Causes */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Possible Causes</label>
                    {(createForm.possibleCauses || []).map((cause, index) => (
                      <div key={index} className="flex items-center space-x-2 mb-2">
                        <input
                          type="text"
                          value={cause}
                          onChange={(e) => handleArrayFieldChange('possibleCauses', index, e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Describe possible cause"
                        />
                        <button
                          onClick={() => removeArrayItem('possibleCauses', index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <XMarkIcon className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => addArrayItem('possibleCauses')}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      + Add Cause
                    </button>
                  </div>

                  {/* Recommended Actions */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Recommended Actions</label>
                    {(createForm.recommendedActions || []).map((action, index) => (
                      <div key={index} className="flex items-center space-x-2 mb-2">
                        <input
                          type="text"
                          value={action}
                          onChange={(e) => handleArrayFieldChange('recommendedActions', index, e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Describe recommended action"
                        />
                        <button
                          onClick={() => removeArrayItem('recommendedActions', index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <XMarkIcon className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => addArrayItem('recommendedActions')}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      + Add Action
                    </button>
                  </div>

                  {/* Required Skills */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Required Skills</label>
                    {(createForm.requiredSkills || []).map((skill, index) => (
                      <div key={index} className="flex items-center space-x-2 mb-2">
                        <input
                          type="text"
                          value={skill}
                          onChange={(e) => handleArrayFieldChange('requiredSkills', index, e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Required skill or certification"
                        />
                        <button
                          onClick={() => removeArrayItem('requiredSkills', index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <XMarkIcon className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => addArrayItem('requiredSkills')}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      + Add Skill
                    </button>
                  </div>

                  {/* Required Parts */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Required Parts</label>
                    {(createForm.requiredParts || []).map((part, index) => (
                      <div key={index} className="flex items-center space-x-2 mb-2">
                        <input
                          type="text"
                          value={part}
                          onChange={(e) => handleArrayFieldChange('requiredParts', index, e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Required part or component"
                        />
                        <button
                          onClick={() => removeArrayItem('requiredParts', index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <XMarkIcon className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => addArrayItem('requiredParts')}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      + Add Part
                    </button>
                  </div>

                  {/* Safety Precautions */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Safety Precautions</label>
                    {(createForm.safetyPrecautions || []).map((precaution, index) => (
                      <div key={index} className="flex items-center space-x-2 mb-2">
                        <input
                          type="text"
                          value={precaution}
                          onChange={(e) => handleArrayFieldChange('safetyPrecautions', index, e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Safety precaution or requirement"
                        />
                        <button
                          onClick={() => removeArrayItem('safetyPrecautions', index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <XMarkIcon className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                    <button
                      onClick={() => addArrayItem('safetyPrecautions')}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      + Add Precaution
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6 pt-4 border-t">
              <button
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                onClick={handleCreateFailureCode}
                disabled={isSubmitting}
                className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
              >
                {isSubmitting ? 'Creating...' : 'Create Failure Code'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FailuresCodePage;