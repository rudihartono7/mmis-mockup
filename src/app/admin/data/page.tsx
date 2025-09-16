'use client';

import React, { useState } from 'react';
import {
  ArrowUpTrayIcon as Upload,
  ArrowDownTrayIcon as Download,
  CheckCircleIcon as CheckCircle,
  ExclamationTriangleIcon as Warning,
  TrashIcon as Trash,
  ServerIcon as Server,
  DocumentTextIcon as Document,
  ClockIcon as Clock,
  CogIcon as Settings,
  ShieldCheckIcon as Shield
} from '@heroicons/react/24/outline';

interface DataValidationResult {
  table: string;
  totalRecords: number;
  validRecords: number;
  invalidRecords: number;
  errors: string[];
}

interface BackupInfo {
  id: string;
  name: string;
  size: string;
  createdDate: string;
  type: 'FULL' | 'INCREMENTAL' | 'DIFFERENTIAL';
  status: 'COMPLETED' | 'IN_PROGRESS' | 'FAILED';
}

const mockValidationResults: DataValidationResult[] = [
  {
    table: 'ASSETS',
    totalRecords: 1250,
    validRecords: 1248,
    invalidRecords: 2,
    errors: ['Missing asset_num in row 45', 'Invalid criticality value in row 892']
  },
  {
    table: 'WORK_ORDERS',
    totalRecords: 3420,
    validRecords: 3415,
    invalidRecords: 5,
    errors: ['Invalid priority in row 123', 'Missing asset_id in row 567', 'Invalid status in row 890']
  },
  {
    table: 'PREVENTIVE_MAINTENANCE',
    totalRecords: 856,
    validRecords: 856,
    invalidRecords: 0,
    errors: []
  }
];

const mockBackups: BackupInfo[] = [
  {
    id: '1',
    name: 'Full_Backup_2024_12_20',
    size: '2.4 GB',
    createdDate: '2024-12-20 02:00:00',
    type: 'FULL',
    status: 'COMPLETED'
  },
  {
    id: '2',
    name: 'Incremental_Backup_2024_12_19',
    size: '156 MB',
    createdDate: '2024-12-19 02:00:00',
    type: 'INCREMENTAL',
    status: 'COMPLETED'
  },
  {
    id: '3',
    name: 'Full_Backup_2024_12_18',
    size: '2.3 GB',
    createdDate: '2024-12-18 02:00:00',
    type: 'FULL',
    status: 'COMPLETED'
  }
];

