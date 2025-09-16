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
  PlayIcon,
  PauseIcon,
  StopIcon,
  ArrowPathIcon,
  MapPinIcon,
  CubeIcon,
  BanknotesIcon,
  ClipboardDocumentListIcon
} from '@heroicons/react/24/outline';

// Mock data based on WORKORDER and related tables
const mockWorkOrders = [
  {
    id: 'WO001',
    wonum: 'WO-2024-001',
    description: 'Replace pump seals',
    assetnum: 'PUMP-001',
    assetdescription: 'Main Water Pump',
    location: 'MAIN-PLANT',
    worktype: 'CM',
    status: 'PLANNING',
    priority: 'HIGH',
    scheduledstart: '2024-02-15T08:00:00',
    scheduledfinish: '2024-02-15T12:00:00',
    estimatedduration: 4,
    assignedto: 'John Smith',
    supervisor: 'Mike Johnson',
    crew: ['John Smith', 'Bob Wilson'],
    requiredskills: ['Mechanical', 'Hydraulics'],
    materials: [
      { itemnum: 'SEAL-001', description: 'Pump Seal Kit', quantity: 1, unitcost: 150 },
      { itemnum: 'GASKET-002', description: 'Flange Gasket', quantity: 2, unitcost: 25 }
    ],
    tools: [
      { toolnum: 'WRENCH-001', description: 'Pipe Wrench Set', quantity: 1 },
      { toolnum: 'TORQUE-001', description: 'Torque Wrench', quantity: 1 }
    ],
    laborhours: 8,
    laborrate: 75,
    totalcost: 800,
    createddate: '2024-02-01',
    createdby: 'admin',
    planningprogress: 85
  },
  {
    id: 'WO002',
    wonum: 'WO-2024-002',
    description: 'Conveyor belt maintenance',
    assetnum: 'CONV-001',
    assetdescription: 'Conveyor Belt 1',
    location: 'PROD-LINE-1',
    worktype: 'PM',
    status: 'SCHEDULED',
    priority: 'MEDIUM',
    scheduledstart: '2024-02-16T14:00:00',
    scheduledfinish: '2024-02-16T16:00:00',
    estimatedduration: 2,
    assignedto: 'Sarah Wilson',
    supervisor: 'David Brown',
    crew: ['Sarah Wilson', 'Lisa Anderson'],
    requiredskills: ['Mechanical', 'Electrical'],
    materials: [
      { itemnum: 'BELT-001', description: 'Conveyor Belt Section', quantity: 1, unitcost: 300 },
      { itemnum: 'LUBRICANT-001', description: 'Bearing Grease', quantity: 2, unitcost: 15 }
    ],
    tools: [
      { toolnum: 'ALIGN-001', description: 'Belt Alignment Tool', quantity: 1 },
      { toolnum: 'GREASE-GUN', description: 'Grease Gun', quantity: 1 }
    ],
    laborhours: 4,
    laborrate: 70,
    totalcost: 610,
    createddate: '2024-02-02',
    createdby: 'admin',
    planningprogress: 100
  },
  {
    id: 'WO003',
    wonum: 'WO-2024-003',
    description: 'HVAC filter replacement',
    assetnum: 'HVAC-001',
    assetdescription: 'HVAC System',
    location: 'MAIN-PLANT',
    worktype: 'PM',
    status: 'APPROVED',
    priority: 'LOW',
    scheduledstart: '2024-02-20T10:00:00',
    scheduledfinish: '2024-02-20T11:00:00',
    estimatedduration: 1,
    assignedto: 'Robert Davis',
    supervisor: 'Mike Johnson',
    crew: ['Robert Davis'],
    requiredskills: ['HVAC'],
    materials: [
      { itemnum: 'FILTER-001', description: 'HVAC Air Filter', quantity: 4, unitcost: 35 }
    ],
    tools: [
      { toolnum: 'LADDER-001', description: 'Step Ladder', quantity: 1 }
    ],
    laborhours: 1,
    laborrate: 65,
    totalcost: 205,
    createddate: '2024-02-03',
    createdby: 'admin',
    planningprogress: 75
  },
  {
    id: 'WO004',
    wonum: 'WO-2024-004',
    description: 'Robot calibration',
    assetnum: 'ROBOT-001',
    assetdescription: 'Assembly Robot 1',
    location: 'PROD-LINE-1',
    worktype: 'CM',
    status: 'PLANNING',
    priority: 'HIGH',
    scheduledstart: '2024-02-18T09:00:00',
    scheduledfinish: '2024-02-18T17:00:00',
    estimatedduration: 8,
    assignedto: 'David Brown',
    supervisor: 'Sarah Wilson',
    crew: ['David Brown', 'Lisa Anderson'],
    requiredskills: ['Robotics', 'Programming'],
    materials: [
      { itemnum: 'SENSOR-001', description: 'Position Sensor', quantity: 2, unitcost: 200 }
    ],
    tools: [
      { toolnum: 'LAPTOP-001', description: 'Programming Laptop', quantity: 1 },
      { toolnum: 'CALIB-001', description: 'Calibration Kit', quantity: 1 }
    ],
    laborhours: 16,
    laborrate: 85,
    totalcost: 1760,
    createddate: '2024-02-04',
    createdby: 'admin',
    planningprogress: 60
  }
];

