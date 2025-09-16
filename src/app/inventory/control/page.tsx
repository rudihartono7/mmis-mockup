'use client';

import React, { useState } from 'react';
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  ArrowPathIcon,
  DocumentTextIcon,
  ChartBarIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon,
  CubeIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  MinusIcon
} from '@heroicons/react/24/outline';

// Mock data for inventory control
const mockInventoryData = [
  {
    id: 'INV001',
    itemnum: 'PUMP-001',
    description: 'Centrifugal Water Pump 5HP',
    location: 'MAIN-STORE',
    bin: 'A-01-01',
    currentstock: 5,
    minstock: 2,
    maxstock: 10,
    reorderpoint: 3,
    reservedqty: 1,
    availableqty: 4,
    avgcost: 2500.00,
    totalvalue: 12500.00,
    lastissue: '2024-01-20',
    lastreceipt: '2024-01-15',
    status: 'NORMAL',
    abc_class: 'A',
    turnover: 4.2,
    leadtime: 14
  },
  {
    id: 'INV002',
    itemnum: 'BEARING-001',
    description: 'Deep Groove Ball Bearing 6205',
    location: 'MAIN-STORE',
    bin: 'B-02-03',
    currentstock: 25,
    minstock: 20,
    maxstock: 100,
    reorderpoint: 30,
    reservedqty: 5,
    availableqty: 20,
    avgcost: 45.50,
    totalvalue: 1137.50,
    lastissue: '2024-01-22',
    lastreceipt: '2024-01-18',
    status: 'LOW_STOCK',
    abc_class: 'B',
    turnover: 6.8,
    leadtime: 7
  },
  {
    id: 'INV003',
    itemnum: 'OIL-001',
    description: 'Hydraulic Oil ISO 46',
    location: 'CHEM-STORE',
    bin: 'C-01-05',
    currentstock: 150,
    minstock: 50,
    maxstock: 200,
    reorderpoint: 75,
    reservedqty: 10,
    availableqty: 140,
    avgcost: 25.75,
    totalvalue: 3862.50,
    lastissue: '2024-01-21',
    lastreceipt: '2024-01-19',
    status: 'NORMAL',
    abc_class: 'A',
    turnover: 8.5,
    leadtime: 5
  },
  {
    id: 'INV004',
    itemnum: 'FILTER-001',
    description: 'Air Filter Element 12x24x1',
    location: 'MAIN-STORE',
    bin: 'A-03-02',
    currentstock: 15,
    minstock: 25,
    maxstock: 100,
    reorderpoint: 40,
    reservedqty: 0,
    availableqty: 15,
    avgcost: 18.25,
    totalvalue: 273.75,
    lastissue: '2024-01-19',
    lastreceipt: '2024-01-16',
    status: 'CRITICAL',
    abc_class: 'C',
    turnover: 3.2,
    leadtime: 10
  },
  {
    id: 'INV005',
    itemnum: 'VALVE-001',
    description: 'Ball Valve 2 inch Stainless Steel',
    location: 'MAIN-STORE',
    bin: 'A-02-04',
    currentstock: 12,
    minstock: 5,
    maxstock: 25,
    reorderpoint: 8,
    reservedqty: 2,
    availableqty: 10,
    avgcost: 185.50,
    totalvalue: 2226.00,
    lastissue: '2024-01-18',
    lastreceipt: '2024-01-12',
    status: 'NORMAL',
    abc_class: 'B',
    turnover: 2.8,
    leadtime: 21
  }
];

