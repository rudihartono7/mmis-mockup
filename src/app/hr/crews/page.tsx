'use client';

import React, { useState } from 'react';
import {
  UserGroupIcon,
  UsersIcon,
  ClockIcon,
  CalendarDaysIcon,
  ChartBarIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  FunnelIcon,
  PencilIcon,
  EyeIcon,
  Cog6ToothIcon,
  ArrowPathIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

interface Crew {
  id: string;
  name: string;
  department: string;
  supervisor: string;
  members: number;
  shift: string;
  status: 'Active' | 'Inactive' | 'On Break';
  workload: number;
  efficiency: number;
  skills: string[];
}

interface TeamMember {
  id: string;
  name: string;
  role: string;
  skills: string[];
  availability: 'Available' | 'Busy' | 'Off Duty';
  currentTask?: string;
}

interface Shift {
  id: string;
  name: string;
  startTime: string;
  endTime: string;
  crew: string;
  date: string;
  status: 'Scheduled' | 'Active' | 'Completed' | 'Cancelled';
  workOrders: number;
}

interface WorkloadItem {
  id: string;
  crew: string;
  task: string;
  priority: 'High' | 'Medium' | 'Low';
  estimatedHours: number;
  assignedHours: number;
  progress: number;
  dueDate: string;
}

const crewData: Crew[] = [
  {
    id: '1',
    name: 'Alpha Team',
    department: 'Mechanical Maintenance',
    supervisor: 'John Smith',
    members: 6,
    shift: 'Day Shift',
    status: 'Active',
    workload: 85,
    efficiency: 92,
    skills: ['Mechanical', 'Welding', 'Hydraulics']
  },
  {
    id: '2',
    name: 'Bravo Team',
    department: 'Electrical Maintenance',
    supervisor: 'Sarah Johnson',
    members: 4,
    shift: 'Night Shift',
    status: 'Active',
    workload: 72,
    efficiency: 88,
    skills: ['Electrical', 'Controls', 'Instrumentation']
  },
  {
    id: '3',
    name: 'Charlie Team',
    department: 'Operations',
    supervisor: 'Mike Davis',
    members: 8,
    shift: 'Day Shift',
    status: 'On Break',
    workload: 45,
    efficiency: 95,
    skills: ['Operations', 'Safety', 'Quality Control']
  },
  {
    id: '4',
    name: 'Delta Team',
    department: 'Preventive Maintenance',
    supervisor: 'Lisa Chen',
    members: 5,
    shift: 'Swing Shift',
    status: 'Active',
    workload: 90,
    efficiency: 87,
    skills: ['Preventive Maintenance', 'Inspection', 'Documentation']
  }
];

const teamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Robert Wilson',
    role: 'Lead Technician',
    skills: ['Mechanical', 'Leadership'],
    availability: 'Available'
  },
  {
    id: '2',
    name: 'Jennifer Brown',
    role: 'Electrician',
    skills: ['Electrical', 'Controls'],
    availability: 'Busy',
    currentTask: 'Motor Repair - WO-2024-001'
  },
  {
    id: '3',
    name: 'Mark Thompson',
    role: 'Welder',
    skills: ['Welding', 'Fabrication'],
    availability: 'Available'
  },
  {
    id: '4',
    name: 'David Lee',
    role: 'Operator',
    skills: ['Operations', 'Safety'],
    availability: 'Off Duty'
  }
];

const shiftData: Shift[] = [
  {
    id: '1',
    name: 'Day Shift - Alpha',
    startTime: '07:00',
    endTime: '15:00',
    crew: 'Alpha Team',
    date: '2024-01-15',
    status: 'Active',
    workOrders: 5
  },
  {
    id: '2',
    name: 'Night Shift - Bravo',
    startTime: '23:00',
    endTime: '07:00',
    crew: 'Bravo Team',
    date: '2024-01-15',
    status: 'Scheduled',
    workOrders: 3
  },
  {
    id: '3',
    name: 'Swing Shift - Delta',
    startTime: '15:00',
    endTime: '23:00',
    crew: 'Delta Team',
    date: '2024-01-15',
    status: 'Completed',
    workOrders: 4
  },
  {
    id: '4',
    name: 'Day Shift - Charlie',
    startTime: '07:00',
    endTime: '15:00',
    crew: 'Charlie Team',
    date: '2024-01-16',
    status: 'Scheduled',
    workOrders: 6
  }
];

const workloadData: WorkloadItem[] = [
  {
    id: '1',
    crew: 'Alpha Team',
    task: 'Pump Overhaul - Unit 3',
    priority: 'High',
    estimatedHours: 24,
    assignedHours: 20,
    progress: 75,
    dueDate: '2024-01-18'
  },
  {
    id: '2',
    crew: 'Bravo Team',
    task: 'Electrical Panel Upgrade',
    priority: 'Medium',
    estimatedHours: 16,
    assignedHours: 12,
    progress: 45,
    dueDate: '2024-01-20'
  },
  {
    id: '3',
    crew: 'Delta Team',
    task: 'Monthly PM Inspections',
    priority: 'Medium',
    estimatedHours: 32,
    assignedHours: 28,
    progress: 90,
    dueDate: '2024-01-17'
  },
  {
    id: '4',
    crew: 'Charlie Team',
    task: 'Safety Audit Preparation',
    priority: 'High',
    estimatedHours: 8,
    assignedHours: 6,
    progress: 25,
    dueDate: '2024-01-16'
  }
];

