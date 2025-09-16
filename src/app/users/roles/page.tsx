'use client';

import React, { useState } from 'react';
import {
  ShieldCheckIcon,
  UserGroupIcon,
  KeyIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  ClockIcon,
  UserIcon
} from '@heroicons/react/24/outline';

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  userCount: number;
  status: 'active' | 'inactive';
  createdBy: string;
  createdAt: string;
  lastModified: string;
  isSystemRole: boolean;
}

interface Permission {
  id: string;
  name: string;
  category: string;
  description: string;
}

const roles: Role[] = [
  {
    id: '1',
    name: 'Super Administrator',
    description: 'Full system access with all permissions',
    permissions: ['user_management', 'system_settings', 'data_export', 'audit_logs', 'role_management'],
    userCount: 2,
    status: 'active',
    createdBy: 'system',
    createdAt: '2024-01-01 00:00:00',
    lastModified: '2024-01-15 10:30:00',
    isSystemRole: true
  },
  {
    id: '2',
    name: 'Maintenance Manager',
    description: 'Manage maintenance operations and work orders',
    permissions: ['work_order_management', 'asset_management', 'inventory_view', 'reports_view'],
    userCount: 5,
    status: 'active',
    createdBy: 'admin',
    createdAt: '2024-01-02 09:15:00',
    lastModified: '2024-01-14 14:20:00',
    isSystemRole: false
  },
  {
    id: '3',
    name: 'Technician',
    description: 'Execute maintenance tasks and update work orders',
    permissions: ['work_order_execute', 'asset_view', 'inventory_view'],
    userCount: 12,
    status: 'active',
    createdBy: 'admin',
    createdAt: '2024-01-02 09:20:00',
    lastModified: '2024-01-12 11:45:00',
    isSystemRole: false
  },
  {
    id: '4',
    name: 'Inventory Manager',
    description: 'Manage inventory, parts, and procurement',
    permissions: ['inventory_management', 'procurement', 'vendor_management', 'reports_view'],
    userCount: 3,
    status: 'active',
    createdBy: 'admin',
    createdAt: '2024-01-03 10:30:00',
    lastModified: '2024-01-13 16:15:00',
    isSystemRole: false
  },
  {
    id: '5',
    name: 'Viewer',
    description: 'Read-only access to reports and dashboards',
    permissions: ['dashboard_view', 'reports_view'],
    userCount: 8,
    status: 'active',
    createdBy: 'admin',
    createdAt: '2024-01-04 11:00:00',
    lastModified: '2024-01-10 09:30:00',
    isSystemRole: false
  },
  {
    id: '6',
    name: 'Legacy Role',
    description: 'Deprecated role for old system compatibility',
    permissions: ['legacy_access'],
    userCount: 0,
    status: 'inactive',
    createdBy: 'system',
    createdAt: '2023-12-01 00:00:00',
    lastModified: '2024-01-01 00:00:00',
    isSystemRole: true
  }
];

const availablePermissions: Permission[] = [
  { id: 'user_management', name: 'User Management', category: 'Administration', description: 'Create, edit, and delete users' },
  { id: 'role_management', name: 'Role Management', category: 'Administration', description: 'Manage roles and permissions' },
  { id: 'system_settings', name: 'System Settings', category: 'Administration', description: 'Configure system settings' },
  { id: 'work_order_management', name: 'Work Order Management', category: 'Maintenance', description: 'Create and manage work orders' },
  { id: 'work_order_execute', name: 'Work Order Execution', category: 'Maintenance', description: 'Execute and update work orders' },
  { id: 'asset_management', name: 'Asset Management', category: 'Assets', description: 'Manage assets and equipment' },
  { id: 'asset_view', name: 'Asset View', category: 'Assets', description: 'View asset information' },
  { id: 'inventory_management', name: 'Inventory Management', category: 'Inventory', description: 'Manage inventory and parts' },
  { id: 'inventory_view', name: 'Inventory View', category: 'Inventory', description: 'View inventory information' },
  { id: 'procurement', name: 'Procurement', category: 'Inventory', description: 'Manage procurement and purchasing' },
  { id: 'vendor_management', name: 'Vendor Management', category: 'Inventory', description: 'Manage vendors and suppliers' },
  { id: 'reports_view', name: 'Reports View', category: 'Reports', description: 'View and generate reports' },
  { id: 'dashboard_view', name: 'Dashboard View', category: 'Reports', description: 'View dashboards and KPIs' },
  { id: 'data_export', name: 'Data Export', category: 'Data', description: 'Export system data' },
  { id: 'audit_logs', name: 'Audit Logs', category: 'Security', description: 'View audit logs and security events' },
  { id: 'legacy_access', name: 'Legacy Access', category: 'Legacy', description: 'Access to legacy system features' }
];

