'use client';

import React, { useState } from 'react';
import {
  ChartBarIcon,
  DocumentChartBarIcon,
  CurrencyDollarIcon,
  WrenchScrewdriverIcon,
  BuildingOfficeIcon,
  CalendarDaysIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  EyeIcon,
  ArrowDownTrayIcon,
  FunnelIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';

interface ReportCard {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  lastGenerated: string;
  recordCount: number;
}

interface KPIMetric {
  id: string;
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down' | 'neutral';
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

const reportCards: ReportCard[] = [
  {
    id: 'asset-performance',
    title: 'Asset Performance Report',
    description: 'Comprehensive analysis of asset reliability, availability, and performance metrics',
    icon: BuildingOfficeIcon,
    color: 'blue',
    lastGenerated: '2024-12-20 14:30',
    recordCount: 1247
  },
  {
    id: 'work-order-status',
    title: 'Work Order Status Report',
    description: 'Current status and completion rates of all work orders across the system',
    icon: WrenchScrewdriverIcon,
    color: 'green',
    lastGenerated: '2024-12-20 12:15',
    recordCount: 3420
  },
  {
    id: 'maintenance-costs',
    title: 'Maintenance Costs Analytics',
    description: 'Detailed breakdown of maintenance expenses by asset, location, and time period',
    icon: CurrencyDollarIcon,
    color: 'yellow',
    lastGenerated: '2024-12-20 09:45',
    recordCount: 856
  },
  {
    id: 'preventive-maintenance',
    title: 'Preventive Maintenance Report',
    description: 'Scheduled maintenance compliance and effectiveness analysis',
    icon: CalendarDaysIcon,
    color: 'purple',
    lastGenerated: '2024-12-20 08:20',
    recordCount: 642
  },
  {
    id: 'inventory-analysis',
    title: 'Inventory Analysis Report',
    description: 'Stock levels, usage patterns, and procurement recommendations',
    icon: ChartBarIcon,
    color: 'indigo',
    lastGenerated: '2024-12-19 16:30',
    recordCount: 2156
  },
  {
    id: 'downtime-analysis',
    title: 'Downtime Analysis Report',
    description: 'Equipment downtime patterns, causes, and impact on operations',
    icon: DocumentChartBarIcon,
    color: 'red',
    lastGenerated: '2024-12-19 14:15',
    recordCount: 189
  }
];

const kpiMetrics: KPIMetric[] = [
  {
    id: 'overall-equipment-effectiveness',
    title: 'Overall Equipment Effectiveness (OEE)',
    value: '87.3%',
    change: '+2.1%',
    trend: 'up',
    icon: Cog6ToothIcon,
    color: 'green'
  },
  {
    id: 'mean-time-between-failures',
    title: 'Mean Time Between Failures (MTBF)',
    value: '156 hrs',
    change: '+12 hrs',
    trend: 'up',
    icon: ArrowTrendingUpIcon,
    color: 'blue'
  },
  {
    id: 'mean-time-to-repair',
    title: 'Mean Time To Repair (MTTR)',
    value: '4.2 hrs',
    change: '-0.8 hrs',
    trend: 'up',
    icon: WrenchScrewdriverIcon,
    color: 'green'
  },
  {
    id: 'planned-maintenance-percentage',
    title: 'Planned Maintenance %',
    value: '78.5%',
    change: '+5.2%',
    trend: 'up',
    icon: CalendarDaysIcon,
    color: 'purple'
  },
  {
    id: 'maintenance-cost-per-asset',
    title: 'Maintenance Cost per Asset',
    value: '$2,847',
    change: '-$156',
    trend: 'up',
    icon: CurrencyDollarIcon,
    color: 'yellow'
  },
  {
    id: 'work-order-completion-rate',
    title: 'Work Order Completion Rate',
    value: '94.2%',
    change: '+1.8%',
    trend: 'up',
    icon: DocumentChartBarIcon,
    color: 'green'
  }
];

export default function ReportsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('30-days');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedAssetType, setSelectedAssetType] = useState('all');

  const getColorClasses = (color: string) => {
    const colorMap: { [key: string]: { bg: string; text: string; border: string } } = {
      blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
      green: { bg: 'bg-green-50', text: 'text-green-600', border: 'border-green-200' },
      yellow: { bg: 'bg-yellow-50', text: 'text-yellow-600', border: 'border-yellow-200' },
      purple: { bg: 'bg-purple-50', text: 'text-purple-600', border: 'border-purple-200' },
      indigo: { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-200' },
      red: { bg: 'bg-red-50', text: 'text-red-600', border: 'border-red-200' }
    };
    return colorMap[color] || colorMap.blue;
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'neutral') => {
    switch (trend) {
      case 'up':
        return <ArrowTrendingUpIcon className="h-4 w-4 text-green-500" />;
      case 'down':
        return <ArrowTrendingDownIcon className="h-4 w-4 text-red-500" />;
      default:
        return <div className="h-4 w-4 bg-gray-400 rounded-full" />;
    }
  };

  const handleGenerateReport = (reportId: string) => {
    alert(`Generating ${reportCards.find(r => r.id === reportId)?.title}...`);
  };

  const handleViewReport = (reportId: string) => {
    alert(`Opening ${reportCards.find(r => r.id === reportId)?.title}...`);
  };

  const handleExportReport = (reportId: string, format: string) => {
    alert(`Exporting ${reportCards.find(r => r.id === reportId)?.title} as ${format}...`);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
        <p className="text-gray-600 mt-1">Generate and analyze operational reports and key performance indicators</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <FunnelIcon className="h-5 w-5 text-gray-500" />
          <h3 className="text-lg font-medium text-gray-900">Report Filters</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Time Period
            </label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            >
              <option value="7-days">Last 7 Days</option>
              <option value="30-days">Last 30 Days</option>
              <option value="90-days">Last 90 Days</option>
              <option value="1-year">Last Year</option>
              <option value="custom">Custom Range</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Location
            </label>
            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            >
              <option value="all">All Locations</option>
              <option value="plant-a">Plant A</option>
              <option value="plant-b">Plant B</option>
              <option value="warehouse">Warehouse</option>
              <option value="office">Office Building</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Asset Type
            </label>
            <select
              value={selectedAssetType}
              onChange={(e) => setSelectedAssetType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            >
              <option value="all">All Asset Types</option>
              <option value="machinery">Machinery</option>
              <option value="vehicles">Vehicles</option>
              <option value="equipment">Equipment</option>
              <option value="infrastructure">Infrastructure</option>
            </select>
          </div>
        </div>
      </div>

      {/* KPI Dashboard */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-6">Key Performance Indicators</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kpiMetrics.map((metric) => {
            const Icon = metric.icon;
            const colors = getColorClasses(metric.color);
            
            return (
              <div key={metric.id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className={`inline-flex p-2 rounded-lg ${colors.bg} mb-3`}>
                      <Icon className={`h-5 w-5 ${colors.text}`} />
                    </div>
                    <h4 className="text-sm font-medium text-gray-600 mb-1">{metric.title}</h4>
                    <p className="text-2xl font-bold text-gray-900 mb-2">{metric.value}</p>
                    <div className="flex items-center gap-1">
                      {getTrendIcon(metric.trend)}
                      <span className={`text-sm font-medium ${
                        metric.trend === 'up' ? 'text-green-600' : 
                        metric.trend === 'down' ? 'text-red-600' : 'text-gray-600'
                      }`}>
                        {metric.change}
                      </span>
                      <span className="text-sm text-gray-500">vs last period</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Reports Grid */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-6">Available Reports</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reportCards.map((report) => {
            const Icon = report.icon;
            const colors = getColorClasses(report.color);
            
            return (
              <div key={report.id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className={`inline-flex p-3 rounded-lg ${colors.bg} mb-4`}>
                      <Icon className={`h-6 w-6 ${colors.text}`} />
                    </div>
                    <h4 className="text-lg font-medium text-gray-900 mb-2">{report.title}</h4>
                    <p className="text-gray-600 text-sm mb-4">{report.description}</p>
                    
                    <div className="space-y-2 text-sm text-gray-500">
                      <p>Last Generated: {report.lastGenerated}</p>
                      <p>Records: {report.recordCount.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleViewReport(report.id)}
                    className="flex items-center gap-2 px-3 py-2 bg-[#FF0808] text-white rounded-lg hover:bg-red-700 text-sm"
                  >
                    <EyeIcon className="h-4 w-4" />
                    View
                  </button>
                  
                  <button
                    onClick={() => handleGenerateReport(report.id)}
                    className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                  >
                    <ChartBarIcon className="h-4 w-4" />
                    Generate
                  </button>
                  
                  <div className="relative group">
                    <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 text-sm">
                      <ArrowDownTrayIcon className="h-4 w-4" />
                      Export
                    </button>
                    
                    <div className="absolute right-0 top-full mt-1 w-32 bg-white border border-gray-200 rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                      <button
                        onClick={() => handleExportReport(report.id, 'PDF')}
                        className="block w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-lg"
                      >
                        Export as PDF
                      </button>
                      <button
                        onClick={() => handleExportReport(report.id, 'Excel')}
                        className="block w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50"
                      >
                        Export as Excel
                      </button>
                      <button
                        onClick={() => handleExportReport(report.id, 'CSV')}
                        className="block w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 last:rounded-b-lg"
                      >
                        Export as CSV
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Report Builder */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Custom Report Builder</h3>
        <p className="text-gray-600 mb-6">Create custom reports by selecting specific data points and visualization options.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Data Sources</h4>
            <div className="space-y-2">
              {['Assets', 'Work Orders', 'Maintenance Records', 'Inventory', 'Costs', 'Personnel'].map((source) => (
                <label key={source} className="flex items-center gap-2">
                  <input type="checkbox" className="rounded border-gray-300 text-[#FF0808] focus:ring-[#FF0808]" />
                  <span className="text-sm text-gray-700">{source}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-medium text-gray-900 mb-3">Chart Types</h4>
            <div className="space-y-2">
              {['Bar Chart', 'Line Chart', 'Pie Chart', 'Table', 'Scatter Plot', 'Heatmap'].map((chart) => (
                <label key={chart} className="flex items-center gap-2">
                  <input type="radio" name="chartType" className="border-gray-300 text-[#FF0808] focus:ring-[#FF0808]" />
                  <span className="text-sm text-gray-700">{chart}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-gray-200">
          <button 
            onClick={() => window.location.href = '/reports/ai-generator'}
            className="bg-[#FF0808] text-white px-6 py-2 rounded-lg hover:bg-red-700"
          >
            Build Custom Report
          </button>
        </div>
      </div>
    </div>
  );
}