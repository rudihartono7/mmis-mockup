'use client';

import React, { useState } from 'react';
import {
  UserGroupIcon,
  WrenchScrewdriverIcon,
  TruckIcon,
  CubeIcon,
  CalendarDaysIcon,
  ClockIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  FunnelIcon,
  ArrowPathIcon,
  PencilIcon,
  TrashIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

interface ResourceCardProps {
  title: string;
  count: number;
  available: number;
  icon: React.ComponentType<any>;
  color: string;
  status: 'good' | 'warning' | 'critical';
}

function ResourceCard({ title, count, available, icon: Icon, color, status }: ResourceCardProps) {
  const statusColor = status === 'good' ? 'text-green-600' : 
                     status === 'warning' ? 'text-yellow-600' : 'text-red-600';
  
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{count}</p>
          <p className={`text-sm mt-1 ${statusColor}`}>
            {available} Available
          </p>
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );
}

interface TabProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

function TabNavigation({ activeTab, setActiveTab }: TabProps) {
  const tabs = [
    { id: 'labor', name: 'Labor Scheduling', icon: UserGroupIcon },
    { id: 'crews', name: 'Crew Management', icon: UserGroupIcon },
    { id: 'equipment', name: 'Equipment Scheduling', icon: WrenchScrewdriverIcon },
    { id: 'materials', name: 'Material Planning', icon: CubeIcon }
  ];

  return (
    <div className="border-b border-gray-200">
      <nav className="-mb-px flex space-x-8">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-red-500 text-red-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Icon className="h-5 w-5 mr-2" />
              {tab.name}
            </button>
          );
        })}
      </nav>
    </div>
  );
}

