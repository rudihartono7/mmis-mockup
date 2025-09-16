'use client';

import React, { useState } from 'react';
import {
  ShieldCheckIcon,
  UserGroupIcon,
  UserIcon,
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
  KeyIcon,
  BuildingOfficeIcon,
  TagIcon,
  CogIcon
} from '@heroicons/react/24/outline';

interface SecurityGroup {
  id: string;
  name: string;
  description: string;
  type: 'department' | 'project' | 'role_based' | 'custom';
  status: 'active' | 'inactive';
  memberCount: number;
  permissions: string[];
  createdBy: string;
  createdAt: string;
  lastModified: string;
  parentGroup?: string;
  isSystemGroup: boolean;
}

interface GroupMember {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userRole: string;
  groupId: string;
  groupName: string;
  joinedAt: string;
  addedBy: string;
  status: 'active' | 'pending' | 'suspended';
  membershipType: 'direct' | 'inherited';
  parentGroup?: string;
}

const securityGroups: SecurityGroup[] = [
  {
    id: '1',
    name: 'System Administrators',
    description: 'Full system access and administrative privileges',
    type: 'role_based',
    status: 'active',
    memberCount: 3,
    permissions: ['user_management', 'system_settings', 'security_audit', 'backup_restore'],
    createdBy: 'system',
    createdAt: '2024-01-01 00:00:00',
    lastModified: '2024-01-15 10:30:00',
    isSystemGroup: true
  },
  {
    id: '2',
    name: 'Maintenance Team',
    description: 'Maintenance technicians and supervisors',
    type: 'department',
    status: 'active',
    memberCount: 12,
    permissions: ['work_order_management', 'asset_management', 'preventive_maintenance'],
    createdBy: 'admin',
    createdAt: '2024-01-02 09:15:00',
    lastModified: '2024-01-14 14:20:00',
    isSystemGroup: false
  },
  {
    id: '3',
    name: 'Inventory Managers',
    description: 'Staff responsible for inventory and parts management',
    type: 'role_based',
    status: 'active',
    memberCount: 5,
    permissions: ['inventory_management', 'purchase_orders', 'supplier_management'],
    createdBy: 'admin',
    createdAt: '2024-01-02 10:30:00',
    lastModified: '2024-01-13 16:15:00',
    isSystemGroup: false
  },
  {
    id: '4',
    name: 'Plant Operations',
    description: 'Operations staff and supervisors',
    type: 'department',
    status: 'active',
    memberCount: 18,
    permissions: ['asset_monitoring', 'work_order_view', 'reports_view'],
    createdBy: 'admin',
    createdAt: '2024-01-03 08:45:00',
    lastModified: '2024-01-12 11:30:00',
    isSystemGroup: false
  },
  {
    id: '5',
    name: 'Project Alpha Team',
    description: 'Special project team for facility upgrade',
    type: 'project',
    status: 'active',
    memberCount: 8,
    permissions: ['project_management', 'asset_planning', 'budget_view'],
    createdBy: 'project_manager',
    createdAt: '2024-01-05 14:20:00',
    lastModified: '2024-01-10 09:15:00',
    isSystemGroup: false
  },
  {
    id: '6',
    name: 'Quality Assurance',
    description: 'Quality control and assurance team',
    type: 'department',
    status: 'active',
    memberCount: 6,
    permissions: ['quality_reports', 'inspection_management', 'compliance_audit'],
    createdBy: 'admin',
    createdAt: '2024-01-04 11:00:00',
    lastModified: '2024-01-11 15:45:00',
    isSystemGroup: false
  },
  {
    id: '7',
    name: 'Contractors',
    description: 'External contractors and vendors',
    type: 'custom',
    status: 'active',
    memberCount: 4,
    permissions: ['limited_work_orders', 'safety_reports'],
    createdBy: 'admin',
    createdAt: '2024-01-06 13:30:00',
    lastModified: '2024-01-09 10:20:00',
    isSystemGroup: false
  },
  {
    id: '8',
    name: 'Legacy Users',
    description: 'Users with legacy system access',
    type: 'custom',
    status: 'inactive',
    memberCount: 0,
    permissions: ['legacy_access'],
    createdBy: 'system',
    createdAt: '2023-12-01 00:00:00',
    lastModified: '2024-01-01 00:00:00',
    isSystemGroup: true
  }
];

