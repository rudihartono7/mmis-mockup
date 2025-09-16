'use client';

import React, { useState } from 'react';
import {
  BookOpenIcon,
  DocumentTextIcon,
  CogIcon,
  WrenchScrewdriverIcon,
  PhotoIcon,
  MagnifyingGlassIcon,
  FolderIcon,
  TagIcon,
  CalendarIcon,
  UserIcon,
  EyeIcon,
  ArrowDownTrayIcon,
  PlusIcon,
  FunnelIcon,
  Squares2X2Icon,
  ListBulletIcon
} from '@heroicons/react/24/outline';

interface KnowledgeBaseItem {
  id: string;
  title: string;
  type: 'manual' | 'parts-catalog' | 'procedure' | 'specification' | 'drawing';
  category: string;
  assetType?: string;
  description: string;
  fileSize: string;
  lastUpdated: string;
  author: string;
  downloadCount: number;
  tags: string[];
  thumbnail?: string;
}

const knowledgeBaseItems: KnowledgeBaseItem[] = [
  {
    id: '1',
    title: 'Centrifugal Pump Model CP-2000 Technical Manual',
    type: 'manual',
    category: 'Pumps & Compressors',
    assetType: 'Centrifugal Pump',
    description: 'Complete technical manual including installation, operation, and maintenance procedures',
    fileSize: '15.2 MB',
    lastUpdated: '2024-01-15',
    author: 'Engineering Team',
    downloadCount: 45,
    tags: ['pump', 'maintenance', 'installation', 'troubleshooting']
  },
  {
    id: '2',
    title: 'Illustrated Parts Catalog - HVAC System AHU-500',
    type: 'parts-catalog',
    category: 'HVAC Systems',
    assetType: 'Air Handling Unit',
    description: 'Detailed parts catalog with exploded views and part numbers for AHU-500 series',
    fileSize: '8.7 MB',
    lastUpdated: '2024-01-10',
    author: 'Technical Documentation',
    downloadCount: 32,
    tags: ['hvac', 'parts', 'catalog', 'ahu']
  },
  {
    id: '3',
    title: 'Motor Bearing Replacement Procedure',
    type: 'procedure',
    category: 'Motors & Drives',
    assetType: 'Electric Motor',
    description: 'Step-by-step procedure for replacing motor bearings with safety guidelines',
    fileSize: '2.1 MB',
    lastUpdated: '2024-01-08',
    author: 'Maintenance Team',
    downloadCount: 78,
    tags: ['motor', 'bearing', 'replacement', 'safety']
  },
  {
    id: '4',
    title: 'Electrical Panel Wiring Diagram - Panel EP-101',
    type: 'drawing',
    category: 'Electrical Systems',
    assetType: 'Electrical Panel',
    description: 'Complete wiring diagram and electrical specifications for main distribution panel',
    fileSize: '5.4 MB',
    lastUpdated: '2024-01-05',
    author: 'Electrical Engineering',
    downloadCount: 23,
    tags: ['electrical', 'wiring', 'diagram', 'panel']
  },
  {
    id: '5',
    title: 'Valve Actuator Technical Specifications',
    type: 'specification',
    category: 'Valves & Actuators',
    assetType: 'Pneumatic Actuator',
    description: 'Technical specifications and performance data for pneumatic valve actuators',
    fileSize: '3.8 MB',
    lastUpdated: '2024-01-03',
    author: 'Process Engineering',
    downloadCount: 19,
    tags: ['valve', 'actuator', 'pneumatic', 'specifications']
  },
  {
    id: '6',
    title: 'Boiler Maintenance Level 3 Procedures',
    type: 'procedure',
    category: 'Boilers & Heat Exchangers',
    assetType: 'Steam Boiler',
    description: 'Comprehensive Level 3 maintenance procedures including annual inspections',
    fileSize: '12.3 MB',
    lastUpdated: '2023-12-28',
    author: 'Senior Technician',
    downloadCount: 56,
    tags: ['boiler', 'level-3', 'inspection', 'annual']
  }
];

const categories = [
  'All Categories',
  'Pumps & Compressors',
  'HVAC Systems',
  'Motors & Drives',
  'Electrical Systems',
  'Valves & Actuators',
  'Boilers & Heat Exchangers',
  'Instrumentation',
  'Safety Systems'
];

const documentTypes = [
  { value: 'all', label: 'All Types', icon: DocumentTextIcon },
  { value: 'manual', label: 'Technical Manuals', icon: BookOpenIcon },
  { value: 'parts-catalog', label: 'Parts Catalogs', icon: Squares2X2Icon },
  { value: 'procedure', label: 'Procedures', icon: ListBulletIcon },
  { value: 'specification', label: 'Specifications', icon: CogIcon },
  { value: 'drawing', label: 'Drawings', icon: PhotoIcon }
];

