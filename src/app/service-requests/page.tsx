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
  HandRaisedIcon,
  ChatBubbleLeftRightIcon,
  BellIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';

// Service Request interface based on SERVICE_REQUESTS table schema
interface ServiceRequest {
  sr_id: number;
  sr_num: string;
  description: string;
  long_description?: string;
  status: 'DRAFT' | 'SUBMITTED' | 'APPROVED' | 'REJECTED' | 'ASSIGNED' | 'INPROG' | 'COMP' | 'CLOSED';
  priority: 1 | 2 | 3 | 4 | 5;
  request_type: 'MAINTENANCE' | 'REPAIR' | 'INSTALLATION' | 'INSPECTION' | 'MODIFICATION' | 'OTHER';
  category: 'ELECTRICAL' | 'MECHANICAL' | 'PLUMBING' | 'HVAC' | 'SAFETY' | 'CLEANING' | 'IT' | 'OTHER';
  asset_num?: string;
  asset_description?: string;
  location: string;
  location_description?: string;
  requested_date: string;
  requested_by: string;
  requester_contact?: string;
  required_date?: string;
  approved_date?: string;
  approved_by?: string;
  assigned_to?: string;
  assigned_date?: string;
  work_started_date?: string;
  completed_date?: string;
  estimated_cost?: number;
  actual_cost?: number;
  estimated_hours?: number;
  actual_hours?: number;
  rejection_reason?: string;
  completion_notes?: string;
  created_date: string;
  created_by: string;
  modified_date?: string;
  modified_by?: string;
}

