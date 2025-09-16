'use client';

import React, { useState } from 'react';
import {
  ShieldCheckIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  EyeIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  DocumentTextIcon,
  UserIcon,
  ComputerDesktopIcon
} from '@heroicons/react/24/outline';

interface AuditLog {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  resource: string;
  ipAddress: string;
  userAgent: string;
  status: 'success' | 'failed' | 'warning';
  details: string;
}

interface UserActivity {
  id: string;
  user: string;
  loginTime: string;
  logoutTime?: string;
  ipAddress: string;
  location: string;
  device: string;
  sessionDuration?: string;
  status: 'active' | 'ended' | 'timeout';
}

const auditLogData: AuditLog[] = [
  {
    id: '1',
    timestamp: '2024-01-15 09:30:15',
    user: 'john.doe',
    action: 'User Login',
    resource: 'Authentication System',
    ipAddress: '192.168.1.100',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    status: 'success',
    details: 'Successful login from workstation'
  },
  {
    id: '2',
    timestamp: '2024-01-15 09:25:42',
    user: 'jane.smith',
    action: 'Failed Login Attempt',
    resource: 'Authentication System',
    ipAddress: '192.168.1.105',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    status: 'failed',
    details: 'Invalid password - 3rd attempt'
  },
  {
    id: '3',
    timestamp: '2024-01-15 09:20:30',
    user: 'admin',
    action: 'User Account Created',
    resource: 'User Management',
    ipAddress: '192.168.1.50',
    userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
    status: 'success',
    details: 'Created user account: mike.wilson'
  },
  {
    id: '4',
    timestamp: '2024-01-15 09:15:18',
    user: 'sarah.johnson',
    action: 'Permission Modified',
    resource: 'Role Management',
    ipAddress: '192.168.1.75',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    status: 'warning',
    details: 'Modified permissions for Technician role'
  },
  {
    id: '5',
    timestamp: '2024-01-15 09:10:05',
    user: 'david.brown',
    action: 'Data Export',
    resource: 'Reports System',
    ipAddress: '192.168.1.120',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
    status: 'success',
    details: 'Exported maintenance report data'
  }
];

const userActivityData: UserActivity[] = [
  {
    id: '1',
    user: 'john.doe',
    loginTime: '2024-01-15 08:30:00',
    logoutTime: '2024-01-15 17:45:00',
    ipAddress: '192.168.1.100',
    location: 'Office - Floor 2',
    device: 'Windows Workstation',
    sessionDuration: '9h 15m',
    status: 'ended'
  },
  {
    id: '2',
    user: 'jane.smith',
    loginTime: '2024-01-15 09:00:00',
    ipAddress: '192.168.1.105',
    location: 'Office - Floor 1',
    device: 'Windows Laptop',
    status: 'active'
  },
  {
    id: '3',
    user: 'mike.wilson',
    loginTime: '2024-01-15 07:45:00',
    logoutTime: '2024-01-15 16:30:00',
    ipAddress: '192.168.1.110',
    location: 'Maintenance Shop',
    device: 'Tablet',
    sessionDuration: '8h 45m',
    status: 'ended'
  },
  {
    id: '4',
    user: 'sarah.johnson',
    loginTime: '2024-01-15 08:00:00',
    ipAddress: '192.168.1.75',
    location: 'IT Office',
    device: 'MacBook Pro',
    status: 'active'
  },
  {
    id: '5',
    user: 'david.brown',
    loginTime: '2024-01-14 16:30:00',
    logoutTime: '2024-01-14 16:35:00',
    ipAddress: '192.168.1.120',
    location: 'Planning Office',
    device: 'Windows Desktop',
    sessionDuration: '5m',
    status: 'timeout'
  }
];

function StatusBadge({ status, type }: { status: string; type: 'audit' | 'activity' }) {
  if (type === 'audit') {
    const config = {
      success: { color: 'bg-green-100 text-green-800', icon: CheckCircleIcon },
      failed: { color: 'bg-red-100 text-red-800', icon: XCircleIcon },
      warning: { color: 'bg-yellow-100 text-yellow-800', icon: ExclamationTriangleIcon }
    };
    const statusConfig = config[status as keyof typeof config];
    const Icon = statusConfig.icon;
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.color}`}>
        <Icon className="w-3 h-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  } else {
    const config = {
      active: { color: 'bg-green-100 text-green-800', icon: CheckCircleIcon },
      ended: { color: 'bg-gray-100 text-gray-800', icon: ClockIcon },
      timeout: { color: 'bg-red-100 text-red-800', icon: XCircleIcon }
    };
    const statusConfig = config[status as keyof typeof config];
    const Icon = statusConfig.icon;
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.color}`}>
        <Icon className="w-3 h-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  }
}