// Mock transaction data
const mockTransactions = [
  {
    id: 'TXN001',
    itemnum: 'PUMP-001',
    transactiontype: 'ISSUE',
    quantity: -1,
    unitcost: 2500.00,
    totalcost: -2500.00,
    location: 'MAIN-STORE',
    reference: 'WO-2024-001',
    transactiondate: '2024-01-20',
    person: 'John Smith'
  },
  {
    id: 'TXN002',
    itemnum: 'BEARING-001',
    transactiontype: 'RECEIPT',
    quantity: 50,
    unitcost: 45.50,
    totalcost: 2275.00,
    location: 'MAIN-STORE',
    reference: 'PO-2024-015',
    transactiondate: '2024-01-18',
    person: 'Mary Johnson'
  },
  {
    id: 'TXN003',
    itemnum: 'OIL-001',
    transactiontype: 'ISSUE',
    quantity: -25,
    unitcost: 25.75,
    totalcost: -643.75,
    location: 'CHEM-STORE',
    reference: 'WO-2024-002',
    transactiondate: '2024-01-21',
    person: 'Bob Wilson'
  },
  {
    id: 'TXN004',
    itemnum: 'FILTER-001',
    transactiontype: 'ADJUSTMENT',
    quantity: -5,
    unitcost: 18.25,
    totalcost: -91.25,
    location: 'MAIN-STORE',
    reference: 'ADJ-2024-003',
    transactiondate: '2024-01-19',
    person: 'Admin User'
  }
];

const locations = ['All', 'MAIN-STORE', 'CHEM-STORE', 'TOOL-CRIB', 'SPARE-PARTS'];
const statuses = ['All', 'NORMAL', 'LOW_STOCK', 'CRITICAL', 'OVERSTOCK', 'ZERO_STOCK'];
const abcClasses = ['All', 'A', 'B', 'C'];
const transactionTypes = ['All', 'ISSUE', 'RECEIPT', 'TRANSFER', 'ADJUSTMENT', 'RETURN'];