// Mock data
const mockServiceRequests: ServiceRequest[] = [
  {
    sr_id: 1,
    sr_num: 'SR-2024-001',
    description: 'Air conditioning not working in office',
    long_description: 'The air conditioning unit in the main office has stopped working. Temperature is getting uncomfortable for staff.',
    status: 'APPROVED',
    priority: 2,
    request_type: 'REPAIR',
    category: 'HVAC',
    asset_num: 'AC-001',
    asset_description: 'Office Air Conditioning Unit',
    location: 'OFFICE-MAIN',
    location_description: 'Main Office Building',
    requested_date: '2024-02-10T09:00:00',
    requested_by: 'John Smith',
    requester_contact: 'john.smith@company.com',
    required_date: '2024-02-12T17:00:00',
    approved_date: '2024-02-10T14:30:00',
    approved_by: 'Manager1',
    assigned_to: 'HVAC-Tech1',
    assigned_date: '2024-02-10T15:00:00',
    estimated_cost: 500,
    estimated_hours: 4,
    created_date: '2024-02-10T09:00:00',
    created_by: 'John Smith'
  },
  {
    sr_id: 2,
    sr_num: 'SR-2024-002',
    description: 'Leaking faucet in restroom',
    long_description: 'The faucet in the mens restroom on the 2nd floor is leaking continuously, wasting water.',
    status: 'INPROG',
    priority: 3,
    request_type: 'REPAIR',
    category: 'PLUMBING',
    location: 'RESTROOM-2F-M',
    location_description: '2nd Floor Mens Restroom',
    requested_date: '2024-02-09T11:30:00',
    requested_by: 'Sarah Wilson',
    requester_contact: 'sarah.wilson@company.com',
    required_date: '2024-02-11T17:00:00',
    approved_date: '2024-02-09T16:00:00',
    approved_by: 'Manager1',
    assigned_to: 'Plumber1',
    assigned_date: '2024-02-10T08:00:00',
    work_started_date: '2024-02-10T10:00:00',
    estimated_cost: 150,
    estimated_hours: 2,
    created_date: '2024-02-09T11:30:00',
    created_by: 'Sarah Wilson'
  },
  {
    sr_id: 3,
    sr_num: 'SR-2024-003',
    description: 'Install new security camera',
    long_description: 'Request to install a new security camera at the main entrance for better surveillance coverage.',
    status: 'SUBMITTED',
    priority: 4,
    request_type: 'INSTALLATION',
    category: 'IT',
    location: 'ENTRANCE-MAIN',
    location_description: 'Main Building Entrance',
    requested_date: '2024-02-08T14:00:00',
    requested_by: 'Security Team',
    requester_contact: 'security@company.com',
    required_date: '2024-02-20T17:00:00',
    estimated_cost: 800,
    estimated_hours: 6,
    created_date: '2024-02-08T14:00:00',
    created_by: 'Security Team'
  },
  {
    sr_id: 4,
    sr_num: 'SR-2024-004',
    description: 'Electrical outlet not working',
    long_description: 'Power outlet near workstation #15 is not providing power. Need electrician to check and repair.',
    status: 'COMP',
    priority: 2,
    request_type: 'REPAIR',
    category: 'ELECTRICAL',
    location: 'OFFICE-WORKSTATION-15',
    location_description: 'Office Workstation 15',
    requested_date: '2024-02-05T10:15:00',
    requested_by: 'Mike Johnson',
    requester_contact: 'mike.johnson@company.com',
    required_date: '2024-02-07T17:00:00',
    approved_date: '2024-02-05T13:00:00',
    approved_by: 'Manager2',
    assigned_to: 'Electrician1',
    assigned_date: '2024-02-05T14:00:00',
    work_started_date: '2024-02-06T09:00:00',
    completed_date: '2024-02-06T11:30:00',
    estimated_cost: 200,
    actual_cost: 180,
    estimated_hours: 2,
    actual_hours: 2.5,
    completion_notes: 'Replaced faulty outlet and checked wiring. All working properly now.',
    created_date: '2024-02-05T10:15:00',
    created_by: 'Mike Johnson',
    modified_date: '2024-02-06T11:30:00',
    modified_by: 'Electrician1'
  },
  {
    sr_id: 5,
    sr_num: 'SR-2024-005',
    description: 'Deep cleaning of conference room',
    long_description: 'Request for deep cleaning of the main conference room including carpet cleaning and window washing.',
    status: 'REJECTED',
    priority: 5,
    request_type: 'MAINTENANCE',
    category: 'CLEANING',
    location: 'CONF-ROOM-MAIN',
    location_description: 'Main Conference Room',
    requested_date: '2024-02-07T16:00:00',
    requested_by: 'Lisa Davis',
    requester_contact: 'lisa.davis@company.com',
    required_date: '2024-02-14T17:00:00',
    rejection_reason: 'Regular cleaning schedule already covers this area. Deep cleaning not necessary at this time.',
    estimated_cost: 300,
    estimated_hours: 4,
    created_date: '2024-02-07T16:00:00',
    created_by: 'Lisa Davis',
    modified_date: '2024-02-08T09:00:00',
    modified_by: 'Manager1'
  },
  {
    sr_id: 6,
    sr_num: 'SR-2024-006',
    description: 'Replace broken window blind',
    long_description: 'Window blind in office room 205 is broken and needs replacement. Affects privacy and light control.',
    status: 'DRAFT',
    priority: 4,
    request_type: 'REPAIR',
    category: 'OTHER',
    location: 'OFFICE-205',
    location_description: 'Office Room 205',
    requested_date: '2024-02-12T08:30:00',
    requested_by: 'Tom Wilson',
    requester_contact: 'tom.wilson@company.com',
    required_date: '2024-02-15T17:00:00',
    estimated_cost: 100,
    estimated_hours: 1,
    created_date: '2024-02-12T08:30:00',
    created_by: 'Tom Wilson'
  }
];

