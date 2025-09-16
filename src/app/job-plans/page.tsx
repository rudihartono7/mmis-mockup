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
  UserGroupIcon,
  WrenchScrewdriverIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  DocumentTextIcon,
  ChartBarIcon,
  CogIcon,
  ArrowPathIcon,
  MapPinIcon,
  CubeIcon,
  BanknotesIcon,
  ClipboardDocumentListIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

// Mock data based on JOB_PLANS and related tables
const mockJobPlans = [
  {
    job_plan_id: 1,
    jp_num: 'JP-001',
    description: 'Pump Maintenance Standard',
    long_description: 'Standard maintenance procedure for centrifugal pumps including seal replacement, bearing lubrication, and alignment check',
    status: 'ACTIVE',
    created_date: '2024-01-15',
    created_by: 'admin',
    modified_date: '2024-02-01',
    modified_by: 'admin',
    total_estimated_hours: 8,
    task_count: 5,
    material_count: 3,
    tool_count: 4,
    labor_count: 2
  },
  {
    job_plan_id: 2,
    jp_num: 'JP-002',
    description: 'Conveyor Belt Inspection',
    long_description: 'Comprehensive inspection and maintenance of conveyor belt systems including belt tension, roller alignment, and motor checks',
    status: 'ACTIVE',
    created_date: '2024-01-20',
    created_by: 'admin',
    modified_date: '2024-01-25',
    modified_by: 'supervisor',
    total_estimated_hours: 4,
    task_count: 3,
    material_count: 2,
    tool_count: 3,
    labor_count: 1
  },
  {
    job_plan_id: 3,
    jp_num: 'JP-003',
    description: 'HVAC Filter Replacement',
    long_description: 'Standard procedure for replacing HVAC air filters and checking system performance',
    status: 'ACTIVE',
    created_date: '2024-02-01',
    created_by: 'technician',
    modified_date: '2024-02-05',
    modified_by: 'admin',
    total_estimated_hours: 2,
    task_count: 2,
    material_count: 1,
    tool_count: 1,
    labor_count: 1
  },
  {
    job_plan_id: 4,
    jp_num: 'JP-004',
    description: 'Robot Calibration Procedure',
    long_description: 'Complete calibration procedure for industrial robots including sensor checks and programming updates',
    status: 'DRAFT',
    created_date: '2024-02-10',
    created_by: 'engineer',
    modified_date: '2024-02-12',
    modified_by: 'engineer',
    total_estimated_hours: 12,
    task_count: 8,
    material_count: 4,
    tool_count: 6,
    labor_count: 3
  }
];

// Mock crafts data
const mockCrafts = [
  { craft_id: 1, craft_name: 'Mechanical Technician', hourly_rate: 75 },
  { craft_id: 2, craft_name: 'Electrical Technician', hourly_rate: 80 },
  { craft_id: 3, craft_name: 'HVAC Technician', hourly_rate: 70 },
  { craft_id: 4, craft_name: 'Robotics Engineer', hourly_rate: 95 }
];

// Mock items data for materials and tools
const mockItems = [
  { item_id: 1, item_num: 'SEAL-001', description: 'Pump Seal Kit', unit_cost: 150, uom: 'EA' },
  { item_id: 2, item_num: 'GASKET-002', description: 'Flange Gasket', unit_cost: 25, uom: 'EA' },
  { item_id: 3, item_num: 'BELT-001', description: 'Conveyor Belt Section', unit_cost: 300, uom: 'FT' },
  { item_id: 4, item_num: 'FILTER-001', description: 'HVAC Air Filter', unit_cost: 35, uom: 'EA' },
  { item_id: 5, item_num: 'WRENCH-001', description: 'Pipe Wrench Set', unit_cost: 0, uom: 'EA' },
  { item_id: 6, item_num: 'TORQUE-001', description: 'Torque Wrench', unit_cost: 0, uom: 'EA' },
  { item_id: 7, item_num: 'LAPTOP-001', description: 'Programming Laptop', unit_cost: 0, uom: 'EA' }
];

