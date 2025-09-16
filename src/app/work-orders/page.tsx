'use client';

import React, { useState, useEffect } from 'react';
import { 
  MagnifyingGlassIcon as Search,
  FunnelIcon as Filter,
  PlusIcon as Plus,
  PencilIcon as Edit,
  EyeIcon as Eye,
  CalendarIcon as Calendar,
  ClockIcon as Clock,
  UserIcon as User,
  WrenchScrewdriverIcon as Wrench,
  ExclamationTriangleIcon as AlertTriangle,
  CheckCircleIcon as CheckCircle,
  XCircleIcon as XCircle,
  PlayIcon as Play,
  PauseIcon as Pause
} from '@heroicons/react/24/outline';

// Mock data based on WORK_ORDERS table schema
interface WorkOrder {
  wo_id: number;
  wo_num: string;
  description: string;
  long_description?: string;
  status: 'DRAFT' | 'APPROVED' | 'ASSIGNED' | 'INPROG' | 'COMP' | 'CLOSE' | 'CAN';
  priority: 1 | 2 | 3 | 4 | 5;
  wo_type: string;
  work_category: 'CORRECTIVE' | 'PREVENTIVE' | 'PREDICTIVE' | 'PROJECT';
  asset_num?: string;
  asset_description?: string;
  location: string;
  reported_date: string;
  reported_by: string;
  target_start_date?: string;
  target_end_date?: string;
  scheduled_start?: string;
  scheduled_end?: string;
  actual_start?: string;
  actual_end?: string;
  assigned_to?: string;
  supervisor?: string;
  estimated_labor_hours?: number;
  actual_labor_hours?: number;
  estimated_material_cost?: number;
  actual_material_cost?: number;
  problem_code?: string;
  created_date: string;
  created_by: string;
}

