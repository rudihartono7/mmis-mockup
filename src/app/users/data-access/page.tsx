'use client';

import React, { useState } from 'react';
import {
  DocumentTextIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  ArrowDownTrayIcon,
  ClockIcon,
  UserIcon,
  ComputerDesktopIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
  CalendarDaysIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';

interface DataAccessLog {
  id: string;
  user: string;
  action: 'view' | 'edit' | 'delete' | 'download' | 'create';
  resource: string;
  resourceType: 'work_order' | 'asset' | 'inventory' | 'user' | 'report' | 'settings';
  timestamp: string;
  ipAddress: string;
  userAgent: string;
  success: boolean;
  details?: string;
}

interface AccessSummary {
  totalAccess: number;
  successfulAccess: number;
  failedAccess: number;
  uniqueUsers: number;
  topResource: string;
  topUser: string;
}

const accessLogs: DataAccessLog[] = [
  {
    id: '1',
    user: 'john.doe',
    action: 'view',
    resource: 'Work Order #WO-2024-001',
    resourceType: 'work_order',
    timestamp: '2024-01-15 10:30:45',
    ipAddress: '192.168.1.100',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    success: true
  },
  {
    id: '2',
    user: 'jane.smith',
    action: 'edit',
    resource: 'Asset #PUMP-001',
    resourceType: 'asset',
    timestamp: '2024-01-15 10:25:30',
    ipAddress: '192.168.1.105',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
    success: true
  },
  {
    id: '3',
    user: 'mike.wilson',
    action: 'download',
    resource: 'Maintenance Report - January 2024',
    resourceType: 'report',
    timestamp: '2024-01-15 10:20:15',
    ipAddress: '192.168.1.110',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    success: true
  },
  {
    id: '4',
    user: 'sarah.johnson',
    action: 'view',
    resource: 'User Settings',
    resourceType: 'settings',
    timestamp: '2024-01-15 10:15:20',
    ipAddress: '192.168.1.75',
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
    success: false,
    details: 'Access denied - insufficient permissions'
  },
  {
    id: '5',
    user: 'david.brown',
    action: 'create',
    resource: 'Work Order #WO-2024-002',
    resourceType: 'work_order',
    timestamp: '2024-01-15 10:10:10',
    ipAddress: '192.168.1.120',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    success: true
  },
  {
    id: '6',
    user: 'lisa.garcia',
    action: 'delete',
    resource: 'Inventory Item #INV-001',
    resourceType: 'inventory',
    timestamp: '2024-01-15 10:05:55',
    ipAddress: '192.168.1.85',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
    success: false,
    details: 'Operation failed - item has dependencies'
  },
  {
    id: '7',
    user: 'robert.taylor',
    action: 'view',
    resource: 'Asset Maintenance History',
    resourceType: 'asset',
    timestamp: '2024-01-15 09:55:30',
    ipAddress: '192.168.1.95',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    success: true
  },
  {
    id: '8',
    user: 'emily.davis',
    action: 'edit',
    resource: 'User Profile - mike.wilson',
    resourceType: 'user',
    timestamp: '2024-01-15 09:50:45',
    ipAddress: '192.168.1.65',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
    success: true
  }
];

const accessSummary: AccessSummary = {
  totalAccess: 156,
  successfulAccess: 142,
  failedAccess: 14,
  uniqueUsers: 24,
  topResource: 'Work Orders',
  topUser: 'john.doe'
};

function ActionBadge({ action }: { action: DataAccessLog['action'] }) {
  const config = {
    view: { color: 'bg-blue-100 text-blue-800', icon: EyeIcon, text: 'View' },
    edit: { color: 'bg-yellow-100 text-yellow-800', icon: PencilIcon, text: 'Edit' },
    delete: { color: 'bg-red-100 text-red-800', icon: TrashIcon, text: 'Delete' },
    download: { color: 'bg-green-100 text-green-800', icon: ArrowDownTrayIcon, text: 'Download' },
    create: { color: 'bg-purple-100 text-purple-800', icon: DocumentTextIcon, text: 'Create' }
  };
  
  const actionConfig = config[action];
  const Icon = actionConfig.icon;
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${actionConfig.color}`}>
      <Icon className="w-3 h-3 mr-1" />
      {actionConfig.text}
    </span>
  );
}

function ResourceTypeBadge({ type }: { type: DataAccessLog['resourceType'] }) {
  const config = {
    work_order: { color: 'bg-indigo-100 text-indigo-800', text: 'Work Order' },
    asset: { color: 'bg-green-100 text-green-800', text: 'Asset' },
    inventory: { color: 'bg-orange-100 text-orange-800', text: 'Inventory' },
    user: { color: 'bg-purple-100 text-purple-800', text: 'User' },
    report: { color: 'bg-pink-100 text-pink-800', text: 'Report' },
    settings: { color: 'bg-gray-100 text-gray-800', text: 'Settings' }
  };
  
  const typeConfig = config[type];
  
  return (
    <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${typeConfig.color}`}>
      {typeConfig.text}
    </span>
  );
}

