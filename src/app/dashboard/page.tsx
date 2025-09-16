'use client';

import React from 'react';
import {
  ChartBarIcon,
  WrenchScrewdriverIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  CogIcon,
  MagnifyingGlassIcon,
  PlusIcon,
  FunnelIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

interface KPICardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: React.ComponentType<any>;
  color: string;
}

function KPICard({ title, value, change, changeType, icon: Icon, color }: KPICardProps) {
  const changeColor = changeType === 'positive' ? 'text-green-600' : 
                     changeType === 'negative' ? 'text-red-600' : 'text-gray-600';
  
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {change && (
            <p className={`text-sm mt-1 ${changeColor}`}>
              {change}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  );
}

interface InventoryItem {
  id: string;
  item: string;
  description: string;
  storeroom: string;
  currentBalance: number;
  commodityGroup: string;
  rotating: string;
  abcType: string;
}

const inventoryData: InventoryItem[] = [
  {
    id: '1',
    item: 'BEARING-001',
    description: 'Ball Bearing 6205-2RS',
    storeroom: 'MAIN-STORE',
    currentBalance: 25,
    commodityGroup: 'BEARINGS',
    rotating: 'N',
    abcType: 'A'
  },
  {
    id: '2',
    item: 'FILTER-HYD-001',
    description: 'Hydraulic Filter Element',
    storeroom: 'MAIN-STORE',
    currentBalance: 12,
    commodityGroup: 'FILTERS',
    rotating: 'N',
    abcType: 'B'
  },
  {
    id: '3',
    item: 'MOTOR-AC-001',
    description: '5HP AC Motor 1800RPM',
    storeroom: 'ELEC-STORE',
    currentBalance: 3,
    commodityGroup: 'MOTORS',
    rotating: 'Y',
    abcType: 'A'
  },
  {
    id: '4',
    item: 'GASKET-001',
    description: 'Flange Gasket 6 inch',
    storeroom: 'MAIN-STORE',
    currentBalance: 45,
    commodityGroup: 'GASKETS',
    rotating: 'N',
    abcType: 'C'
  },
  {
    id: '5',
    item: 'VALVE-BALL-001',
    description: 'Ball Valve 2 inch SS',
    storeroom: 'MAIN-STORE',
    currentBalance: 8,
    commodityGroup: 'VALVES',
    rotating: 'N',
    abcType: 'B'
  }
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Operational Dashboard</h1>
          <p className="text-gray-600 mt-1">Overview of maintenance operations and key metrics</p>
        </div>
        <div className="flex space-x-3">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <ArrowPathIcon className="h-4 w-4 mr-2" />
            Refresh
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Active Work Orders"
          value={127}
          change="+12% from last week"
          changeType="positive"
          icon={WrenchScrewdriverIcon}
          color="bg-blue-500"
        />
        <KPICard
          title="Critical Assets"
          value={23}
          change="-2 from yesterday"
          changeType="positive"
          icon={ExclamationTriangleIcon}
          color="bg-red-500"
        />
        <KPICard
          title="Completed Today"
          value={45}
          change="+8% from yesterday"
          changeType="positive"
          icon={CheckCircleIcon}
          color="bg-green-500"
        />
        <KPICard
          title="Overdue Tasks"
          value={12}
          change="-3 from yesterday"
          changeType="positive"
          icon={ClockIcon}
          color="bg-orange-500"
        />
      </div>

      {/* Inventory Section - Matching the image style */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Inventory Header */}
        <div className="border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-lg font-semibold text-gray-900">Inventory</h2>
              <span className="text-sm text-gray-500">(5 of 5)</span>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <FunnelIcon className="h-5 w-5" />
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <ArrowPathIcon className="h-5 w-5" />
              </button>
              <button className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
                <PlusIcon className="h-4 w-4 mr-1" />
                New
              </button>
            </div>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="To find records, use the filter fields and then press Enter. For more search options, use the Advanced Search button. To enter a new record, select the Insert icon in the toolbar."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Inventory Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Item
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Storeroom
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Current Balance
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Commodity Group
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Rotating
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  ABC Type
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {inventoryData.map((item, index) => (
                <tr key={item.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer">
                    {item.item}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.description}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.storeroom}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.currentBalance}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.commodityGroup}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {item.rotating}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      item.abcType === 'A' ? 'bg-red-100 text-red-800' :
                      item.abcType === 'B' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {item.abcType}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-700">
              Showing <span className="font-medium">1</span> to <span className="font-medium">5</span> of{' '}
              <span className="font-medium">5</span> results
            </div>
            <div className="flex items-center space-x-2">
              <button className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-700 hover:bg-gray-50">
                Previous
              </button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-700 hover:bg-gray-50">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Work Orders</h3>
          <div className="space-y-4">
            {[
              { id: 'WO-2024-001', description: 'Pump Maintenance - Building A', status: 'In Progress', priority: 'High' },
              { id: 'WO-2024-002', description: 'HVAC Filter Replacement', status: 'Completed', priority: 'Medium' },
              { id: 'WO-2024-003', description: 'Electrical Panel Inspection', status: 'Pending', priority: 'Low' }
            ].map((wo) => (
              <div key={wo.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{wo.id}</p>
                  <p className="text-sm text-gray-600">{wo.description}</p>
                </div>
                <div className="text-right">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    wo.status === 'Completed' ? 'bg-green-100 text-green-800' :
                    wo.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {wo.status}
                  </span>
                  <p className="text-xs text-gray-500 mt-1">{wo.priority} Priority</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">System Alerts</h3>
          <div className="space-y-4">
            {[
              { type: 'warning', message: 'Low inventory: BEARING-001 (5 remaining)', time: '2 hours ago' },
              { type: 'error', message: 'Asset PUMP-001 requires immediate attention', time: '4 hours ago' },
              { type: 'info', message: 'Scheduled maintenance window starts tomorrow', time: '1 day ago' }
            ].map((alert, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className={`p-1 rounded-full ${
                  alert.type === 'error' ? 'bg-red-100' :
                  alert.type === 'warning' ? 'bg-yellow-100' :
                  'bg-blue-100'
                }`}>
                  <ExclamationTriangleIcon className={`h-4 w-4 ${
                    alert.type === 'error' ? 'text-red-600' :
                    alert.type === 'warning' ? 'text-yellow-600' :
                    'text-blue-600'
                  }`} />
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{alert.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}