export default function InventoryControlPage() {
  const [activeTab, setActiveTab] = useState('stock-levels');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedABCClass, setSelectedABCClass] = useState('All');
  const [selectedTransactionType, setSelectedTransactionType] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showAdjustmentModal, setShowAdjustmentModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Filter inventory data
  const filteredInventory = mockInventoryData.filter(item => {
    const matchesSearch = item.itemnum.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = selectedLocation === 'All' || item.location === selectedLocation;
    const matchesStatus = selectedStatus === 'All' || item.status === selectedStatus;
    const matchesABCClass = selectedABCClass === 'All' || item.abc_class === selectedABCClass;
    
    return matchesSearch && matchesLocation && matchesStatus && matchesABCClass;
  });

  // Filter transaction data
  const filteredTransactions = mockTransactions.filter(txn => {
    const matchesSearch = txn.itemnum.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         txn.reference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedTransactionType === 'All' || txn.transactiontype === selectedTransactionType;
    
    return matchesSearch && matchesType;
  });

  // Pagination
  const currentData = activeTab === 'stock-levels' ? filteredInventory : filteredTransactions;
  const totalPages = Math.ceil(currentData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = currentData.slice(startIndex, startIndex + itemsPerPage);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'NORMAL': return 'bg-green-100 text-green-800';
      case 'LOW_STOCK': return 'bg-yellow-100 text-yellow-800';
      case 'CRITICAL': return 'bg-red-100 text-red-800';
      case 'OVERSTOCK': return 'bg-blue-100 text-blue-800';
      case 'ZERO_STOCK': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'NORMAL': return <CheckCircleIcon className="h-4 w-4" />;
      case 'LOW_STOCK': return <ExclamationTriangleIcon className="h-4 w-4" />;
      case 'CRITICAL': return <ExclamationTriangleIcon className="h-4 w-4" />;
      case 'OVERSTOCK': return <ArrowUpIcon className="h-4 w-4" />;
      case 'ZERO_STOCK': return <MinusIcon className="h-4 w-4" />;
      default: return <CheckCircleIcon className="h-4 w-4" />;
    }
  };

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'ISSUE': return <ArrowDownIcon className="h-4 w-4 text-red-600" />;
      case 'RECEIPT': return <ArrowUpIcon className="h-4 w-4 text-green-600" />;
      case 'TRANSFER': return <ArrowPathIcon className="h-4 w-4 text-blue-600" />;
      case 'ADJUSTMENT': return <PencilIcon className="h-4 w-4 text-yellow-600" />;
      case 'RETURN': return <ArrowPathIcon className="h-4 w-4 text-purple-600" />;
      default: return <CubeIcon className="h-4 w-4" />;
    }
  };

  const calculateStockHealth = () => {
    const total = mockInventoryData.length;
    const normal = mockInventoryData.filter(item => item.status === 'NORMAL').length;
    const lowStock = mockInventoryData.filter(item => item.status === 'LOW_STOCK').length;
    const critical = mockInventoryData.filter(item => item.status === 'CRITICAL').length;
    
    return { total, normal, lowStock, critical };
  };

  const stockHealth = calculateStockHealth();
  const totalValue = mockInventoryData.reduce((sum, item) => sum + item.totalvalue, 0);

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Inventory Control</h1>
            <p className="text-gray-600">Monitor stock levels, transactions, and inventory analytics</p>
          </div>
          <div className="flex space-x-3">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2">
              <PlusIcon className="h-5 w-5" />
              <span>Stock Adjustment</span>
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center space-x-2">
              <DocumentTextIcon className="h-5 w-5" />
              <span>Physical Count</span>
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CubeIcon className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Total Items</p>
                <p className="text-2xl font-semibold text-gray-900">{stockHealth.total}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CheckCircleIcon className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Normal Stock</p>
                <p className="text-2xl font-semibold text-gray-900">{stockHealth.normal}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ExclamationTriangleIcon className="h-8 w-8 text-yellow-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Low Stock</p>
                <p className="text-2xl font-semibold text-gray-900">{stockHealth.lowStock}</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ChartBarIcon className="h-8 w-8 text-purple-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-500">Total Value</p>
                <p className="text-2xl font-semibold text-gray-900">${totalValue.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('stock-levels')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'stock-levels'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Stock Levels
            </button>
            <button
              onClick={() => setActiveTab('transactions')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'transactions'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Transactions
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'analytics'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Analytics
            </button>
          </nav>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder={activeTab === 'stock-levels' ? "Search items..." : "Search transactions..."}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 flex items-center space-x-2"
          >
            <FunnelIcon className="h-5 w-5" />
            <span>Filters</span>
          </button>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="bg-gray-50 p-4 rounded-lg mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {locations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>
              {activeTab === 'stock-levels' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                    <select
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      {statuses.map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">ABC Class</label>
                    <select
                      value={selectedABCClass}
                      onChange={(e) => setSelectedABCClass(e.target.value)}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      {abcClasses.map(abcClass => (
                        <option key={abcClass} value={abcClass}>{abcClass}</option>
                      ))}
                    </select>
                  </div>
                </>
              )}
              {activeTab === 'transactions' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Transaction Type</label>
                  <select
                    value={selectedTransactionType}
                    onChange={(e) => setSelectedTransactionType(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    {transactionTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Content based on active tab */}
      {activeTab === 'stock-levels' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Current Stock</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Available</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ABC Class</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Value</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedData.map((item: any) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center">
                          <CubeIcon className="h-4 w-4 text-blue-600" />
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">{item.itemnum}</div>
                          <div className="text-sm text-gray-500 max-w-xs truncate">{item.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.location}</div>
                      <div className="text-sm text-gray-500">{item.bin}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.currentstock}</div>
                      <div className="text-sm text-gray-500">Min: {item.minstock} | Max: {item.maxstock}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{item.availableqty}</div>
                      <div className="text-sm text-gray-500">Reserved: {item.reservedqty}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                        {getStatusIcon(item.status)}
                        <span className="ml-1">{item.status.replace('_', ' ')}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                        {item.abc_class}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${item.totalvalue.toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-900" title="View Details">
                          <EyeIcon className="h-4 w-4" />
                        </button>
                        <button className="text-green-600 hover:text-green-900" title="Adjust Stock">
                          <PencilIcon className="h-4 w-4" />
                        </button>
                        <button className="text-purple-600 hover:text-purple-900" title="Transfer">
                          <ArrowPathIcon className="h-4 w-4" />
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

      {activeTab === 'transactions' && (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Unit Cost</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Cost</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Reference</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Person</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedData.map((txn: any) => (
                  <tr key={txn.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{txn.itemnum}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        {getTransactionIcon(txn.transactiontype)}
                        <span className="ml-2 text-sm text-gray-900">{txn.transactiontype}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-sm font-medium ${
                        txn.quantity > 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {txn.quantity > 0 ? '+' : ''}{txn.quantity}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      ${Math.abs(txn.unitcost).toFixed(2)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`text-sm font-medium ${
                        txn.totalcost > 0 ? 'text-green-600' : 'text-red-600'
                      }`}>
                        ${txn.totalcost.toFixed(2)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{txn.reference}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{txn.transactiondate}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{txn.person}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Stock Status Distribution */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Stock Status Distribution</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-500 rounded mr-3"></div>
                  <span className="text-sm text-gray-700">Normal Stock</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{stockHealth.normal} items</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-yellow-500 rounded mr-3"></div>
                  <span className="text-sm text-gray-700">Low Stock</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{stockHealth.lowStock} items</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-red-500 rounded mr-3"></div>
                  <span className="text-sm text-gray-700">Critical Stock</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{stockHealth.critical} items</span>
              </div>
            </div>
          </div>

          {/* ABC Analysis */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">ABC Analysis</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-red-500 rounded mr-3"></div>
                  <span className="text-sm text-gray-700">Class A (High Value)</span>
                </div>
                <span className="text-sm font-medium text-gray-900">2 items</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-yellow-500 rounded mr-3"></div>
                  <span className="text-sm text-gray-700">Class B (Medium Value)</span>
                </div>
                <span className="text-sm font-medium text-gray-900">2 items</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-4 h-4 bg-green-500 rounded mr-3"></div>
                  <span className="text-sm text-gray-700">Class C (Low Value)</span>
                </div>
                <span className="text-sm font-medium text-gray-900">1 item</span>
              </div>
            </div>
          </div>

          {/* Top Movers */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Movers (Turnover)</h3>
            <div className="space-y-3">
              {mockInventoryData
                .sort((a, b) => b.turnover - a.turnover)
                .slice(0, 5)
                .map((item, index) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="text-sm font-medium text-gray-500 w-6">{index + 1}.</span>
                      <span className="text-sm text-gray-900">{item.itemnum}</span>
                    </div>
                    <span className="text-sm font-medium text-blue-600">{item.turnover}x</span>
                  </div>
                ))}
            </div>
          </div>

          {/* Reorder Alerts */}
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Reorder Alerts</h3>
            <div className="space-y-3">
              {mockInventoryData
                .filter(item => item.currentstock <= item.reorderpoint)
                .map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{item.itemnum}</div>
                      <div className="text-sm text-gray-500">Current: {item.currentstock} | ROP: {item.reorderpoint}</div>
                    </div>
                    <ExclamationTriangleIcon className="h-5 w-5 text-yellow-600" />
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* Pagination */}
      {(activeTab === 'stock-levels' || activeTab === 'transactions') && (
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6 mt-4 rounded-lg shadow">
          <div className="flex-1 flex justify-between sm:hidden">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
            >
              Next
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Showing <span className="font-medium">{startIndex + 1}</span> to{' '}
                <span className="font-medium">{Math.min(startIndex + itemsPerPage, currentData.length)}</span> of{' '}
                <span className="font-medium">{currentData.length}</span> results
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                >
                  Previous
                </button>
                {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                      page === currentPage
                        ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                        : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50"
                >
                  Next
                </button>
              </nav>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}