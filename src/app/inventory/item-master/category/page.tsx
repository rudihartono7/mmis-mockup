'use client';

import React, { useState, useEffect } from 'react';
import { 
  MagnifyingGlassIcon as Search,
  FunnelIcon as Filter,
  PlusIcon as Plus,
  PencilIcon as Edit,
  EyeIcon as Eye,
  TrashIcon as Trash,
  CheckIcon as Check,
  XMarkIcon as X,
  FolderIcon as Folder,
  TagIcon as Tag
} from '@heroicons/react/24/outline';

// Mock data based on ITEM_CATEGORY table schema
interface ItemCategory {
  category_id: number;
  category_code: string;
  category_name: string;
  description?: string;
  parent_category_id?: number;
  parent_category_name?: string;
  category_level: number;
  category_path?: string;
  is_active: boolean;
  created_date: string;
  created_by: string;
  modified_date?: string;
  modified_by?: string;
}

const mockCategories: ItemCategory[] = [
  {
    category_id: 1,
    category_code: 'MECH',
    category_name: 'Mechanical Parts',
    description: 'All mechanical components and parts',
    category_level: 1,
    category_path: 'MECH',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    category_id: 2,
    category_code: 'MECH-PUMP',
    category_name: 'Pumps',
    description: 'Centrifugal, positive displacement, and other pump types',
    parent_category_id: 1,
    parent_category_name: 'Mechanical Parts',
    category_level: 2,
    category_path: 'MECH > PUMP',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    category_id: 3,
    category_code: 'MECH-VALVE',
    category_name: 'Valves',
    description: 'Control valves, gate valves, ball valves, and other valve types',
    parent_category_id: 1,
    parent_category_name: 'Mechanical Parts',
    category_level: 2,
    category_path: 'MECH > VALVE',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    category_id: 4,
    category_code: 'MECH-BEARING',
    category_name: 'Bearings',
    description: 'Ball bearings, roller bearings, and bearing accessories',
    parent_category_id: 1,
    parent_category_name: 'Mechanical Parts',
    category_level: 2,
    category_path: 'MECH > BEARING',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    category_id: 5,
    category_code: 'ELEC',
    category_name: 'Electrical Components',
    description: 'All electrical components and equipment',
    category_level: 1,
    category_path: 'ELEC',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    category_id: 6,
    category_code: 'ELEC-MOTOR',
    category_name: 'Motors',
    description: 'AC motors, DC motors, servo motors, and motor accessories',
    parent_category_id: 5,
    parent_category_name: 'Electrical Components',
    category_level: 2,
    category_path: 'ELEC > MOTOR',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    category_id: 7,
    category_code: 'ELEC-CABLE',
    category_name: 'Cables & Wiring',
    description: 'Power cables, control cables, and wiring accessories',
    parent_category_id: 5,
    parent_category_name: 'Electrical Components',
    category_level: 2,
    category_path: 'ELEC > CABLE',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    category_id: 8,
    category_code: 'INST',
    category_name: 'Instrumentation',
    description: 'Measurement and control instruments',
    category_level: 1,
    category_path: 'INST',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    category_id: 9,
    category_code: 'INST-SENSOR',
    category_name: 'Sensors',
    description: 'Temperature, pressure, flow, and level sensors',
    parent_category_id: 8,
    parent_category_name: 'Instrumentation',
    category_level: 2,
    category_path: 'INST > SENSOR',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    category_id: 10,
    category_code: 'INST-GAUGE',
    category_name: 'Gauges',
    description: 'Pressure gauges, temperature gauges, and other measuring devices',
    parent_category_id: 8,
    parent_category_name: 'Instrumentation',
    category_level: 2,
    category_path: 'INST > GAUGE',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    category_id: 11,
    category_code: 'CHEM',
    category_name: 'Chemicals & Lubricants',
    description: 'Industrial chemicals, oils, and lubricants',
    category_level: 1,
    category_path: 'CHEM',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    category_id: 12,
    category_code: 'CHEM-OIL',
    category_name: 'Oils & Lubricants',
    description: 'Engine oils, hydraulic oils, and industrial lubricants',
    parent_category_id: 11,
    parent_category_name: 'Chemicals & Lubricants',
    category_level: 2,
    category_path: 'CHEM > OIL',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    category_id: 13,
    category_code: 'SAFETY',
    category_name: 'Safety Equipment',
    description: 'Personal protective equipment and safety devices',
    category_level: 1,
    category_path: 'SAFETY',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    category_id: 14,
    category_code: 'SAFETY-PPE',
    category_name: 'Personal Protective Equipment',
    description: 'Helmets, gloves, safety glasses, and protective clothing',
    parent_category_id: 13,
    parent_category_name: 'Safety Equipment',
    category_level: 2,
    category_path: 'SAFETY > PPE',
    is_active: true,
    created_date: '2024-01-15',
    created_by: 'admin'
  },
  {
    category_id: 15,
    category_code: 'TOOLS',
    category_name: 'Tools & Equipment',
    description: 'Hand tools, power tools, and maintenance equipment',
    category_level: 1,
    category_path: 'TOOLS',
    is_active: false,
    created_date: '2024-01-15',
    created_by: 'admin',
    modified_date: '2024-02-01',
    modified_by: 'admin'
  }
];

