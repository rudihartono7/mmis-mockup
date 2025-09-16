'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ChevronDownIcon,
  ChevronRightIcon,
  HomeIcon,
  CogIcon,
  ClipboardDocumentListIcon,
  BuildingOfficeIcon,
  WrenchScrewdriverIcon,
  ArchiveBoxIcon,
  CalendarDaysIcon,
  UsersIcon,
  ShieldCheckIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  Bars3Icon,
  XMarkIcon,
  BellIcon,
  UserCircleIcon,
  MagnifyingGlassIcon,
  BookOpenIcon
} from '@heroicons/react/24/outline';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ComponentType<any>;
  href?: string;
  children?: MenuItem[];
}

const menuItems: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: HomeIcon,
    href: '/dashboard'
  },
  {
    id: 'assets',
    label: 'Asset Management',
    icon: BuildingOfficeIcon,
    children: [
      { id: 'assets-registry', label: 'Assets', icon: BuildingOfficeIcon, href: '/assets' },
      { id: 'locations', label: 'Locations', icon: BuildingOfficeIcon, href: '/locations' },
      { id: 'asset-types', label: 'Asset Types & Classifications', icon: BuildingOfficeIcon, href: '/asset-types' },
      { id: 'manufacturers', label: 'Manufacturers & Models', icon: BuildingOfficeIcon, href: '/manufacturers' },
      { id: 'meter-group', label: 'Meter Group', icon: CogIcon, href: '/assets/meter-group' },
      { id: 'meters', label: 'Meters', icon: CogIcon, href: '/assets/meters' },
      { id: 'failures-code', label: 'Failures Code', icon: CogIcon, href: '/assets/failures-code' }
    ]
  },
  {
    id: 'work',
    label: 'Work Management',
    icon: WrenchScrewdriverIcon,
    children: [
      { id: 'work-orders', label: 'Work Orders', icon: ClipboardDocumentListIcon, href: '/work-orders' },
      { id: 'preventive', label: 'Preventive Maintenance', icon: CalendarDaysIcon, href: '/preventive-maintenance' },
      { id: 'service-requests', label: 'Service Requests', icon: ClipboardDocumentListIcon, href: '/service-requests' },
      { id: 'corrective', label: 'Corrective Maintenance', icon: WrenchScrewdriverIcon, href: '/corrective-maintenance' }
    ]
  },
  {
    id: 'inventory',
    label: 'Inventory Management',
    icon: ArchiveBoxIcon,
    children: [
      {
        id: 'item-master',
        label: 'Item Master',
        icon: ArchiveBoxIcon,
        children: [
          { id: 'uom', label: 'UoM', icon: ArchiveBoxIcon, href: '/inventory/item-master/uom' },
          { id: 'category', label: 'Category', icon: ArchiveBoxIcon, href: '/inventory/item-master/category' }
          // { id: 'specs', label: 'Specs', icon: ArchiveBoxIcon, href: '/inventory/item-master/specs' }
        ]
      },
      { id: 'items', label: 'Items & Catalog', icon: ArchiveBoxIcon, href: '/inventory/items' },
      { id: 'inventory-control', label: 'Inventory Control', icon: ArchiveBoxIcon, href: '/inventory/control' },
      { id: 'storerooms', label: 'Storerooms & Locations', icon: BuildingOfficeIcon, href: '/inventory/storerooms' },
      { id: 'procurement', label: 'Procurement Integration', icon: ArchiveBoxIcon, href: '/inventory/procurement' }
    ]
  },
  {
    id: 'planning',
    label: 'Planning & Scheduling',
    icon: CalendarDaysIcon,
    children: [
      { id: 'work-planning', label: 'Work Planning', icon: CalendarDaysIcon, href: '/planning/work' },
      { id: 'resource-management', label: 'Resource Management', icon: UsersIcon, href: '/planning/resources' },
      { id: 'calendar-management', label: 'Calendar Management', icon: CalendarDaysIcon, href: '/planning/calendar' }
    ]
  },
  {
    id: 'hr',
    label: 'Human Resources',
    icon: UsersIcon,
    children: [
      { id: 'labor', label: 'Labor Management', icon: UsersIcon, href: '/hr/labor' },
      { id: 'crews', label: 'Crews & Teams', icon: UsersIcon, href: '/hr/crews' }
    ]
  },
  {
    id: 'users',
    label: 'User & Permission Management',
    icon: ShieldCheckIcon,
    children: [
      { id: 'user-admin', label: 'User Administration', icon: UserCircleIcon, href: '/users/admin' },
      { id: 'security', label: 'Security & Roles', icon: ShieldCheckIcon, href: '/users/security' },
      { id: 'audit', label: 'Audit & Compliance', icon: ShieldCheckIcon, href: '/users/audit' }
    ]
  },
  {
    id: 'reports',
    label: 'Reports & Analytics',
    icon: ChartBarIcon,
    href: '/reports'
  },
  {
    id: 'knowledge-base',
    label: 'Knowledge Base',
    icon: BookOpenIcon,
    href: '/knowledge-base'
  },
  {
    id: 'admin',
    label: 'System Administration',
    icon: Cog6ToothIcon,
    children: [
      { id: 'data-management', label: 'Data Management', icon: ArchiveBoxIcon, href: '/admin/data' },
      { id: 'system-monitoring', label: 'System Monitoring', icon: ChartBarIcon, href: '/admin/monitoring' },
      { id: 'site', label: 'Site', icon: BuildingOfficeIcon, href: '/admin/site' },
      { id: 'service-address', label: 'Service Address', icon: BuildingOfficeIcon, href: '/admin/service-address' }
    ]
  }
];

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>(['dashboard']);
  const pathname = usePathname();

  const toggleExpanded = (itemId: string) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(href + '/');
  };

  const renderMenuItem = (item: MenuItem, level: number = 0) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expandedItems.includes(item.id);
    const active = item.href ? isActive(item.href) : false;

    return (
      <div key={item.id} className="mb-1">
        {item.href ? (
          <Link
            href={item.href}
            className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-150 ${
              active
                ? 'bg-red-50 text-red-700 border-r-2 border-red-600'
                : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
            } ${level > 0 ? 'ml-6' : ''}`}
          >
            <item.icon className="mr-3 h-5 w-5" />
            {item.label}
          </Link>
        ) : (
          <button
            onClick={() => hasChildren && toggleExpanded(item.id)}
            className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-150 text-gray-700 hover:bg-gray-100 hover:text-gray-900 ${level > 0 ? 'ml-6' : ''}`}
          >
            <item.icon className="mr-3 h-5 w-5" />
            <span className="flex-1 text-left">{item.label}</span>
            {hasChildren && (
              isExpanded ? (
                <ChevronDownIcon className="h-4 w-4" />
              ) : (
                <ChevronRightIcon className="h-4 w-4" />
              )
            )}
          </button>
        )}
        
        {hasChildren && isExpanded && (
          <div className="mt-1 space-y-1">
            {item.children!.map(child => renderMenuItem(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0`}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <WrenchScrewdriverIcon className="h-5 w-5 text-white" />
            </div>
            <span className="ml-2 text-lg font-semibold text-gray-900">CMMS - SiLVue M1100</span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 rounded-md text-gray-400 hover:text-gray-500"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>
        
        <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
          {menuItems.map(item => renderMenuItem(item))}
        </nav>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top navigation */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-4">
            <div className="flex items-center">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500"
              >
                <Bars3Icon className="h-6 w-6" />
              </button>
              
              {/* Breadcrumb */}
              <nav className="flex ml-4" aria-label="Breadcrumb">
                <ol className="flex items-center space-x-2">
                  <li>
                    <Link href="/dashboard" className="text-gray-400 hover:text-gray-500">
                      <HomeIcon className="h-5 w-5" />
                    </Link>
                  </li>
                  <li className="flex items-center">
                    <ChevronRightIcon className="h-4 w-4 text-gray-400 mx-2" />
                    <span className="text-sm font-medium text-gray-900">Current Page</span>
                  </li>
                </ol>
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Search */}
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
              
              {/* Notifications */}
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <BellIcon className="h-6 w-6" />
              </button>
              
              {/* User menu */}
              <button className="p-2 text-gray-400 hover:text-gray-500">
                <UserCircleIcon className="h-6 w-6" />
              </button>
            </div>
          </div>
        </header>
        
        {/* Page content */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          {children}
        </main>
      </div>
      
      {/* Sidebar overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-gray-600 bg-opacity-75 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
}