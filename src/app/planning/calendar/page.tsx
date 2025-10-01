'use client';

import React, { useState } from 'react';
import {
  CalendarDaysIcon,
  ClockIcon,
  WrenchScrewdriverIcon,
  ExclamationTriangleIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  ArrowPathIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CheckCircleIcon,
  XMarkIcon,
  Cog6ToothIcon,
  BuildingOfficeIcon
} from '@heroicons/react/24/outline';

interface CalendarCardProps {
  title: string;
  count: number;
  upcoming: number;
  icon: React.ComponentType<any>;
  color: string;
  status: 'normal' | 'warning' | 'critical';
}

function CalendarCard({ title, count, upcoming, icon: Icon, color, status }: CalendarCardProps) {
  const statusColor = status === 'normal' ? 'text-green-600' : 
                     status === 'warning' ? 'text-yellow-600' : 'text-red-600';
  
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{count}</p>
          <p className={`text-sm mt-1 ${statusColor}`}>
            {upcoming} Upcoming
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
    { id: 'calendars', name: 'Work Calendars', icon: CalendarDaysIcon },
    { id: 'maintenance', name: 'Maintenance Windows', icon: WrenchScrewdriverIcon },
    { id: 'shutdown', name: 'Shutdown Planning', icon: ExclamationTriangleIcon },
    { id: 'holidays', name: 'Holiday Schedules', icon: BuildingOfficeIcon }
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

function WorkCalendars() {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const calendarData = [
    {
      id: '1',
      name: 'Standard Work Calendar',
      description: 'Monday to Friday, 8 AM - 5 PM',
      workDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
      workHours: '8:00 AM - 5:00 PM',
      status: 'Active',
      assignedTo: 'All Departments'
    },
    {
      id: '2',
      name: '24/7 Operations Calendar',
      description: 'Continuous operations, all days',
      workDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      workHours: '24 Hours',
      status: 'Active',
      assignedTo: 'Production'
    },
    {
      id: '3',
      name: 'Maintenance Calendar',
      description: 'Maintenance team schedule',
      workDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
      workHours: '6:00 AM - 6:00 PM',
      status: 'Active',
      assignedTo: 'Maintenance Team'
    }
  ];

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysInMonth = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const days: React.ReactElement[] = [];

  // Add empty cells for days before the first day of the month
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`empty-${i}`} className="h-8"></div>);
  }

  // Add days of the month
  for (let day = 1; day <= daysInMonth; day++) {
    const isToday = day === new Date().getDate() && 
                   currentDate.getMonth() === new Date().getMonth() && 
                   currentDate.getFullYear() === new Date().getFullYear();
    
    days.push(
      <div
        key={day}
        className={`h-8 flex items-center justify-center text-sm cursor-pointer rounded ${
          isToday ? 'bg-red-500 text-white' : 'hover:bg-gray-100'
        }`}
      >
        {day}
      </div>
    );
  }

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    if (direction === 'prev') {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setMonth(newDate.getMonth() + 1);
    }
    setCurrentDate(newDate);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Calendar View */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h3>
            <div className="flex space-x-2">
              <button
                onClick={() => navigateMonth('prev')}
                className="p-2 hover:bg-gray-100 rounded"
              >
                <ChevronLeftIcon className="h-4 w-4" />
              </button>
              <button
                onClick={() => navigateMonth('next')}
                className="p-2 hover:bg-gray-100 rounded"
              >
                <ChevronRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <div key={day} className="h-8 flex items-center justify-center text-sm font-medium text-gray-500">
                {day}
              </div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-1">
            {days}
          </div>
        </div>

        {/* Calendar List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Work Calendars</h3>
            <button className="inline-flex items-center px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm">
              <PlusIcon className="h-4 w-4 mr-1" />
              New Calendar
            </button>
          </div>
          
          {calendarData.map((calendar) => (
            <div key={calendar.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{calendar.name}</h4>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  {calendar.status}
                </span>
              </div>
              <p className="text-sm text-gray-600 mb-3">{calendar.description}</p>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Work Days:</span>
                  <span className="font-medium">{calendar.workDays.join(', ')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Work Hours:</span>
                  <span className="font-medium">{calendar.workHours}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Assigned To:</span>
                  <span className="font-medium">{calendar.assignedTo}</span>
                </div>
              </div>
              
              <div className="flex space-x-2 mt-4">
                <button className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                  Edit
                </button>
                <button className="px-3 py-2 text-red-600 hover:text-red-800 text-sm">
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MaintenanceWindows() {
  const maintenanceWindows = [
    {
      id: '1',
      title: 'Monthly Preventive Maintenance',
      startDate: '2024-02-15',
      endDate: '2024-02-16',
      duration: '2 days',
      assets: ['PUMP-001', 'MOTOR-003', 'VALVE-005'],
      status: 'Scheduled',
      priority: 'High',
      description: 'Routine maintenance for critical equipment'
    },
    {
      id: '2',
      title: 'HVAC System Overhaul',
      startDate: '2024-02-20',
      endDate: '2024-02-22',
      duration: '3 days',
      assets: ['HVAC-001', 'HVAC-002'],
      status: 'Approved',
      priority: 'Medium',
      description: 'Annual HVAC system maintenance and filter replacement'
    },
    {
      id: '3',
      title: 'Electrical Panel Inspection',
      startDate: '2024-02-25',
      endDate: '2024-02-25',
      duration: '1 day',
      assets: ['PANEL-A1', 'PANEL-B2', 'PANEL-C3'],
      status: 'Pending Approval',
      priority: 'Low',
      description: 'Quarterly electrical safety inspection'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Maintenance Windows Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>All Status</option>
            <option>Scheduled</option>
            <option>Approved</option>
            <option>Pending Approval</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>All Priorities</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>
        <button className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
          <PlusIcon className="h-4 w-4 mr-2" />
          Schedule Window
        </button>
      </div>

      {/* Maintenance Windows Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {maintenanceWindows.map((window) => (
          <div key={window.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">{window.title}</h3>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                window.status === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
                window.status === 'Approved' ? 'bg-green-100 text-green-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {window.status}
              </span>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Start Date:</span>
                <span className="text-sm font-medium text-gray-900">{window.startDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">End Date:</span>
                <span className="text-sm font-medium text-gray-900">{window.endDate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Duration:</span>
                <span className="text-sm font-medium text-gray-900">{window.duration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Priority:</span>
                <span className={`text-sm font-medium ${
                  window.priority === 'High' ? 'text-red-600' :
                  window.priority === 'Medium' ? 'text-yellow-600' :
                  'text-green-600'
                }`}>
                  {window.priority}
                </span>
              </div>
              
              <div>
                <span className="text-sm text-gray-600">Assets:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {window.assets.map((asset, idx) => (
                    <span key={idx} className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {asset}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <span className="text-sm text-gray-600">Description:</span>
                <p className="text-sm text-gray-900 mt-1">{window.description}</p>
              </div>
            </div>
            
            <div className="flex space-x-2 mt-4">
              <button className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                Edit
              </button>
              <button className="flex-1 px-3 py-2 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700">
                Approve
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ShutdownPlanning() {
  const shutdownPlans = [
    {
      id: '1',
      name: 'Annual Plant Shutdown',
      startDate: '2024-07-15',
      endDate: '2024-07-30',
      duration: '15 days',
      scope: 'Full Plant',
      status: 'Planning',
      impact: 'High',
      workOrders: 45,
      estimatedCost: '$2,500,000',
      description: 'Annual maintenance shutdown for major overhauls'
    },
    {
      id: '2',
      name: 'Unit 2 Turnaround',
      startDate: '2024-04-10',
      endDate: '2024-04-20',
      duration: '10 days',
      scope: 'Production Unit 2',
      status: 'Approved',
      impact: 'Medium',
      workOrders: 28,
      estimatedCost: '$850,000',
      description: 'Scheduled turnaround for Unit 2 equipment'
    },
    {
      id: '3',
      name: 'Emergency Shutdown - Boiler',
      startDate: '2024-02-18',
      endDate: '2024-02-19',
      duration: '2 days',
      scope: 'Boiler System',
      status: 'Emergency',
      impact: 'Critical',
      workOrders: 8,
      estimatedCost: '$125,000',
      description: 'Emergency shutdown for boiler repair'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Shutdown Planning Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>All Status</option>
            <option>Planning</option>
            <option>Approved</option>
            <option>In Progress</option>
            <option>Completed</option>
            <option>Emergency</option>
          </select>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>All Impact Levels</option>
            <option>Critical</option>
            <option>High</option>
            <option>Medium</option>
            <option>Low</option>
          </select>
        </div>
        <button className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
          <PlusIcon className="h-4 w-4 mr-2" />
          Plan Shutdown
        </button>
      </div>

      {/* Shutdown Plans Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Shutdown Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Start Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Duration
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Scope
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Impact
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Work Orders
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Est. Cost
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {shutdownPlans.map((plan, index) => (
                <tr key={plan.id} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {plan.name}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {plan.startDate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {plan.duration}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {plan.scope}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      plan.status === 'Emergency' ? 'bg-red-100 text-red-800' :
                      plan.status === 'Approved' ? 'bg-green-100 text-green-800' :
                      plan.status === 'Planning' ? 'bg-blue-100 text-blue-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {plan.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      plan.impact === 'Critical' ? 'bg-red-100 text-red-800' :
                      plan.impact === 'High' ? 'bg-orange-100 text-orange-800' :
                      plan.impact === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {plan.impact}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {plan.workOrders}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {plan.estimatedCost}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <PencilIcon className="h-4 w-4" />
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

function HolidaySchedules() {
  const holidays = [
    {
      id: '1',
      name: 'New Year\'s Day',
      date: '2024-01-01',
      type: 'National Holiday',
      status: 'Confirmed',
      impact: 'Full Shutdown',
      description: 'National holiday - all operations suspended'
    },
    {
      id: '2',
      name: 'Independence Day',
      date: '2024-07-04',
      type: 'National Holiday',
      status: 'Confirmed',
      impact: 'Reduced Operations',
      description: 'Essential operations only'
    },
    {
      id: '3',
      name: 'Christmas Day',
      date: '2024-12-25',
      type: 'National Holiday',
      status: 'Confirmed',
      impact: 'Full Shutdown',
      description: 'National holiday - all operations suspended'
    },
    {
      id: '4',
      name: 'Company Founding Day',
      date: '2024-06-15',
      type: 'Company Holiday',
      status: 'Planned',
      impact: 'Reduced Operations',
      description: 'Company anniversary celebration'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Holiday Schedules Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>All Types</option>
            <option>National Holiday</option>
            <option>Company Holiday</option>
            <option>Regional Holiday</option>
          </select>
          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>All Impact</option>
            <option>Full Shutdown</option>
            <option>Reduced Operations</option>
            <option>Normal Operations</option>
          </select>
        </div>
        <button className="inline-flex items-center px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
          <PlusIcon className="h-4 w-4 mr-2" />
          Add Holiday
        </button>
      </div>

      {/* Holiday Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {holidays.map((holiday) => (
          <div key={holiday.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">{holiday.name}</h3>
              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                holiday.status === 'Confirmed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
              }`}>
                {holiday.status}
              </span>
            </div>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Date:</span>
                <span className="text-sm font-medium text-gray-900">{holiday.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Type:</span>
                <span className="text-sm font-medium text-gray-900">{holiday.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Impact:</span>
                <span className={`text-sm font-medium ${
                  holiday.impact === 'Full Shutdown' ? 'text-red-600' :
                  holiday.impact === 'Reduced Operations' ? 'text-yellow-600' :
                  'text-green-600'
                }`}>
                  {holiday.impact}
                </span>
              </div>
              
              <div>
                <span className="text-sm text-gray-600">Description:</span>
                <p className="text-sm text-gray-900 mt-1">{holiday.description}</p>
              </div>
            </div>
            
            <div className="flex space-x-2 mt-4">
              <button className="flex-1 px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
                Edit
              </button>
              <button className="px-3 py-2 text-red-600 hover:text-red-800 text-sm">
                <TrashIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CalendarManagement() {
  const [activeTab, setActiveTab] = useState('calendars');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'calendars':
        return <WorkCalendars />;
      case 'maintenance':
        return <MaintenanceWindows />;
      case 'shutdown':
        return <ShutdownPlanning />;
      case 'holidays':
        return <HolidaySchedules />;
      default:
        return <WorkCalendars />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Calendar Management</h1>
          <p className="text-gray-600 mt-1">Manage work calendars, maintenance windows, shutdowns, and holiday schedules</p>
        </div>
        <div className="flex space-x-3">
          <button className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
            <ArrowPathIcon className="h-4 w-4 mr-2" />
            Refresh
          </button>
        </div>
      </div>

      {/* Calendar Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <CalendarCard
          title="Work Calendars"
          count={8}
          upcoming={3}
          icon={CalendarDaysIcon}
          color="bg-blue-500"
          status="normal"
        />
        <CalendarCard
          title="Maintenance Windows"
          count={15}
          upcoming={5}
          icon={WrenchScrewdriverIcon}
          color="bg-green-500"
          status="warning"
        />
        <CalendarCard
          title="Planned Shutdowns"
          count={3}
          upcoming={1}
          icon={ExclamationTriangleIcon}
          color="bg-red-500"
          status="critical"
        />
        <CalendarCard
          title="Holiday Schedules"
          count={12}
          upcoming={4}
          icon={BuildingOfficeIcon}
          color="bg-purple-500"
          status="normal"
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