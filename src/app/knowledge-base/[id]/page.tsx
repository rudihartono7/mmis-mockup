'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import {
  ArrowLeftIcon,
  DocumentTextIcon,
  EyeIcon,
  ArrowDownTrayIcon,
  ShareIcon,
  PrinterIcon,
  BookmarkIcon,
  ClockIcon,
  UserIcon,
  TagIcon,
  PaperClipIcon,
  PhotoIcon,
  DocumentIcon,
  FilmIcon,
  ArchiveBoxIcon
} from '@heroicons/react/24/outline';
import {
  BookmarkIcon as BookmarkSolidIcon
} from '@heroicons/react/24/solid';

// Mock data for knowledge base item
const mockKnowledgeBaseItem = {
  id: '1',
  title: 'Centrifugal Pump Model CP-2500 - Operation & Maintenance Manual',
  description: 'Comprehensive operation and maintenance manual for the CP-2500 series centrifugal pumps including installation procedures, operational guidelines, troubleshooting, and preventive maintenance schedules.',
  category: 'Pumps',
  type: 'Technical Manual',
  author: 'Engineering Department',
  version: '2.1',
  lastUpdated: '2024-01-15',
  createdDate: '2023-06-10',
  fileSize: '15.2 MB',
  downloadCount: 247,
  viewCount: 1834,
  tags: ['Centrifugal Pump', 'CP-2500', 'Maintenance', 'Operation', 'Troubleshooting'],
  assetTypes: ['Pumps', 'Water Systems'],
  maintenanceLevel: 'Level 2 - Intermediate',
  language: 'English',
  status: 'Active',
  approvedBy: 'John Smith - Chief Engineer',
  approvalDate: '2024-01-20',
  nextReview: '2025-01-15',
  content: {
    overview: 'This manual provides detailed instructions for the operation, maintenance, and troubleshooting of CP-2500 series centrifugal pumps. It covers installation procedures, startup sequences, routine maintenance tasks, and emergency shutdown procedures.',
    sections: [
      { id: 1, title: '1. Introduction and Safety', pages: '1-8' },
      { id: 2, title: '2. Technical Specifications', pages: '9-15' },
      { id: 3, title: '3. Installation Procedures', pages: '16-28' },
      { id: 4, title: '4. Operation Guidelines', pages: '29-42' },
      { id: 5, title: '5. Maintenance Procedures', pages: '43-67' },
      { id: 6, title: '6. Troubleshooting Guide', pages: '68-85' },
      { id: 7, title: '7. Parts Catalog', pages: '86-120' },
      { id: 8, title: '8. Appendices', pages: '121-135' }
    ]
  },
  attachments: [
    {
      id: 1,
      name: 'CP-2500_Manual_v2.1.pdf',
      type: 'pdf',
      size: '15.2 MB',
      uploadDate: '2024-01-15',
      description: 'Main operation and maintenance manual',
      downloadCount: 247
    },
    {
      id: 2,
      name: 'CP-2500_Exploded_View.dwg',
      type: 'dwg',
      size: '2.8 MB',
      uploadDate: '2024-01-15',
      description: 'Technical drawing - exploded view assembly',
      downloadCount: 89
    },
    {
      id: 3,
      name: 'CP-2500_Installation_Video.mp4',
      type: 'video',
      size: '125.4 MB',
      uploadDate: '2024-01-10',
      description: 'Step-by-step installation demonstration',
      downloadCount: 156
    },
    {
      id: 4,
      name: 'CP-2500_Parts_Catalog.xlsx',
      type: 'excel',
      size: '1.2 MB',
      uploadDate: '2024-01-12',
      description: 'Detailed parts catalog with part numbers and specifications',
      downloadCount: 203
    },
    {
      id: 5,
      name: 'CP-2500_Performance_Curves.png',
      type: 'image',
      size: '856 KB',
      uploadDate: '2024-01-08',
      description: 'Performance curves and operating characteristics',
      downloadCount: 134
    },
    {
      id: 6,
      name: 'CP-2500_Maintenance_Checklist.pdf',
      type: 'pdf',
      size: '245 KB',
      uploadDate: '2024-01-15',
      description: 'Quick reference maintenance checklist',
      downloadCount: 312
    }
  ],
  relatedDocuments: [
    { id: 2, title: 'CP-2500 Spare Parts Inventory Guide', type: 'Parts Catalog' },
    { id: 3, title: 'Pump System Troubleshooting Procedures', type: 'Procedure' },
    { id: 4, title: 'Water Treatment System Manual', type: 'Technical Manual' }
  ]
};

const getFileIcon = (type: string) => {
  switch (type.toLowerCase()) {
    case 'pdf':
      return DocumentTextIcon;
    case 'dwg':
    case 'cad':
      return DocumentIcon;
    case 'video':
    case 'mp4':
    case 'avi':
      return FilmIcon;
    case 'image':
    case 'png':
    case 'jpg':
    case 'jpeg':
      return PhotoIcon;
    case 'excel':
    case 'xlsx':
    case 'xls':
      return ArchiveBoxIcon;
    default:
      return DocumentIcon;
  }
};

