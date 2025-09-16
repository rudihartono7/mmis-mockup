'use client';

import React, { useState } from 'react';
import {
  ComputerDesktopIcon,
  DevicePhoneMobileIcon,
  ClockIcon,
  MapPinIcon,
  XMarkIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  UserIcon,
  GlobeAltIcon,
  ShieldCheckIcon,
  EyeIcon,
  MagnifyingGlassIcon,
  FunnelIcon
} from '@heroicons/react/24/outline';

interface UserSession {
  id: string;
  user: string;
  deviceType: 'desktop' | 'mobile' | 'tablet';
  browser: string;
  ipAddress: string;
  location: string;
  loginTime: string;
  lastActivity: string;
  status: 'active' | 'idle' | 'expired';
  duration: string;
  isCurrentSession?: boolean;
}

interface SessionSummary {
  totalActiveSessions: number;
  totalUsers: number;
  averageSessionDuration: string;
  mostActiveUser: string;
  peakHour: string;
  securityAlerts: number;
}

const userSessions: UserSession[] = [
  {
    id: '1',
    user: 'john.doe',
    deviceType: 'desktop',
    browser: 'Chrome 120.0',
    ipAddress: '192.168.1.100',
    location: 'New York, US',
    loginTime: '2024-01-15 08:30:00',
    lastActivity: '2024-01-15 10:45:30',
    status: 'active',
    duration: '2h 15m',
    isCurrentSession: true
  },
  {
    id: '2',
    user: 'jane.smith',
    deviceType: 'mobile',
    browser: 'Safari 17.0',
    ipAddress: '192.168.1.105',
    location: 'Los Angeles, US',
    loginTime: '2024-01-15 09:15:00',
    lastActivity: '2024-01-15 10:40:15',
    status: 'active',
    duration: '1h 25m'
  },
  {
    id: '3',
    user: 'mike.wilson',
    deviceType: 'desktop',
    browser: 'Firefox 121.0',
    ipAddress: '192.168.1.110',
    location: 'Chicago, US',
    loginTime: '2024-01-15 07:45:00',
    lastActivity: '2024-01-15 10:30:45',
    status: 'idle',
    duration: '2h 45m'
  },
  {
    id: '4',
    user: 'sarah.johnson',
    deviceType: 'tablet',
    browser: 'Safari 17.0',
    ipAddress: '192.168.1.75',
    location: 'Miami, US',
    loginTime: '2024-01-15 09:30:00',
    lastActivity: '2024-01-15 10:35:20',
    status: 'active',
    duration: '1h 5m'
  },
  {
    id: '5',
    user: 'david.brown',
    deviceType: 'desktop',
    browser: 'Edge 120.0',
    ipAddress: '192.168.1.120',
    location: 'Seattle, US',
    loginTime: '2024-01-15 08:00:00',
    lastActivity: '2024-01-15 09:15:30',
    status: 'expired',
    duration: '1h 15m'
  },
  {
    id: '6',
    user: 'lisa.garcia',
    deviceType: 'mobile',
    browser: 'Chrome Mobile 120.0',
    ipAddress: '192.168.1.85',
    location: 'Phoenix, US',
    loginTime: '2024-01-15 09:45:00',
    lastActivity: '2024-01-15 10:42:10',
    status: 'active',
    duration: '57m'
  },
  {
    id: '7',
    user: 'robert.taylor',
    deviceType: 'desktop',
    browser: 'Chrome 120.0',
    ipAddress: '192.168.1.95',
    location: 'Denver, US',
    loginTime: '2024-01-15 08:15:00',
    lastActivity: '2024-01-15 10:20:45',
    status: 'idle',
    duration: '2h 5m'
  },
  {
    id: '8',
    user: 'emily.davis',
    deviceType: 'desktop',
    browser: 'Safari 17.0',
    ipAddress: '192.168.1.65',
    location: 'Boston, US',
    loginTime: '2024-01-15 09:00:00',
    lastActivity: '2024-01-15 10:44:30',
    status: 'active',
    duration: '1h 44m'
  }
];

const sessionSummary: SessionSummary = {
  totalActiveSessions: 6,
  totalUsers: 8,
  averageSessionDuration: '1h 42m',
  mostActiveUser: 'john.doe',
  peakHour: '9:00 AM',
  securityAlerts: 2
};

function DeviceIcon({ deviceType }: { deviceType: UserSession['deviceType'] }) {
  switch (deviceType) {
    case 'desktop':
      return <ComputerDesktopIcon className="h-5 w-5 text-gray-500" />;
    case 'mobile':
      return <DevicePhoneMobileIcon className="h-5 w-5 text-gray-500" />;
    case 'tablet':
      return <DevicePhoneMobileIcon className="h-5 w-5 text-gray-500" />;
    default:
      return <ComputerDesktopIcon className="h-5 w-5 text-gray-500" />;
  }
}

