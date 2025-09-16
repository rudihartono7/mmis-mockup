'use client';

import React, { useState } from 'react';
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  PlusIcon,
  EyeIcon,
  PencilIcon,
  TrashIcon,
  DocumentDuplicateIcon,
  ArrowDownTrayIcon,
  Cog6ToothIcon,
  TagIcon,
  CubeIcon,
  ClipboardDocumentListIcon
} from '@heroicons/react/24/outline';

// Mock data based on ITEMS table schema
const mockItems = [
  {
    id: 'ITM001',
    itemnum: 'PUMP-001',
    description: 'Centrifugal Water Pump 5HP',
    category: 'Pumps',
    itemtype: 'ITEM',
    status: 'ACTIVE',
    unitofmeasure: 'EA',
    manufacturer: 'Grundfos',
    model: 'CR3-8',
    specifications: 'Flow: 50 GPM, Head: 120 ft',
    avgcost: 2500.00,
    stdcost: 2400.00,
    lastcost: 2550.00,
    minstock: 2,
    maxstock: 10,
    reorderpoint: 3,
    leadtime: 14,
    glcode: '5100-001',
    commodity: 'MECHANICAL',
    commoditygroup: 'PUMPS',
    issueunit: 'EA',
    orderunit: 'EA',
    rotating: false,
    lottype: 'LOT',
    conditionenabled: true,
    createddate: '2024-01-15',
    createdby: 'admin'
  },
  {
    id: 'ITM002',
    itemnum: 'BEARING-001',
    description: 'Deep Groove Ball Bearing 6205',
    category: 'Bearings',
    itemtype: 'ITEM',
    status: 'ACTIVE',
    unitofmeasure: 'EA',
    manufacturer: 'SKF',
    model: '6205-2RS1',
    specifications: 'Inner Dia: 25mm, Outer Dia: 52mm',
    avgcost: 45.50,
    stdcost: 42.00,
    lastcost: 47.25,
    minstock: 20,
    maxstock: 100,
    reorderpoint: 30,
    leadtime: 7,
    glcode: '5100-002',
    commodity: 'MECHANICAL',
    commoditygroup: 'BEARINGS',
    issueunit: 'EA',
    orderunit: 'EA',
    rotating: false,
    lottype: 'LOT',
    conditionenabled: false,
    createddate: '2024-01-10',
    createdby: 'admin'
  },
  {
    id: 'ITM003',
    itemnum: 'OIL-001',
    description: 'Hydraulic Oil ISO 46',
    category: 'Lubricants',
    itemtype: 'ITEM',
    status: 'ACTIVE',
    unitofmeasure: 'GAL',
    manufacturer: 'Mobil',
    model: 'DTE 25',
    specifications: 'Viscosity: 46 cSt @ 40°C',
    avgcost: 25.75,
    stdcost: 24.50,
    lastcost: 26.80,
    minstock: 50,
    maxstock: 200,
    reorderpoint: 75,
    leadtime: 5,
    glcode: '5100-003',
    commodity: 'CHEMICAL',
    commoditygroup: 'LUBRICANTS',
    issueunit: 'GAL',
    orderunit: 'DRUM',
    rotating: false,
    lottype: 'BULK',
    conditionenabled: false,
    createddate: '2024-01-08',
    createdby: 'admin'
  },
  {
    id: 'ITM004',
    itemnum: 'FILTER-001',
    description: 'Air Filter Element 12x24x1',
    category: 'Filters',
    itemtype: 'ITEM',
    status: 'ACTIVE',
    unitofmeasure: 'EA',
    manufacturer: 'Donaldson',
    model: 'P181050',
    specifications: 'MERV 8, Pleated Design',
    avgcost: 18.25,
    stdcost: 17.50,
    lastcost: 19.00,
    minstock: 25,
    maxstock: 100,
    reorderpoint: 40,
    leadtime: 10,
    glcode: '5100-004',
    commodity: 'MECHANICAL',
    commoditygroup: 'FILTERS',
    issueunit: 'EA',
    orderunit: 'BOX',
    rotating: false,
    lottype: 'LOT',
    conditionenabled: false,
    createddate: '2024-01-12',
    createdby: 'admin'
  },
  {
    id: 'ITM005',
    itemnum: 'VALVE-001',
    description: 'Ball Valve 2 inch Stainless Steel',
    category: 'Valves',
    itemtype: 'ITEM',
    status: 'ACTIVE',
    unitofmeasure: 'EA',
    manufacturer: 'Swagelok',
    model: 'SS-62TS8',
    specifications: '2000 PSI, Full Port',
    avgcost: 185.50,
    stdcost: 180.00,
    lastcost: 192.75,
    minstock: 5,
    maxstock: 25,
    reorderpoint: 8,
    leadtime: 21,
    glcode: '5100-005',
    commodity: 'MECHANICAL',
    commoditygroup: 'VALVES',
    issueunit: 'EA',
    orderunit: 'EA',
    rotating: false,
    lottype: 'LOT',
    conditionenabled: true,
    createddate: '2024-01-05',
    createdby: 'admin'
  }
];