function StatusBadge({ success }: { success: boolean }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
      success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
    }`}>
      {success ? (
        <CheckCircleIcon className="w-3 h-3 mr-1" />
      ) : (
        <XCircleIcon className="w-3 h-3 mr-1" />
      )}
      {success ? 'Success' : 'Failed'}
    </span>
  );
}

export default function DataAccessHistory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAction, setSelectedAction] = useState<string>('all');
  const [selectedResourceType, setSelectedResourceType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [dateRange, setDateRange] = useState<string>('today');

  const filteredLogs = accessLogs.filter(log => {
    const matchesSearch = log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.resource.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.ipAddress.includes(searchTerm);
    const matchesAction = selectedAction === 'all' || log.action === selectedAction;
    const matchesResourceType = selectedResourceType === 'all' || log.resourceType === selectedResourceType;
    const matchesStatus = selectedStatus === 'all' || 
                         (selectedStatus === 'success' && log.success) ||
                         (selectedStatus === 'failed' && !log.success);
    
    return matchesSearch && matchesAction && matchesResourceType && matchesStatus;
  });

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Data Access History</h1>
            <p className="text-gray-600 mt-1">Monitor and audit all data access activities</p>
          </div>
          <div className="flex space-x-3">
            <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center">
              <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
              Export Logs
            </button>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center">
              <FunnelIcon className="h-5 w-5 mr-2" />
              Advanced Filter
            </button>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-blue-600">{accessSummary.totalAccess}</div>
          <div className="text-sm text-gray-600">Total Access</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-green-600">{accessSummary.successfulAccess}</div>
          <div className="text-sm text-gray-600">Successful</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-red-600">{accessSummary.failedAccess}</div>
          <div className="text-sm text-gray-600">Failed</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-purple-600">{accessSummary.uniqueUsers}</div>
          <div className="text-sm text-gray-600">Unique Users</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-sm font-medium text-gray-900">{accessSummary.topResource}</div>
          <div className="text-sm text-gray-600">Top Resource</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-sm font-medium text-gray-900">{accessSummary.topUser}</div>
          <div className="text-sm text-gray-600">Most Active User</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search users, resources, or IP..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Action</label>
            <select
              value={selectedAction}
              onChange={(e) => setSelectedAction(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Actions</option>
              <option value="view">View</option>
              <option value="edit">Edit</option>
              <option value="create">Create</option>
              <option value="delete">Delete</option>
              <option value="download">Download</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Resource Type</label>
            <select
              value={selectedResourceType}
              onChange={(e) => setSelectedResourceType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Types</option>
              <option value="work_order">Work Orders</option>
              <option value="asset">Assets</option>
              <option value="inventory">Inventory</option>
              <option value="user">Users</option>
              <option value="report">Reports</option>
              <option value="settings">Settings</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="success">Success</option>
              <option value="failed">Failed</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
          </div>
        </div>
      </div>

      {/* Access Logs Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            Access Logs ({filteredLogs.length} records)
          </h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  User
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Action
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Resource
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Timestamp
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  IP Address
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Details
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <UserIcon className="h-5 w-5 text-gray-400 mr-2" />
                      <span className="text-sm font-medium text-gray-900">{log.user}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <ActionBadge action={log.action} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 max-w-xs truncate" title={log.resource}>
                      {log.resource}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <ResourceTypeBadge type={log.resourceType} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <ClockIcon className="h-4 w-4 text-gray-400 mr-1" />
                      {log.timestamp}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <ComputerDesktopIcon className="h-4 w-4 text-gray-400 mr-1" />
                      {log.ipAddress}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge success={log.success} />
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-500 max-w-xs truncate" title={log.details}>
                      {log.details || '-'}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredLogs.length === 0 && (
          <div className="text-center py-12">
            <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No access logs found</h3>
            <p className="mt-1 text-sm text-gray-500">Try adjusting your search criteria or filters.</p>
          </div>
        )}
      </div>

      {/* Pagination */}
      {filteredLogs.length > 0 && (
        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Showing <span className="font-medium">1</span> to <span className="font-medium">{Math.min(10, filteredLogs.length)}</span> of{' '}
            <span className="font-medium">{filteredLogs.length}</span> results
          </div>
          <div className="flex space-x-2">
            <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
              Previous
            </button>
            <button className="px-3 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700">
              1
            </button>
            <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
              2
            </button>
            <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}