export default function KnowledgeBase() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedType, setSelectedType] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);

  const filteredItems = knowledgeBaseItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'All Categories' || item.category === selectedCategory;
    const matchesType = selectedType === 'all' || item.type === selectedType;
    
    return matchesSearch && matchesCategory && matchesType;
  });

  const getTypeIcon = (type: string) => {
    const typeConfig = documentTypes.find(t => t.value === type);
    return typeConfig?.icon || DocumentTextIcon;
  };

  const getTypeColor = (type: string) => {
    const colors = {
      manual: 'bg-blue-100 text-blue-800',
      'parts-catalog': 'bg-green-100 text-green-800',
      procedure: 'bg-purple-100 text-purple-800',
      specification: 'bg-orange-100 text-orange-800',
      drawing: 'bg-indigo-100 text-indigo-800'
    };
    return colors[type as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const renderGridView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredItems.map((item) => {
        const TypeIcon = getTypeIcon(item.type);
        return (
          <div key={item.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-gray-100 rounded-lg">
                  <TypeIcon className="h-6 w-6 text-gray-600" />
                </div>
                <div>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(item.type)}`}>
                    {documentTypes.find(t => t.value === item.type)?.label}
                  </span>
                </div>
              </div>
            </div>
            
            <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">{item.title}</h3>
            <p className="text-sm text-gray-600 mb-4 line-clamp-2">{item.description}</p>
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <FolderIcon className="h-4 w-4" />
                <span>{item.category}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <CalendarIcon className="h-4 w-4" />
                <span>Updated {item.lastUpdated}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <UserIcon className="h-4 w-4" />
                <span>{item.author}</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-1 mb-4">
              {item.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                  {tag}
                </span>
              ))}
              {item.tags.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                  +{item.tags.length - 3}
                </span>
              )}
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span>{item.fileSize}</span>
                <span>{item.downloadCount} downloads</span>
              </div>
              <div className="flex gap-2">
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <EyeIcon className="h-4 w-4" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600">
                  <ArrowDownTrayIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderListView = () => (
    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Document</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Updated</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredItems.map((item) => {
              const TypeIcon = getTypeIcon(item.type);
              return (
                <tr key={item.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        <TypeIcon className="h-5 w-5 text-gray-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{item.title}</div>
                        <div className="text-sm text-gray-500">{item.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(item.type)}`}>
                      {documentTypes.find(t => t.value === item.type)?.label}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">{item.category}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{item.lastUpdated}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{item.fileSize}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-2 text-gray-400 hover:text-gray-600">
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-600">
                        <ArrowDownTrayIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <BookOpenIcon className="h-8 w-8 text-[#FF0808]" />
          <h1 className="text-3xl font-bold text-gray-900">Knowledge Base</h1>
        </div>
        <p className="text-gray-600">
          Technical documentation, parts catalogs, and maintenance procedures for all system assets
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 border border-gray-200 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <BookOpenIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">24</div>
              <div className="text-sm text-gray-600">Technical Manuals</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 border border-gray-200 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Squares2X2Icon className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">18</div>
              <div className="text-sm text-gray-600">Parts Catalogs</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 border border-gray-200 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-100 rounded-lg">
              <WrenchScrewdriverIcon className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">42</div>
              <div className="text-sm text-gray-600">Procedures</div>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-6 border border-gray-200 rounded-lg">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <PhotoIcon className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">156</div>
              <div className="text-sm text-gray-600">Total Documents</div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white border border-gray-200 rounded-lg p-6 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search documents, procedures, or parts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
              />
            </div>
          </div>
          
          {/* Filters */}
          <div className="flex gap-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
            >
              {documentTypes.map(type => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2"
            >
              <FunnelIcon className="h-4 w-4" />
              Filters
            </button>
          </div>
          
          {/* View Toggle */}
          <div className="flex border border-gray-300 rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-2 ${viewMode === 'grid' ? 'bg-[#FF0808] text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
            >
              <Squares2X2Icon className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-2 ${viewMode === 'list' ? 'bg-[#FF0808] text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
            >
              <ListBulletIcon className="h-4 w-4" />
            </button>
          </div>
          
          <button className="bg-[#FF0808] text-white px-4 py-2 rounded-lg hover:bg-red-700 flex items-center gap-2">
            <PlusIcon className="h-4 w-4" />
            Upload Document
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-gray-900">
            {filteredItems.length} Documents Found
          </h2>
        </div>
        
        {filteredItems.length > 0 ? (
          viewMode === 'grid' ? renderGridView() : renderListView()
        ) : (
          <div className="text-center py-12">
            <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No documents found</h3>
            <p className="text-gray-600">Try adjusting your search terms or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}