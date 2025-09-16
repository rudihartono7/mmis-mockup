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
  WrenchScrewdriverIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  DocumentTextIcon,
  ChartBarIcon,
  CogIcon,
  PlayIcon,
  PauseIcon,
  StopIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

// Mock data based on PM_SCHEDULES and related tables
const mockPMSchedules = [
  {
    id: 'PM001',
    pmnum: 'PM-PUMP-001',
    description: 'Monthly Pump Maintenance',
    assetnum: 'PUMP-001',
    assetdescription: 'Main Water Pump',
    location: 'MAIN-PLANT',
    frequency: 'MONTHLY',
    frequencyunit: 'MONTHS',
    frequencyvalue: 1,
    status: 'ACTIVE',
    priority: 'HIGH',
    nextduedate: '2024-02-15',
    lastcompleteddate: '2024-01-15',
    estimatedduration: 4,
    assignedto: 'John Smith',
    worktype: 'PM',
    pmtype: 'PREVENTIVE',
    leadtime: 2,
    route: 'MAINT-ROUTE-1',
    jpnum: 'JP-PUMP-001',
    createddate: '2024-01-01',
    createdby: 'admin',
    tasks: [
      { id: 'T001', description: 'Check pump pressure', estimated: 30, status: 'PENDING' },
      { id: 'T002', description: 'Inspect seals and gaskets', estimated: 45, status: 'PENDING' },
      { id: 'T003', description: 'Lubricate bearings', estimated: 20, status: 'PENDING' },
      { id: 'T004', description: 'Check motor alignment', estimated: 60, status: 'PENDING' }
    ]
  },
  {
    id: 'PM002',
    pmnum: 'PM-CONV-001',
    description: 'Weekly Conveyor Inspection',
    assetnum: 'CONV-001',
    assetdescription: 'Conveyor Belt 1',
    location: 'PROD-LINE-1',
    frequency: 'WEEKLY',
    frequencyunit: 'WEEKS',
    frequencyvalue: 1,
    status: 'ACTIVE',
    priority: 'MEDIUM',
    nextduedate: '2024-02-12',
    lastcompleteddate: '2024-02-05',
    estimatedduration: 2,
    assignedto: 'Mike Johnson',
    worktype: 'PM',
    pmtype: 'PREVENTIVE',
    leadtime: 1,
    route: 'MAINT-ROUTE-2',
    jpnum: 'JP-CONV-001',
    createddate: '2024-01-01',
    createdby: 'admin',
    tasks: [
      { id: 'T005', description: 'Visual inspection of belt', estimated: 15, status: 'COMPLETED' },
      { id: 'T006', description: 'Check belt tension', estimated: 20, status: 'COMPLETED' },
      { id: 'T007', description: 'Inspect rollers', estimated: 30, status: 'IN_PROGRESS' },
      { id: 'T008', description: 'Clean debris', estimated: 15, status: 'PENDING' }
    ]
  },
  {
    id: 'PM003',
    pmnum: 'PM-HVAC-001',
    description: 'Quarterly HVAC Service',
    assetnum: 'HVAC-001',
    assetdescription: 'HVAC System',
    location: 'MAIN-PLANT',
    frequency: 'QUARTERLY',
    frequencyunit: 'MONTHS',
    frequencyvalue: 3,
    status: 'ACTIVE',
    priority: 'MEDIUM',
    nextduedate: '2024-03-01',
    lastcompleteddate: '2023-12-01',
    estimatedduration: 8,
    assignedto: 'Sarah Wilson',
    worktype: 'PM',
    pmtype: 'PREVENTIVE',
    leadtime: 5,
    route: 'MAINT-ROUTE-3',
    jpnum: 'JP-HVAC-001',
    createddate: '2024-01-01',
    createdby: 'admin',
    tasks: [
      { id: 'T009', description: 'Replace air filters', estimated: 60, status: 'PENDING' },
      { id: 'T010', description: 'Check refrigerant levels', estimated: 45, status: 'PENDING' },
      { id: 'T011', description: 'Inspect ductwork', estimated: 90, status: 'PENDING' },
      { id: 'T012', description: 'Test thermostat calibration', estimated: 30, status: 'PENDING' }
    ]
  },
  {
    id: 'PM004',
    pmnum: 'PM-ROBOT-001',
    description: 'Daily Robot Calibration',
    assetnum: 'ROBOT-001',
    assetdescription: 'Assembly Robot 1',
    location: 'PROD-LINE-1',
    frequency: 'DAILY',
    frequencyunit: 'DAYS',
    frequencyvalue: 1,
    status: 'ACTIVE',
    priority: 'HIGH',
    nextduedate: '2024-02-11',
    lastcompleteddate: '2024-02-10',
    estimatedduration: 1,
    assignedto: 'David Brown',
    worktype: 'PM',
    pmtype: 'PREDICTIVE',
    leadtime: 0,
    route: 'MAINT-ROUTE-4',
    jpnum: 'JP-ROBOT-001',
    createddate: '2024-01-01',
    createdby: 'admin',
    tasks: [
      { id: 'T013', description: 'Run calibration sequence', estimated: 30, status: 'COMPLETED' },
      { id: 'T014', description: 'Check sensor readings', estimated: 15, status: 'COMPLETED' },
      { id: 'T015', description: 'Verify positioning accuracy', estimated: 15, status: 'COMPLETED' }
    ]
  },
  {
    id: 'PM005',
    pmnum: 'PM-COMP-001',
    description: 'Semi-Annual Compressor Overhaul',
    assetnum: 'COMP-001',
    assetdescription: 'Air Compressor',
    location: 'MAIN-PLANT',
    frequency: 'SEMI_ANNUAL',
    frequencyunit: 'MONTHS',
    frequencyvalue: 6,
    status: 'INACTIVE',
    priority: 'HIGH',
    nextduedate: '2024-06-01',
    lastcompleteddate: '2023-12-01',
    estimatedduration: 16,
    assignedto: 'Robert Davis',
    worktype: 'PM',
    pmtype: 'PREVENTIVE',
    leadtime: 10,
    route: 'MAINT-ROUTE-5',
    jpnum: 'JP-COMP-001',
    createddate: '2024-01-01',
    createdby: 'admin',
    tasks: [
      { id: 'T016', description: 'Disassemble compressor head', estimated: 120, status: 'PENDING' },
      { id: 'T017', description: 'Replace valves and gaskets', estimated: 180, status: 'PENDING' },
      { id: 'T018', description: 'Check cylinder wear', estimated: 60, status: 'PENDING' },
      { id: 'T019', description: 'Reassemble and test', estimated: 120, status: 'PENDING' }
    ]
  },
  {
    id: 'PM006',
    pmnum: 'PM-TOOL-001',
    description: 'Weekly Tool Inspection',
    assetnum: 'TOOL-001',
    assetdescription: 'Pneumatic Tool',
    location: 'STATION-A1',
    frequency: 'WEEKLY',
    frequencyunit: 'WEEKS',
    frequencyvalue: 1,
    status: 'OVERDUE',
    priority: 'MEDIUM',
    nextduedate: '2024-02-05',
    lastcompleteddate: '2024-01-29',
    estimatedduration: 1,
    assignedto: 'Lisa Anderson',
    worktype: 'PM',
    pmtype: 'PREVENTIVE',
    leadtime: 1,
    route: 'MAINT-ROUTE-6',
    jpnum: 'JP-TOOL-001',
    createddate: '2024-01-01',
    createdby: 'admin',
    tasks: [
      { id: 'T020', description: 'Check air pressure', estimated: 10, status: 'PENDING' },
      { id: 'T021', description: 'Inspect tool bits', estimated: 15, status: 'PENDING' },
      { id: 'T022', description: 'Lubricate moving parts', estimated: 10, status: 'PENDING' }
    ]
  }
];