export default function DataManagementPage() {
  const [activeTab, setActiveTab] = useState('import-export');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [importProgress, setImportProgress] = useState(0);
  const [isImporting, setIsImporting] = useState(false);
  const [validationResults, setValidationResults] = useState<DataValidationResult[]>(mockValidationResults);
  const [backups, setBackups] = useState<BackupInfo[]>(mockBackups);
  const [isCreatingBackup, setIsCreatingBackup] = useState(false);

  const tabs = [
    { id: 'import-export', name: 'Import/Export', icon: Upload },
    { id: 'validation', name: 'Data Validation', icon: CheckCircle },
    { id: 'cleanup', name: 'Data Cleanup', icon: Trash },
    { id: 'backup', name: 'Backup Management', icon: Server }
  ];

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleImport = async () => {
    if (!selectedFile) return;
    
    setIsImporting(true);
    setImportProgress(0);
    
    // Simulate import progress
    const interval = setInterval(() => {
      setImportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsImporting(false);
          return 100;
        }
        return prev + 10;
      });
    }, 500);
  };

  const handleExport = (format: string) => {
    // Simulate export
    alert(`Exporting data in ${format} format...`);
  };

  const handleValidation = () => {
    // Simulate validation
    alert('Running data validation...');
  };

  const handleCleanup = (action: string) => {
    // Simulate cleanup
    alert(`Running ${action}...`);
  };

  const handleCreateBackup = async (type: 'FULL' | 'INCREMENTAL' | 'DIFFERENTIAL') => {
    setIsCreatingBackup(true);
    
    // Simulate backup creation
    setTimeout(() => {
      const newBackup: BackupInfo = {
        id: Date.now().toString(),
        name: `${type}_Backup_${new Date().toISOString().split('T')[0]}`,
        size: type === 'FULL' ? '2.5 GB' : '180 MB',
        createdDate: new Date().toISOString().replace('T', ' ').split('.')[0],
        type,
        status: 'COMPLETED'
      };
      
      setBackups(prev => [newBackup, ...prev]);
      setIsCreatingBackup(false);
    }, 3000);
  };

  const renderImportExport = () => (
    <div className="space-y-6">
      {/* Import Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
          <Upload className="h-5 w-5" />
          Data Import
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select File
            </label>
            <input
              type="file"
              accept=".csv,.xlsx,.json"
              onChange={handleFileSelect}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
            />
          </div>
          
          {selectedFile && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-600">
                Selected: <span className="font-medium">{selectedFile.name}</span>
              </p>
              <p className="text-sm text-gray-600">
                Size: {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          )}
          
          {isImporting && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Importing...</span>
                <span>{importProgress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${importProgress}%` }}
                ></div>
              </div>
            </div>
          )}
          
          <button
            onClick={handleImport}
            disabled={!selectedFile || isImporting}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isImporting ? 'Importing...' : 'Import Data'}
          </button>
        </div>
      </div>
      
      {/* Export Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
          <Download className="h-5 w-5" />
          Data Export
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => handleExport('CSV')}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-center"
          >
            <Document className="h-8 w-8 mx-auto mb-2 text-green-600" />
            <p className="font-medium">Export as CSV</p>
            <p className="text-sm text-gray-500">Comma-separated values</p>
          </button>
          
          <button
            onClick={() => handleExport('Excel')}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-center"
          >
            <Document className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <p className="font-medium">Export as Excel</p>
            <p className="text-sm text-gray-500">Microsoft Excel format</p>
          </button>
          
          <button
            onClick={() => handleExport('JSON')}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-center"
          >
            <Document className="h-8 w-8 mx-auto mb-2 text-purple-600" />
            <p className="font-medium">Export as JSON</p>
            <p className="text-sm text-gray-500">JavaScript Object Notation</p>
          </button>
        </div>
      </div>
    </div>
  );

  const renderValidation = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-gray-900 flex items-center gap-2">
            <CheckCircle className="h-5 w-5" />
            Data Validation Results
          </h3>
          <button
            onClick={handleValidation}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Run Validation
          </button>
        </div>
        
        <div className="space-y-4">
          {validationResults.map((result, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <h4 className="font-medium text-gray-900">{result.table}</h4>
                <div className="flex items-center gap-2">
                  {result.invalidRecords === 0 ? (
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  ) : (
                    <Warning className="h-5 w-5 text-yellow-500" />
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Total Records</p>
                  <p className="font-medium">{result.totalRecords.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-500">Valid Records</p>
                  <p className="font-medium text-green-600">{result.validRecords.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-gray-500">Invalid Records</p>
                  <p className="font-medium text-red-600">{result.invalidRecords.toLocaleString()}</p>
                </div>
              </div>
              
              {result.errors.length > 0 && (
                <div className="mt-3">
                  <p className="text-sm font-medium text-gray-700 mb-1">Errors:</p>
                  <ul className="text-sm text-red-600 space-y-1">
                    {result.errors.map((error, errorIndex) => (
                      <li key={errorIndex}>• {error}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderCleanup = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
          <Trash className="h-5 w-5" />
          Data Cleanup Utilities
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">Remove Duplicates</h4>
            <p className="text-sm text-gray-600">Identify and remove duplicate records across all tables.</p>
            <button
              onClick={() => handleCleanup('duplicate removal')}
              className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700"
            >
              Remove Duplicates
            </button>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">Clean Orphaned Records</h4>
            <p className="text-sm text-gray-600">Remove records that reference non-existent parent records.</p>
            <button
              onClick={() => handleCleanup('orphaned record cleanup')}
              className="bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700"
            >
              Clean Orphaned Records
            </button>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">Archive Old Data</h4>
            <p className="text-sm text-gray-600">Move old records to archive tables based on retention policies.</p>
            <button
              onClick={() => handleCleanup('data archiving')}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Archive Old Data
            </button>
          </div>
          
          <div className="space-y-4">
            <h4 className="font-medium text-gray-900">Optimize Database</h4>
            <p className="text-sm text-gray-600">Rebuild indexes and optimize database performance.</p>
            <button
              onClick={() => handleCleanup('database optimization')}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
            >
              Optimize Database
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBackup = () => (
    <div className="space-y-6">
      {/* Create Backup Section */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center gap-2">
          <Server className="h-5 w-5" />
          Create Backup
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => handleCreateBackup('FULL')}
            disabled={isCreatingBackup}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-center disabled:opacity-50"
          >
            <Shield className="h-8 w-8 mx-auto mb-2 text-blue-600" />
            <p className="font-medium">Full Backup</p>
            <p className="text-sm text-gray-500">Complete database backup</p>
          </button>
          
          <button
            onClick={() => handleCreateBackup('INCREMENTAL')}
            disabled={isCreatingBackup}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-center disabled:opacity-50"
          >
            <Clock className="h-8 w-8 mx-auto mb-2 text-green-600" />
            <p className="font-medium">Incremental</p>
            <p className="text-sm text-gray-500">Changes since last backup</p>
          </button>
          
          <button
            onClick={() => handleCreateBackup('DIFFERENTIAL')}
            disabled={isCreatingBackup}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 text-center disabled:opacity-50"
          >
            <Settings className="h-8 w-8 mx-auto mb-2 text-purple-600" />
            <p className="font-medium">Differential</p>
            <p className="text-sm text-gray-500">Changes since last full backup</p>
          </button>
        </div>
        
        {isCreatingBackup && (
          <div className="mt-4 p-4 bg-blue-50 rounded-lg">
            <p className="text-blue-800 font-medium">Creating backup...</p>
            <p className="text-blue-600 text-sm">This may take several minutes depending on database size.</p>
          </div>
        )}
      </div>
      
      {/* Backup History */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Backup History</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Size</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Created</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {backups.map((backup) => (
                <tr key={backup.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{backup.name}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      backup.type === 'FULL' ? 'bg-blue-100 text-blue-800' :
                      backup.type === 'INCREMENTAL' ? 'bg-green-100 text-green-800' :
                      'bg-purple-100 text-purple-800'
                    }`}>
                      {backup.type}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{backup.size}</td>
                  <td className="px-4 py-3 text-sm text-gray-600">{backup.createdDate}</td>
                  <td className="px-4 py-3 text-sm">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      backup.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                      backup.status === 'IN_PROGRESS' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {backup.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <div className="flex items-center gap-2">
                      <button className="text-blue-600 hover:text-blue-800">Download</button>
                      <button className="text-green-600 hover:text-green-800">Restore</button>
                      <button className="text-red-600 hover:text-red-800">Delete</button>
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

  const renderTabContent = () => {
    switch (activeTab) {
      case 'import-export': return renderImportExport();
      case 'validation': return renderValidation();
      case 'cleanup': return renderCleanup();
      case 'backup': return renderBackup();
      default: return renderImportExport();
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Data Management</h1>
        <p className="text-gray-600 mt-1">Import, export, validate, and manage system data</p>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'border-[#FF0808] text-[#FF0808]'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Tab Content */}
      {renderTabContent()}
    </div>
  );
}