const mockWorkOrders: WorkOrder[] = [
  {
    wo_id: 1,
    wo_num: 'WO-2024-001',
    description: 'Replace pump impeller',
    long_description: 'Replace worn impeller on centrifugal pump PUMP-001 due to cavitation damage',
    status: 'INPROG',
    priority: 4,
    wo_type: 'Corrective Maintenance',
    work_category: 'CORRECTIVE',
    asset_num: 'PUMP-001',
    asset_description: 'Centrifugal Water Pump #1',
    location: 'Plant A - Pump House',
    reported_date: '2024-12-01',
    reported_by: 'John Smith',
    target_start_date: '2024-12-05',
    target_end_date: '2024-12-06',
    scheduled_start: '2024-12-05T08:00:00',
    scheduled_end: '2024-12-05T16:00:00',
    actual_start: '2024-12-05T08:30:00',
    assigned_to: 'Mike Johnson',
    supervisor: 'Sarah Wilson',
    estimated_labor_hours: 8,
    actual_labor_hours: 6.5,
    estimated_material_cost: 1500,
    actual_material_cost: 1350,
    problem_code: 'MECH-001',
    created_date: '2024-12-01',
    created_by: 'admin'
  },
  {
    wo_id: 2,
    wo_num: 'WO-2024-002',
    description: 'Monthly motor inspection',
    long_description: 'Routine monthly inspection of electric motor MOTOR-001 including vibration analysis',
    status: 'APPROVED',
    priority: 2,
    wo_type: 'Preventive Maintenance',
    work_category: 'PREVENTIVE',
    asset_num: 'MOTOR-001',
    asset_description: 'Electric Motor 50HP',
    location: 'Plant A - Production Line 1',
    reported_date: '2024-11-25',
    reported_by: 'System Generated',
    target_start_date: '2024-12-10',
    target_end_date: '2024-12-10',
    scheduled_start: '2024-12-10T09:00:00',
    scheduled_end: '2024-12-10T11:00:00',
    assigned_to: 'David Brown',
    supervisor: 'Sarah Wilson',
    estimated_labor_hours: 2,
    estimated_material_cost: 0,
    problem_code: 'PM-INSP',
    created_date: '2024-11-25',
    created_by: 'system'
  },
  {
    wo_id: 3,
    wo_num: 'WO-2024-003',
    description: 'Valve calibration',
    long_description: 'Calibrate control valve VALVE-001 to ensure proper operation within specifications',
    status: 'ASSIGNED',
    priority: 3,
    wo_type: 'Corrective Maintenance',
    work_category: 'CORRECTIVE',
    asset_num: 'VALVE-001',
    asset_description: 'Control Valve 6 inch',
    location: 'Plant A - Steam Distribution',
    reported_date: '2024-12-02',
    reported_by: 'Lisa Davis',
    target_start_date: '2024-12-08',
    target_end_date: '2024-12-08',
    scheduled_start: '2024-12-08T14:00:00',
    scheduled_end: '2024-12-08T17:00:00',
    assigned_to: 'Tom Wilson',
    supervisor: 'Sarah Wilson',
    estimated_labor_hours: 3,
    estimated_material_cost: 200,
    problem_code: 'INST-002',
    created_date: '2024-12-02',
    created_by: 'admin'
  },
  {
    wo_id: 4,
    wo_num: 'WO-2024-004',
    description: 'Compressor overhaul',
    long_description: 'Complete overhaul of air compressor COMP-001 including seal replacement and alignment check',
    status: 'COMP',
    priority: 5,
    wo_type: 'Preventive Maintenance',
    work_category: 'PREVENTIVE',
    asset_num: 'COMP-001',
    asset_description: 'Air Compressor 100CFM',
    location: 'Plant A - Utility Room',
    reported_date: '2024-11-20',
    reported_by: 'System Generated',
    target_start_date: '2024-11-28',
    target_end_date: '2024-11-29',
    scheduled_start: '2024-11-28T08:00:00',
    scheduled_end: '2024-11-29T17:00:00',
    actual_start: '2024-11-28T08:00:00',
    actual_end: '2024-11-29T15:30:00',
    assigned_to: 'Mike Johnson',
    supervisor: 'Sarah Wilson',
    estimated_labor_hours: 16,
    actual_labor_hours: 15.5,
    estimated_material_cost: 3000,
    actual_material_cost: 2850,
    problem_code: 'PM-OVER',
    created_date: '2024-11-20',
    created_by: 'system'
  },
  {
    wo_id: 5,
    wo_num: 'WO-2024-005',
    description: 'Tank cleaning',
    long_description: 'Clean and inspect storage tank TANK-001 for chemical residue and corrosion',
    status: 'DRAFT',
    priority: 1,
    wo_type: 'Corrective Maintenance',
    work_category: 'CORRECTIVE',
    asset_num: 'TANK-001',
    asset_description: 'Storage Tank 5000L',
    location: 'Plant A - Chemical Storage',
    reported_date: '2024-12-03',
    reported_by: 'Robert Chen',
    target_start_date: '2024-12-15',
    target_end_date: '2024-12-16',
    assigned_to: 'David Brown',
    supervisor: 'Sarah Wilson',
    estimated_labor_hours: 12,
    estimated_material_cost: 500,
    problem_code: 'CLEAN-001',
    created_date: '2024-12-03',
    created_by: 'admin'
  }
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'DRAFT':
      return <Edit className="w-4 h-4 text-gray-500" />;
    case 'APPROVED':
      return <CheckCircle className="w-4 h-4 text-blue-500" />;
    case 'ASSIGNED':
      return <User className="w-4 h-4 text-purple-500" />;
    case 'INPROG':
      return <Play className="w-4 h-4 text-yellow-500" />;
    case 'COMP':
      return <CheckCircle className="w-4 h-4 text-green-500" />;
    case 'CLOSE':
      return <XCircle className="w-4 h-4 text-gray-600" />;
    case 'CAN':
      return <XCircle className="w-4 h-4 text-red-500" />;
    default:
      return <Clock className="w-4 h-4 text-gray-500" />;
  }
};