const WorkPlanningPage = () => {
  const [workOrders, setWorkOrders] = useState(mockWorkOrders);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [priorityFilter, setPriorityFilter] = useState('ALL');
  const [worktypeFilter, setWorktypeFilter] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [selectedWorkOrder, setSelectedWorkOrder] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showPlanningModal, setPlanningModal] = useState(false);
  const [showResourceModal, setShowResourceModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  // Filter work orders
  const filteredWorkOrders = workOrders.filter(wo => {
    const matchesSearch = wo.wonum.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         wo.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         wo.assetnum.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         wo.assignedto.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || wo.status === statusFilter;
    const matchesPriority = priorityFilter === 'ALL' || wo.priority === priorityFilter;
    const matchesWorktype = worktypeFilter === 'ALL' || wo.worktype === worktypeFilter;
    
    return matchesSearch && matchesStatus && matchesPriority && matchesWorktype;
  });

  // Pagination
  const totalPages = Math.ceil(filteredWorkOrders.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedWorkOrders = filteredWorkOrders.slice(startIndex, startIndex + itemsPerPage);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PLANNING': return 'bg-yellow-100 text-yellow-800';
      case 'SCHEDULED': return 'bg-blue-100 text-blue-800';
      case 'APPROVED': return 'bg-green-100 text-green-800';
      case 'INPROG': return 'bg-purple-100 text-purple-800';
      case 'COMP': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'HIGH': return 'bg-red-100 text-red-800';
      case 'MEDIUM': return 'bg-yellow-100 text-yellow-800';
      case 'LOW': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 60) return 'bg-yellow-500';
    if (progress >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleViewDetails = (workOrder: any) => {
    setSelectedWorkOrder(workOrder);
    setShowDetailsModal(true);
  };

  const handlePlanWork = (workOrder: any) => {
    setSelectedWorkOrder(workOrder);
    setPlanningModal(true);
  };

  const handleResourcePlanning = (workOrder: any) => {
    setSelectedWorkOrder(workOrder);
    setShowResourceModal(true);
  };

  const handleScheduling = (workOrder: any) => {
    setSelectedWorkOrder(workOrder);
    setShowScheduleModal(true);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Work Planning</h1>
        <p className="text-gray-600">Plan and schedule work orders, allocate resources, and manage work execution</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <ClipboardDocumentListIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Work Orders</p>
              <p className="text-2xl font-bold text-gray-900">{workOrders.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <ClockIcon className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">In Planning</p>
              <p className="text-2xl font-bold text-gray-900">
                {workOrders.filter(wo => wo.status === 'PLANNING').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CalendarIcon className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Scheduled</p>
              <p className="text-2xl font-bold text-gray-900">
                {workOrders.filter(wo => wo.status === 'SCHEDULED').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <BanknotesIcon className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Cost</p>
              <p className="text-2xl font-bold text-gray-900">
                ${workOrders.reduce((sum, wo) => sum + wo.totalcost, 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

       {/* Search and Filters */}
       <div className="bg-white rounded-lg shadow mb-6">
         <div className="p-6">
           <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
             <div className="md:col-span-2">
               <div className="relative">
                 <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                 <input
                   type="text"
                   placeholder="Search work orders..."
                   className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                   value={searchTerm}
                   onChange={(e) => setSearchTerm(e.target.value)}
                 />
               </div>
             </div>
             <div>
               <select
                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                 value={statusFilter}
                 onChange={(e) => setStatusFilter(e.target.value)}
               >
                 <option value="ALL">All Status</option>
                 <option value="PLANNING">Planning</option>
                 <option value="SCHEDULED">Scheduled</option>
                 <option value="APPROVED">Approved</option>
                 <option value="INPROG">In Progress</option>
                 <option value="COMP">Completed</option>
               </select>
             </div>
             <div>
               <select
                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                 value={priorityFilter}
                 onChange={(e) => setPriorityFilter(e.target.value)}
               >
                 <option value="ALL">All Priority</option>
                 <option value="HIGH">High</option>
                 <option value="MEDIUM">Medium</option>
                 <option value="LOW">Low</option>
               </select>
             </div>
             <div>
               <select
                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                 value={worktypeFilter}
                 onChange={(e) => setWorktypeFilter(e.target.value)}
               >
                 <option value="ALL">All Work Type</option>
                 <option value="CM">Corrective</option>
                 <option value="PM">Preventive</option>
                 <option value="PD">Predictive</option>
               </select>
             </div>
           </div>
         </div>
       </div>

       {/* Work Orders Table */}
       <div className="bg-white rounded-lg shadow">
         <div className="px-6 py-4 border-b border-gray-200">
           <div className="flex justify-between items-center">
             <h2 className="text-lg font-semibold text-gray-900">Work Orders</h2>
             <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center">
               <PlusIcon className="h-5 w-5 mr-2" />
               New Work Order
             </button>
           </div>
         </div>
         <div className="overflow-x-auto">
           <table className="min-w-full divide-y divide-gray-200">
             <thead className="bg-gray-50">
               <tr>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Work Order</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Asset</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Scheduled</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Assigned To</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Progress</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cost</th>
                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
               </tr>
             </thead>
             <tbody className="bg-white divide-y divide-gray-200">
               {paginatedWorkOrders.map((workOrder) => (
                 <tr key={workOrder.id} className="hover:bg-gray-50">
                   <td className="px-6 py-4 whitespace-nowrap">
                     <div>
                       <div className="text-sm font-medium text-gray-900">{workOrder.wonum}</div>
                       <div className="text-sm text-gray-500">{workOrder.description}</div>
                     </div>
                   </td>
                   <td className="px-6 py-4 whitespace-nowrap">
                     <div>
                       <div className="text-sm font-medium text-gray-900">{workOrder.assetnum}</div>
                       <div className="text-sm text-gray-500">{workOrder.assetdescription}</div>
                     </div>
                   </td>
                   <td className="px-6 py-4 whitespace-nowrap">
                     <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(workOrder.status)}`}>
                       {workOrder.status}
                     </span>
                   </td>
                   <td className="px-6 py-4 whitespace-nowrap">
                     <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(workOrder.priority)}`}>
                       {workOrder.priority}
                     </span>
                   </td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                     {formatDate(workOrder.scheduledstart)}
                   </td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                     {workOrder.assignedto}
                   </td>
                   <td className="px-6 py-4 whitespace-nowrap">
                     <div className="flex items-center">
                       <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                         <div
                           className={`h-2 rounded-full ${getProgressColor(workOrder.planningprogress)}`}
                           style={{ width: `${workOrder.planningprogress}%` }}
                         ></div>
                       </div>
                       <span className="text-sm text-gray-600">{workOrder.planningprogress}%</span>
                     </div>
                   </td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                     ${workOrder.totalcost.toLocaleString()}
                   </td>
                   <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                     <div className="flex space-x-2">
                       <button
                         onClick={() => handleViewDetails(workOrder)}
                         className="text-blue-600 hover:text-blue-900"
                         title="View Details"
                       >
                         <EyeIcon className="h-5 w-5" />
                       </button>
                       <button
                         onClick={() => handlePlanWork(workOrder)}
                         className="text-green-600 hover:text-green-900"
                         title="Plan Work"
                       >
                         <CogIcon className="h-5 w-5" />
                       </button>
                       <button
                         onClick={() => handleResourcePlanning(workOrder)}
                         className="text-purple-600 hover:text-purple-900"
                         title="Resource Planning"
                       >
                         <UserGroupIcon className="h-5 w-5" />
                       </button>
                       <button
                         onClick={() => handleScheduling(workOrder)}
                         className="text-orange-600 hover:text-orange-900"
                         title="Schedule Work"
                       >
                         <CalendarIcon className="h-5 w-5" />
                       </button>
                     </div>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
         </div>
       </div>

       {/* Pagination */}
       <div className="mt-6 flex items-center justify-between">
         <div className="text-sm text-gray-700">
           Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredWorkOrders.length)} of {filteredWorkOrders.length} results
         </div>
         <div className="flex space-x-2">
           <button
             onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
             disabled={currentPage === 1}
             className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
           >
             Previous
           </button>
           {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
             <button
               key={page}
               onClick={() => setCurrentPage(page)}
               className={`px-3 py-2 border rounded-lg text-sm font-medium ${
                 currentPage === page
                   ? 'bg-blue-600 text-white border-blue-600'
                   : 'border-gray-300 text-gray-700 hover:bg-gray-50'
               }`}
             >
               {page}
             </button>
           ))}
           <button
             onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
             disabled={currentPage === totalPages}
             className="px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
           >
             Next
           </button>
         </div>
       </div>
     </div>
   );
 };

 export default WorkPlanningPage;