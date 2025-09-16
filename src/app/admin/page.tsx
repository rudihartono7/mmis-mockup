'use client';

import React from 'react';
import Link from 'next/link';
import {
  UsersIcon,
  ServerIcon,
  ChartBarIcon,
  CogIcon,
  ShieldCheckIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

interface AdminCard {
  title: string;
  description: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  stats?: string;
}

const adminCards: AdminCard[] = [
  {
    title: 'User Management',
    description: 'Manage user accounts, roles, and permissions',
    href: '/admin/users',
    icon: UsersIcon,
    color: 'blue',
    stats: '24 active users'
  },
  {
    title: 'Data Management',
    description: 'Import, export, validate, and backup system data',
    href: '/admin/data',
    icon: ServerIcon,
    color: 'green',
    stats: 'Last backup: 2 hours ago'
  },
  {
    title: 'System Reports',
    description: 'Generate and view system performance reports',
    href: '/admin/reports',
    icon: ChartBarIcon,
    color: 'purple',
    stats: '15 reports available'
  },
  {
    title: 'System Settings',
    description: 'Configure system-wide settings and preferences',
    href: '/admin/settings',
    icon: CogIcon,
    color: 'gray',
    stats: 'All systems operational'
  },
  {
    title: 'Security Center',
    description: 'Monitor security events and manage access controls',
    href: '/admin/security',
    icon: ShieldCheckIcon,
    color: 'red',
    stats: '2 alerts pending'
  },
  {
    title: 'Audit Logs',
    description: 'View system activity logs and user actions',
    href: '/admin/audit',
    icon: DocumentTextIcon,
    color: 'yellow',
    stats: '1,247 entries today'
  }
];

const systemAlerts = [
  {
    id: 1,
    type: 'warning',
    message: 'Database backup is overdue by 2 hours',
    timestamp: '2 hours ago'
  },
  {
    id: 2,
    type: 'info',
    message: 'System maintenance scheduled for tonight at 2:00 AM',
    timestamp: '4 hours ago'
  },
  {
    id: 3,
    type: 'success',
    message: 'Data validation completed successfully',
    timestamp: '6 hours ago'
  }
];

export default function AdminDashboard() {
  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: string } = {
      blue: 'bg-blue-50 text-blue-600 border-blue-200',
      green: 'bg-green-50 text-green-600 border-green-200',
      purple: 'bg-purple-50 text-purple-600 border-purple-200',
      gray: 'bg-gray-50 text-gray-600 border-gray-200',
      red: 'bg-red-50 text-red-600 border-red-200',
      yellow: 'bg-yellow-50 text-yellow-600 border-yellow-200'
    };
    return colorMap[color] || colorMap.gray;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome to the system administration panel</p>
      </div>

      {/* System Alerts */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">System Alerts</h2>
        <div className="space-y-3">
          {systemAlerts.map((alert) => (
            <div key={alert.id} className="flex items-start gap-3 p-3 rounded-lg bg-gray-50">
              {alert.type === 'warning' && (
                <ExclamationTriangleIcon className="h-5 w-5 text-yellow-500 mt-0.5" />
              )}
              {alert.type === 'success' && (
                <CheckCircleIcon className="h-5 w-5 text-green-500 mt-0.5" />
              )}
              {alert.type === 'info' && (
                <div className="h-5 w-5 bg-blue-500 rounded-full mt-0.5" />
              )}
              <div className="flex-1">
                <p className="text-sm text-gray-900">{alert.message}</p>
                <p className="text-xs text-gray-500 mt-1">{alert.timestamp}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Admin Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {adminCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.title}
              href={card.href}
              className="block bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className={`inline-flex p-3 rounded-lg ${getColorClasses(card.color)} mb-4`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">{card.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{card.description}</p>
                  {card.stats && (
                    <p className="text-xs text-gray-500 font-medium">{card.stats}</p>
                  )}
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Assets</p>
              <p className="text-2xl font-bold text-gray-900">1,247</p>
            </div>
            <div className="h-12 w-12 bg-blue-50 rounded-lg flex items-center justify-center">
              <ServerIcon className="h-6 w-6 text-blue-600" />
            </div>
          </div>
          <p className="text-xs text-green-600 mt-2">↑ 12% from last month</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Active Users</p>
              <p className="text-2xl font-bold text-gray-900">24</p>
            </div>
            <div className="h-12 w-12 bg-green-50 rounded-lg flex items-center justify-center">
              <UsersIcon className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <p className="text-xs text-green-600 mt-2">↑ 3 new this week</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">System Health</p>
              <p className="text-2xl font-bold text-gray-900">98.5%</p>
            </div>
            <div className="h-12 w-12 bg-green-50 rounded-lg flex items-center justify-center">
              <CheckCircleIcon className="h-6 w-6 text-green-600" />
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">All systems operational</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Data Storage</p>
              <p className="text-2xl font-bold text-gray-900">2.4 GB</p>
            </div>
            <div className="h-12 w-12 bg-purple-50 rounded-lg flex items-center justify-center">
              <ServerIcon className="h-6 w-6 text-purple-600" />
            </div>
          </div>
          <p className="text-xs text-yellow-600 mt-2">75% of quota used</p>
        </div>
      </div>
    </div>
  );
}