const groupMembers: GroupMember[] = [
  {
    id: '1',
    userId: '1',
    userName: 'John Doe',
    userEmail: 'john.doe@company.com',
    userRole: 'System Administrator',
    groupId: '1',
    groupName: 'System Administrators',
    joinedAt: '2024-01-15 09:00:00',
    addedBy: 'system',
    status: 'active',
    membershipType: 'direct'
  },
  {
    id: '2',
    userId: '2',
    userName: 'Jane Smith',
    userEmail: 'jane.smith@company.com',
    userRole: 'Maintenance Supervisor',
    groupId: '2',
    groupName: 'Maintenance Team',
    joinedAt: '2024-01-14 14:30:00',
    addedBy: 'admin',
    status: 'active',
    membershipType: 'direct'
  },
  {
    id: '3',
    userId: '3',
    userName: 'Mike Wilson',
    userEmail: 'mike.wilson@company.com',
    userRole: 'Inventory Manager',
    groupId: '3',
    groupName: 'Inventory Managers',
    joinedAt: '2024-01-13 11:15:00',
    addedBy: 'admin',
    status: 'active',
    membershipType: 'direct'
  },
  {
    id: '4',
    userId: '4',
    userName: 'Sarah Johnson',
    userEmail: 'sarah.johnson@company.com',
    userRole: 'Operations Technician',
    groupId: '4',
    groupName: 'Plant Operations',
    joinedAt: '2024-01-12 16:45:00',
    addedBy: 'supervisor',
    status: 'active',
    membershipType: 'direct'
  },
  {
    id: '5',
    userId: '5',
    userName: 'David Brown',
    userEmail: 'david.brown@company.com',
    userRole: 'Project Engineer',
    groupId: '5',
    groupName: 'Project Alpha Team',
    joinedAt: '2024-01-11 10:20:00',
    addedBy: 'project_manager',
    status: 'pending',
    membershipType: 'direct'
  },
  {
    id: '6',
    userId: '6',
    userName: 'Lisa Garcia',
    userEmail: 'lisa.garcia@company.com',
    userRole: 'QA Inspector',
    groupId: '6',
    groupName: 'Quality Assurance',
    joinedAt: '2024-01-10 08:30:00',
    addedBy: 'qa_manager',
    status: 'active',
    membershipType: 'direct'
  },
  {
    id: '7',
    userId: '7',
    userName: 'Robert Chen',
    userEmail: 'robert.chen@contractor.com',
    userRole: 'External Contractor',
    groupId: '7',
    groupName: 'Contractors',
    joinedAt: '2024-01-09 12:00:00',
    addedBy: 'admin',
    status: 'suspended',
    membershipType: 'direct'
  }
];