function StatusBadge({ status }: { status: UserSession['status'] }) {
  const config = {
    active: { color: 'bg-green-100 text-green-800', text: 'Active' },
    idle: { color: 'bg-yellow-100 text-yellow-800', text: 'Idle' },
    expired: { color: 'bg-red-100 text-red-800', text: 'Expired' }
  };
  
  const statusConfig = config[status];
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.color}`}>
      {statusConfig.text}
    </span>
  );
}

export default function SessionManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedDevice, setSelectedDevice] = useState<string>('all');
  const [showTerminateModal, setShowTerminateModal] = useState<string | null>(null);

  const filteredSessions = userSessions.filter(session => {
    const matchesSearch = session.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         session.ipAddress.includes(searchTerm) ||
                         session.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || session.status === selectedStatus;
    const matchesDevice = selectedDevice === 'all' || session.deviceType === selectedDevice;
    
    return matchesSearch && matchesStatus && matchesDevice;
  });

  const handleTerminateSession = (sessionId: string) => {
    // Handle session termination logic here
    console.log('Terminating session:', sessionId);
    setShowTerminateModal(null);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Session Management</h1>
            <p className="text-gray-600 mt-1">Monitor and manage active user sessions</p>
          </div>
          <div className="flex space-x-3">
            <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center">
              <FunnelIcon className="h-5 w-5 mr-2" />
              Advanced Filter
            </button>
            <button className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center">
              <XMarkIcon className="h-5 w-5 mr-2" />
              Terminate All Idle
            </button>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-green-600">{sessionSummary.totalActiveSessions}</div>
          <div className="text-sm text-gray-600">Active Sessions</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-blue-600">{sessionSummary.totalUsers}</div>
          <div className="text-sm text-gray-600">Total Users</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-lg font-bold text-purple-600">{sessionSummary.averageSessionDuration}</div>
          <div className="text-sm text-gray-600">Avg Duration</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-sm font-medium text-gray-900">{sessionSummary.mostActiveUser}</div>
          <div className="text-sm text-gray-600">Most Active</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-lg font-bold text-orange-600">{sessionSummary.peakHour}</div>
          <div className="text-sm text-gray-600">Peak Hour</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-red-600">{sessionSummary.securityAlerts}</div>
          <div className="text-sm text-gray-600">Security Alerts</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search users, IP, or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="idle">Idle</option>
              <option value="expired">Expired</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Device Type</label>
            <select
              value={selectedDevice}
              onChange={(e) => setSelectedDevice(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Devices</option>
              <option value="desktop">Desktop</option>
              <option value="mobile">Mobile</option>
              <option value="tablet">Tablet</option>
            </select>
          </div>
        </div>
      </div>

      {/* Sessions Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            Active Sessions ({filteredSessions.length} sessions)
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
                  Device & Browser
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Login Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Activity
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Duration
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
              {filteredSessions.map((session) => (
                <tr key={session.id} className={`hover:bg-gray-50 ${session.isCurrentSession ? 'bg-blue-50' : ''}`}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <UserIcon className="h-5 w-5 text-gray-400 mr-2" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {session.user}
                          {session.isCurrentSession && (
                            <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-100 text-blue-800">
                              Current
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-gray-500">{session.ipAddress}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <DeviceIcon deviceType={session.deviceType} />
                      <div className="ml-2">
                        <div className="text-sm text-gray-900 capitalize">{session.deviceType}</div>
                        <div className="text-sm text-gray-500">{session.browser}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <MapPinIcon className="h-4 w-4 text-gray-400 mr-1" />
                      {session.location}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <ClockIcon className="h-4 w-4 text-gray-400 mr-1" />
                      {session.loginTime}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {session.lastActivity}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {session.duration}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={session.status} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900 flex items-center">
                        <EyeIcon className="h-4 w-4 mr-1" />
                        View
                      </button>
                      {!session.isCurrentSession && (
                        <button 
                          onClick={() => setShowTerminateModal(session.id)}
                          className="text-red-600 hover:text-red-900 flex items-center"
                        >
                          <XMarkIcon className="h-4 w-4 mr-1" />
                          Terminate
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredSessions.length === 0 && (
          <div className="text-center py-12">
            <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No sessions found</h3>
            <p className="mt-1 text-sm text-gray-500">Try adjusting your search criteria or filters.</p>
          </div>
        )}
      </div>

      {/* Terminate Session Modal */}
      {showTerminateModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3 text-center">
              <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-red-500" />
              <h3 className="text-lg font-medium text-gray-900 mt-2">Terminate Session</h3>
              <div className="mt-2 px-7 py-3">
                <p className="text-sm text-gray-500">
                  Are you sure you want to terminate this user session? This action cannot be undone and the user will be logged out immediately.
                </p>
              </div>
              <div className="flex justify-center space-x-3 mt-4">
                <button
                  onClick={() => setShowTerminateModal(null)}
                  className="px-4 py-2 bg-gray-300 text-gray-800 text-sm font-medium rounded-md hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleTerminateSession(showTerminateModal)}
                  className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700"
                >
                  Terminate
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pagination */}
      {filteredSessions.length > 0 && (
        <div className="mt-6 flex items-center justify-between">
          <div className="text-sm text-gray-700">
            Showing <span className="font-medium">1</span> to <span className="font-medium">{Math.min(10, filteredSessions.length)}</span> of{' '}
            <span className="font-medium">{filteredSessions.length}</span> results
          </div>
          <div className="flex space-x-2">
            <button className="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
              Previous
            </button>
            <button className="px-3 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700">
              1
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