const getStatusBadge = (status: string) => {
  const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
  switch (status) {
    case 'DRAFT':
      return `${baseClasses} bg-gray-100 text-gray-800`;
    case 'APPROVED':
      return `${baseClasses} bg-blue-100 text-blue-800`;
    case 'ASSIGNED':
      return `${baseClasses} bg-purple-100 text-purple-800`;
    case 'INPROG':
      return `${baseClasses} bg-yellow-100 text-yellow-800`;
    case 'COMP':
      return `${baseClasses} bg-green-100 text-green-800`;
    case 'CLOSE':
      return `${baseClasses} bg-gray-100 text-gray-800`;
    case 'CAN':
      return `${baseClasses} bg-red-100 text-red-800`;
    default:
      return `${baseClasses} bg-gray-100 text-gray-800`;
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case 'DRAFT': return 'Draft';
    case 'APPROVED': return 'Approved';
    case 'ASSIGNED': return 'Assigned';
    case 'INPROG': return 'In Progress';
    case 'COMP': return 'Completed';
    case 'CLOSE': return 'Closed';
    case 'CAN': return 'Cancelled';
    default: return status;
  }
};

const getPriorityBadge = (priority: number) => {
  const baseClasses = "px-2 py-1 rounded text-xs font-medium";
  if (priority >= 4) {
    return `${baseClasses} bg-red-100 text-red-800`;
  } else if (priority === 3) {
    return `${baseClasses} bg-yellow-100 text-yellow-800`;
  } else {
    return `${baseClasses} bg-green-100 text-green-800`;
  }
};

const getPriorityText = (priority: number) => {
  switch (priority) {
    case 5: return 'Critical';
    case 4: return 'High';
    case 3: return 'Medium';
    case 2: return 'Low';
    case 1: return 'Very Low';
    default: return 'Medium';
  }
};