const getCategoryLevelBadge = (level: number) => {
  const baseClasses = "px-2 py-1 rounded-full text-xs font-medium";
  switch (level) {
    case 1:
      return `${baseClasses} bg-blue-100 text-blue-800`;
    case 2:
      return `${baseClasses} bg-green-100 text-green-800`;
    case 3:
      return `${baseClasses} bg-yellow-100 text-yellow-800`;
    case 4:
      return `${baseClasses} bg-purple-100 text-purple-800`;
    default:
      return `${baseClasses} bg-gray-100 text-gray-800`;
  }
};

const getCategoryLevelText = (level: number) => {
  switch (level) {
    case 1: return 'Level 1';
    case 2: return 'Level 2';
    case 3: return 'Level 3';
    case 4: return 'Level 4';
    default: return `Level ${level}`;
  }
};

export default function CategoryPage() {
  const [categories, setCategories] = useState<ItemCategory[]>(mockCategories);
  const [filteredCategories, setFilteredCategories] = useState<ItemCategory[]>(mockCategories);
  const [searchTerm, setSearchTerm] = useState('');
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [parentFilter, setParentFilter] = useState('ALL');
  const [selectedCategory, setSelectedCategory] = useState<ItemCategory | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Create form state
  const [createForm, setCreateForm] = useState({
    category_code: '',
    category_name: '',
    description: '',
    parent_category_id: '',
    is_active: true
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter categories based on search and filters
  useEffect(() => {
    let filtered = categories;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(cat => 
        cat.category_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cat.category_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (cat.description && cat.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (cat.category_path && cat.category_path.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Level filter
    if (levelFilter !== 'ALL') {
      filtered = filtered.filter(cat => cat.category_level.toString() === levelFilter);
    }

    // Status filter
    if (statusFilter !== 'ALL') {
      const isActive = statusFilter === 'ACTIVE';
      filtered = filtered.filter(cat => cat.is_active === isActive);
    }

    // Parent filter
    if (parentFilter !== 'ALL') {
      if (parentFilter === 'ROOT') {
        filtered = filtered.filter(cat => !cat.parent_category_id);
      } else {
        filtered = filtered.filter(cat => cat.parent_category_id?.toString() === parentFilter);
      }
    }

    setFilteredCategories(filtered);
    setCurrentPage(1);
  }, [categories, searchTerm, levelFilter, statusFilter, parentFilter]);

  // Pagination
  const totalPages = Math.ceil(filteredCategories.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentCategories = filteredCategories.slice(startIndex, endIndex);

  const handleViewDetails = (category: ItemCategory) => {
    setSelectedCategory(category);
    setShowDetails(true);
  };

  const handleToggleStatus = (categoryId: number) => {
    setCategories(prev => prev.map(cat => 
      cat.category_id === categoryId 
        ? { ...cat, is_active: !cat.is_active, modified_date: new Date().toISOString().split('T')[0], modified_by: 'admin' }
        : cat
    ));
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Generate new category ID
      const newId = Math.max(...categories.map(c => c.category_id)) + 1;
      
      // Determine category level and path
      let categoryLevel = 1;
      let categoryPath = createForm.category_code;
      let parentCategoryName = '';
      
      if (createForm.parent_category_id) {
        const parentCategory = categories.find(c => c.category_id.toString() === createForm.parent_category_id);
        if (parentCategory) {
          categoryLevel = parentCategory.category_level + 1;
          categoryPath = `${parentCategory.category_path} > ${createForm.category_code}`;
          parentCategoryName = parentCategory.category_name;
        }
      }

      const newCategory: ItemCategory = {
        category_id: newId,
        category_code: createForm.category_code,
        category_name: createForm.category_name,
        description: createForm.description || undefined,
        parent_category_id: createForm.parent_category_id ? parseInt(createForm.parent_category_id) : undefined,
        parent_category_name: parentCategoryName || undefined,
        category_level: categoryLevel,
        category_path: categoryPath,
        is_active: createForm.is_active,
        created_date: new Date().toISOString().split('T')[0],
        created_by: 'admin'
      };

      // Add to categories list
      setCategories(prev => [...prev, newCategory]);
      
      // Reset form and close modal
      setCreateForm({
        category_code: '',
        category_name: '',
        description: '',
        parent_category_id: '',
        is_active: true
      });
      setShowCreateForm(false);
      
      // Show success message (you can implement toast notification here)
      console.log('Category created successfully:', newCategory);
      
    } catch (error) {
      console.error('Error creating category:', error);
      // Handle error (you can implement error notification here)
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFormChange = (field: string, value: string | boolean) => {
    setCreateForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Get unique parent categories for filter
  const parentCategories = categories.filter(cat => cat.category_level === 1);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Item Categories</h1>
          <p className="text-gray-600 mt-1">Manage hierarchical categories for inventory items</p>
        </div>
        <button 
          onClick={() => setShowCreateForm(true)}
          className="bg-[#FF0808] text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-red-700 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Category
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search categories..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Level Filter */}
          <select
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
          >
            <option value="ALL">All Levels</option>
            <option value="1">Level 1</option>
            <option value="2">Level 2</option>
            <option value="3">Level 3</option>
            <option value="4">Level 4</option>
          </select>

          {/* Status Filter */}
          <select
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">All Status</option>
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>

          {/* Parent Filter */}
          <select
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            value={parentFilter}
            onChange={(e) => setParentFilter(e.target.value)}
          >
            <option value="ALL">All Categories</option>
            <option value="ROOT">Root Categories</option>
            {parentCategories.map(cat => (
              <option key={cat.category_id} value={cat.category_id.toString()}>
                {cat.category_name}
              </option>
            ))}
          </select>

          {/* Filter Button */}
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-200 transition-colors">
            <Filter className="w-4 h-4" />
            Advanced
          </button>
        </div>
      </div>

      {/* Categories Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Level</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Path</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Parent Category</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentCategories.map((category) => (
                <tr key={category.category_id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className="flex-shrink-0">
                        {category.category_level === 1 ? (
                          <Folder className="w-5 h-5 text-blue-500" />
                        ) : (
                          <Tag className="w-5 h-5 text-green-500" />
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">{category.category_code}</div>
                        <div className="text-sm text-gray-500">{category.category_name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={getCategoryLevelBadge(category.category_level)}>
                      {getCategoryLevelText(category.category_level)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900 font-mono">{category.category_path}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {category.parent_category_name || '-'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${category.is_active ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        category.is_active 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {category.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewDetails(category)}
                        className="text-[#FF0808] hover:text-red-700 flex items-center gap-1"
                      >
                        <Eye className="w-4 h-4" />
                        View
                      </button>
                      <button className="text-gray-600 hover:text-gray-800 flex items-center gap-1">
                        <Edit className="w-4 h-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleToggleStatus(category.category_id)}
                        className={`flex items-center gap-1 ${
                          category.is_active 
                            ? 'text-red-600 hover:text-red-800' 
                            : 'text-green-600 hover:text-green-800'
                        }`}
                      >
                        {category.is_active ? (
                          <>
                            <X className="w-4 h-4" />
                            Deactivate
                          </>
                        ) : (
                          <>
                            <Check className="w-4 h-4" />
                            Activate
                          </>
                        )}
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
              className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Showing <span className="font-medium">{startIndex + 1}</span> to{' '}
                <span className="font-medium">{Math.min(endIndex, filteredCategories.length)}</span> of{' '}
                <span className="font-medium">{filteredCategories.length}</span> results
              </p>
            </div>
            <div>
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                      page === currentPage
                        ? 'z-10 bg-[#FF0808] border-[#FF0808] text-white'
                        : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                    }`}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                </button>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Category Details Modal */}
      {showDetails && selectedCategory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Category Details</h2>
                <button
                  onClick={() => setShowDetails(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Category Code</label>
                    <p className="text-sm text-gray-900">{selectedCategory.category_code}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Category Name</label>
                    <p className="text-sm text-gray-900">{selectedCategory.category_name}</p>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-500">Description</label>
                  <p className="text-sm text-gray-900">{selectedCategory.description || '-'}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Level</label>
                    <span className={getCategoryLevelBadge(selectedCategory.category_level)}>
                      {getCategoryLevelText(selectedCategory.category_level)}
                    </span>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Status</label>
                    <div className="flex items-center gap-2 mt-1">
                      <div className={`w-2 h-2 rounded-full ${selectedCategory.is_active ? 'bg-green-500' : 'bg-red-500'}`}></div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        selectedCategory.is_active 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {selectedCategory.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-500">Category Path</label>
                  <p className="text-sm text-gray-900 font-mono bg-gray-50 p-2 rounded">{selectedCategory.category_path}</p>
                </div>
                
                <div>
                  <label className="text-sm font-medium text-gray-500">Parent Category</label>
                  <p className="text-sm text-gray-900">{selectedCategory.parent_category_name || 'Root Category'}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-gray-500">Created Date</label>
                    <p className="text-sm text-gray-900">{selectedCategory.created_date}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-gray-500">Created By</label>
                    <p className="text-sm text-gray-900">{selectedCategory.created_by}</p>
                  </div>
                </div>
                
                {selectedCategory.modified_date && (
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-500">Modified Date</label>
                      <p className="text-sm text-gray-900">{selectedCategory.modified_date}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-500">Modified By</label>
                      <p className="text-sm text-gray-900">{selectedCategory.modified_by}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowDetails(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Close
                </button>
                <button className="px-4 py-2 bg-[#FF0808] text-white rounded-lg hover:bg-red-700">
                  Edit Category
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Category Form Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-900">Create New Category</h2>
                <button
                  onClick={() => setShowCreateForm(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleCreateCategory} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category Code *</label>
                    <input
                      type="text"
                      value={createForm.category_code}
                      onChange={(e) => handleFormChange('category_code', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      placeholder="e.g., MECH-PUMP"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category Name *</label>
                    <input
                      type="text"
                      value={createForm.category_name}
                      onChange={(e) => handleFormChange('category_name', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                      placeholder="e.g., Pumps"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea
                    value={createForm.description}
                    onChange={(e) => handleFormChange('description', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                    rows={3}
                    placeholder="Description of the category"
                    disabled={isSubmitting}
                  ></textarea>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Parent Category</label>
                  <select 
                    value={createForm.parent_category_id}
                    onChange={(e) => handleFormChange('parent_category_id', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
                    disabled={isSubmitting}
                  >
                    <option value="">Root Category (Level 1)</option>
                    {parentCategories.map(cat => (
                      <option key={cat.category_id} value={cat.category_id}>
                        {cat.category_name} ({cat.category_code})
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    id="is_active"
                    checked={createForm.is_active}
                    onChange={(e) => handleFormChange('is_active', e.target.checked)}
                    className="h-4 w-4 text-[#FF0808] focus:ring-[#FF0808] border-gray-300 rounded"
                    disabled={isSubmitting}
                  />
                  <label htmlFor="is_active" className="ml-2 block text-sm text-gray-900">
                    Active
                  </label>
                </div>
              </form>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateForm(false);
                    setCreateForm({
                      category_code: '',
                      category_name: '',
                      description: '',
                      parent_category_id: '',
                      is_active: true
                    });
                  }}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  disabled={isSubmitting}
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  onClick={handleCreateCategory}
                  className="px-4 py-2 bg-[#FF0808] text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  disabled={isSubmitting || !createForm.category_code || !createForm.category_name}
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Creating...
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      Create Category
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}