function LaborScheduling() {
  const laborData = [
    {
      id: '1',
      employee: 'John Smith',
      craft: 'Electrician',
      shift: 'Day Shift',
      availability: 'Available',
      currentAssignment: 'WO-2024-001',
      skills: ['Electrical', 'PLC Programming'],
      status: 'active'
    },
    {
      id: '2',
      employee: 'Sarah Johnson',
      craft: 'Mechanic',
      shift: 'Day Shift',
      availability: 'Busy',
      currentAssignment: 'WO-2024-003',
      skills: ['Mechanical', 'Welding'],
      status: 'busy'
    },
    {
      id: '3',
      employee: 'Mike Wilson',
      craft: 'Technician',
      shift: 'Night Shift',
      availability: 'Available',
      currentAssignment: '-',
      skills: ['Instrumentation', 'Calibration'],
      status: 'active'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Labor Scheduling Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>All Crafts</option>
            <option>Electrician</option>
            <option>Mechanic</option>
            <option>Technician</option>
          </select>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>All Shifts</option>
            <option>Day Shift</option>
            <option>Night Shift</option>
            <option>Weekend</option>
          </select>
        </div>
        <button className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
          <PlusIcon className="h-4 w-4 mr-2" />
          Schedule Labor
        </button>
      </div>

      {/* Labor Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Employee
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Craft
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Shift
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Availability
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Current Assignment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Skills
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {laborData.map((labor, index) => (
                <tr key={labor.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {labor.employee}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {labor.craft}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {labor.shift}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      labor.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {labor.availability}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">
                    {labor.currentAssignment}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="flex flex-wrap gap-1">
                      {labor.skills.map((skill, idx) => (
                        <span key={idx} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <PencilIcon className="h-4 w-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-900">
                        <CalendarDaysIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function CrewManagement() {
  const crewData = [
    {
      id: '1',
      crewName: 'Electrical Team A',
      supervisor: 'John Smith',
      members: 4,
      shift: 'Day Shift',
      status: 'Active',
      currentJob: 'Substation Maintenance',
      skills: ['Electrical', 'High Voltage']
    },
    {
      id: '2',
      crewName: 'Mechanical Team B',
      supervisor: 'Sarah Johnson',
      members: 6,
      shift: 'Day Shift',
      status: 'Available',
      currentJob: '-',
      skills: ['Mechanical', 'Welding', 'Fabrication']
    }
  ];

  return (
    <div className="space-y-6">
      {/* Crew Management Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>All Teams</option>
            <option>Electrical Teams</option>
            <option>Mechanical Teams</option>
            <option>Instrumentation Teams</option>
          </select>
        </div>
        <button className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
          <PlusIcon className="h-4 w-4 mr-2" />
          Create Crew
        </button>
      </div>

      {/* Crew Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {crewData.map((crew) => (
          <div key={crew.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">{crew.crewName}</h3>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                crew.status === 'Active' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
              }`}>
                {crew.status}
              </span>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Supervisor:</span>
                <span className="text-sm font-medium text-gray-900">{crew.supervisor}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Members:</span>
                <span className="text-sm font-medium text-gray-900">{crew.members}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Shift:</span>
                <span className="text-sm font-medium text-gray-900">{crew.shift}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Current Job:</span>
                <span className="text-sm font-medium text-blue-600">{crew.currentJob}</span>
              </div>
              
              <div>
                <span className="text-sm text-gray-600">Skills:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {crew.skills.map((skill, idx) => (
                    <span key={idx} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2 mt-4">
              <button className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                Edit
              </button>
              <button className="flex-1 px-3 py-2 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700">
                Assign
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function EquipmentScheduling() {
  const equipmentData = [
    {
      id: '1',
      equipment: 'Crane-001',
      type: 'Mobile Crane',
      status: 'Available',
      location: 'Yard A',
      nextMaintenance: '2024-02-15',
      currentJob: '-',
      operator: 'Mike Wilson'
    },
    {
      id: '2',
      equipment: 'Forklift-003',
      type: 'Forklift',
      status: 'In Use',
      location: 'Warehouse B',
      nextMaintenance: '2024-02-20',
      currentJob: 'WO-2024-005',
      operator: 'Tom Brown'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Equipment Scheduling Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>All Equipment</option>
            <option>Cranes</option>
            <option>Forklifts</option>
            <option>Vehicles</option>
          </select>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>All Status</option>
            <option>Available</option>
            <option>In Use</option>
            <option>Maintenance</option>
          </select>
        </div>
        <button className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
          <CalendarDaysIcon className="h-4 w-4 mr-2" />
          Schedule Equipment
        </button>
      </div>

      {/* Equipment Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Equipment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Next Maintenance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Current Job
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Operator
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {equipmentData.map((equipment, index) => (
                <tr key={equipment.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600">
                    {equipment.equipment}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {equipment.type}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      equipment.status === 'Available' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                    }`}>
                      {equipment.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {equipment.location}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {equipment.nextMaintenance}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">
                    {equipment.currentJob}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {equipment.operator}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <CalendarDaysIcon className="h-4 w-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <CheckCircleIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function MaterialPlanning() {
  const materialData = [
    {
      id: '1',
      material: 'Steel Pipe 6"',
      partNumber: 'PIPE-ST-006',
      required: 50,
      available: 30,
      onOrder: 20,
      leadTime: '2 weeks',
      supplier: 'Steel Corp',
      status: 'shortage'
    },
    {
      id: '2',
      material: 'Hydraulic Oil',
      partNumber: 'OIL-HYD-001',
      required: 100,
      available: 150,
      onOrder: 0,
      leadTime: '1 week',
      supplier: 'Oil Supply Co',
      status: 'adequate'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Material Planning Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>All Categories</option>
            <option>Pipes & Fittings</option>
            <option>Electrical</option>
            <option>Consumables</option>
          </select>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>All Status</option>
            <option>Adequate</option>
            <option>Shortage</option>
            <option>Critical</option>
          </select>
        </div>
        <button className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
          <PlusIcon className="h-4 w-4 mr-2" />
          Plan Materials
        </button>
      </div>

      {/* Material Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Material
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Part Number
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Required
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Available
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  On Order
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Lead Time
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Supplier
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
              {materialData.map((material, index) => (
                <tr key={material.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {material.material}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-blue-600">
                    {material.partNumber}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {material.required}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {material.available}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {material.onOrder}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {material.leadTime}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {material.supplier}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      material.status === 'adequate' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {material.status === 'adequate' ? 'Adequate' : 'Shortage'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <PencilIcon className="h-4 w-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900">
                        <TruckIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default function ResourceManagement() {
  const [activeTab, setActiveTab] = useState('labor');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'labor':
        return <LaborScheduling />;
      case 'crews':
        return <CrewManagement />;
      case 'equipment':
        return <EquipmentScheduling />;
      case 'materials':
        return <MaterialPlanning />;
      default:
        return <LaborScheduling />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Resource Management</h1>
          <p className="text-gray-600 mt-1">Manage labor, crews, equipment, and materials for maintenance operations</p>
        </div>
        <div className="flex space-x-3">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <ArrowPathIcon className="h-4 w-4 mr-2" />
            Refresh
          </button>
        </div>
      </div>

      {/* Resource Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <ResourceCard
          title="Labor Force"
          count={45}
          available={32}
          icon={UserGroupIcon}
          color="bg-blue-500"
          status="good"
        />
        <ResourceCard
          title="Active Crews"
          count={8}
          available={5}
          icon={UserGroupIcon}
          color="bg-green-500"
          status="good"
        />
        <ResourceCard
          title="Equipment"
          count={23}
          available={18}
          icon={WrenchScrewdriverIcon}
          color="bg-purple-500"
          status="warning"
        />
        <ResourceCard
          title="Critical Materials"
          count={12}
          available={8}
          icon={CubeIcon}
          color="bg-red-500"
          status="critical"
        />
      </div>

      {/* Tab Navigation and Content */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4">
          <TabNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>
        <div className="px-6 py-6">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}