export default function WorkOrdersPage() {
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>(mockWorkOrders);
  const [filteredWorkOrders, setFilteredWorkOrders] = useState<WorkOrder[]>(mockWorkOrders);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [selectedWorkOrder, setSelectedWorkOrder] = useState<WorkOrder | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Create form state
  const [createForm, setCreateForm] = useState({
    description: '',
    long_description: '',
    priority: 3,
    wo_type: 'Corrective Maintenance',
    work_category: 'CORRECTIVE' as 'CORRECTIVE' | 'PREVENTIVE' | 'PREDICTIVE' | 'PROJECT',
    asset_num: '',
    asset_description: '',
    location: '',
    target_start_date: '',
    target_end_date: '',
    assigned_to: '',
    supervisor: '',
    estimated_labor_hours: 0,
    estimated_material_cost: 0,
    problem_code: ''
  });

  // Filter work orders based on search and filters
  useEffect(() => {
    let filtered = workOrders;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(wo => 
        wo.wo_num.toLowerCase().includes(searchTerm.toLowerCase()) ||
        wo.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (wo.asset_num && wo.asset_num.toLowerCase().includes(searchTerm.toLowerCase())) ||
        wo.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (wo.assigned_to && wo.assigned_to.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Status filter
    if (statusFilter !== 'ALL') {
      filtered = filtered.filter(wo => wo.status === statusFilter);
    }

    // Priority filter
    if (priorityFilter !== 'ALL') {
      filtered = filtered.filter(wo => wo.priority.toString() === priorityFilter);
    }

    // Category filter
    if (categoryFilter !== 'ALL') {
      filtered = filtered.filter(wo => wo.work_category === categoryFilter);
    }

    setFilteredWorkOrders(filtered);
    setCurrentPage(1);
  }, [workOrders, searchTerm, statusFilter, priorityFilter, categoryFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredWorkOrders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentWorkOrders = filteredWorkOrders.slice(startIndex, endIndex);

  const handleViewDetails = (workOrder: WorkOrder) => {
    setSelectedWorkOrder(workOrder);
    setShowDetails(true);
  };

  // Form handling functions
  const handleFormChange = (field: string, value: any) => {
    setCreateForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const generateWorkOrderNumber = () => {
    const year = new Date().getFullYear();
    const nextId = Math.max(...workOrders.map(wo => wo.wo_id)) + 1;
    return `WO-${year}-${nextId.toString().padStart(3, '0')}`;
  };

  const handleCreateWorkOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate required fields
      if (!createForm.description.trim() || !createForm.location.trim()) {
        alert('Please fill in all required fields');
        return;
      }

      const newWorkOrder: WorkOrder = {
        wo_id: Math.max(...workOrders.map(wo => wo.wo_id)) + 1,
        wo_num: generateWorkOrderNumber(),
        description: createForm.description,
        long_description: createForm.long_description || undefined,
        status: 'DRAFT',
        priority: createForm.priority as 1 | 2 | 3 | 4 | 5,
        wo_type: createForm.wo_type,
        work_category: createForm.work_category,
        asset_num: createForm.asset_num || undefined,
        asset_description: createForm.asset_description || undefined,
        location: createForm.location,
        reported_date: new Date().toISOString().split('T')[0],
        reported_by: 'Current User', // In real app, get from auth context
        target_start_date: createForm.target_start_date || undefined,
        target_end_date: createForm.target_end_date || undefined,
        assigned_to: createForm.assigned_to || undefined,
        supervisor: createForm.supervisor || undefined,
        estimated_labor_hours: createForm.estimated_labor_hours || undefined,
        estimated_material_cost: createForm.estimated_material_cost || undefined,
        problem_code: createForm.problem_code || undefined,
        created_date: new Date().toISOString().split('T')[0],
        created_by: 'Current User' // In real app, get from auth context
      };

      // Add to work orders list
      setWorkOrders(prev => [newWorkOrder, ...prev]);

      // Reset form and close modal
      setCreateForm({
        description: '',
        long_description: '',
        priority: 3,
        wo_type: 'Corrective Maintenance',
        work_category: 'CORRECTIVE',
        asset_num: '',
        asset_description: '',
        location: '',
        target_start_date: '',
        target_end_date: '',
        assigned_to: '',
        supervisor: '',
        estimated_labor_hours: 0,
        estimated_material_cost: 0,
        problem_code: ''
      });
      setShowCreateForm(false);

      // Show success message
      alert('Work order created successfully!');
    } catch (error) {
      console.error('Error creating work order:', error);
      alert('Error creating work order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Work Orders</h1>
          <p className="text-gray-600 mt-1">Manage and track maintenance work orders</p>
        </div>
        <button 
          onClick={() => setShowCreateForm(true)}
          className="bg-[#FF0808] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create Work Order
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search work orders..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Status Filter */}
          <select
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">All Status</option>
            <option value="DRAFT">Draft</option>
            <option value="APPROVED">Approved</option>
            <option value="ASSIGNED">Assigned</option>
            <option value="INPROG">In Progress</option>
            <option value="COMP">Completed</option>
            <option value="CLOSE">Closed</option>
            <option value="CAN">Cancelled</option>
          </select>

          {/* Priority Filter */}
          <select
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="ALL">All Priority</option>
            <option value="5">Critical (5)</option>
            <option value="4">High (4)</option>
            <option value="3">Medium (3)</option>
            <option value="2">Low (2)</option>
            <option value="1">Very Low (1)</option>
          </select>

          {/* Category Filter */}
          <select
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="ALL">All Categories</option>
            <option value="CORRECTIVE">Corrective</option>
            <option value="PREVENTIVE">Preventive</option>
            <option value="PREDICTIVE">Predictive</option>
            <option value="PROJECT">Project</option>
          </select>

          {/* Filter Button */}
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-200 transition-colors">
            <Filter className="w-4 h-4" />
            Advanced
          </button>
        </div>
      </div>

      {/* Work Orders Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Work Order</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Asset</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned To</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Target Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progress</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentWorkOrders.map((wo) => (
                <tr key={wo.wo_id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{wo.wo_num}</div>
                      <div className="text-sm text-gray-500">{wo.description}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(wo.status)}
                      <span className={getStatusBadge(wo.status)}>{getStatusText(wo.status)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={getPriorityBadge(wo.priority)}>{getPriorityText(wo.priority)}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{wo.asset_num || '-'}</div>
                      <div className="text-sm text-gray-500">{wo.asset_description || '-'}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{wo.work_category}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-900">{wo.assigned_to || 'Unassigned'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-900">{wo.target_end_date || '-'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-[#FF0808] h-2 rounded-full" 
                          style={{ 
                            width: wo.status === 'COMP' ? '100%' : 
                                   wo.status === 'INPROG' ? '60%' : 
                                   wo.status === 'ASSIGNED' ? '20%' : '0%' 
                          }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-500">
                        {wo.status === 'COMP' ? '100%' : 
                         wo.status === 'INPROG' ? '60%' : 
                         wo.status === 'ASSIGNED' ? '20%' : '0%'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDetails(wo)}
                        className="text-[#FF0808] hover:text-red-700 flex items-center gap-1"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                      <button className="text-gray-600 hover:text-gray-800 flex items-center gap-1">
                        <Edit className="w-4 h-4" />
                        Edit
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
                <span className="font-medium">{Math.min(endIndex, filteredWorkOrders.length)}</span> of{' '}
                <span className="font-medium">{filteredWorkOrders.length}</span> results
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
                        ? 'z-10 bg-[#FF0808] border-[#FF0808] text-white'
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

      {/* Work Order Details Modal */}
      {showDetails && selectedWorkOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Work Order Details</h2>
                <button
                  onClick={() => setShowDetails(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Work Order Number</label>
                      <p className="text-sm text-gray-900">{selectedWorkOrder.wo_num}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Description</label>
                      <p className="text-sm text-gray-900">{selectedWorkOrder.description}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Long Description</label>
                      <p className="text-sm text-gray-900">{selectedWorkOrder.long_description || '-'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Status</label>
                      <div className="flex items-center gap-2 mt-1">
                        {getStatusIcon(selectedWorkOrder.status)}
                        <span className={getStatusBadge(selectedWorkOrder.status)}>{getStatusText(selectedWorkOrder.status)}</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Priority</label>
                      <span className={getPriorityBadge(selectedWorkOrder.priority)}>{getPriorityText(selectedWorkOrder.priority)}</span>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Work Category</label>
                      <p className="text-sm text-gray-900">{selectedWorkOrder.work_category}</p>
                    </div>
                  </div>
                </div>

                {/* Asset & Location Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Asset & Location</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Asset Number</label>
                      <p className="text-sm text-gray-900">{selectedWorkOrder.asset_num || '-'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Asset Description</label>
                      <p className="text-sm text-gray-900">{selectedWorkOrder.asset_description || '-'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Location</label>
                      <p className="text-sm text-gray-900">{selectedWorkOrder.location}</p>
                    </div>
                  </div>
                </div>

                {/* Scheduling Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Scheduling</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Reported Date</label>
                      <p className="text-sm text-gray-900">{selectedWorkOrder.reported_date}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Target Start Date</label>
                      <p className="text-sm text-gray-900">{selectedWorkOrder.target_start_date || '-'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Target End Date</label>
                      <p className="text-sm text-gray-900">{selectedWorkOrder.target_end_date || '-'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Scheduled Start</label>
                      <p className="text-sm text-gray-900">{selectedWorkOrder.scheduled_start || '-'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Actual Start</label>
                      <p className="text-sm text-gray-900">{selectedWorkOrder.actual_start || '-'}</p>
                    </div>
                  </div>
                </div>

                {/* Assignment & Cost Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Assignment & Costs</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Assigned To</label>
                      <p className="text-sm text-gray-900">{selectedWorkOrder.assigned_to || 'Unassigned'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Supervisor</label>
                      <p className="text-sm text-gray-900">{selectedWorkOrder.supervisor || '-'}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Estimated Labor Hours</label>
                      <p className="text-sm text-gray-900">{selectedWorkOrder.estimated_labor_hours || 0} hours</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Actual Labor Hours</label>
                      <p className="text-sm text-gray-900">{selectedWorkOrder.actual_labor_hours || 0} hours</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Estimated Material Cost</label>
                      <p className="text-sm text-gray-900">${selectedWorkOrder.estimated_material_cost?.toLocaleString() || 0}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Actual Material Cost</label>
                      <p className="text-sm text-gray-900">${selectedWorkOrder.actual_material_cost?.toLocaleString() || 0}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowDetails(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Close
                </button>
                <button className="px-4 py-2 bg-[#FF0808] text-white rounded-lg hover:bg-red-700">
                  Edit Work Order
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Work Order Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Create Work Order</h2>
                <button
                  onClick={() => setShowCreateForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleCreateWorkOrder} className="space-y-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Basic Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Description *
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        value={createForm.description}
                        onChange={(e) => handleFormChange('description', e.target.value)}
                        placeholder="Enter work order description"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Priority
                      </label>
                      <select
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        value={createForm.priority}
                        onChange={(e) => handleFormChange('priority', parseInt(e.target.value))}
                      >
                        <option value={1}>Very Low (1)</option>
                        <option value={2}>Low (2)</option>
                        <option value={3}>Medium (3)</option>
                        <option value={4}>High (4)</option>
                        <option value={5}>Critical (5)</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Work Type
                      </label>
                      <select
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        value={createForm.wo_type}
                        onChange={(e) => handleFormChange('wo_type', e.target.value)}
                      >
                        <option value="Corrective Maintenance">Corrective Maintenance</option>
                        <option value="Preventive Maintenance">Preventive Maintenance</option>
                        <option value="Predictive Maintenance">Predictive Maintenance</option>
                        <option value="Project Work">Project Work</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Work Category
                      </label>
                      <select
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        value={createForm.work_category}
                        onChange={(e) => handleFormChange('work_category', e.target.value)}
                      >
                        <option value="CORRECTIVE">Corrective</option>
                        <option value="PREVENTIVE">Preventive</option>
                        <option value="PREDICTIVE">Predictive</option>
                        <option value="PROJECT">Project</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Long Description
                    </label>
                    <textarea
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      value={createForm.long_description}
                      onChange={(e) => handleFormChange('long_description', e.target.value)}
                      placeholder="Enter detailed description"
                    />
                  </div>
                </div>

                {/* Asset & Location Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Asset & Location</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Asset Number
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        value={createForm.asset_num}
                        onChange={(e) => handleFormChange('asset_num', e.target.value)}
                        placeholder="Enter asset number"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Asset Description
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        value={createForm.asset_description}
                        onChange={(e) => handleFormChange('asset_description', e.target.value)}
                        placeholder="Enter asset description"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Location *
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      value={createForm.location}
                      onChange={(e) => handleFormChange('location', e.target.value)}
                      placeholder="Enter work location"
                    />
                  </div>
                </div>

                {/* Scheduling Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Scheduling</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Target Start Date
                      </label>
                      <input
                        type="date"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        value={createForm.target_start_date}
                        onChange={(e) => handleFormChange('target_start_date', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Target End Date
                      </label>
                      <input
                        type="date"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        value={createForm.target_end_date}
                        onChange={(e) => handleFormChange('target_end_date', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Assignment & Cost Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900">Assignment & Costs</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Assigned To
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        value={createForm.assigned_to}
                        onChange={(e) => handleFormChange('assigned_to', e.target.value)}
                        placeholder="Enter assignee name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Supervisor
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        value={createForm.supervisor}
                        onChange={(e) => handleFormChange('supervisor', e.target.value)}
                        placeholder="Enter supervisor name"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Estimated Labor Hours
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.5"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        value={createForm.estimated_labor_hours}
                        onChange={(e) => handleFormChange('estimated_labor_hours', parseFloat(e.target.value) || 0)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Estimated Material Cost
                      </label>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        value={createForm.estimated_material_cost}
                        onChange={(e) => handleFormChange('estimated_material_cost', parseFloat(e.target.value) || 0)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Problem Code
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                        value={createForm.problem_code}
                        onChange={(e) => handleFormChange('problem_code', e.target.value)}
                        placeholder="Enter problem code"
                      />
                    </div>
                  </div>
                </div>

                {/* Form Actions */}
                <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
                  <button
                    type="button"
                    onClick={() => setShowCreateForm(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                    disabled={isSubmitting}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-4 py-2 bg-[#FF0808] text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Creating...
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        Create Work Order
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}