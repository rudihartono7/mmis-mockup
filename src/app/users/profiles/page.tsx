'use client';

import React, { useState } from 'react';
import {
  UserCircleIcon,
  PlusIcon,
  MagnifyingGlassIcon,
  PencilIcon,
  EyeIcon,
  PhoneIcon,
  EnvelopeIcon,
  BuildingOfficeIcon,
  CalendarDaysIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';

interface UserProfile {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  department: string;
  position: string;
  manager: string;
  location: string;
  hireDate: string;
  lastUpdated: string;
  status: 'active' | 'inactive';
  avatar?: string;
  skills: string[];
  certifications: string[];
}

const userProfileData: UserProfile[] = [
  {
    id: '1',
    username: 'john.doe',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@company.com',
    phone: '+1 (555) 123-4567',
    department: 'Maintenance',
    position: 'Maintenance Manager',
    manager: 'Sarah Johnson',
    location: 'Building A - Floor 2',
    hireDate: '2020-03-15',
    lastUpdated: '2024-01-10',
    status: 'active',
    skills: ['Leadership', 'Preventive Maintenance', 'CMMS'],
    certifications: ['PMP', 'Maintenance Management']
  },
  {
    id: '2',
    username: 'jane.smith',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@company.com',
    phone: '+1 (555) 234-5678',
    department: 'Operations',
    position: 'Senior Technician',
    manager: 'John Doe',
    location: 'Plant Floor - Section B',
    hireDate: '2019-08-20',
    lastUpdated: '2024-01-08',
    status: 'active',
    skills: ['Electrical Systems', 'Troubleshooting', 'Safety'],
    certifications: ['Electrical Safety', 'OSHA 30']
  },
  {
    id: '3',
    username: 'mike.wilson',
    firstName: 'Mike',
    lastName: 'Wilson',
    email: 'mike.wilson@company.com',
    phone: '+1 (555) 345-6789',
    department: 'Maintenance',
    position: 'Maintenance Supervisor',
    manager: 'John Doe',
    location: 'Maintenance Shop',
    hireDate: '2021-04-10',
    lastUpdated: '2023-12-20',
    status: 'inactive',
    skills: ['Mechanical Systems', 'Team Leadership', 'Planning'],
    certifications: ['Mechanical Maintenance', 'First Aid']
  },
  {
    id: '4',
    username: 'sarah.johnson',
    firstName: 'Sarah',
    lastName: 'Johnson',
    email: 'sarah.johnson@company.com',
    phone: '+1 (555) 456-7890',
    department: 'IT',
    position: 'IT Administrator',
    manager: 'David Brown',
    location: 'IT Office - Floor 3',
    hireDate: '2018-03-05',
    lastUpdated: '2024-01-12',
    status: 'active',
    skills: ['System Administration', 'Network Security', 'Database Management'],
    certifications: ['CISSP', 'Microsoft Certified', 'CompTIA Security+']
  },
  {
    id: '5',
    username: 'david.brown',
    firstName: 'David',
    lastName: 'Brown',
    email: 'david.brown@company.com',
    phone: '+1 (555) 567-8901',
    department: 'Planning',
    position: 'Planning Coordinator',
    manager: 'Sarah Johnson',
    location: 'Planning Office - Floor 1',
    hireDate: '2022-09-12',
    lastUpdated: '2024-01-05',
    status: 'active',
    skills: ['Project Planning', 'Resource Management', 'Scheduling'],
    certifications: ['Project Management', 'Lean Six Sigma']
  }
];

function StatusBadge({ status }: { status: UserProfile['status'] }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
      status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
    }`}>
      {status === 'active' ? (
        <CheckCircleIcon className="w-3 h-3 mr-1" />
      ) : (
        <XCircleIcon className="w-3 h-3 mr-1" />
      )}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default function UserProfiles() {
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [selectedProfile, setSelectedProfile] = useState<UserProfile | null>(null);

  const filteredProfiles = userProfileData.filter(profile => {
    const matchesSearch = profile.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         profile.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         profile.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         profile.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = departmentFilter === 'all' || profile.department === departmentFilter;
    return matchesSearch && matchesDepartment;
  });

  const departments = [...new Set(userProfileData.map(profile => profile.department))];

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">User Profiles</h1>
            <p className="text-gray-600 mt-1">Manage detailed user profiles and personal information</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center">
            <PlusIcon className="h-5 w-5 mr-2" />
            Add Profile
          </button>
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
                placeholder="Search profiles..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          <div>
            <select
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
            >
              <option value="all">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProfiles.map((profile) => (
          <div key={profile.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
            {/* Profile Header */}
            <div className="flex items-center mb-4">
              <div className="flex-shrink-0 h-12 w-12">
                <div className="h-12 w-12 rounded-full bg-gray-300 flex items-center justify-center">
                  <UserCircleIcon className="h-8 w-8 text-gray-600" />
                </div>
              </div>
              <div className="ml-4 flex-1">
                <h3 className="text-lg font-medium text-gray-900">
                  {profile.firstName} {profile.lastName}
                </h3>
                <p className="text-sm text-gray-500">@{profile.username}</p>
              </div>
              <StatusBadge status={profile.status} />
            </div>

            {/* Profile Details */}
            <div className="space-y-3">
              <div className="flex items-center text-sm text-gray-600">
                <EnvelopeIcon className="h-4 w-4 mr-2 text-gray-400" />
                <span className="truncate">{profile.email}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <PhoneIcon className="h-4 w-4 mr-2 text-gray-400" />
                <span>{profile.phone}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <BuildingOfficeIcon className="h-4 w-4 mr-2 text-gray-400" />
                <span>{profile.department}</span>
              </div>
              <div className="text-sm text-gray-600">
                <span className="font-medium">{profile.position}</span>
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <CalendarDaysIcon className="h-4 w-4 mr-2 text-gray-400" />
                <span>Hired: {profile.hireDate}</span>
              </div>
            </div>

            {/* Skills */}
            <div className="mt-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Skills</h4>
              <div className="flex flex-wrap gap-1">
                {profile.skills.slice(0, 3).map((skill, index) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {skill}
                  </span>
                ))}
                {profile.skills.length > 3 && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    +{profile.skills.length - 3} more
                  </span>
                )}
              </div>
            </div>

            {/* Certifications */}
            <div className="mt-3">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Certifications</h4>
              <div className="flex flex-wrap gap-1">
                {profile.certifications.slice(0, 2).map((cert, index) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    {cert}
                  </span>
                ))}
                {profile.certifications.length > 2 && (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    +{profile.certifications.length - 2} more
                  </span>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex justify-end space-x-2">
              <button 
                onClick={() => setSelectedProfile(profile)}
                className="text-blue-600 hover:text-blue-900 p-2 rounded-lg hover:bg-blue-50"
              >
                <EyeIcon className="h-4 w-4" />
              </button>
              <button className="text-gray-600 hover:text-gray-900 p-2 rounded-lg hover:bg-gray-50">
                <PencilIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Profile Detail Modal */}
      {selectedProfile && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 md:w-3/4 lg:w-1/2 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-medium text-gray-900">Profile Details</h3>
                <button 
                  onClick={() => setSelectedProfile(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircleIcon className="h-6 w-6" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Personal Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Name:</span> {selectedProfile.firstName} {selectedProfile.lastName}</div>
                    <div><span className="font-medium">Username:</span> {selectedProfile.username}</div>
                    <div><span className="font-medium">Email:</span> {selectedProfile.email}</div>
                    <div><span className="font-medium">Phone:</span> {selectedProfile.phone}</div>
                    <div><span className="font-medium">Location:</span> {selectedProfile.location}</div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium text-gray-900 mb-3">Work Information</h4>
                  <div className="space-y-2 text-sm">
                    <div><span className="font-medium">Department:</span> {selectedProfile.department}</div>
                    <div><span className="font-medium">Position:</span> {selectedProfile.position}</div>
                    <div><span className="font-medium">Manager:</span> {selectedProfile.manager}</div>
                    <div><span className="font-medium">Hire Date:</span> {selectedProfile.hireDate}</div>
                    <div><span className="font-medium">Status:</span> <StatusBadge status={selectedProfile.status} /></div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Skills & Certifications</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="text-xs font-medium text-gray-700 mb-2">Skills</h5>
                    <div className="flex flex-wrap gap-1">
                      {selectedProfile.skills.map((skill, index) => (
                        <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h5 className="text-xs font-medium text-gray-700 mb-2">Certifications</h5>
                    <div className="flex flex-wrap gap-1">
                      {selectedProfile.certifications.map((cert, index) => (
                        <span key={index} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          {cert}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 flex justify-end space-x-3">
                <button 
                  onClick={() => setSelectedProfile(null)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                >
                  Close
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Edit Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Summary Stats */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-gray-900">{userProfileData.length}</div>
          <div className="text-sm text-gray-600">Total Profiles</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-green-600">{userProfileData.filter(p => p.status === 'active').length}</div>
          <div className="text-sm text-gray-600">Active Profiles</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-blue-600">{departments.length}</div>
          <div className="text-sm text-gray-600">Departments</div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="text-2xl font-bold text-purple-600">{userProfileData.reduce((sum, p) => sum + p.certifications.length, 0)}</div>
          <div className="text-sm text-gray-600">Total Certifications</div>
        </div>
      </div>
    </div>
  );
}