const formatFileSize = (size: string) => {
  return size;
};

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export default function KnowledgeBaseDetailPage() {
  const params = useParams();
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const item = mockKnowledgeBaseItem; // In real app, fetch based on params.id

  const handleDownload = (attachment: any) => {
    // Simulate download
    console.log(`Downloading: ${attachment.name}`);
    // In real app, trigger actual download
  };

  const handlePreview = (attachment: any) => {
    // Simulate preview
    console.log(`Previewing: ${attachment.name}`);
    // In real app, open preview modal or new tab
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => window.history.back()}
                className="flex items-center text-gray-600 hover:text-gray-900"
              >
                <ArrowLeftIcon className="h-5 w-5 mr-2" />
                Back to Knowledge Base
              </button>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setIsBookmarked(!isBookmarked)}
                className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                {isBookmarked ? (
                  <BookmarkSolidIcon className="h-4 w-4 mr-2 text-blue-600" />
                ) : (
                  <BookmarkIcon className="h-4 w-4 mr-2" />
                )}
                {isBookmarked ? 'Bookmarked' : 'Bookmark'}
              </button>
              <button className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                <ShareIcon className="h-4 w-4 mr-2" />
                Share
              </button>
              <button className="flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                <PrinterIcon className="h-4 w-4 mr-2" />
                Print
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Document Header */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h1>
                  <p className="text-gray-600 mb-4">{item.description}</p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.tags.map((tag, index) => (
                      <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        <TagIcon className="h-3 w-3 mr-1" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Category:</span>
                      <p>{item.category}</p>
                    </div>
                    <div>
                      <span className="font-medium">Type:</span>
                      <p>{item.type}</p>
                    </div>
                    <div>
                      <span className="font-medium">Version:</span>
                      <p>{item.version}</p>
                    </div>
                    <div>
                      <span className="font-medium">Status:</span>
                      <p className="text-green-600 font-medium">{item.status}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{item.viewCount.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Views</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{item.downloadCount.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Downloads</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{item.attachments.length}</div>
                  <div className="text-sm text-gray-600">Attachments</div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-lg shadow-sm">
              <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8 px-6">
                  {[
                    { id: 'overview', label: 'Overview' },
                    { id: 'content', label: 'Content Structure' },
                    { id: 'attachments', label: 'Attachments' },
                    { id: 'related', label: 'Related Documents' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm ${
                        activeTab === tab.id
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6">
                {/* Overview Tab */}
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900 mb-3">Document Overview</h3>
                      <p className="text-gray-600 leading-relaxed">{item.content.overview}</p>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Asset Types</h4>
                        <ul className="space-y-1">
                          {item.assetTypes.map((type, index) => (
                            <li key={index} className="text-gray-600">• {type}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Maintenance Level</h4>
                        <p className="text-gray-600">{item.maintenanceLevel}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Content Structure Tab */}
                {activeTab === 'content' && (
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Document Sections</h3>
                    <div className="space-y-3">
                      {item.content.sections.map((section) => (
                        <div key={section.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <div>
                            <h4 className="font-medium text-gray-900">{section.title}</h4>
                          </div>
                          <div className="text-sm text-gray-600">
                            Pages {section.pages}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Attachments Tab */}
                {activeTab === 'attachments' && (
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Document Attachments</h3>
                    <div className="space-y-4">
                      {item.attachments.map((attachment) => {
                        const FileIcon = getFileIcon(attachment.type);
                        return (
                          <div key={attachment.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
                            <div className="flex items-center space-x-4">
                              <div className="flex-shrink-0">
                                <FileIcon className="h-8 w-8 text-gray-400" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="text-sm font-medium text-gray-900 truncate">{attachment.name}</h4>
                                <p className="text-sm text-gray-600">{attachment.description}</p>
                                <div className="flex items-center space-x-4 mt-1 text-xs text-gray-500">
                                  <span>{formatFileSize(attachment.size)}</span>
                                  <span>•</span>
                                  <span>Uploaded {formatDate(attachment.uploadDate)}</span>
                                  <span>•</span>
                                  <span>{attachment.downloadCount} downloads</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <button
                                onClick={() => handlePreview(attachment)}
                                className="p-2 text-gray-400 hover:text-gray-600"
                                title="Preview"
                              >
                                <EyeIcon className="h-5 w-5" />
                              </button>
                              <button
                                onClick={() => handleDownload(attachment)}
                                className="p-2 text-gray-400 hover:text-gray-600"
                                title="Download"
                              >
                                <ArrowDownTrayIcon className="h-5 w-5" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Related Documents Tab */}
                {activeTab === 'related' && (
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Related Documents</h3>
                    <div className="space-y-3">
                      {item.relatedDocuments.map((doc) => (
                        <div key={doc.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                          <div className="flex items-center space-x-3">
                            <DocumentTextIcon className="h-5 w-5 text-gray-400" />
                            <div>
                              <h4 className="text-sm font-medium text-gray-900">{doc.title}</h4>
                              <p className="text-sm text-gray-600">{doc.type}</p>
                            </div>
                          </div>
                          <ArrowLeftIcon className="h-4 w-4 text-gray-400 transform rotate-180" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Document Info */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Document Information</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <UserIcon className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Author</p>
                    <p className="text-sm text-gray-600">{item.author}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <ClockIcon className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">Last Updated</p>
                    <p className="text-sm text-gray-600">{formatDate(item.lastUpdated)}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <PaperClipIcon className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">File Size</p>
                    <p className="text-sm text-gray-600">{item.fileSize}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Approval Info */}
            <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Approval Status</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-gray-900">Approved By</p>
                  <p className="text-sm text-gray-600">{item.approvedBy}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Approval Date</p>
                  <p className="text-sm text-gray-600">{formatDate(item.approvalDate)}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Next Review</p>
                  <p className="text-sm text-gray-600">{formatDate(item.nextReview)}</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                  <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
                  Download All Attachments
                </button>
                <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                  <EyeIcon className="h-4 w-4 mr-2" />
                  Preview Main Document
                </button>
                <button className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                  <ShareIcon className="h-4 w-4 mr-2" />
                  Share Document
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}