function StatusBadge({ status }: { status: Role['status'] }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
      status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
    }`}>
      {status === 'active' ? (
        <CheckCircleIcon className="w-3 h-3 mr-1" />
      ) : (
        <XCircleIcon className="w-3 h-3 mr-1" />
      )}
      {status === 'active' ? 'Active' : 'Inactive'}
    </span>
  );
}

function PermissionBadge({ permission }: { permission: string }) {
  const permissionData = availablePermissions.find(p => p.id === permission);
  if (!permissionData) return null;
  
  const categoryColors = {
    'Administration': 'bg-red-100 text-red-800',
    'Maintenance': 'bg-blue-100 text-blue-800',
    'Assets': 'bg-green-100 text-green-800',
    'Inventory': 'bg-yellow-100 text-yellow-800',
    'Reports': 'bg-purple-100 text-purple-800',
    'Data': 'bg-indigo-100 text-indigo-800',
    'Security': 'bg-orange-100 text-orange-800',
    'Legacy': 'bg-gray-100 text-gray-800'
  };
  
  return (
    <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
      categoryColors[permissionData.category as keyof typeof categoryColors] || 'bg-gray-100 text-gray-800'
    }`}>
      {permissionData.name}
    </span>
  );
}

export default function RoleManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState<string | null>(null);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);

  const filteredRoles = roles.filter(role => {
    const matchesSearch = role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         role.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || role.status === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  const handleDeleteRole = (roleId: string) => {
    // Handle role deletion logic here
    console.log('Deleting role:', roleId);
    setShowDeleteModal(null);
  };

  const totalUsers = roles.reduce((sum, role) => sum + role.userCount, 0);
  const activeRoles = roles.filter(role => role.status === 'active').length;
  const systemRoles = roles.filter(role => role.isSystemRole).length;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Role Management</h1>
            <p className="text-gray-600 mt-1">Manage user roles and permissions</p>
          </div>
          <div className="flex space-x-3">
            <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 flex items-center">
              <FunnelIcon className="h-5 w-5 mr-2" />
              Filter
            </button>
            <button 
              onClick={() => setShowCreateModal(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center"
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              Create Role
            </button>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-blue-600">{roles.length}</div>
          <div className="text-sm text-gray-600">Total Roles</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-green-600">{activeRoles}</div>
          <div className="text-sm text-gray-600">Active Roles</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-purple-600">{totalUsers}</div>
          <div className="text-sm text-gray-600">Total Users</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-orange-600">{systemRoles}</div>
          <div className="text-sm text-gray-600">System Roles</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
            <div className="relative">
              <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search roles..."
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
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>

      {/* Roles Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-medium text-gray-900">
            Roles ({filteredRoles.length} roles)
          </h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Permissions
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Users
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Modified
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredRoles.map((role) => (
                <tr key={role.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <ShieldCheckIcon className="h-5 w-5 text-gray-400 mr-2" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {role.name}
                          {role.isSystemRole && (
                            <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                              System
                            </span>
                          )}
                        </div>
                        <div className="text-sm text-gray-500">Created by {role.createdBy}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 max-w-xs truncate" title={role.description}>
                      {role.description}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1 max-w-xs">
                      {role.permissions.slice(0, 3).map((permission) => (
                        <PermissionBadge key={permission} permission={permission} />
                      ))}
                      {role.permissions.length > 3 && (
                        <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800">
                          +{role.permissions.length - 3} more
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <UserGroupIcon className="h-4 w-4 text-gray-400 mr-1" />
                      {role.userCount}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={role.status} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-900">
                      <ClockIcon className="h-4 w-4 text-gray-400 mr-1" />
                      {role.lastModified}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => setSelectedRole(role)}
                        className="text-blue-600 hover:text-blue-900 flex items-center"
                      >
                        <EyeIcon className="h-4 w-4 mr-1" />
                        View
                      </button>
                      {!role.isSystemRole && (
                        <>
                          <button className="text-green-600 hover:text-green-900 flex items-center">
                            <PencilIcon className="h-4 w-4 mr-1" />
                            Edit
                          </button>
                          <button 
                            onClick={() => setShowDeleteModal(role.id)}
                            className="text-red-600 hover:text-red-900 flex items-center"
                          >
                            <TrashIcon className="h-4 w-4 mr-1" />
                            Delete
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredRoles.length === 0 && (
          <div className="text-center py-12">
            <ShieldCheckIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No roles found</h3>
            <p className="mt-1 text-sm text-gray-500">Try adjusting your search criteria or create a new role.</p>
          </div>
        )}
      </div>

      {/* Role Details Modal */}
      {selectedRole && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-3/4 max-w-4xl shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">Role Details: {selectedRole.name}</h3>
              <button
                onClick={() => setSelectedRole(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircleIcon className="h-6 w-6" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-3">Role Information</h4>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-medium text-gray-500">Name</label>
                    <div className="text-sm text-gray-900">{selectedRole.name}</div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500">Description</label>
                    <div className="text-sm text-gray-900">{selectedRole.description}</div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500">Status</label>
                    <div><StatusBadge status={selectedRole.status} /></div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500">Users Assigned</label>
                    <div className="text-sm text-gray-900">{selectedRole.userCount}</div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500">Created By</label>
                    <div className="text-sm text-gray-900">{selectedRole.createdBy}</div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500">Created At</label>
                    <div className="text-sm text-gray-900">{selectedRole.createdAt}</div>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-sm font-medium text-gray-900 mb-3">Permissions ({selectedRole.permissions.length})</h4>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {selectedRole.permissions.map((permission) => {
                    const permissionData = availablePermissions.find(p => p.id === permission);
                    return permissionData ? (
                      <div key={permission} className="flex items-start space-x-3 p-2 bg-gray-50 rounded">
                        <KeyIcon className="h-4 w-4 text-gray-400 mt-0.5" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{permissionData.name}</div>
                          <div className="text-xs text-gray-500">{permissionData.description}</div>
                          <div className="text-xs text-gray-400 mt-1">{permissionData.category}</div>
                        </div>
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setSelectedRole(null)}
                className="px-4 py-2 bg-gray-300 text-gray-800 text-sm font-medium rounded-md hover:bg-gray-400"
              >
                Close
              </button>
              {!selectedRole.isSystemRole && (
                <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700">
                  Edit Role
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete Role Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3 text-center">
              <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-red-500" />
              <h3 className="text-lg font-medium text-gray-900 mt-2">Delete Role</h3>
              <div className="mt-2 px-7 py-3">
                <p className="text-sm text-gray-500">
                  Are you sure you want to delete this role? This action cannot be undone and will affect all users assigned to this role.
                </p>
              </div>
              <div className="flex justify-center space-x-3 mt-4">
                <button
                  onClick={() => setShowDeleteModal(null)}
                  className="px-4 py-2 bg-gray-300 text-gray-800 text-sm font-medium rounded-md hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleDeleteRole(showDeleteModal)}
                  className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}