export default function AuditCompliance() {
  const [activeTab, setActiveTab] = useState<'audit' | 'activity' | 'reports'>('audit');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const filteredAuditLogs = auditLogData.filter(log => {
    const matchesSearch = log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.action.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         log.resource.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || log.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredUserActivity = userActivityData.filter(activity => {
    const matchesSearch = activity.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         activity.device.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || activity.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Audit & Compliance</h1>
            <p className="text-gray-600 mt-1">Monitor security events, user activities, and compliance reports</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center">
            <DocumentTextIcon className="h-5 w-5 mr-2" />
            Export Report
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('audit')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'audit'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <ShieldCheckIcon className="h-5 w-5 inline mr-2" />
              Security Audit Logs
            </button>
            <button
              onClick={() => setActiveTab('activity')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'activity'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <UserIcon className="h-5 w-5 inline mr-2" />
              User Activity Tracking
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'reports'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <DocumentTextIcon className="h-5 w-5 inline mr-2" />
              Compliance Reports
            </button>
          </nav>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={`Search ${activeTab === 'audit' ? 'audit logs' : activeTab === 'activity' ? 'user activities' : 'reports'}...`}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div className="flex gap-2">
            <select
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              {activeTab === 'audit' ? (
                <>
                  <option value="success">Success</option>
                  <option value="failed">Failed</option>
                  <option value="warning">Warning</option>
                </>
              ) : (
                <>
                  <option value="active">Active</option>
                  <option value="ended">Ended</option>
                  <option value="timeout">Timeout</option>
                </>
              )}
            </select>
            <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center">
              <FunnelIcon className="h-5 w-5 mr-2" />
              More Filters
            </button>
          </div>
        </div>
      </div>

      {/* Security Audit Logs Tab */}
      {activeTab === 'audit' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Timestamp
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User & Action
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Resource
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    IP Address
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAuditLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {log.timestamp}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{log.user}</div>
                      <div className="text-sm text-gray-500">{log.action}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {log.resource}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={log.status} type="audit" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {log.ipAddress}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 p-1">
                        <EyeIcon className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* User Activity Tracking Tab */}
      {activeTab === 'activity' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Session Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Location & Device
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Duration
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    IP Address
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredUserActivity.map((activity) => (
                  <tr key={activity.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8">
                          <div className="h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center">
                            <UserIcon className="h-4 w-4 text-gray-600" />
                          </div>
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{activity.user}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">Login: {activity.loginTime}</div>
                      {activity.logoutTime && (
                        <div className="text-sm text-gray-500">Logout: {activity.logoutTime}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{activity.location}</div>
                      <div className="text-sm text-gray-500 flex items-center">
                        <ComputerDesktopIcon className="h-3 w-3 mr-1" />
                        {activity.device}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {activity.sessionDuration || 'Active'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={activity.status} type="activity" />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {activity.ipAddress}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button className="text-blue-600 hover:text-blue-900 p-1">
                        <EyeIcon className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Compliance Reports Tab */}
      {activeTab === 'reports' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center mb-3">
                <DocumentTextIcon className="h-8 w-8 text-blue-600 mr-3" />
                <h3 className="text-lg font-medium text-gray-900">Security Audit Report</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">Comprehensive security audit and compliance status</p>
              <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700">
                Generate Report
              </button>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center mb-3">
                <UserIcon className="h-8 w-8 text-green-600 mr-3" />
                <h3 className="text-lg font-medium text-gray-900">User Access Report</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">User permissions and access control analysis</p>
              <button className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700">
                Generate Report
              </button>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center mb-3">
                <ClockIcon className="h-8 w-8 text-orange-600 mr-3" />
                <h3 className="text-lg font-medium text-gray-900">Activity Timeline</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">Detailed timeline of user activities and system events</p>
              <button className="w-full bg-orange-600 text-white py-2 px-4 rounded-lg hover:bg-orange-700">
                Generate Report
              </button>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center mb-3">
                <ExclamationTriangleIcon className="h-8 w-8 text-red-600 mr-3" />
                <h3 className="text-lg font-medium text-gray-900">Security Incidents</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">Failed login attempts and security violations</p>
              <button className="w-full bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700">
                Generate Report
              </button>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center mb-3">
                <ShieldCheckIcon className="h-8 w-8 text-purple-600 mr-3" />
                <h3 className="text-lg font-medium text-gray-900">Compliance Status</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">Overall compliance status and recommendations</p>
              <button className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg hover:bg-purple-700">
                Generate Report
              </button>
            </div>
            
            <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center mb-3">
                <ComputerDesktopIcon className="h-8 w-8 text-indigo-600 mr-3" />
                <h3 className="text-lg font-medium text-gray-900">Data Access History</h3>
              </div>
              <p className="text-gray-600 text-sm mb-4">Complete history of data access and modifications</p>
              <button className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700">
                Generate Report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-gray-900">{auditLogData.length}</div>
          <div className="text-sm text-gray-600">Total Audit Logs</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-green-600">{auditLogData.filter(log => log.status === 'success').length}</div>
          <div className="text-sm text-gray-600">Successful Actions</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-red-600">{auditLogData.filter(log => log.status === 'failed').length}</div>
          <div className="text-sm text-gray-600">Failed Attempts</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-blue-600">{userActivityData.filter(activity => activity.status === 'active').length}</div>
          <div className="text-sm text-gray-600">Active Sessions</div>
        </div>
      </div>
    </div>
  );
}