const categories = ['All', 'Pumps', 'Bearings', 'Lubricants', 'Filters', 'Valves', 'Electrical', 'Tools'];
const statuses = ['All', 'ACTIVE', 'INACTIVE', 'PENDING', 'OBSOLETE'];
const itemTypes = ['All', 'ITEM', 'TOOL', 'SERVICE', 'KIT'];
const commodities = ['All', 'MECHANICAL', 'ELECTRICAL', 'CHEMICAL', 'CONSUMABLE'];

export default function InventoryItemsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedItemType, setSelectedItemType] = useState('All');
  const [selectedCommodity, setSelectedCommodity] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [showItemModal, setShowItemModal] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [items, setItems] = useState(mockItems);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Create form state
  const [createForm, setCreateForm] = useState({
    itemnum: '',
    description: '',
    category: 'Pumps',
    itemtype: 'ITEM',
    status: 'ACTIVE',
    unitofmeasure: 'EA',
    manufacturer: '',
    model: '',
    specifications: '',
    avgcost: '',
    stdcost: '',
    lastcost: '',
    minstock: '',
    maxstock: '',
    reorderpoint: '',
    leadtime: '',
    glcode: '',
    commodity: 'MECHANICAL',
    commoditygroup: '',
    issueunit: 'EA',
    orderunit: 'EA',
    rotating: false,
    lottype: 'LOT',
    conditionenabled: false
  });

  // Filter items based on search and filters
  const filteredItems = items.filter(item => {
    const matchesSearch = item.itemnum.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.manufacturer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesStatus = selectedStatus === 'All' || item.status === selectedStatus;
    const matchesItemType = selectedItemType === 'All' || item.itemtype === selectedItemType;
    const matchesCommodity = selectedCommodity === 'All' || item.commodity === selectedCommodity;
    
    return matchesSearch && matchesCategory && matchesStatus && matchesItemType && matchesCommodity;
  });

  // Pagination
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedItems = filteredItems.slice(startIndex, startIndex + itemsPerPage);

  const handleViewItem = (item: any) => {
    setSelectedItem(item);
    setShowItemModal(true);
  };

  // Form handling functions
  const handleFormChange = (field: string, value: any) => {
    setCreateForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const generateItemNumber = () => {
    const prefix = createForm.category.substring(0, 3).toUpperCase();
    const timestamp = Date.now().toString().slice(-6);
    return `${prefix}-${timestamp}`;
  };

  const handleCreateItem = async () => {
    // Validation
    if (!createForm.description.trim()) {
      alert('Please enter a description');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Generate item number if not provided
      const itemNumber = createForm.itemnum || generateItemNumber();
      
      const newItem = {
        id: `ITM${(items.length + 1).toString().padStart(3, '0')}`,
        itemnum: itemNumber,
        description: createForm.description,
        category: createForm.category,
        itemtype: createForm.itemtype,
        status: createForm.status,
        unitofmeasure: createForm.unitofmeasure,
        manufacturer: createForm.manufacturer,
        model: createForm.model,
        specifications: createForm.specifications,
        avgcost: parseFloat(createForm.avgcost) || 0,
        stdcost: parseFloat(createForm.stdcost) || 0,
        lastcost: parseFloat(createForm.lastcost) || 0,
        minstock: parseInt(createForm.minstock) || 0,
        maxstock: parseInt(createForm.maxstock) || 0,
        reorderpoint: parseInt(createForm.reorderpoint) || 0,
        leadtime: parseInt(createForm.leadtime) || 0,
        glcode: createForm.glcode,
        commodity: createForm.commodity,
        commoditygroup: createForm.commoditygroup,
        issueunit: createForm.issueunit,
        orderunit: createForm.orderunit,
        rotating: createForm.rotating,
        lottype: createForm.lottype,
        conditionenabled: createForm.conditionenabled,
        createddate: new Date().toISOString().split('T')[0],
        createdby: 'admin'
      };

      // Add to items list
      setItems(prev => [newItem, ...prev]);
      
      // Reset form and close modal
      setCreateForm({
        itemnum: '',
        description: '',
        category: 'Pumps',
        itemtype: 'ITEM',
        status: 'ACTIVE',
        unitofmeasure: 'EA',
        manufacturer: '',
        model: '',
        specifications: '',
        avgcost: '',
        stdcost: '',
        lastcost: '',
        minstock: '',
        maxstock: '',
        reorderpoint: '',
        leadtime: '',
        glcode: '',
        commodity: 'MECHANICAL',
        commoditygroup: '',
        issueunit: 'EA',
        orderunit: 'EA',
        rotating: false,
        lottype: 'LOT',
        conditionenabled: false
      });
      
      setShowCreateForm(false);
      alert('Item created successfully!');
    } catch (error) {
      console.error('Error creating item:', error);
      alert('Error creating item. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'bg-green-100 text-green-800';
      case 'INACTIVE': return 'bg-gray-100 text-gray-800';
      case 'PENDING': return 'bg-yellow-100 text-yellow-800';
      case 'OBSOLETE': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getItemTypeIcon = (itemtype: string) => {
    switch (itemtype) {
      case 'ITEM': return <CubeIcon className="h-4 w-4" />;
      case 'TOOL': return <Cog6ToothIcon className="h-4 w-4" />;
      case 'SERVICE': return <ClipboardDocumentListIcon className="h-4 w-4" />;
      case 'KIT': return <TagIcon className="h-4 w-4" />;
      default: return <CubeIcon className="h-4 w-4" />;
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Inventory Items & Catalog</h1>
            <p className="text-gray-600">Manage item master data, categories, and specifications</p>
          </div>
          <div className="flex space-x-3">
            <button 
              onClick={() => setShowCreateForm(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
            >
              <PlusIcon className="h-5 w-5" />
              <span>Add Item</span>
            </button>
            <button className="bg-gray-600 text-white px-4 py-2 rounded-lg hover:bg-gray-700 flex items-center space-x-2">
              <ArrowDownTrayIcon className="h-5 w-5" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search items by number, description, manufacturer, or model..."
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
          <div className="bg-gray-50 p-4 rounded-lg mb-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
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
                <label className="block text-sm font-medium text-gray-700 mb-1">Item Type</label>
                <select
                  value={selectedItemType}
                  onChange={(e) => setSelectedItemType(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {itemTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Commodity</label>
                <select
                  value={selectedCommodity}
                  onChange={(e) => setSelectedCommodity(e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  {commodities.map(commodity => (
                    <option key={commodity} value={commodity}>{commodity}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Items Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">UoM</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Manufacturer</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Avg Cost</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stock Levels</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8 bg-blue-100 rounded-lg flex items-center justify-center">
                        {getItemTypeIcon(item.itemtype)}
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">{item.itemnum}</div>
                        <div className="text-sm text-gray-500 max-w-xs truncate">{item.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.itemtype}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{item.unitofmeasure}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{item.manufacturer}</div>
                    <div className="text-sm text-gray-500">{item.model}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${item.avgcost.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">Min: {item.minstock}</div>
                    <div className="text-sm text-gray-500">Max: {item.maxstock}</div>
                    <div className="text-sm text-gray-500">ROP: {item.reorderpoint}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleViewItem(item)}
                        className="text-blue-600 hover:text-blue-900"
                        title="View Details"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      <button className="text-green-600 hover:text-green-900" title="Edit">
                        <PencilIcon className="h-4 w-4" />
                      </button>
                      <button className="text-purple-600 hover:text-purple-900" title="Duplicate">
                        <DocumentDuplicateIcon className="h-4 w-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-900" title="Delete">
                        <TrashIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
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
                <span className="font-medium">{Math.min(startIndex + itemsPerPage, filteredItems.length)}</span> of{' '}
                <span className="font-medium">{filteredItems.length}</span> results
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
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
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
      </div>

      {/* Item Details Modal */}
      {showItemModal && selectedItem && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">Item Details</h3>
              <button
                onClick={() => setShowItemModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <span className="sr-only">Close</span>
                ✕
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 border-b pb-2">Basic Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Item Number:</span>
                    <p className="text-gray-900">{selectedItem.itemnum}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Status:</span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedItem.status)}`}>
                      {selectedItem.status}
                    </span>
                  </div>
                  <div className="col-span-2">
                    <span className="font-medium text-gray-700">Description:</span>
                    <p className="text-gray-900">{selectedItem.description}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Category:</span>
                    <p className="text-gray-900">{selectedItem.category}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Item Type:</span>
                    <p className="text-gray-900">{selectedItem.itemtype}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Unit of Measure:</span>
                    <p className="text-gray-900">{selectedItem.unitofmeasure}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Commodity:</span>
                    <p className="text-gray-900">{selectedItem.commodity}</p>
                  </div>
                </div>
              </div>

              {/* Manufacturer & Specifications */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 border-b pb-2">Manufacturer & Specifications</h4>
                <div className="space-y-3 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Manufacturer:</span>
                    <p className="text-gray-900">{selectedItem.manufacturer}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Model:</span>
                    <p className="text-gray-900">{selectedItem.model}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Specifications:</span>
                    <p className="text-gray-900">{selectedItem.specifications}</p>
                  </div>
                </div>
              </div>

              {/* Cost Information */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 border-b pb-2">Cost Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Average Cost:</span>
                    <p className="text-gray-900">${selectedItem.avgcost.toFixed(2)}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Standard Cost:</span>
                    <p className="text-gray-900">${selectedItem.stdcost.toFixed(2)}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Last Cost:</span>
                    <p className="text-gray-900">${selectedItem.lastcost.toFixed(2)}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">GL Code:</span>
                    <p className="text-gray-900">{selectedItem.glcode}</p>
                  </div>
                </div>
              </div>

              {/* Inventory Information */}
              <div className="space-y-4">
                <h4 className="font-semibold text-gray-900 border-b pb-2">Inventory Information</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Min Stock:</span>
                    <p className="text-gray-900">{selectedItem.minstock}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Max Stock:</span>
                    <p className="text-gray-900">{selectedItem.maxstock}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Reorder Point:</span>
                    <p className="text-gray-900">{selectedItem.reorderpoint}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Lead Time:</span>
                    <p className="text-gray-900">{selectedItem.leadtime} days</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Issue Unit:</span>
                    <p className="text-gray-900">{selectedItem.issueunit}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Order Unit:</span>
                    <p className="text-gray-900">{selectedItem.orderunit}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setShowItemModal(false)}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-400"
              >
                Close
              </button>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                Edit Item
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Item Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-6xl shadow-lg rounded-md bg-white">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-gray-900">Create New Inventory Item</h3>
              <button
                onClick={() => setShowCreateForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <span className="sr-only">Close</span>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Basic Information */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Basic Information</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Item Number</label>
                    <input
                      type="text"
                      value={createForm.itemnum}
                      onChange={(e) => handleFormChange('itemnum', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Auto-generated if empty"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                    <input
                      type="text"
                      value={createForm.description}
                      onChange={(e) => handleFormChange('description', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Item description"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <select
                      value={createForm.category}
                      onChange={(e) => handleFormChange('category', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {categories.filter(cat => cat !== 'All').map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Item Type</label>
                      <select
                        value={createForm.itemtype}
                        onChange={(e) => handleFormChange('itemtype', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        {itemTypes.filter(type => type !== 'All').map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
                      <select
                        value={createForm.status}
                        onChange={(e) => handleFormChange('status', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        {statuses.filter(status => status !== 'All').map(status => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Unit of Measure</label>
                    <input
                      type="text"
                      value={createForm.unitofmeasure}
                      onChange={(e) => handleFormChange('unitofmeasure', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="EA, GAL, LB, etc."
                    />
                  </div>
                </div>
              </div>

              {/* Manufacturer & Specifications */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Manufacturer & Specifications</h4>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Manufacturer</label>
                    <input
                      type="text"
                      value={createForm.manufacturer}
                      onChange={(e) => handleFormChange('manufacturer', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Manufacturer name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Model</label>
                    <input
                      type="text"
                      value={createForm.model}
                      onChange={(e) => handleFormChange('model', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Model number"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Specifications</label>
                    <textarea
                      value={createForm.specifications}
                      onChange={(e) => handleFormChange('specifications', e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Technical specifications"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Commodity</label>
                    <select
                      value={createForm.commodity}
                      onChange={(e) => handleFormChange('commodity', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {commodities.filter(commodity => commodity !== 'All').map(commodity => (
                        <option key={commodity} value={commodity}>{commodity}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Commodity Group</label>
                    <input
                      type="text"
                      value={createForm.commoditygroup}
                      onChange={(e) => handleFormChange('commoditygroup', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="PUMPS, BEARINGS, etc."
                    />
                  </div>
                </div>
              </div>

              {/* Cost & Inventory Information */}
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Cost & Inventory Information</h4>
                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Avg Cost</label>
                      <input
                        type="number"
                        step="0.01"
                        value={createForm.avgcost}
                        onChange={(e) => handleFormChange('avgcost', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Std Cost</label>
                      <input
                        type="number"
                        step="0.01"
                        value={createForm.stdcost}
                        onChange={(e) => handleFormChange('stdcost', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0.00"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Last Cost</label>
                      <input
                        type="number"
                        step="0.01"
                        value={createForm.lastcost}
                        onChange={(e) => handleFormChange('lastcost', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0.00"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Min Stock</label>
                      <input
                        type="number"
                        value={createForm.minstock}
                        onChange={(e) => handleFormChange('minstock', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Max Stock</label>
                      <input
                        type="number"
                        value={createForm.maxstock}
                        onChange={(e) => handleFormChange('maxstock', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Reorder Point</label>
                      <input
                        type="number"
                        value={createForm.reorderpoint}
                        onChange={(e) => handleFormChange('reorderpoint', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Lead Time (days)</label>
                      <input
                        type="number"
                        value={createForm.leadtime}
                        onChange={(e) => handleFormChange('leadtime', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">GL Code</label>
                      <input
                        type="text"
                        value={createForm.glcode}
                        onChange={(e) => handleFormChange('glcode', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="5100-001"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Issue Unit</label>
                      <input
                        type="text"
                        value={createForm.issueunit}
                        onChange={(e) => handleFormChange('issueunit', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="EA"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Order Unit</label>
                      <input
                        type="text"
                        value={createForm.orderunit}
                        onChange={(e) => handleFormChange('orderunit', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="EA"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Lot Type</label>
                      <select
                        value={createForm.lottype}
                        onChange={(e) => handleFormChange('lottype', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="LOT">LOT</option>
                        <option value="BULK">BULK</option>
                        <option value="SERIAL">SERIAL</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={createForm.rotating}
                        onChange={(e) => handleFormChange('rotating', e.target.checked)}
                        className="mr-2"
                      />
                      <span className="text-sm text-gray-700">Rotating Item</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={createForm.conditionenabled}
                        onChange={(e) => handleFormChange('conditionenabled', e.target.checked)}
                        className="mr-2"
                      />
                      <span className="text-sm text-gray-700">Condition Enabled</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 flex justify-end space-x-3">
              <button
                onClick={() => setShowCreateForm(false)}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateItem}
                disabled={isSubmitting}
                className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 disabled:opacity-50"
              >
                {isSubmitting ? 'Creating...' : 'Create Item'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}