function StatusBadge({ status }: { status: SecurityGroup['status'] }) {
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

function MemberStatusBadge({ status }: { status: GroupMember['status'] }) {
  const config = {
    active: { color: 'bg-green-100 text-green-800', icon: CheckCircleIcon, text: 'Active' },
    pending: { color: 'bg-yellow-100 text-yellow-800', icon: ClockIcon, text: 'Pending' },
    suspended: { color: 'bg-red-100 text-red-800', icon: XCircleIcon, text: 'Suspended' }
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

function GroupTypeBadge({ type }: { type: SecurityGroup['type'] }) {
  const config = {
    department: { color: 'bg-blue-100 text-blue-800', icon: BuildingOfficeIcon, text: 'Department' },
    project: { color: 'bg-purple-100 text-purple-800', icon: TagIcon, text: 'Project' },
    role_based: { color: 'bg-green-100 text-green-800', icon: UserIcon, text: 'Role Based' },
    custom: { color: 'bg-orange-100 text-orange-800', icon: CogIcon, text: 'Custom' }
  };
  
  const typeConfig = config[type];
  const Icon = typeConfig.icon;
  
  return (
    <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${typeConfig.color}`}>
      <Icon className="w-3 h-3 mr-1" />
      {typeConfig.text}
    </span>
  );
}

function PermissionBadge({ permission }: { permission: string }) {
  return (
    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
      <KeyIcon className="w-3 h-3 mr-1" />
      {permission.replace('_', ' ')}
    </span>
  );
}

export default function SecurityGroups() {
  const [activeTab, setActiveTab] = useState<'groups' | 'members'>('groups');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState<string | null>(null);
  const [selectedGroup, setSelectedGroup] = useState<SecurityGroup | null>(null);

  const groupTypes = ['department', 'project', 'role_based', 'custom'];

  const filteredGroups = securityGroups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         group.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || group.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || group.status === selectedStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const filteredMembers = groupMembers.filter(member => {
    const matchesSearch = member.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.userEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.groupName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || member.status === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  const handleDeleteGroup = (groupId: string) => {
    console.log('Deleting group:', groupId);
    setShowDeleteModal(null);
  };

  const totalGroups = securityGroups.length;
  const activeGroups = securityGroups.filter(g => g.status === 'active').length;
  const totalMembers = groupMembers.length;
  const activeMembers = groupMembers.filter(m => m.status === 'active').length;

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Security Groups</h1>
            <p className="text-gray-600 mt-1">Manage security groups and member assignments</p>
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
              {activeTab === 'groups' ? 'Create Group' : 'Add Member'}
            </button>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-blue-600">{totalGroups}</div>
          <div className="text-sm text-gray-600">Total Groups</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-green-600">{activeGroups}</div>
          <div className="text-sm text-gray-600">Active Groups</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-purple-600">{totalMembers}</div>
          <div className="text-sm text-gray-600">Total Members</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-orange-600">{activeMembers}</div>
          <div className="text-sm text-gray-600">Active Members</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('groups')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'groups'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <ShieldCheckIcon className="h-5 w-5 inline mr-2" />
              Security Groups
            </button>
            <button
              onClick={() => setActiveTab('members')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'members'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <UserGroupIcon className="h-5 w-5 inline mr-2" />
              Group Members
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
                placeholder={activeTab === 'groups' ? 'Search groups...' : 'Search members...'}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          
          {activeTab === 'groups' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                {groupTypes.map(type => (
                  <option key={type} value={type}>
                    {type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
                  </option>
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
              {activeTab === 'groups' ? (
                <option value="inactive">Inactive</option>
              ) : (
                <>
                  <option value="pending">Pending</option>
                  <option value="suspended">Suspended</option>
                </>
              )}
            </select>
          </div>
        </div>
      </div>

      {/* Groups Tab */}
      {activeTab === 'groups' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">
              Security Groups ({filteredGroups.length} groups)
            </h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Group Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Members
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Permissions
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
                {filteredGroups.map((group) => (
                  <tr key={group.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <ShieldCheckIcon className="h-5 w-5 text-gray-400 mr-2" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {group.name}
                            {group.isSystemGroup && (
                              <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                                System
                              </span>
                            )}
                          </div>
                          <div className="text-sm text-gray-500">{group.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <GroupTypeBadge type={group.type} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-gray-900">
                        <UserGroupIcon className="h-4 w-4 text-gray-400 mr-1" />
                        {group.memberCount} members
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-wrap gap-1">
                        {group.permissions.slice(0, 2).map((permission) => (
                          <PermissionBadge key={permission} permission={permission} />
                        ))}
                        {group.permissions.length > 2 && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-800">
                            +{group.permissions.length - 2} more
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <StatusBadge status={group.status} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => setSelectedGroup(group)}
                          className="text-blue-600 hover:text-blue-900 flex items-center"
                        >
                          <EyeIcon className="h-4 w-4 mr-1" />
                          View
                        </button>
                        {!group.isSystemGroup && (
                          <>
                            <button className="text-green-600 hover:text-green-900 flex items-center">
                              <PencilIcon className="h-4 w-4 mr-1" />
                              Edit
                            </button>
                            <button 
                              onClick={() => setShowDeleteModal(group.id)}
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

      {/* Members Tab */}
      {activeTab === 'members' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">
              Group Members ({filteredMembers.length} members)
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
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Group
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Membership Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Joined At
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
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <UserIcon className="h-5 w-5 text-gray-400 mr-2" />
                        <div>
                          <div className="text-sm font-medium text-gray-900">{member.userName}</div>
                          <div className="text-sm text-gray-500">{member.userEmail}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {member.userRole}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <ShieldCheckIcon className="h-4 w-4 text-gray-400 mr-1" />
                        <span className="text-sm text-gray-900">{member.groupName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${
                        member.membershipType === 'direct' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
                      }`}>
                        {member.membershipType === 'direct' ? 'Direct' : `Inherited: ${member.parentGroup}`}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-gray-900">
                        <ClockIcon className="h-4 w-4 text-gray-400 mr-1" />
                        {member.joinedAt}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <MemberStatusBadge status={member.status} />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-900 flex items-center">
                          <EyeIcon className="h-4 w-4 mr-1" />
                          View
                        </button>
                        {member.membershipType === 'direct' && (
                          <button className="text-red-600 hover:text-red-900 flex items-center">
                            <XCircleIcon className="h-4 w-4 mr-1" />
                            Remove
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

      {/* Group Details Modal */}
      {selectedGroup && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-3/4 max-w-2xl shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium text-gray-900">Group Details: {selectedGroup.name}</h3>
              <button
                onClick={() => setSelectedGroup(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <XCircleIcon className="h-6 w-6" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-500">Name</label>
                  <div className="text-sm text-gray-900">{selectedGroup.name}</div>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500">Type</label>
                  <div><GroupTypeBadge type={selectedGroup.type} /></div>
                </div>
              </div>
              
              <div>
                <label className="text-xs font-medium text-gray-500">Description</label>
                <div className="text-sm text-gray-900">{selectedGroup.description}</div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-500">Members</label>
                  <div className="text-sm text-gray-900">{selectedGroup.memberCount} members</div>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500">Status</label>
                  <div><StatusBadge status={selectedGroup.status} /></div>
                </div>
              </div>
              
              <div>
                <label className="text-xs font-medium text-gray-500">Permissions</label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedGroup.permissions.map((permission) => (
                    <PermissionBadge key={permission} permission={permission} />
                  ))}
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-500">Created By</label>
                  <div className="text-sm text-gray-900">{selectedGroup.createdBy}</div>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500">Created At</label>
                  <div className="text-sm text-gray-900">{selectedGroup.createdAt}</div>
                </div>
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 mt-6">
              <button
                onClick={() => setSelectedGroup(null)}
                className="px-4 py-2 bg-gray-300 text-gray-800 text-sm font-medium rounded-md hover:bg-gray-400"
              >
                Close
              </button>
              {!selectedGroup.isSystemGroup && (
                <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700">
                  Edit Group
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Delete Group Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3 text-center">
              <ExclamationTriangleIcon className="mx-auto h-12 w-12 text-red-500" />
              <h3 className="text-lg font-medium text-gray-900 mt-2">Delete Security Group</h3>
              <div className="mt-2 px-7 py-3">
                <p className="text-sm text-gray-500">
                  Are you sure you want to delete this security group? This action cannot be undone and will remove all member assignments.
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
                  onClick={() => handleDeleteGroup(showDeleteModal)}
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