const JobPlansPage = () => {
  const [jobPlans, setJobPlans] = useState(mockJobPlans);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [selectedJobPlan, setSelectedJobPlan] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Create form state
  const [createForm, setCreateForm] = useState({
    jp_num: '',
    description: '',
    long_description: '',
    status: 'ACTIVE',
    tasks: [{
      task_num: 1,
      description: '',
      estimated_hours: 0,
      craft_id: ''
    }],
    labor: [{
      craft_id: '',
      estimated_hours: 0
    }],
    materials: [{
      item_id: '',
      estimated_quantity: 0
    }],
    tools: [{
      tool_id: '',
      estimated_hours: 0
    }]
  });

  // Form handling functions
  const handleFormChange = (field, value) => {
    setCreateForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleTaskChange = (index, field, value) => {
    const updatedTasks = [...createForm.tasks];
    updatedTasks[index] = { ...updatedTasks[index], [field]: value };
    setCreateForm(prev => ({ ...prev, tasks: updatedTasks }));
  };

  const addTask = () => {
    const newTask = {
      task_num: createForm.tasks.length + 1,
      description: '',
      estimated_hours: 0,
      craft_id: ''
    };
    setCreateForm(prev => ({
      ...prev,
      tasks: [...prev.tasks, newTask]
    }));
  };

  const removeTask = (index) => {
    if (createForm.tasks.length > 1) {
      const updatedTasks = createForm.tasks.filter((_, i) => i !== index);
      // Renumber tasks
      updatedTasks.forEach((task, i) => {
        task.task_num = i + 1;
      });
      setCreateForm(prev => ({ ...prev, tasks: updatedTasks }));
    }
  };

  const handleLaborChange = (index, field, value) => {
    const updatedLabor = [...createForm.labor];
    updatedLabor[index] = { ...updatedLabor[index], [field]: value };
    setCreateForm(prev => ({ ...prev, labor: updatedLabor }));
  };

  const addLabor = () => {
    setCreateForm(prev => ({
      ...prev,
      labor: [...prev.labor, { craft_id: '', estimated_hours: 0 }]
    }));
  };

  const removeLaborRequirement = (index) => {
    if (createForm.labor.length > 1) {
      const updatedLabor = createForm.labor.filter((_, i) => i !== index);
      setCreateForm(prev => ({ ...prev, labor: updatedLabor }));
    }
  };

  const handleMaterialChange = (index, field, value) => {
    const updatedMaterials = [...createForm.materials];
    updatedMaterials[index] = { ...updatedMaterials[index], [field]: value };
    setCreateForm(prev => ({ ...prev, materials: updatedMaterials }));
  };

  const addMaterial = () => {
    setCreateForm(prev => ({
      ...prev,
      materials: [...prev.materials, { item_id: '', estimated_quantity: 0 }]
    }));
  };

  const removeMaterial = (index) => {
    if (createForm.materials.length > 1) {
      const updatedMaterials = createForm.materials.filter((_, i) => i !== index);
      setCreateForm(prev => ({ ...prev, materials: updatedMaterials }));
    }
  };

  const handleToolChange = (index, field, value) => {
    const updatedTools = [...createForm.tools];
    updatedTools[index] = { ...updatedTools[index], [field]: value };
    setCreateForm(prev => ({ ...prev, tools: updatedTools }));
  };

  const addTool = () => {
    setCreateForm(prev => ({
      ...prev,
      tools: [...prev.tools, { tool_id: '', estimated_hours: 0 }]
    }));
  };

  const removeTool = (index) => {
    if (createForm.tools.length > 1) {
      const updatedTools = createForm.tools.filter((_, i) => i !== index);
      setCreateForm(prev => ({ ...prev, tools: updatedTools }));
    }
  };

  const generateJobPlanId = () => {
    const lastId = Math.max(...jobPlans.map(jp => parseInt(jp.jp_num.split('-')[1]) || 0));
    return `JP-${String(lastId + 1).padStart(3, '0')}`;
  };

  const handleCreateJobPlan = async () => {
    // Validation
    if (!createForm.jp_num || !createForm.description) {
      alert('Please fill in required fields: Job Plan Number and Description');
      return;
    }

    // Check for duplicate job plan number
    if (jobPlans.some(jp => jp.jp_num === createForm.jp_num)) {
      alert('Job Plan Number already exists. Please use a different number.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newJobPlan = {
        job_plan_id: jobPlans.length + 1,
        jp_num: createForm.jp_num,
        description: createForm.description,
        long_description: createForm.long_description,
        status: createForm.status,
        created_date: new Date().toISOString().split('T')[0],
        created_by: 'current_user',
        modified_date: new Date().toISOString().split('T')[0],
        modified_by: 'current_user',
        total_estimated_hours: createForm.tasks.reduce((sum, task) => sum + (parseFloat(task.estimated_hours) || 0), 0),
        task_count: createForm.tasks.length,
        material_count: createForm.materials.filter(m => m.item_id).length,
        tool_count: createForm.tools.filter(t => t.tool_id).length,
        labor_count: createForm.labor.filter(l => l.craft_id).length
      };

      setJobPlans(prev => [newJobPlan, ...prev]);
      setShowCreateForm(false);
      
      // Reset form
      setCreateForm({
        jp_num: '',
        description: '',
        long_description: '',
        status: 'ACTIVE',
        tasks: [{ task_num: 1, description: '', estimated_hours: 0, craft_id: '' }],
        labor: [{ craft_id: '', estimated_hours: 0 }],
        materials: [{ item_id: '', estimated_quantity: 0 }],
        tools: [{ tool_id: '', estimated_hours: 0 }]
      });

      alert('Job Plan created successfully!');
    } catch (error) {
      console.error('Error creating job plan:', error);
      alert('Error creating job plan. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleViewJobPlan = (jobPlan) => {
    setSelectedJobPlan(jobPlan);
    setShowViewModal(true);
  };

  const handleDeleteJobPlan = (jobPlanId) => {
    if (window.confirm('Are you sure you want to delete this job plan?')) {
      setJobPlans(prev => prev.filter(jp => jp.job_plan_id !== jobPlanId));
    }
  };

  // Filter and pagination logic
  const filteredJobPlans = jobPlans.filter(jobPlan => {
    const matchesSearch = jobPlan.jp_num.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         jobPlan.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || jobPlan.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredJobPlans.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedJobPlans = filteredJobPlans.slice(startIndex, startIndex + itemsPerPage);

  const getStatusColor = (status) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-800';
      case 'DRAFT': return 'bg-yellow-100 text-yellow-800';
      case 'INACTIVE': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Plans Management</h1>
          <p className="text-gray-600">Create and manage standardized job plan templates for maintenance work</p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search job plans..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              {/* Status Filter */}
              <div className="relative">
                <FunnelIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="pl-10 pr-8 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none bg-white"
                >
                  <option value="ALL">All Status</option>
                  <option value="ACTIVE">Active</option>
                  <option value="DRAFT">Draft</option>
                  <option value="INACTIVE">Inactive</option>
                </select>
              </div>
            </div>

            {/* New Job Plan Button */}
            <button
              onClick={() => setShowCreateForm(true)}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              New Job Plan
            </button>
          </div>
        </div>

        {/* Job Plans Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Job Plan
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Est. Hours
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Components
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Created
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedJobPlans.map((jobPlan) => (
                  <tr key={jobPlan.job_plan_id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{jobPlan.jp_num}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{jobPlan.description}</div>
                      {jobPlan.long_description && (
                        <div className="text-sm text-gray-500 truncate max-w-xs">{jobPlan.long_description}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(jobPlan.status)}`}>
                        {jobPlan.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {jobPlan.total_estimated_hours}h
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div className="flex flex-wrap gap-1">
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800">
                          <ClipboardDocumentListIcon className="h-3 w-3 mr-1" />
                          {jobPlan.task_count} Tasks
                        </span>
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">
                          <UserGroupIcon className="h-3 w-3 mr-1" />
                          {jobPlan.labor_count} Labor
                        </span>
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-purple-100 text-purple-800">
                          <CubeIcon className="h-3 w-3 mr-1" />
                          {jobPlan.material_count} Materials
                        </span>
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-orange-100 text-orange-800">
                          <WrenchScrewdriverIcon className="h-3 w-3 mr-1" />
                          {jobPlan.tool_count} Tools
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <div>{new Date(jobPlan.created_date).toLocaleDateString()}</div>
                      <div className="text-xs">by {jobPlan.created_by}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex items-center justify-end space-x-2">
                        <button
                          onClick={() => handleViewJobPlan(jobPlan)}
                          className="text-blue-600 hover:text-blue-900 p-1 rounded"
                          title="View Details"
                        >
                          <EyeIcon className="h-4 w-4" />
                        </button>
                        <button
                          className="text-green-600 hover:text-green-900 p-1 rounded"
                          title="Edit Job Plan"
                        >
                          <PencilIcon className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteJobPlan(jobPlan.job_plan_id)}
                          className="text-red-600 hover:text-red-900 p-1 rounded"
                          title="Delete Job Plan"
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
          {totalPages > 1 && (
            <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
              <div className="flex-1 flex justify-between sm:hidden">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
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
                    <span className="font-medium">{Math.min(startIndex + itemsPerPage, filteredJobPlans.length)}</span> of{' '}
                    <span className="font-medium">{filteredJobPlans.length}</span> results
                  </p>
                </div>
                <div>
                  <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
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
                          currentPage === page
                            ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                            : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                        }`}
                      >
                        {page}
                      </button>
                    ))}
                    <button
                      onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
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
         </div>

        {/* Create Job Plan Modal */}
        {showCreateForm && (
          <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
            <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Create New Job Plan</h3>
                <button
                  onClick={() => setShowCreateForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              <div className="max-h-96 overflow-y-auto">
                <div className="space-y-6">
                  {/* Basic Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Job Plan Number *</label>
                      <div className="flex">
                        <input
                          type="text"
                          value={createForm.jp_num}
                          onChange={(e) => handleFormChange('jp_num', e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="JP-001"
                        />
                        <button
                          type="button"
                          onClick={() => handleFormChange('jp_num', generateJobPlanId())}
                          className="px-3 py-2 bg-gray-100 border border-l-0 border-gray-300 rounded-r-md hover:bg-gray-200 text-sm"
                          title="Auto-generate ID"
                        >
                          <ArrowPathIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <select
                        value={createForm.status}
                        onChange={(e) => handleFormChange('status', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      >
                        <option value="ACTIVE">Active</option>
                        <option value="DRAFT">Draft</option>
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
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Brief description of the job plan"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Long Description</label>
                    <textarea
                      value={createForm.long_description}
                      onChange={(e) => handleFormChange('long_description', e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Detailed description and instructions"
                    />
                  </div>

                  {/* Tasks Section */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-md font-medium text-gray-900">Tasks</h4>
                      <button
                        type="button"
                        onClick={addTask}
                        className="inline-flex items-center px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
                      >
                        <PlusIcon className="h-4 w-4 mr-1" />
                        Add Task
                      </button>
                    </div>
                    <div className="space-y-3">
                      {createForm.tasks.map((task, index) => (
                        <div key={index} className="grid grid-cols-12 gap-2 items-end">
                          <div className="col-span-1">
                            <label className="block text-xs text-gray-500">Task #</label>
                            <input
                              type="number"
                              value={task.task_num}
                              readOnly
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded bg-gray-50"
                            />
                          </div>
                          <div className="col-span-5">
                            <label className="block text-xs text-gray-500">Description</label>
                            <input
                              type="text"
                              value={task.description}
                              onChange={(e) => handleTaskChange(index, 'description', e.target.value)}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
                              placeholder="Task description"
                            />
                          </div>
                          <div className="col-span-2">
                            <label className="block text-xs text-gray-500">Est. Hours</label>
                            <input
                              type="number"
                              step="0.5"
                              value={task.estimated_hours}
                              onChange={(e) => handleTaskChange(index, 'estimated_hours', parseFloat(e.target.value) || 0)}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
                            />
                          </div>
                          <div className="col-span-3">
                            <label className="block text-xs text-gray-500">Craft</label>
                            <select
                              value={task.craft_id}
                              onChange={(e) => handleTaskChange(index, 'craft_id', e.target.value)}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
                            >
                              <option value="">Select craft</option>
                              {mockCrafts.map(craft => (
                                <option key={craft.craft_id} value={craft.craft_id}>
                                  {craft.craft_name}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="col-span-1">
                            <button
                              type="button"
                              onClick={() => removeTask(index)}
                              className="p-1 text-red-600 hover:text-red-800"
                              disabled={createForm.tasks.length === 1}
                            >
                              <TrashIcon className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Labor Requirements */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-md font-medium text-gray-900">Labor Requirements</h4>
                      <button
                        type="button"
                        onClick={addLabor}
                        className="inline-flex items-center px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700"
                      >
                        <PlusIcon className="h-4 w-4 mr-1" />
                        Add Labor
                      </button>
                    </div>
                    <div className="space-y-3">
                      {createForm.labor.map((labor, index) => (
                        <div key={index} className="grid grid-cols-12 gap-2 items-end">
                          <div className="col-span-8">
                            <label className="block text-xs text-gray-500">Craft</label>
                            <select
                              value={labor.craft_id}
                              onChange={(e) => handleLaborChange(index, 'craft_id', e.target.value)}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
                            >
                              <option value="">Select craft</option>
                              {mockCrafts.map(craft => (
                                <option key={craft.craft_id} value={craft.craft_id}>
                                  {craft.craft_name} (${craft.hourly_rate}/hr)
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="col-span-3">
                            <label className="block text-xs text-gray-500">Est. Hours</label>
                            <input
                              type="number"
                              step="0.5"
                              value={labor.estimated_hours}
                              onChange={(e) => handleLaborChange(index, 'estimated_hours', parseFloat(e.target.value) || 0)}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
                            />
                          </div>
                          <div className="col-span-1">
                            <button
                              type="button"
                              onClick={() => removeLaborRequirement(index)}
                              className="p-1 text-red-600 hover:text-red-800"
                              disabled={createForm.labor.length === 1}
                            >
                              <TrashIcon className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Materials */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-md font-medium text-gray-900">Materials</h4>
                      <button
                        type="button"
                        onClick={addMaterial}
                        className="inline-flex items-center px-3 py-1 bg-purple-600 text-white text-sm rounded-md hover:bg-purple-700"
                      >
                        <PlusIcon className="h-4 w-4 mr-1" />
                        Add Material
                      </button>
                    </div>
                    <div className="space-y-3">
                      {createForm.materials.map((material, index) => (
                        <div key={index} className="grid grid-cols-12 gap-2 items-end">
                          <div className="col-span-8">
                            <label className="block text-xs text-gray-500">Item</label>
                            <select
                              value={material.item_id}
                              onChange={(e) => handleMaterialChange(index, 'item_id', e.target.value)}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
                            >
                              <option value="">Select material</option>
                              {mockItems.filter(item => item.unit_cost > 0).map(item => (
                                <option key={item.item_id} value={item.item_id}>
                                  {item.item_num} - {item.description} (${item.unit_cost})
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="col-span-3">
                            <label className="block text-xs text-gray-500">Quantity</label>
                            <input
                              type="number"
                              step="0.1"
                              value={material.estimated_quantity}
                              onChange={(e) => handleMaterialChange(index, 'estimated_quantity', parseFloat(e.target.value) || 0)}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
                            />
                          </div>
                          <div className="col-span-1">
                            <button
                              type="button"
                              onClick={() => removeMaterial(index)}
                              className="p-1 text-red-600 hover:text-red-800"
                              disabled={createForm.materials.length === 1}
                            >
                              <TrashIcon className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Tools */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-md font-medium text-gray-900">Tools</h4>
                      <button
                        type="button"
                        onClick={addTool}
                        className="inline-flex items-center px-3 py-1 bg-orange-600 text-white text-sm rounded-md hover:bg-orange-700"
                      >
                        <PlusIcon className="h-4 w-4 mr-1" />
                        Add Tool
                      </button>
                    </div>
                    <div className="space-y-3">
                      {createForm.tools.map((tool, index) => (
                        <div key={index} className="grid grid-cols-12 gap-2 items-end">
                          <div className="col-span-8">
                            <label className="block text-xs text-gray-500">Tool</label>
                            <select
                              value={tool.tool_id}
                              onChange={(e) => handleToolChange(index, 'tool_id', e.target.value)}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
                            >
                              <option value="">Select tool</option>
                              {mockItems.filter(item => item.unit_cost === 0).map(item => (
                                <option key={item.item_id} value={item.item_id}>
                                  {item.item_num} - {item.description}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="col-span-3">
                            <label className="block text-xs text-gray-500">Est. Hours</label>
                            <input
                              type="number"
                              step="0.5"
                              value={tool.estimated_hours}
                              onChange={(e) => handleToolChange(index, 'estimated_hours', parseFloat(e.target.value) || 0)}
                              className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-1 focus:ring-blue-500"
                            />
                          </div>
                          <div className="col-span-1">
                            <button
                              type="button"
                              onClick={() => removeTool(index)}
                              className="p-1 text-red-600 hover:text-red-800"
                              disabled={createForm.tools.length === 1}
                            >
                              <TrashIcon className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-200">
                <button
                  onClick={() => setShowCreateForm(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateJobPlan}
                  disabled={isSubmitting}
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Creating...' : 'Create Job Plan'}
                </button>
              </div>
            </div>
          </div>
        )}
       </div>
     </div>
   );
 };
 
 export default JobPlansPage;