const frequencies = ['All', 'DAILY', 'WEEKLY', 'MONTHLY', 'QUARTERLY', 'SEMI_ANNUAL', 'ANNUAL'];
const statuses = ['All', 'ACTIVE', 'INACTIVE', 'OVERDUE', 'COMPLETED'];
const priorities = ['All', 'LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];
const pmTypes = ['All', 'PREVENTIVE', 'PREDICTIVE', 'CONDITION_BASED'];

// PM Templates for bulk generation
const pmTemplates = [
  {
    id: 'TEMPLATE_001',
    name: 'Standard Pump Maintenance',
    description: 'Standard maintenance template for centrifugal pumps',
    frequency: 'MONTHLY',
    frequencyValue: 1,
    frequencyUnit: 'MONTHS',
    estimatedDuration: 4,
    priority: 'HIGH',
    workType: 'PM',
    pmType: 'PREVENTIVE',
    jobPlanId: 'JP-PUMP-001',
    tasks: [
      { description: 'Check pump pressure', estimatedHours: 0.5 },
      { description: 'Inspect seals and gaskets', estimatedHours: 0.75 },
      { description: 'Lubricate bearings', estimatedHours: 0.33 },
      { description: 'Check motor alignment', estimatedHours: 1 }
    ]
  },
  {
    id: 'TEMPLATE_002',
    name: 'Conveyor Belt Inspection',
    description: 'Weekly inspection template for conveyor systems',
    frequency: 'WEEKLY',
    frequencyValue: 1,
    frequencyUnit: 'WEEKS',
    estimatedDuration: 2,
    priority: 'MEDIUM',
    workType: 'PM',
    pmType: 'PREVENTIVE',
    jobPlanId: 'JP-CONV-001',
    tasks: [
      { description: 'Visual inspection of belt', estimatedHours: 0.25 },
      { description: 'Check belt tension', estimatedHours: 0.33 },
      { description: 'Inspect rollers', estimatedHours: 0.5 },
      { description: 'Clean debris', estimatedHours: 0.25 }
    ]
  },
  {
    id: 'TEMPLATE_003',
    name: 'HVAC System Service',
    description: 'Quarterly service template for HVAC systems',
    frequency: 'QUARTERLY',
    frequencyValue: 3,
    frequencyUnit: 'MONTHS',
    estimatedDuration: 8,
    priority: 'MEDIUM',
    workType: 'PM',
    pmType: 'PREVENTIVE',
    jobPlanId: 'JP-HVAC-001',
    tasks: [
      { description: 'Replace air filters', estimatedHours: 1 },
      { description: 'Check refrigerant levels', estimatedHours: 0.75 },
      { description: 'Inspect ductwork', estimatedHours: 1.5 },
      { description: 'Test thermostat calibration', estimatedHours: 0.5 }
    ]
  }
];

// Frequency presets for quick setup
const frequencyPresets = [
  { name: 'Daily', value: 1, unit: 'DAYS', description: 'Every day' },
  { name: 'Weekly', value: 1, unit: 'WEEKS', description: 'Every week' },
  { name: 'Bi-Weekly', value: 2, unit: 'WEEKS', description: 'Every 2 weeks' },
  { name: 'Monthly', value: 1, unit: 'MONTHS', description: 'Every month' },
  { name: 'Quarterly', value: 3, unit: 'MONTHS', description: 'Every 3 months' },
  { name: 'Semi-Annual', value: 6, unit: 'MONTHS', description: 'Every 6 months' },
  { name: 'Annual', value: 1, unit: 'YEARS', description: 'Every year' }
];

// Mock assets data for bulk generation
const mockLocations = [
  { id: 'LOC_001', location: 'MAIN-PLANT', description: 'Main Plant Building' },
  { id: 'LOC_002', location: 'PROD-LINE-1', description: 'Production Line 1' },
  { id: 'LOC_003', location: 'PROD-LINE-2', description: 'Production Line 2' },
  { id: 'LOC_004', location: 'STATION-A1', description: 'Work Station A1' }
];

const mockAssets = [
  { id: 'ASSET_001', assetnum: 'PUMP-001', description: 'Main Water Pump', location: 'MAIN-PLANT', locationId: 'LOC_001', status: 'ACTIVE' },
  { id: 'ASSET_002', assetnum: 'CONV-001', description: 'Conveyor Belt 1', location: 'PROD-LINE-1', locationId: 'LOC_002', status: 'ACTIVE' },
  { id: 'ASSET_003', assetnum: 'HVAC-001', description: 'HVAC System', location: 'MAIN-PLANT', locationId: 'LOC_001', status: 'ACTIVE' },
  { id: 'ASSET_004', assetnum: 'ROBOT-001', description: 'Assembly Robot 1', location: 'PROD-LINE-1', locationId: 'LOC_002', status: 'ACTIVE' },
  { id: 'ASSET_005', assetnum: 'COMP-001', description: 'Air Compressor', location: 'MAIN-PLANT', locationId: 'LOC_001', status: 'ACTIVE' },
  { id: 'ASSET_006', assetnum: 'TOOL-001', description: 'Pneumatic Tool', location: 'STATION-A1', locationId: 'LOC_004', status: 'ACTIVE' },
  { id: 'ASSET_007', assetnum: 'PUMP-002', description: 'Backup Water Pump', location: 'MAIN-PLANT', locationId: 'LOC_001', status: 'ACTIVE' },
  { id: 'ASSET_008', assetnum: 'CONV-002', description: 'Conveyor Belt 2', location: 'PROD-LINE-2', locationId: 'LOC_003', status: 'ACTIVE' },
  { id: 'ASSET_009', assetnum: 'MOTOR-001', description: 'Drive Motor 1', location: 'PROD-LINE-1', locationId: 'LOC_002', status: 'ACTIVE' },
  { id: 'ASSET_010', assetnum: 'VALVE-001', description: 'Control Valve', location: 'MAIN-PLANT', locationId: 'LOC_001', status: 'ACTIVE' }
];

export default function PreventiveMaintenancePage() {
  const [activeTab, setActiveTab] = useState('schedules');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFrequency, setSelectedFrequency] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedPriority, setSelectedPriority] = useState('All');
  const [selectedPMType, setSelectedPMType] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedPM, setSelectedPM] = useState<any>(null);
  const [showPMModal, setShowPMModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Create PM Schedule state
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showBulkGenerate, setShowBulkGenerate] = useState(false);
  const [showFrequencyManager, setShowFrequencyManager] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [createForm, setCreateForm] = useState({
    pmnum: '',
    description: '',
    longDescription: '',
    assetId: '',
    locationId: '',
    jobPlanId: '',
    status: 'ACTIVE',
    priority: 'MEDIUM',
    frequencyType: 'TIME',
    timeFrequency: 1,
    timeUnit: 'MONTHS',
    meterFrequency: 0,
    meterId: '',
    conditionThreshold: '',
    leadTimeDays: 0,
    generateWoAutomatically: true,
    route: '',
    workType: 'PM',
    pmType: 'PREVENTIVE',
    estimatedDuration: 0,
    assignedTo: '',
    supervisorId: '',
    crewId: '',
    safetyRequirements: '',
    permitRequired: false,
    confinedSpace: false,
    lockoutTagout: false,
    tasks: [] as Array<{
      id: string;
      description: string;
      estimatedHours: number;
      craftId: string;
      sequenceNum: number;
      requiredCertifications: string[];
    }>
  });

  // Form handling functions
  const handleFormChange = (field: string, value: any) => {
    setCreateForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTaskChange = (index: number, field: string, value: any) => {
    const updatedTasks = [...createForm.tasks];
    updatedTasks[index] = { ...updatedTasks[index], [field]: value };
    setCreateForm(prev => ({ ...prev, tasks: updatedTasks }));
  };

  const addTask = () => {
    const newTask = {
      id: `T${Date.now()}`,
      description: '',
      estimatedHours: 0,
      craftId: '',
      sequenceNum: createForm.tasks.length + 1,
      requiredCertifications: [] as string[]
    };
    setCreateForm(prev => ({
      ...prev,
      tasks: [...prev.tasks, newTask]
    }));
  };

  const removeTask = (index: number) => {
    const updatedTasks = createForm.tasks.filter((_, i) => i !== index);
    setCreateForm(prev => ({ ...prev, tasks: updatedTasks }));
  };

  const generatePMId = () => {
    const prefix = 'PM';
    const timestamp = Date.now().toString().slice(-6);
    return `${prefix}-${timestamp}`;
  };

  const calculateNextDueDate = () => {
    const today = new Date();
    let nextDue = new Date(today);
    
    if (createForm.frequencyType === 'TIME') {
      switch (createForm.timeUnit) {
        case 'DAYS':
          nextDue.setDate(today.getDate() + createForm.timeFrequency);
          break;
        case 'WEEKS':
          nextDue.setDate(today.getDate() + (createForm.timeFrequency * 7));
          break;
        case 'MONTHS':
          nextDue.setMonth(today.getMonth() + createForm.timeFrequency);
          break;
        case 'YEARS':
          nextDue.setFullYear(today.getFullYear() + createForm.timeFrequency);
          break;
      }
    }
    
    return nextDue.toISOString().split('T')[0];
  };

  const handleCreatePMSchedule = async () => {
    try {
      setIsSubmitting(true);
      
      // Validation
      if (!createForm.pmnum.trim()) {
        alert('PM Number is required');
        return;
      }
      if (!createForm.description.trim()) {
        alert('Description is required');
        return;
      }
      if (!createForm.assetId && !createForm.locationId) {
        alert('Either Asset or Location must be selected');
        return;
      }
      
      // Check for duplicate PM number
      const existingPM = mockPMSchedules.find(pm => pm.pmnum === createForm.pmnum);
      if (existingPM) {
        alert('PM Number already exists');
        return;
      }
      
      const nextDueDate = calculateNextDueDate();
      
      const newPMSchedule = {
        id: generatePMId(),
        pmnum: createForm.pmnum,
        description: createForm.description,
        longDescription: createForm.longDescription,
        assetnum: createForm.assetId || 'N/A',
        assetdescription: 'Asset Description', // Would be fetched from asset
        location: createForm.locationId || 'N/A',
        frequency: createForm.frequencyType === 'TIME' ? createForm.timeUnit.replace('S', 'LY') : 'CONDITION_BASED',
        frequencyunit: createForm.timeUnit,
        frequencyvalue: createForm.timeFrequency,
        status: createForm.status,
        priority: createForm.priority,
        nextduedate: nextDueDate,
        lastcompleteddate: '',
        estimatedduration: createForm.estimatedDuration,
        assignedto: createForm.assignedTo,
        worktype: createForm.workType,
        pmtype: createForm.pmType,
        leadtime: createForm.leadTimeDays,
        route: createForm.route,
        jpnum: createForm.jobPlanId,
        createddate: new Date().toISOString().split('T')[0],
        createdby: 'current_user',
        tasks: createForm.tasks.map(task => ({
          id: task.id,
          description: task.description,
          estimated: task.estimatedHours * 60, // Convert to minutes
          status: 'PENDING'
        }))
      };
      
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Add to mock data (in real app, this would be handled by state management)
      mockPMSchedules.unshift(newPMSchedule);
      
      // Reset form and close modal
      setCreateForm({
        pmnum: '',
        description: '',
        longDescription: '',
        assetId: '',
        locationId: '',
        jobPlanId: '',
        status: 'ACTIVE',
        priority: 'MEDIUM',
        frequencyType: 'TIME',
        timeFrequency: 1,
        timeUnit: 'MONTHS',
        meterFrequency: 0,
        meterId: '',
        conditionThreshold: '',
        leadTimeDays: 0,
        generateWoAutomatically: true,
        route: '',
        workType: 'PM',
        pmType: 'PREVENTIVE',
        estimatedDuration: 0,
        assignedTo: '',
        supervisorId: '',
        crewId: '',
        safetyRequirements: '',
        permitRequired: false,
        confinedSpace: false,
        lockoutTagout: false,
        tasks: [] as Array<{
          id: string;
          description: string;
          estimatedHours: number;
          craftId: string;
          sequenceNum: number;
          requiredCertifications: string[];
        }>
      });
      setShowCreateForm(false);
      
      // Show success message
      alert('PM Schedule created successfully!');
    } catch (error) {
      console.error('Error creating PM schedule:', error);
      alert('Error creating PM schedule. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Bulk generation functions
  const handleBulkGenerate = async (selectedAssets: string[], template: any, startDate: string, endDate: string) => {
    setIsSubmitting(true);
    
    try {
      const newSchedules = selectedAssets.map(assetId => {
        const asset = mockAssets.find(a => a.id === assetId);
        const location = mockLocations.find(l => l.id === asset?.locationId);
        
        return {
          id: generatePMId(),
          pmnum: `PM-${template.id}-${asset?.assetnum}`,
          description: `${template.name} - ${asset?.description}`,
          longDescription: template.description,
          assetnum: asset?.assetnum || '',
          assetdescription: asset?.description || '',
          location: location?.location || '',
          frequency: `${template.frequencyValue} ${template.frequencyUnit}`,
          frequencyunit: template.frequencyUnit,
          frequencyvalue: template.frequencyValue,
          status: 'ACTIVE',
          priority: template.priority,
          worktype: template.workType,
          pmtype: template.pmType,
          estimatedduration: template.estimatedDuration,
          nextduedate: startDate,
          lastcompleteddate: '',
          assignedto: 'Auto-Generated',
          leadtime: 7,
          route: 'AUTO-ROUTE',
          jpnum: template.jobPlanId,
          createddate: new Date().toISOString().split('T')[0],
          createdby: 'current_user',
          tasks: template.tasks.map((task: any) => ({
            id: `TASK-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
            description: task.description,
            estimated: task.estimatedHours * 60,
            status: 'PENDING'
          }))
        };
      });
      
      mockPMSchedules.unshift(...newSchedules);
      setShowBulkGenerate(false);
      alert(`Successfully generated ${newSchedules.length} PM schedules!`);
    } catch (error) {
      console.error('Error generating bulk PM schedules:', error);
      alert('Error generating PM schedules. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Frequency management functions
  const applyFrequencyPreset = (preset: any) => {
    setCreateForm(prev => ({
      ...prev,
      frequencyType: 'TIME',
      timeFrequency: preset.value,
      timeUnit: preset.unit
    }));
  };

  // Filter PM schedules
  const filteredPMs = mockPMSchedules.filter(pm => {
    const matchesSearch = pm.pmnum.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pm.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         pm.assetnum.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFrequency = selectedFrequency === 'All' || pm.frequency === selectedFrequency;
    const matchesStatus = selectedStatus === 'All' || pm.status === selectedStatus;
    const matchesPriority = selectedPriority === 'All' || pm.priority === selectedPriority;
    const matchesPMType = selectedPMType === 'All' || pm.pmtype === selectedPMType;
    
    return matchesSearch && matchesFrequency && matchesStatus && matchesPriority && matchesPMType;
  });

  // Pagination
  const totalPages = Math.ceil(filteredPMs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedPMs = filteredPMs.slice(startIndex, startIndex + itemsPerPage);

  const handleViewPM = (pm: any) => {
    setSelectedPM(pm);
    setShowPMModal(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-800';
      case 'INACTIVE': return 'bg-gray-100 text-gray-800';
      case 'OVERDUE': return 'bg-red-100 text-red-800';
      case 'COMPLETED': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'CRITICAL': return 'bg-red-100 text-red-800';
      case 'HIGH': return 'bg-orange-100 text-orange-800';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800';
      case 'LOW': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTaskStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'bg-green-100 text-green-800';
      case 'IN_PROGRESS': return 'bg-blue-100 text-blue-800';
      case 'PENDING': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDaysUntilDue = (dueDate: string) => {
    const today = new Date();
    const due = new Date(dueDate);
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // Calculate statistics
  const totalPMs = mockPMSchedules.length;
  const activePMs = mockPMSchedules.filter(pm => pm.status === 'ACTIVE').length;
  const overduePMs = mockPMSchedules.filter(pm => pm.status === 'OVERDUE').length;
  const dueSoonPMs = mockPMSchedules.filter(pm => {
    const daysUntilDue = getDaysUntilDue(pm.nextduedate);
    return daysUntilDue <= 7 && daysUntilDue >= 0 && pm.status === 'ACTIVE';
  }).length;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Preventive Maintenance</h1>
            <p className="text-gray-600">Manage PM schedules, tasks, and maintenance reports</p>
          </div>
          <div className="flex space-x-3">
            <button 
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
            >
              <PlusIcon className="h-5 w-5" />
              <span>New PM Schedule</span>
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2">
              <DocumentTextIcon className="h-5 w-5" />
              <span>Generate Report</span>
            </button>
            <button 
              onClick={() => setShowBulkGenerate(true)}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center space-x-2"
            >
              <ArrowPathIcon className="h-5 w-5" />
              <span>Bulk Generate</span>
            </button>
            <button 
              onClick={() => setShowFrequencyManager(true)}
              className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 flex items-center space-x-2"
            >
              <CogIcon className="h-5 w-5" />
              <span>Frequency Manager</span>
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CalendarIcon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Total PM Schedules</p>
                <p className="text-2xl font-semibold text-gray-900">{totalPMs}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CheckCircleIcon className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Active Schedules</p>
                <p className="text-2xl font-semibold text-gray-900">{activePMs}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ExclamationTriangleIcon className="h-8 w-8 text-red-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Overdue</p>
                <p className="text-2xl font-semibold text-gray-900">{overduePMs}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ClockIcon className="h-8 w-8 text-orange-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Due Soon (7 days)</p>
                <p className="text-2xl font-semibold text-gray-900">{dueSoonPMs}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('schedules')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'schedules'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              PM Schedules
            </button>
            <button
              onClick={() => setActiveTab('calendar')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'calendar'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Maintenance Calendar
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'reports'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              PM Reports
            </button>
          </nav>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search PM schedules..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center space-x-2"
          >
            <FunnelIcon className="h-5 w-5" />
            <span>Filters</span>
          </button>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="bg-gray-50 p-4 rounded-lg mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Frequency</label>
                <select
                  value={selectedFrequency}
                  onChange={(e) => setSelectedFrequency(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {frequencies.map(freq => (
                    <option key={freq} value={freq}>{freq}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                <select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {statuses.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                <select
                  value={selectedPriority}
                  onChange={(e) => setSelectedPriority(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {priorities.map(priority => (
                    <option key={priority} value={priority}>{priority}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">PM Type</label>
                <select
                  value={selectedPMType}
                  onChange={(e) => setSelectedPMType(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {pmTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Content based on active tab */}
      {activeTab === 'schedules' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">PM Schedule</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Asset</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Frequency</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Next Due</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned To</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedPMs.map((pm) => {
                  const daysUntilDue = getDaysUntilDue(pm.nextduedate);
                  return (
                    <tr key={pm.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center">
                            <WrenchScrewdriverIcon className="h-4 w-4 text-blue-600" />
                          </div>
                          <div className="ml-3">
                            <div className="text-sm font-medium text-gray-900">{pm.pmnum}</div>
                            <div className="text-sm text-gray-500 max-w-xs truncate">{pm.description}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{pm.assetnum}</div>
                        <div className="text-sm text-gray-500">{pm.location}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                          {pm.frequency}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(pm.priority)}`}>
                          {pm.priority}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(pm.status)}`}>
                          {pm.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{pm.nextduedate}</div>
                        <div className={`text-xs ${
                          daysUntilDue < 0 ? 'text-red-600' : 
                          daysUntilDue <= 7 ? 'text-orange-600' : 'text-gray-500'
                        }`}>
                          {daysUntilDue < 0 ? `${Math.abs(daysUntilDue)} days overdue` :
                           daysUntilDue === 0 ? 'Due today' :
                           `${daysUntilDue} days remaining`}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {pm.assignedto}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleViewPM(pm)}
                            className="text-blue-600 hover:text-blue-900"
                            title="View Details"
                          >
                            <EyeIcon className="h-4 w-4" />
                          </button>
                          <button className="text-green-600 hover:text-green-900" title="Start PM">
                            <PlayIcon className="h-4 w-4" />
                          </button>
                          <button className="text-yellow-600 hover:text-yellow-900" title="Edit">
                            <PencilIcon className="h-4 w-4" />
                          </button>
                          <button className="text-red-600 hover:text-red-900" title="Delete">
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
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
                  <span className="font-medium">{Math.min(startIndex + itemsPerPage, filteredPMs.length)}</span> of{' '}
                  <span className="font-medium">{filteredPMs.length}</span> results
                </p>
              </div>
              <div>
                <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                  >
                    Previous
                  </button>
                  {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((page) => (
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
        </div>
      )}

      {activeTab === 'calendar' && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Maintenance Calendar</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upcoming PMs */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Upcoming This Week</h4>
              <div className="space-y-3">
                {mockPMSchedules
                  .filter(pm => {
                    const daysUntilDue = getDaysUntilDue(pm.nextduedate);
                    return daysUntilDue >= 0 && daysUntilDue <= 7;
                  })
                  .map((pm) => (
                    <div key={pm.id} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{pm.pmnum}</div>
                        <div className="text-xs text-gray-500">{pm.assetnum} - {pm.location}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-900">{pm.nextduedate}</div>
                        <div className="text-xs text-blue-600">{getDaysUntilDue(pm.nextduedate)} days</div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Overdue PMs */}
            <div>
              <h4 className="font-medium text-gray-900 mb-3">Overdue Items</h4>
              <div className="space-y-3">
                {mockPMSchedules
                  .filter(pm => pm.status === 'OVERDUE')
                  .map((pm) => (
                    <div key={pm.id} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{pm.pmnum}</div>
                        <div className="text-xs text-gray-500">{pm.assetnum} - {pm.location}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-gray-900">{pm.nextduedate}</div>
                        <div className="text-xs text-red-600">{Math.abs(getDaysUntilDue(pm.nextduedate))} days overdue</div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* PM Compliance */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">PM Compliance</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">On Time Completion</span>
                <span className="text-sm font-medium text-green-600">85%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Overdue Items</span>
                <span className="text-sm font-medium text-red-600">{overduePMs}</span>
              </div>
            </div>
          </div>

          {/* Frequency Distribution */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Frequency Distribution</h3>
            <div className="space-y-3">
              {['DAILY', 'WEEKLY', 'MONTHLY', 'QUARTERLY'].map((freq) => {
                const count = mockPMSchedules.filter(pm => pm.frequency === freq).length;
                return (
                  <div key={freq} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{freq}</span>
                    <span className="text-sm font-medium text-blue-600">{count} schedules</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Asset PM Coverage */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Asset PM Coverage</h3>
            <div className="space-y-3">
              {mockPMSchedules
                .reduce((acc: any[], pm) => {
                  const existing = acc.find(item => item.asset === pm.assetnum);
                  if (existing) {
                    existing.count++;
                  } else {
                    acc.push({ asset: pm.assetnum, count: 1, location: pm.location });
                  }
                  return acc;
                }, [])
                .sort((a, b) => b.count - a.count)
                .slice(0, 5)
                .map((item, index) => (
                  <div key={item.asset} className="flex items-center justify-between">
                    <div>
                      <span className="text-sm font-medium text-gray-900">{item.asset}</span>
                      <div className="text-xs text-gray-500">{item.location}</div>
                    </div>
                    <span className="text-sm font-medium text-purple-600">{item.count} PMs</span>
                  </div>
                ))}
            </div>
          </div>

          {/* PM Type Distribution */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">PM Type Distribution</h3>
            <div className="space-y-3">
              {['PREVENTIVE', 'PREDICTIVE', 'CONDITION_BASED'].map((type) => {
                const count = mockPMSchedules.filter(pm => pm.pmtype === type).length;
                return (
                  <div key={type} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{type}</span>
                    <span className="text-sm font-medium text-orange-600">{count} schedules</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* PM Details Modal */}
      {showPMModal && selectedPM && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">PM Schedule Details</h3>
              <button
                onClick={() => setShowPMModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <span className="sr-only">Close</span>
                ✕
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 border-b pb-2">Basic Information</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">PM Number:</span>
                    <p className="text-gray-900">{selectedPM.pmnum}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Description:</span>
                    <p className="text-gray-900">{selectedPM.description}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Asset:</span>
                    <p className="text-gray-900">{selectedPM.assetnum} - {selectedPM.assetdescription}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Location:</span>
                    <p className="text-gray-900">{selectedPM.location}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Status:</span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedPM.status)}`}>
                      {selectedPM.status}
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Priority:</span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(selectedPM.priority)}`}>
                      {selectedPM.priority}
                    </span>
                  </div>
                </div>
              </div>

              {/* Schedule Information */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 border-b pb-2">Schedule Information</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Frequency:</span>
                    <p className="text-gray-900">{selectedPM.frequency} ({selectedPM.frequencyvalue} {selectedPM.frequencyunit})</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">PM Type:</span>
                    <p className="text-gray-900">{selectedPM.pmtype}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Next Due Date:</span>
                    <p className="text-gray-900">{selectedPM.nextduedate}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Last Completed:</span>
                    <p className="text-gray-900">{selectedPM.lastcompleteddate}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Estimated Duration:</span>
                    <p className="text-gray-900">{selectedPM.estimatedduration} hours</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Assigned To:</span>
                    <p className="text-gray-900">{selectedPM.assignedto}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Lead Time:</span>
                    <p className="text-gray-900">{selectedPM.leadtime} days</p>
                  </div>
                </div>
              </div>

              {/* Tasks */}
              <div className="col-span-2 space-y-4">
                <h4 className="font-semibold text-gray-900 border-b pb-2">Maintenance Tasks</h4>
                <div className="space-y-2">
                  {selectedPM.tasks.map((task: any) => (
                    <div key={task.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900">{task.description}</div>
                        <div className="text-xs text-gray-500">Estimated: {task.estimated} minutes</div>
                      </div>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTaskStatusColor(task.status)}`}>
                        {task.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setShowPMModal(false)}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
              >
                Close
              </button>
              <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700">
                Start PM
              </button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Edit Schedule
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create PM Schedule Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">Create New PM Schedule</h2>
              <button
                onClick={() => setShowCreateForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <form className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">PM Number *</label>
                  <input
                    type="text"
                    value={createForm.pmnum}
                    onChange={(e) => handleFormChange('pmnum', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="PM-XXX-001"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                  <select
                    value={createForm.status}
                    onChange={(e) => handleFormChange('status', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="ACTIVE">Active</option>
                    <option value="INACTIVE">Inactive</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                <input
                  type="text"
                  value={createForm.description}
                  onChange={(e) => handleFormChange('description', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Brief description of the PM schedule"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Long Description</label>
                <textarea
                  value={createForm.longDescription}
                  onChange={(e) => handleFormChange('longDescription', e.target.value)}
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Detailed description of the maintenance procedure"
                />
              </div>

              {/* Asset/Location Selection */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Asset ID</label>
                  <input
                    type="text"
                    value={createForm.assetId}
                    onChange={(e) => handleFormChange('assetId', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="ASSET-001"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Location ID</label>
                  <input
                    type="text"
                    value={createForm.locationId}
                    onChange={(e) => handleFormChange('locationId', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="LOC-001"
                  />
                </div>
              </div>

              {/* Frequency Configuration */}
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Frequency Configuration</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Frequency Type</label>
                    <select
                      value={createForm.frequencyType}
                      onChange={(e) => handleFormChange('frequencyType', e.target.value)}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="TIME">Time Based</option>
                      <option value="METER">Meter Based</option>
                      <option value="CONDITION">Condition Based</option>
                    </select>
                  </div>
                  
                  {createForm.frequencyType === 'TIME' && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Frequency</label>
                        <input
                          type="number"
                          value={createForm.timeFrequency}
                          onChange={(e) => handleFormChange('timeFrequency', parseInt(e.target.value) || 0)}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          min="1"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Time Unit</label>
                        <select
                          value={createForm.timeUnit}
                          onChange={(e) => handleFormChange('timeUnit', e.target.value)}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="DAYS">Days</option>
                          <option value="WEEKS">Weeks</option>
                          <option value="MONTHS">Months</option>
                          <option value="YEARS">Years</option>
                        </select>
                      </div>
                    </>
                  )}
                  
                  {createForm.frequencyType === 'METER' && (
                    <>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Meter Frequency</label>
                        <input
                          type="number"
                          value={createForm.meterFrequency}
                          onChange={(e) => handleFormChange('meterFrequency', parseInt(e.target.value) || 0)}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          min="1"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Meter ID</label>
                        <input
                          type="text"
                          value={createForm.meterId}
                          onChange={(e) => handleFormChange('meterId', e.target.value)}
                          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="METER-001"
                        />
                      </div>
                    </>
                  )}
                  
                  {createForm.frequencyType === 'CONDITION' && (
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 mb-1">Condition Threshold</label>
                      <input
                        type="text"
                        value={createForm.conditionThreshold}
                        onChange={(e) => handleFormChange('conditionThreshold', e.target.value)}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Temperature > 80°C or Vibration > 5mm/s"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Work Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                  <select
                    value={createForm.priority}
                    onChange={(e) => handleFormChange('priority', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="LOW">Low</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="HIGH">High</option>
                    <option value="CRITICAL">Critical</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Work Type</label>
                  <select
                    value={createForm.workType}
                    onChange={(e) => handleFormChange('workType', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="PM">Preventive Maintenance</option>
                    <option value="CM">Corrective Maintenance</option>
                    <option value="PdM">Predictive Maintenance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">PM Type</label>
                  <select
                    value={createForm.pmType}
                    onChange={(e) => handleFormChange('pmType', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="PREVENTIVE">Preventive</option>
                    <option value="PREDICTIVE">Predictive</option>
                    <option value="CONDITION_BASED">Condition Based</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Duration (hours)</label>
                  <input
                    type="number"
                    value={createForm.estimatedDuration}
                    onChange={(e) => handleFormChange('estimatedDuration', parseInt(e.target.value) || 0)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    min="0"
                    step="0.5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Lead Time (days)</label>
                  <input
                    type="number"
                    value={createForm.leadTimeDays}
                    onChange={(e) => handleFormChange('leadTimeDays', parseInt(e.target.value) || 0)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    min="0"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Job Plan ID</label>
                  <input
                    type="text"
                    value={createForm.jobPlanId}
                    onChange={(e) => handleFormChange('jobPlanId', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="JP-001"
                  />
                </div>
              </div>

              {/* Assignment */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Assigned To</label>
                  <input
                    type="text"
                    value={createForm.assignedTo}
                    onChange={(e) => handleFormChange('assignedTo', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Technician name or ID"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Supervisor ID</label>
                  <input
                    type="text"
                    value={createForm.supervisorId}
                    onChange={(e) => handleFormChange('supervisorId', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="SUP-001"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Crew ID</label>
                  <input
                    type="text"
                    value={createForm.crewId}
                    onChange={(e) => handleFormChange('crewId', e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="CREW-001"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Route</label>
                <input
                  type="text"
                  value={createForm.route}
                  onChange={(e) => handleFormChange('route', e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="MAINT-ROUTE-1"
                />
              </div>

              {/* Safety Requirements */}
              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Safety Requirements</h3>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Safety Requirements</label>
                  <textarea
                    value={createForm.safetyRequirements}
                    onChange={(e) => handleFormChange('safetyRequirements', e.target.value)}
                    rows={2}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="PPE requirements, safety procedures, etc."
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="permitRequired"
                      checked={createForm.permitRequired}
                      onChange={(e) => handleFormChange('permitRequired', e.target.checked)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="permitRequired" className="ml-2 text-sm text-gray-700">Permit Required</label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="confinedSpace"
                      checked={createForm.confinedSpace}
                      onChange={(e) => handleFormChange('confinedSpace', e.target.checked)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="confinedSpace" className="ml-2 text-sm text-gray-700">Confined Space</label>
                  </div>
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="lockoutTagout"
                      checked={createForm.lockoutTagout}
                      onChange={(e) => handleFormChange('lockoutTagout', e.target.checked)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label htmlFor="lockoutTagout" className="ml-2 text-sm text-gray-700">Lockout/Tagout</label>
                  </div>
                </div>
              </div>

              {/* Tasks */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-medium text-gray-900">Tasks</h3>
                  <button
                    type="button"
                    onClick={addTask}
                    className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 text-sm flex items-center space-x-1"
                  >
                    <PlusIcon className="h-4 w-4" />
                    <span>Add Task</span>
                  </button>
                </div>
                
                {createForm.tasks.map((task, index) => (
                  <div key={task.id} className="border border-gray-100 rounded-lg p-3 mb-3 bg-gray-50">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-sm font-medium text-gray-700">Task {index + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeTask(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="md:col-span-2">
                        <label className="block text-xs font-medium text-gray-600 mb-1">Description</label>
                        <input
                          type="text"
                          value={task.description}
                          onChange={(e) => handleTaskChange(index, 'description', e.target.value)}
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Task description"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Estimated Hours</label>
                        <input
                          type="number"
                          value={task.estimatedHours}
                          onChange={(e) => handleTaskChange(index, 'estimatedHours', parseFloat(e.target.value) || 0)}
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                          min="0"
                          step="0.5"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Craft ID</label>
                        <input
                          type="text"
                          value={task.craftId}
                          onChange={(e) => handleTaskChange(index, 'craftId', e.target.value)}
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="CRAFT-001"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1">Required Certifications</label>
                        <input
                          type="text"
                          value={task.requiredCertifications.join(', ')}
                          onChange={(e) => handleTaskChange(index, 'requiredCertifications', e.target.value.split(',').map(cert => cert.trim()).filter(cert => cert))}
                          className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="CERT1, CERT2"
                        />
                      </div>
                    </div>
                  </div>
                ))}
                
                {createForm.tasks.length === 0 && (
                  <p className="text-gray-500 text-sm text-center py-4">No tasks added yet. Click "Add Task" to get started.</p>
                )}
              </div>

              {/* Auto Generation */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="generateWoAutomatically"
                  checked={createForm.generateWoAutomatically}
                  onChange={(e) => handleFormChange('generateWoAutomatically', e.target.checked)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="generateWoAutomatically" className="ml-2 text-sm text-gray-700">
                  Generate Work Orders Automatically
                </label>
              </div>
            </form>

            {/* Action Buttons */}
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setShowCreateForm(false)}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
                disabled={isSubmitting}
              >
                Cancel
              </button>
              <button
                onClick={handleCreatePMSchedule}
                disabled={isSubmitting}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <ArrowPathIcon className="h-4 w-4 animate-spin" />
                    <span>Creating...</span>
                  </>
                ) : (
                  <>
                    <CheckCircleIcon className="h-4 w-4" />
                    <span>Create PM Schedule</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bulk Generation Modal */}
      {showBulkGenerate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Bulk Generate PM Schedules</h2>
                <button
                  onClick={() => setShowBulkGenerate(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="sr-only">Close</span>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Template Selection */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Select Template</h3>
                  <div className="space-y-3">
                    {pmTemplates.map(template => (
                      <div key={template.id} className="border rounded-lg p-4 hover:bg-gray-50 cursor-pointer">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-medium text-gray-900">{template.name}</h4>
                            <p className="text-sm text-gray-600">{template.description}</p>
                            <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                              <span>Frequency: {template.frequency}</span>
                              <span>Duration: {template.estimatedDuration}h</span>
                              <span>Priority: {template.priority}</span>
                            </div>
                          </div>
                          <input
                            type="radio"
                            name="selectedTemplate"
                            value={template.id}
                            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Asset Selection */}
                <div>
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Select Assets</h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {mockAssets.map(asset => (
                      <div key={asset.id} className="flex items-center space-x-3 p-2 hover:bg-gray-50 rounded">
                        <input
                          type="checkbox"
                          id={`asset-${asset.id}`}
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                        />
                        <label htmlFor={`asset-${asset.id}`} className="flex-1 text-sm">
                          <div className="font-medium text-gray-900">{asset.assetnum}</div>
                          <div className="text-gray-600">{asset.description}</div>
                          <div className="text-xs text-gray-500">{asset.location}</div>
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Generation Settings */}
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
                  <input
                    type="date"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    defaultValue={new Date().toISOString().split('T')[0]}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
                  <input
                    type="date"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                    defaultValue={new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowBulkGenerate(false)}
                  className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center space-x-2"
                >
                  <ArrowPathIcon className="h-4 w-4" />
                  <span>Generate Schedules</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Frequency Manager Modal */}
      {showFrequencyManager && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Frequency Manager</h2>
                <button
                  onClick={() => setShowFrequencyManager(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <span className="sr-only">Close</span>
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-medium text-gray-900">Frequency Presets</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {frequencyPresets.map(preset => (
                    <div key={preset.name} className="border rounded-lg p-4 hover:bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="font-medium text-gray-900">{preset.name}</h4>
                          <p className="text-sm text-gray-600">{preset.description}</p>
                          <p className="text-xs text-gray-500 mt-1">{preset.value} {preset.unit}</p>
                        </div>
                        <button
                          onClick={() => applyFrequencyPreset(preset)}
                          className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700"
                        >
                          Apply
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Custom Frequency</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Value</label>
                      <input
                        type="number"
                        min="1"
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="1"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Unit</label>
                      <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-1 focus:ring-blue-500 focus:border-blue-500">
                        <option value="DAYS">Days</option>
                        <option value="WEEKS">Weeks</option>
                        <option value="MONTHS">Months</option>
                        <option value="YEARS">Years</option>
                      </select>
                    </div>
                  </div>
                  <button className="mt-3 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
                    Apply Custom Frequency
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setShowFrequencyManager(false)}
                  className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}