const ServiceRequestsPage = () => {
  const [serviceRequests, setServiceRequests] = useState(mockServiceRequests);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [requestTypeFilter, setRequestTypeFilter] = useState('ALL');
  const [selectedServiceRequest, setSelectedServiceRequest] = useState<ServiceRequest | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Create form state
  const [createForm, setCreateForm] = useState({
    description: '',
    long_description: '',
    priority: 3 as 1 | 2 | 3 | 4 | 5,
    request_type: 'REPAIR' as 'MAINTENANCE' | 'REPAIR' | 'INSTALLATION' | 'INSPECTION' | 'MODIFICATION' | 'OTHER',
    category: 'OTHER' as 'ELECTRICAL' | 'MECHANICAL' | 'PLUMBING' | 'HVAC' | 'SAFETY' | 'CLEANING' | 'IT' | 'OTHER',
    asset_num: '',
    asset_description: '',
    location: '',
    location_description: '',
    required_date: '',
    requested_by: '',
    requester_contact: '',
    estimated_cost: '',
    estimated_hours: ''
  });

  // Form handling functions
  const handleFormChange = (field: string, value: string | number) => {
    setCreateForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const generateServiceRequestNumber = () => {
    const year = new Date().getFullYear();
    const nextId = Math.max(...serviceRequests.map(sr => sr.sr_id)) + 1;
    return `SR-${year}-${nextId.toString().padStart(3, '0')}`;
  };

  const handleCreateServiceRequest = async () => {
    if (!createForm.description.trim() || !createForm.location.trim() || !createForm.requested_by.trim()) {
      alert('Please fill in all required fields (Description, Location, Requested By)');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const newServiceRequest: ServiceRequest = {
        sr_id: Math.max(...serviceRequests.map(sr => sr.sr_id)) + 1,
        sr_num: generateServiceRequestNumber(),
        description: createForm.description,
        long_description: createForm.long_description || undefined,
        status: 'DRAFT',
        priority: createForm.priority,
        request_type: createForm.request_type,
        category: createForm.category,
        asset_num: createForm.asset_num || undefined,
        asset_description: createForm.asset_description || undefined,
        location: createForm.location,
        location_description: createForm.location_description || undefined,
        requested_date: new Date().toISOString(),
        requested_by: createForm.requested_by,
        requester_contact: createForm.requester_contact || undefined,
        required_date: createForm.required_date || undefined,
        estimated_cost: createForm.estimated_cost ? parseFloat(createForm.estimated_cost) : undefined,
        estimated_hours: createForm.estimated_hours ? parseFloat(createForm.estimated_hours) : undefined,
        created_date: new Date().toISOString(),
        created_by: createForm.requested_by
      };

      setServiceRequests(prev => [newServiceRequest, ...prev]);
      
      // Reset form
      setCreateForm({
        description: '',
        long_description: '',
        priority: 3,
        request_type: 'REPAIR',
        category: 'OTHER',
        asset_num: '',
        asset_description: '',
        location: '',
        location_description: '',
        required_date: '',
        requested_by: '',
        requester_contact: '',
        estimated_cost: '',
        estimated_hours: ''
      });
      
      setShowCreateForm(false);
      alert('Service request created successfully!');
    } catch (error) {
      console.error('Error creating service request:', error);
      alert('Error creating service request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Filter service requests based on search and filters
  const filteredServiceRequests = serviceRequests.filter(sr => {
    const matchesSearch = sr.sr_num.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sr.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sr.requested_by.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sr.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || sr.status === statusFilter;
    const matchesPriority = priorityFilter === 'ALL' || sr.priority.toString() === priorityFilter;
    const matchesCategory = categoryFilter === 'ALL' || sr.category === categoryFilter;
    const matchesRequestType = requestTypeFilter === 'ALL' || sr.request_type === requestTypeFilter;
    
    return matchesSearch && matchesStatus && matchesPriority && matchesCategory && matchesRequestType;
  });

  // Pagination
  const totalPages = Math.ceil(filteredServiceRequests.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedServiceRequests = filteredServiceRequests.slice(startIndex, startIndex + itemsPerPage);

  // Helper functions
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'DRAFT': return 'text-gray-600 bg-gray-100';
      case 'SUBMITTED': return 'text-blue-600 bg-blue-100';
      case 'APPROVED': return 'text-green-600 bg-green-100';
      case 'REJECTED': return 'text-red-600 bg-red-100';
      case 'ASSIGNED': return 'text-purple-600 bg-purple-100';
      case 'INPROG': return 'text-orange-600 bg-orange-100';
      case 'COMP': return 'text-emerald-600 bg-emerald-100';
      case 'CLOSED': return 'text-slate-600 bg-slate-100';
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

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'ELECTRICAL': return 'text-yellow-600 bg-yellow-100';
      case 'MECHANICAL': return 'text-blue-600 bg-blue-100';
      case 'PLUMBING': return 'text-cyan-600 bg-cyan-100';
      case 'HVAC': return 'text-green-600 bg-green-100';
      case 'SAFETY': return 'text-red-600 bg-red-100';
      case 'CLEANING': return 'text-purple-600 bg-purple-100';
      case 'IT': return 'text-indigo-600 bg-indigo-100';
      case 'OTHER': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const formatDateTime = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString();
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  const formatCurrency = (amount: number) => {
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

  const handleViewDetails = (serviceRequest: ServiceRequest) => {
    setSelectedServiceRequest(serviceRequest);
    setShowDetailsModal(true);
  };

  const handleEditServiceRequest = (serviceRequest: ServiceRequest) => {
    console.log('Edit service request:', serviceRequest.sr_num);
  };

  const handleDeleteServiceRequest = (serviceRequest: ServiceRequest) => {
    console.log('Delete service request:', serviceRequest.sr_num);
  };

  const handleApproveRequest = (serviceRequest: ServiceRequest) => {
    console.log('Approve service request:', serviceRequest.sr_num);
  };

  const handleRejectRequest = (serviceRequest: ServiceRequest) => {
    console.log('Reject service request:', serviceRequest.sr_num);
  };

  const handleAssignRequest = (serviceRequest: ServiceRequest) => {
    console.log('Assign service request:', serviceRequest.sr_num);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Service Requests</h1>
            <p className="text-gray-600 mt-1">Manage and track all service requests from employees</p>
          </div>
          <div className="flex space-x-3">
            <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center">
              <DocumentTextIcon className="h-5 w-5 mr-2" />
              Export
            </button>
            <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center">
              <ChartBarIcon className="h-5 w-5 mr-2" />
              Reports
            </button>
            <button 
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              New Service Request
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <ClipboardDocumentListIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Requests</p>
                <p className="text-2xl font-bold text-gray-900">{serviceRequests.length}</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <HandRaisedIcon className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Submitted</p>
                <p className="text-2xl font-bold text-gray-900">
                  {serviceRequests.filter(sr => sr.status === 'SUBMITTED').length}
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
                <p className="text-sm font-medium text-gray-600">Approved</p>
                <p className="text-2xl font-bold text-gray-900">
                  {serviceRequests.filter(sr => sr.status === 'APPROVED').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-orange-100 rounded-lg">
                <PlayIcon className="h-6 w-6 text-orange-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-gray-900">
                  {serviceRequests.filter(sr => sr.status === 'INPROG').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-emerald-100 rounded-lg">
                <CheckCircleIcon className="h-6 w-6 text-emerald-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-gray-900">
                  {serviceRequests.filter(sr => sr.status === 'COMP').length}
                </p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className="p-2 bg-red-100 rounded-lg">
                <XCircleIcon className="h-6 w-6 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Rejected</p>
                <p className="text-2xl font-bold text-gray-900">
                  {serviceRequests.filter(sr => sr.status === 'REJECTED').length}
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
                  placeholder="Search service requests..."
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="ALL">All Status</option>
                <option value="DRAFT">Draft</option>
                <option value="SUBMITTED">Submitted</option>
                <option value="APPROVED">Approved</option>
                <option value="REJECTED">Rejected</option>
                <option value="ASSIGNED">Assigned</option>
                <option value="INPROG">In Progress</option>
                <option value="COMP">Completed</option>
                <option value="CLOSED">Closed</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <option value="ALL">All Categories</option>
                <option value="ELECTRICAL">Electrical</option>
                <option value="MECHANICAL">Mechanical</option>
                <option value="PLUMBING">Plumbing</option>
                <option value="HVAC">HVAC</option>
                <option value="SAFETY">Safety</option>
                <option value="CLEANING">Cleaning</option>
                <option value="IT">IT</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Request Type</label>
              <select
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={requestTypeFilter}
                onChange={(e) => setRequestTypeFilter(e.target.value)}
              >
                <option value="ALL">All Types</option>
                <option value="MAINTENANCE">Maintenance</option>
                <option value="REPAIR">Repair</option>
                <option value="INSTALLATION">Installation</option>
                <option value="INSPECTION">Inspection</option>
                <option value="MODIFICATION">Modification</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Requested By</label>
              <select className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                <option value="ALL">All Requesters</option>
                <option value="John Smith">John Smith</option>
                <option value="Sarah Wilson">Sarah Wilson</option>
                <option value="Mike Johnson">Mike Johnson</option>
                <option value="Lisa Davis">Lisa Davis</option>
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

      {/* Service Requests Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Request #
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
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Requested By
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Requested Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedServiceRequests.map((serviceRequest) => (
                <tr key={serviceRequest.sr_id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{serviceRequest.sr_num}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900 truncate max-w-xs">
                      {serviceRequest.description}
                    </div>
                    <div className="text-sm text-gray-500">{serviceRequest.request_type}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(serviceRequest.status)}`}>
                      {serviceRequest.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(serviceRequest.priority)}`}>
                      {getPriorityText(serviceRequest.priority)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(serviceRequest.category)}`}>
                      {serviceRequest.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <UserIcon className="h-4 w-4 text-gray-400 mr-1" />
                      <span className="text-sm text-gray-900">{serviceRequest.requested_by}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <MapPinIcon className="h-4 w-4 text-gray-400 mr-1" />
                      <span className="text-sm text-gray-900">{serviceRequest.location}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {formatDate(serviceRequest.requested_date)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleViewDetails(serviceRequest)}
                        className="text-blue-600 hover:text-blue-900"
                        title="View Details"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleEditServiceRequest(serviceRequest)}
                        className="text-green-600 hover:text-green-900"
                        title="Edit Request"
                      >
                        <PencilIcon className="h-4 w-4" />
                      </button>
                      {serviceRequest.status === 'SUBMITTED' && (
                        <>
                          <button
                            onClick={() => handleApproveRequest(serviceRequest)}
                            className="text-green-600 hover:text-green-900"
                            title="Approve Request"
                          >
                            <CheckCircleIcon className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleRejectRequest(serviceRequest)}
                            className="text-red-600 hover:text-red-900"
                            title="Reject Request"
                          >
                            <XCircleIcon className="h-4 w-4" />
                          </button>
                        </>
                      )}
                      {serviceRequest.status === 'APPROVED' && (
                        <button
                          onClick={() => handleAssignRequest(serviceRequest)}
                          className="text-purple-600 hover:text-purple-900"
                          title="Assign Request"
                        >
                          <UserGroupIcon className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDeleteServiceRequest(serviceRequest)}
                        className="text-red-600 hover:text-red-900"
                        title="Delete Request"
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
                <span className="font-medium">{Math.min(startIndex + itemsPerPage, filteredServiceRequests.length)}</span> of{' '}
                <span className="font-medium">{filteredServiceRequests.length}</span> results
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
                  className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Service Request Details Modal */}
      {showDetailsModal && selectedServiceRequest && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-6xl shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">Service Request Details - {selectedServiceRequest.sr_num}</h3>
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
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Request Information</h4>
                <div className="space-y-2 text-sm">
                  <div><span className="font-medium">Request #:</span> {selectedServiceRequest.sr_num}</div>
                  <div><span className="font-medium">Description:</span> {selectedServiceRequest.description}</div>
                  <div><span className="font-medium">Long Description:</span> {selectedServiceRequest.long_description}</div>
                  <div><span className="font-medium">Request Type:</span> {selectedServiceRequest.request_type}</div>
                  <div><span className="font-medium">Category:</span> {selectedServiceRequest.category}</div>
                  <div><span className="font-medium">Location:</span> {selectedServiceRequest.location}</div>
                  <div><span className="font-medium">Asset:</span> {selectedServiceRequest.asset_num || 'N/A'}</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Status & Priority</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center">
                    <span className="font-medium mr-2">Status:</span>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(selectedServiceRequest.status)}`}>
                      {selectedServiceRequest.status}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium mr-2">Priority:</span>
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(selectedServiceRequest.priority)}`}>
                      {getPriorityText(selectedServiceRequest.priority)}
                    </span>
                  </div>
                  <div><span className="font-medium">Requested By:</span> {selectedServiceRequest.requested_by}</div>
                  <div><span className="font-medium">Contact:</span> {selectedServiceRequest.requester_contact || 'N/A'}</div>
                  <div><span className="font-medium">Requested Date:</span> {formatDateTime(selectedServiceRequest.requested_date)}</div>
                  <div><span className="font-medium">Required Date:</span> {formatDateTime(selectedServiceRequest.required_date || '')}</div>
                  <div><span className="font-medium">Assigned To:</span> {selectedServiceRequest.assigned_to || 'Not Assigned'}</div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Dates & Costs</h4>
                <div className="space-y-2 text-sm">
                  <div><span className="font-medium">Approved Date:</span> {formatDateTime(selectedServiceRequest.approved_date || '')}</div>
                  <div><span className="font-medium">Approved By:</span> {selectedServiceRequest.approved_by || 'N/A'}</div>
                  <div><span className="font-medium">Assigned Date:</span> {formatDateTime(selectedServiceRequest.assigned_date || '')}</div>
                  <div><span className="font-medium">Work Started:</span> {formatDateTime(selectedServiceRequest.work_started_date || '')}</div>
                  <div><span className="font-medium">Completed Date:</span> {formatDateTime(selectedServiceRequest.completed_date || '')}</div>
                  <div><span className="font-medium">Estimated Cost:</span> {formatCurrency(selectedServiceRequest.estimated_cost || 0)}</div>
                  <div><span className="font-medium">Actual Cost:</span> {formatCurrency(selectedServiceRequest.actual_cost || 0)}</div>
                  <div><span className="font-medium">Estimated Hours:</span> {selectedServiceRequest.estimated_hours || 'N/A'}</div>
                  <div><span className="font-medium">Actual Hours:</span> {selectedServiceRequest.actual_hours || 'N/A'}</div>
                </div>
              </div>
            </div>
            
            {selectedServiceRequest.rejection_reason && (
              <div className="mt-6">
                <h4 className="font-semibold text-gray-900 mb-3">Rejection Reason</h4>
                <p className="text-sm text-gray-700 bg-red-50 p-3 rounded-lg">{selectedServiceRequest.rejection_reason}</p>
              </div>
            )}
            
            {selectedServiceRequest.completion_notes && (
              <div className="mt-6">
                <h4 className="font-semibold text-gray-900 mb-3">Completion Notes</h4>
                <p className="text-sm text-gray-700 bg-green-50 p-3 rounded-lg">{selectedServiceRequest.completion_notes}</p>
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
                onClick={() => handleEditServiceRequest(selectedServiceRequest)}
                className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700"
              >
                Edit Request
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Service Request Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">Create New Service Request</h3>
              <button
                onClick={() => setShowCreateForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <span className="sr-only">Close</span>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Basic Information</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                    <input
                      type="text"
                      value={createForm.description}
                      onChange={(e) => handleFormChange('description', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Brief description of the request"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Long Description</label>
                    <textarea
                      value={createForm.long_description}
                      onChange={(e) => handleFormChange('long_description', e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Detailed description of the request"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Priority</label>
                      <select
                        value={createForm.priority}
                        onChange={(e) => handleFormChange('priority', parseInt(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value={1}>1 - Critical</option>
                        <option value={2}>2 - High</option>
                        <option value={3}>3 - Medium</option>
                        <option value={4}>4 - Low</option>
                        <option value={5}>5 - Very Low</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Request Type</label>
                      <select
                        value={createForm.request_type}
                        onChange={(e) => handleFormChange('request_type', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="MAINTENANCE">Maintenance</option>
                        <option value="REPAIR">Repair</option>
                        <option value="INSTALLATION">Installation</option>
                        <option value="INSPECTION">Inspection</option>
                        <option value="MODIFICATION">Modification</option>
                        <option value="OTHER">Other</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <select
                      value={createForm.category}
                      onChange={(e) => handleFormChange('category', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="ELECTRICAL">Electrical</option>
                      <option value="MECHANICAL">Mechanical</option>
                      <option value="PLUMBING">Plumbing</option>
                      <option value="HVAC">HVAC</option>
                      <option value="SAFETY">Safety</option>
                      <option value="CLEANING">Cleaning</option>
                      <option value="IT">IT</option>
                      <option value="OTHER">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Asset & Location Information */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Asset & Location Information</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Asset Number</label>
                    <input
                      type="text"
                      value={createForm.asset_num}
                      onChange={(e) => handleFormChange('asset_num', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Asset number (if applicable)"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Asset Description</label>
                    <input
                      type="text"
                      value={createForm.asset_description}
                      onChange={(e) => handleFormChange('asset_description', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Description of the asset"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location *</label>
                    <input
                      type="text"
                      value={createForm.location}
                      onChange={(e) => handleFormChange('location', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Location code or identifier"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location Description</label>
                    <input
                      type="text"
                      value={createForm.location_description}
                      onChange={(e) => handleFormChange('location_description', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Detailed location description"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Required Date</label>
                    <input
                      type="datetime-local"
                      value={createForm.required_date}
                      onChange={(e) => handleFormChange('required_date', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Requester & Estimates */}
              <div className="md:col-span-2">
                <h4 className="font-semibold text-gray-900 mb-3">Requester & Estimates</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Requested By *</label>
                    <input
                      type="text"
                      value={createForm.requested_by}
                      onChange={(e) => handleFormChange('requested_by', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Name of the person making the request"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Requester Contact</label>
                    <input
                      type="email"
                      value={createForm.requester_contact}
                      onChange={(e) => handleFormChange('requester_contact', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Email or phone number"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Cost</label>
                    <input
                      type="number"
                      step="0.01"
                      value={createForm.estimated_cost}
                      onChange={(e) => handleFormChange('estimated_cost', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Estimated cost in dollars"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Estimated Hours</label>
                    <input
                      type="number"
                      step="0.5"
                      value={createForm.estimated_hours}
                      onChange={(e) => handleFormChange('estimated_hours', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Estimated hours to complete"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateServiceRequest}
                disabled={isSubmitting}
                className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
              >
                {isSubmitting ? 'Creating...' : 'Create Service Request'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServiceRequestsPage;