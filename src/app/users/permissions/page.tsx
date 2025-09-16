'use client';

import React, { useState } from 'react';
import {
  KeyIcon,
  UserIcon,
  ShieldCheckIcon,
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
  UserGroupIcon,
  LockClosedIcon,
  LockOpenIcon
} from '@heroicons/react/24/outline';

interface Permission {
  id: string;
  name: string;
  code: string;
  category: string;
  description: string;
  resource: string;
  actions: string[];
  status: 'active' | 'inactive';
  createdBy: string;
  createdAt: string;
  lastModified: string;
  assignedRoles: number;
  assignedUsers: number;
  isSystemPermission: boolean;
}

interface PermissionAssignment {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  permissionId: string;
  permissionName: string;
  assignedBy: string;
  assignedAt: string;
  expiresAt?: string;
  status: 'active' | 'expired' | 'revoked';
  assignmentType: 'direct' | 'role_based';
  roleName?: string;
}

const permissions: Permission[] = [
  {
    id: '1',
    name: 'User Management',
    code: 'user_management',
    category: 'Administration',
    description: 'Create, edit, delete, and manage user accounts',
    resource: 'users',
    actions: ['create', 'read', 'update', 'delete'],
    status: 'active',
    createdBy: 'system',
    createdAt: '2024-01-01 00:00:00',
    lastModified: '2024-01-15 10:30:00',
    assignedRoles: 2,
    assignedUsers: 5,
    isSystemPermission: true
  },
  {
    id: '2',
    name: 'Work Order Management',
    code: 'work_order_management',
    category: 'Maintenance',
    description: 'Create, assign, and manage work orders',
    resource: 'work_orders',
    actions: ['create', 'read', 'update', 'assign'],
    status: 'active',
    createdBy: 'admin',
    createdAt: '2024-01-02 09:15:00',
    lastModified: '2024-01-14 14:20:00',
    assignedRoles: 3,
    assignedUsers: 8,
    isSystemPermission: false
  },
  {
    id: '3',
    name: 'Asset Management',
    code: 'asset_management',
    category: 'Assets',
    description: 'Manage assets, equipment, and maintenance schedules',
    resource: 'assets',
    actions: ['create', 'read', 'update', 'delete', 'schedule'],
    status: 'active',
    createdBy: 'admin',
    createdAt: '2024-01-02 09:20:00',
    lastModified: '2024-01-12 11:45:00',
    assignedRoles: 2,
    assignedUsers: 6,
    isSystemPermission: false
  },
  {
    id: '4',
    name: 'Inventory Management',
    code: 'inventory_management',
    category: 'Inventory',
    description: 'Manage inventory, parts, and stock levels',
    resource: 'inventory',
    actions: ['create', 'read', 'update', 'delete', 'transfer'],
    status: 'active',
    createdBy: 'admin',
    createdAt: '2024-01-03 10:30:00',
    lastModified: '2024-01-13 16:15:00',
    assignedRoles: 2,
    assignedUsers: 4,
    isSystemPermission: false
  },
  {
    id: '5',
    name: 'Reports View',
    code: 'reports_view',
    category: 'Reports',
    description: 'View and generate system reports',
    resource: 'reports',
    actions: ['read', 'generate', 'export'],
    status: 'active',
    createdBy: 'admin',
    createdAt: '2024-01-04 11:00:00',
    lastModified: '2024-01-10 09:30:00',
    assignedRoles: 4,
    assignedUsers: 12,
    isSystemPermission: false
  },
  {
    id: '6',
    name: 'System Settings',
    code: 'system_settings',
    category: 'Administration',
    description: 'Configure system settings and parameters',
    resource: 'settings',
    actions: ['read', 'update'],
    status: 'active',
    createdBy: 'system',
    createdAt: '2024-01-01 00:00:00',
    lastModified: '2024-01-15 10:30:00',
    assignedRoles: 1,
    assignedUsers: 2,
    isSystemPermission: true
  },
  {
    id: '7',
    name: 'Legacy Access',
    code: 'legacy_access',
    category: 'Legacy',
    description: 'Access to deprecated system features',
    resource: 'legacy',
    actions: ['read'],
    status: 'inactive',
    createdBy: 'system',
    createdAt: '2023-12-01 00:00:00',
    lastModified: '2024-01-01 00:00:00',
    assignedRoles: 0,
    assignedUsers: 0,
    isSystemPermission: true
  }
];

const permissionAssignments: PermissionAssignment[] = [
  {
    id: '1',
    userId: '1',
    userName: 'John Doe',
    userEmail: 'john.doe@company.com',
    permissionId: '1',
    permissionName: 'User Management',
    assignedBy: 'admin',
    assignedAt: '2024-01-15 09:00:00',
    status: 'active',
    assignmentType: 'role_based',
    roleName: 'Super Administrator'
  },
  {
    id: '2',
    userId: '2',
    userName: 'Jane Smith',
    userEmail: 'jane.smith@company.com',
    permissionId: '2',
    permissionName: 'Work Order Management',
    assignedBy: 'admin',
    assignedAt: '2024-01-14 14:30:00',
    status: 'active',
    assignmentType: 'direct'
  },
  {
    id: '3',
    userId: '3',
    userName: 'Mike Wilson',
    userEmail: 'mike.wilson@company.com',
    permissionId: '3',
    permissionName: 'Asset Management',
    assignedBy: 'admin',
    assignedAt: '2024-01-13 11:15:00',
    expiresAt: '2024-02-13 11:15:00',
    status: 'active',
    assignmentType: 'direct'
  },
  {
    id: '4',
    userId: '4',
    userName: 'Sarah Johnson',
    userEmail: 'sarah.johnson@company.com',
    permissionId: '5',
    permissionName: 'Reports View',
    assignedBy: 'admin',
    assignedAt: '2024-01-12 16:45:00',
    expiresAt: '2024-01-12 16:45:00',
    status: 'expired',
    assignmentType: 'direct'
  },
  {
    id: '5',
    userId: '5',
    userName: 'David Brown',
    userEmail: 'david.brown@company.com',
    permissionId: '4',
    permissionName: 'Inventory Management',
    assignedBy: 'admin',
    assignedAt: '2024-01-11 10:20:00',
    status: 'revoked',
    assignmentType: 'role_based',
    roleName: 'Inventory Manager'
  }
];

function StatusBadge({ status }: { status: Permission['status'] }) {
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

function AssignmentStatusBadge({ status }: { status: PermissionAssignment['status'] }) {
  const config = {
    active: { color: 'bg-green-100 text-green-800', icon: CheckCircleIcon, text: 'Active' },
    expired: { color: 'bg-yellow-100 text-yellow-800', icon: ClockIcon, text: 'Expired' },
    revoked: { color: 'bg-red-100 text-red-800', icon: XCircleIcon, text: 'Revoked' }
  };
  
  const statusConfig = config[status];
  const Icon = statusConfig.icon;
  
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.color}`}>
      <Icon className="w-3 h-3 mr-1" />
      {statusConfig.text}
    </span>
  );
}

function AssignmentTypeBadge({ type, roleName }: { type: PermissionAssignment['assignmentType'], roleName?: string }) {
  return (
    <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
      type === 'direct' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
    }`}>
      {type === 'direct' ? 'Direct' : `Role: ${roleName}`}
    </span>
  );
}

function ActionBadge({ action }: { action: string }) {
  const actionColors = {
    'create': 'bg-green-100 text-green-800',
    'read': 'bg-blue-100 text-blue-800',
    'update': 'bg-yellow-100 text-yellow-800',
    'delete': 'bg-red-100 text-red-800',
    'assign': 'bg-purple-100 text-purple-800',
    'schedule': 'bg-indigo-100 text-indigo-800',
    'transfer': 'bg-orange-100 text-orange-800',
    'generate': 'bg-pink-100 text-pink-800',
    'export': 'bg-gray-100 text-gray-800'
  };
  
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
      actionColors[action as keyof typeof actionColors] || 'bg-gray-100 text-gray-800'
    }`}>
      {action}
    </span>
  );
}

export default function PermissionAssignment() {
  const [activeTab, setActiveTab] = useState<'permissions' | 'assignments'>('permissions');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState<string | null>(null);
  const [selectedPermission, setSelectedPermission] = useState<Permission | null>(null);

  const categories = Array.from(new Set(permissions.map(p => p.category)));

  const filteredPermissions = permissions.filter(permission => {
    const matchesSearch = permission.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         permission.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         permission.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || permission.category === selectedCategory;
    const matchesStatus = selectedStatus === 'all' || permission.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const filteredAssignments = permissionAssignments.filter(assignment => {
    const matchesSearch = assignment.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         assignment.permissionName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || assignment.status === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  const handleDeletePermission = (permissionId: string) => {
    console.log('Deleting permission:', permissionId);
    setShowDeleteModal(null);
  };

  const totalPermissions = permissions.length;
  const activePermissions = permissions.filter(p => p.status === 'active').length;
  const totalAssignments = permissionAssignments.length;
  const activeAssignments = permissionAssignments.filter(a => a.status === 'active').length;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Permission Assignment</h1>
            <p className="text-gray-600 mt-1">Manage permissions and user assignments</p>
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
              {activeTab === 'permissions' ? 'Create Permission' : 'Assign Permission'}
            </button>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-blue-600">{totalPermissions}</div>
          <div className="text-sm text-gray-600">Total Permissions</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-green-600">{activePermissions}</div>
          <div className="text-sm text-gray-600">Active Permissions</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-purple-600">{totalAssignments}</div>
          <div className="text-sm text-gray-600">Total Assignments</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-orange-600">{activeAssignments}</div>
          <div className="text-sm text-gray-600">Active Assignments</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('permissions')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'permissions'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <KeyIcon className="h-5 w-5 inline mr-2" />
              Permissions
            </button>
            <button
              onClick={() => setActiveTab('assignments')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'assignments'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <UserGroupIcon className="h-5 w-5 inline mr-2" />
              Assignments
            </button>
          </nav>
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
                placeholder={activeTab === 'permissions' ? 'Search permissions...' : 'Search assignments...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          {activeTab === 'permissions' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Categories</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>
          )}
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              {activeTab === 'permissions' ? (
                <option value="inactive">Inactive</option>
              ) : (
                <>
                  <option value="expired">Expired</option>
                  <option value="revoked">Revoked</option>
                </>
              )}
            </select>
          </div>
        </div>
      </div>

      {/* Permissions Tab */}
      {activeTab === 'permissions' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">
              Permissions ({filteredPermissions.length} permissions)
            </h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Permission
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Category
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Resource
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Assignments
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
                {filteredPermissions.map((permission) => (
                  <tr key={permission.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <KeyIcon className="h-5 w-5 text-gray-400 mr-2" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {permission.name}
                            {permission.isSystemPermission && (
                              <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                                System
                              </span>
                            )}
                          </div>
                          <div className="text-sm text-gray-500">{permission.code}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800">
                        {permission.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {permission.resource}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {permission.actions.map((action) => (
                          <ActionBadge key={action} action={action} />
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        <div className="flex items-center">
                          <UserGroupIcon className="h-4 w-4 text-gray-400 mr-1" />
                          {permission.assignedRoles} roles, {permission.assignedUsers} users
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={permission.status} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => setSelectedPermission(permission)}
                          className="text-blue-600 hover:text-blue-900 flex items-center"
                        >
                          <EyeIcon className="h-4 w-4 mr-1" />
                          View
                        </button>
                        {!permission.isSystemPermission && (
                          <>
                            <button className="text-green-600 hover:text-green-900 flex items-center">
                              <PencilIcon className="h-4 w-4 mr-1" />
                              Edit
                            </button>
                            <button 
                              onClick={() => setShowDeleteModal(permission.id)}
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
        </div>
      )}

      {/* Assignments Tab */}
      {activeTab === 'assignments' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">
              Permission Assignments ({filteredAssignments.length} assignments)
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
                    Permission
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Assignment Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Assigned At
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Expires At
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
                {filteredAssignments.map((assignment) => (
                  <tr key={assignment.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <UserIcon className="h-5 w-5 text-gray-400 mr-2" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{assignment.userName}</div>
                          <div className="text-sm text-gray-500">{assignment.userEmail}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <KeyIcon className="h-4 w-4 text-gray-400 mr-1" />
                        <span className="text-sm text-gray-900">{assignment.permissionName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <AssignmentTypeBadge type={assignment.assignmentType} roleName={assignment.roleName} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-gray-900">
                        <ClockIcon className="h-4 w-4 text-gray-400 mr-1" />
                        {assignment.assignedAt}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {assignment.expiresAt || 'Never'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <AssignmentStatusBadge status={assignment.status} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-900 flex items-center">
                          <EyeIcon className="h-4 w-4 mr-1" />
                          View
                        </button>
                        {assignment.assignmentType === 'direct' && assignment.status === 'active' && (
                          <button className="text-red-600 hover:text-red-900 flex items-center">
                            <XCircleIcon className="h-4 w-4 mr-1" />
                            Revoke
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Permission Details Modal */}
      {selectedPermission && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-3/4 max-w-2xl shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">Permission Details: {selectedPermission.name}</h3>
              <button
                onClick={() => setSelectedPermission(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircleIcon className="h-6 w-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-500">Name</label>
                  <div className="text-sm text-gray-900">{selectedPermission.name}</div>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500">Code</label>
                  <div className="text-sm text-gray-900 font-mono">{selectedPermission.code}</div>
                </div>
              </div>
              
              <div>
                <label className="text-xs font-medium text-gray-500">Description</label>
                <div className="text-sm text-gray-900">{selectedPermission.description}</div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-500">Category</label>
                  <div className="text-sm text-gray-900">{selectedPermission.category}</div>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500">Resource</label>
                  <div className="text-sm text-gray-900">{selectedPermission.resource}</div>
                </div>
              </div>
              
              <div>
                <label className="text-xs font-medium text-gray-500">Actions</label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedPermission.actions.map((action) => (
                    <ActionBadge key={action} action={action} />
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-500">Status</label>
                  <div><StatusBadge status={selectedPermission.status} /></div>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500">Assignments</label>
                  <div className="text-sm text-gray-900">
                    {selectedPermission.assignedRoles} roles, {selectedPermission.assignedUsers} users
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setSelectedPermission(null)}
                className="px-4 py-2 bg-gray-300 text-gray-800 text-sm font-medium rounded-md hover:bg-gray-400"
              >
                Close
              </button>
              {!selectedPermission.isSystemPermission && (
                <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700">
                  Edit Permission
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete Permission Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3 text-center">
              <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-red-500" />
              <h3 className="text-lg font-medium text-gray-900 mt-2">Delete Permission</h3>
              <div className="mt-2 px-7 py-3">
                <p className="text-sm text-gray-500">
                  Are you sure you want to delete this permission? This action cannot be undone and will affect all users and roles with this permission.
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
                  onClick={() => handleDeletePermission(showDeleteModal)}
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