export default function CrewsAndTeams() {
  const [activeTab, setActiveTab] = useState<'crews' | 'assignments' | 'shifts' | 'workload'>('crews');
  const [searchTerm, setSearchTerm] = useState('');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Inactive': return 'bg-red-100 text-red-800';
      case 'On Break': return 'bg-yellow-100 text-yellow-800';
      case 'Available': return 'bg-green-100 text-green-800';
      case 'Busy': return 'bg-blue-100 text-blue-800';
      case 'Off Duty': return 'bg-gray-100 text-gray-800';
      case 'Scheduled': return 'bg-blue-100 text-blue-800';
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getWorkloadColor = (workload: number) => {
    if (workload >= 90) return 'bg-red-500';
    if (workload >= 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 90) return 'text-green-600';
    if (efficiency >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const filteredCrews = crewData.filter(crew =>
    crew.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    crew.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    crew.supervisor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredMembers = teamMembers.filter(member =>
    member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    member.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredShifts = shiftData.filter(shift =>
    shift.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    shift.crew.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredWorkload = workloadData.filter(item =>
    item.crew.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.task.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Crews & Teams</h1>
            <p className="text-gray-600 mt-2">Manage crew setup, team assignments, shifts, and workload distribution</p>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
            <PlusIcon className="h-5 w-5" />
            Create Crew
          </button>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="mb-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('crews')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'crews'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <UserGroupIcon className="h-5 w-5" />
                Crew Setup
              </div>
            </button>
            <button
              onClick={() => setActiveTab('assignments')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'assignments'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <UsersIcon className="h-5 w-5" />
                Team Assignments
              </div>
            </button>
            <button
              onClick={() => setActiveTab('shifts')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'shifts'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <ClockIcon className="h-5 w-5" />
                Shift Management
              </div>
            </button>
            <button
              onClick={() => setActiveTab('workload')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'workload'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center gap-2">
                <ChartBarIcon className="h-5 w-5" />
                Workload Distribution
              </div>
            </button>
          </nav>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder={`Search ${activeTab}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <FunnelIcon className="h-5 w-5" />
            Filter
          </button>
        </div>
      </div>

      {/* Content based on active tab */}
      {activeTab === 'crews' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCrews.map((crew) => (
            <div key={crew.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{crew.name}</h3>
                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(crew.status)}`}>
                  {crew.status}
                </span>
              </div>
              
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Department</p>
                  <p className="text-sm font-medium text-gray-900">{crew.department}</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-600">Supervisor</p>
                  <p className="text-sm font-medium text-gray-900">{crew.supervisor}</p>
                </div>
                
                <div className="flex justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Members</p>
                    <p className="text-sm font-medium text-gray-900">{crew.members}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Shift</p>
                    <p className="text-sm font-medium text-gray-900">{crew.shift}</p>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-sm text-gray-600">Workload</p>
                    <p className="text-sm font-medium text-gray-900">{crew.workload}%</p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${getWorkloadColor(crew.workload)}`}
                      style={{ width: `${crew.workload}%` }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <p className="text-sm text-gray-600">Efficiency</p>
                  <p className={`text-sm font-medium ${getEfficiencyColor(crew.efficiency)}`}>{crew.efficiency}%</p>
                </div>
                
                <div>
                  <p className="text-sm text-gray-600 mb-2">Skills</p>
                  <div className="flex flex-wrap gap-1">
                    {crew.skills.map((skill, index) => (
                      <span key={index} className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                <button className="text-blue-600 hover:text-blue-900 flex items-center gap-1">
                  <EyeIcon className="h-4 w-4" />
                  View Details
                </button>
                <button className="text-gray-600 hover:text-gray-900 flex items-center gap-1">
                  <PencilIcon className="h-4 w-4" />
                  Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'assignments' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Team Member
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Skills
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Availability
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Current Task
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredMembers.map((member) => (
                  <tr key={member.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {member.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {member.role}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex flex-wrap gap-1">
                        {member.skills.map((skill, index) => (
                          <span key={index} className="inline-flex px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(member.availability)}`}>
                        {member.availability}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {member.currentTask || 'None'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          <Cog6ToothIcon className="h-4 w-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900">
                          <PencilIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'shifts' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Shift Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Time
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Crew
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Work Orders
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
                {filteredShifts.map((shift) => (
                  <tr key={shift.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {shift.name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {shift.startTime} - {shift.endTime}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {shift.crew}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {shift.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {shift.workOrders}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(shift.status)}`}>
                        {shift.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          <CalendarDaysIcon className="h-4 w-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900">
                          <PencilIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'workload' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Crew
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Task
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Priority
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Hours (Est/Assigned)
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Progress
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Due Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredWorkload.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {item.crew}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.task}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getPriorityColor(item.priority)}`}>
                        {item.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.estimatedHours}h / {item.assignedHours}h
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ width: `${item.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-sm text-gray-900">{item.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {item.dueDate}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          <ArrowPathIcon className="h-4 w-4" />
                        </button>
                        <button className="text-gray-600 hover:text-gray-900">
                          <PencilIcon className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}