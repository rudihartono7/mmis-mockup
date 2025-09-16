'use client';

import React, { useState } from 'react';
import {
  SparklesIcon,
  TableCellsIcon,
  ChatBubbleLeftRightIcon,
  ChartBarIcon,
  DocumentTextIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  EyeIcon,
  ArrowDownTrayIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';

interface DatabaseTable {
  name: string;
  displayName: string;
  description: string;
  recordCount: number;
  category: string;
  fields: string[];
}

interface GeneratedReport {
  id: string;
  title: string;
  description: string;
  chartType: string;
  data: any[];
  insights: string[];
  generatedAt: string;
}

const databaseTables: DatabaseTable[] = [
  {
    name: 'ASSETS',
    displayName: 'Assets',
    description: 'Main asset registry with specifications and details',
    recordCount: 1247,
    category: 'Asset Management',
    fields: ['asset_id', 'asset_num', 'description', 'asset_type', 'location', 'status', 'criticality', 'purchase_date', 'cost']
  },
  {
    name: 'WORK_ORDERS',
    displayName: 'Work Orders',
    description: 'Maintenance work orders and service requests',
    recordCount: 3420,
    category: 'Work Management',
    fields: ['wo_id', 'wo_num', 'description', 'asset_id', 'priority', 'status', 'created_date', 'scheduled_date', 'completed_date']
  },
  {
    name: 'PREVENTIVE_MAINTENANCE',
    displayName: 'Preventive Maintenance',
    description: 'Scheduled preventive maintenance records',
    recordCount: 856,
    category: 'Work Management',
    fields: ['pm_id', 'pm_num', 'asset_id', 'frequency', 'next_due_date', 'last_completed', 'status']
  },
  {
    name: 'INVENTORY_ITEMS',
    displayName: 'Inventory Items',
    description: 'Spare parts and inventory management',
    recordCount: 2156,
    category: 'Inventory',
    fields: ['item_id', 'item_num', 'description', 'category', 'unit_cost', 'quantity_on_hand', 'reorder_point']
  },
  {
    name: 'ASSET_METERS',
    displayName: 'Asset Meters',
    description: 'Asset meter readings and measurements',
    recordCount: 4523,
    category: 'Asset Management',
    fields: ['meter_id', 'asset_id', 'meter_type', 'reading_value', 'reading_date', 'units']
  },
  {
    name: 'LOCATIONS',
    displayName: 'Locations',
    description: 'Physical locations and site hierarchy',
    recordCount: 89,
    category: 'Asset Management',
    fields: ['location_id', 'location_code', 'description', 'parent_location', 'location_type']
  },
  {
    name: 'LABOR_TRANSACTIONS',
    displayName: 'Labor Transactions',
    description: 'Labor hours and workforce tracking',
    recordCount: 12456,
    category: 'Human Resources',
    fields: ['labor_id', 'wo_id', 'person_id', 'hours_worked', 'labor_rate', 'transaction_date']
  },
  {
    name: 'FAILURE_CODES',
    displayName: 'Failure Codes',
    description: 'Equipment failure classifications and codes',
    recordCount: 234,
    category: 'Work Management',
    fields: ['failure_code', 'description', 'category', 'severity', 'created_date']
  }
];

const samplePrompts = [
  "Show me asset downtime trends by location over the last 6 months",
  "Create a pie chart of work order priorities distribution",
  "Generate a bar chart showing maintenance costs by asset type",
  "Display preventive maintenance compliance rates by department",
  "Show inventory turnover rates for critical spare parts",
  "Create a timeline of asset failures and their root causes",
  "Generate a heatmap of work order completion times by technician",
  "Show correlation between asset age and maintenance frequency"
];

export default function AIReportGenerator() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedTables, setSelectedTables] = useState<string[]>([]);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedReport, setGeneratedReport] = useState<GeneratedReport | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', ...Array.from(new Set(databaseTables.map(table => table.category)))];
  const filteredTables = selectedCategory === 'all' 
    ? databaseTables 
    : databaseTables.filter(table => table.category === selectedCategory);

  const handleTableSelection = (tableName: string) => {
    setSelectedTables(prev => 
      prev.includes(tableName)
        ? prev.filter(t => t !== tableName)
        : [...prev, tableName]
    );
  };

  const handlePromptSuggestion = (suggestion: string) => {
    setPrompt(suggestion);
  };

  const handleGenerateReport = async () => {
    if (!prompt.trim() || selectedTables.length === 0) return;
    
    setIsGenerating(true);
    
    // Simulate AI report generation
    setTimeout(() => {
      const mockReport: GeneratedReport = {
        id: Date.now().toString(),
        title: 'AI Generated Report',
        description: `Report generated based on: "${prompt}"`,
        chartType: 'Bar Chart',
        data: [
          { name: 'Jan', value: 400 },
          { name: 'Feb', value: 300 },
          { name: 'Mar', value: 600 },
          { name: 'Apr', value: 800 },
          { name: 'May', value: 500 }
        ],
        insights: [
          'Peak maintenance activity observed in April',
          'Downward trend in February suggests improved reliability',
          'Seasonal patterns indicate higher maintenance needs in Q2'
        ],
        generatedAt: new Date().toISOString()
      };
      
      setGeneratedReport(mockReport);
      setIsGenerating(false);
      setCurrentStep(4);
    }, 3000);
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8">
      {[1, 2, 3, 4].map((step) => (
        <div key={step} className="flex items-center">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium ${
            currentStep >= step
              ? 'bg-[#FF0808] text-white'
              : 'bg-gray-200 text-gray-600'
          }`}>
            {currentStep > step ? (
              <CheckCircleIcon className="h-5 w-5" />
            ) : (
              step
            )}
          </div>
          {step < 4 && (
            <div className={`w-16 h-1 mx-2 ${
              currentStep > step ? 'bg-[#FF0808]' : 'bg-gray-200'
            }`} />
          )}
        </div>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <TableCellsIcon className="h-12 w-12 text-[#FF0808] mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Select Data Sources</h2>
        <p className="text-gray-600">Choose the database tables you want to include in your report</p>
      </div>

      {/* Category Filter */}
      <div className="flex justify-center">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF0808] focus:border-transparent"
        >
          <option value="all">All Categories</option>
          {categories.slice(1).map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
      </div>

      {/* Tables Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTables.map((table) => (
          <div
            key={table.name}
            onClick={() => handleTableSelection(table.name)}
            className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
              selectedTables.includes(table.name)
                ? 'border-[#FF0808] bg-red-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-medium text-gray-900">{table.displayName}</h3>
              {selectedTables.includes(table.name) && (
                <CheckCircleIcon className="h-5 w-5 text-[#FF0808]" />
              )}
            </div>
            <p className="text-sm text-gray-600 mb-3">{table.description}</p>
            <div className="flex justify-between text-xs text-gray-500">
              <span>{table.recordCount.toLocaleString()} records</span>
              <span>{table.category}</span>
            </div>
            <div className="mt-2">
              <p className="text-xs text-gray-400">Fields: {table.fields.slice(0, 3).join(', ')}{table.fields.length > 3 ? '...' : ''}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-between">
        <div></div>
        <button
          onClick={() => setCurrentStep(2)}
          disabled={selectedTables.length === 0}
          className="flex items-center gap-2 bg-[#FF0808] text-white px-6 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next: Create Prompt
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <ChatBubbleLeftRightIcon className="h-12 w-12 text-[#FF0808] mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Describe Your Report</h2>
        <p className="text-gray-600">Tell the AI what kind of chart or report you want to create</p>
      </div>

      {/* Selected Tables Summary */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h3 className="font-medium text-gray-900 mb-2">Selected Data Sources:</h3>
        <div className="flex flex-wrap gap-2">
          {selectedTables.map(tableName => {
            const table = databaseTables.find(t => t.name === tableName);
            return (
              <span key={tableName} className="px-3 py-1 bg-[#FF0808] text-white text-sm rounded-full">
                {table?.displayName}
              </span>
            );
          })}
        </div>
      </div>

      {/* Prompt Input */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Describe the report you want to generate:
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Example: Create a bar chart showing maintenance costs by asset type for the last 6 months..."
          className="w-full h-32 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF0808] focus:border-transparent resize-none"
        />
      </div>

      {/* Prompt Suggestions */}
      <div>
        <h3 className="font-medium text-gray-900 mb-3">Suggested Prompts:</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {samplePrompts.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => handlePromptSuggestion(suggestion)}
              className="text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 text-sm"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => setCurrentStep(1)}
          className="flex items-center gap-2 border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Back
        </button>
        <button
          onClick={() => setCurrentStep(3)}
          disabled={!prompt.trim()}
          className="flex items-center gap-2 bg-[#FF0808] text-white px-6 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Next: Review & Generate
          <ArrowRightIcon className="h-4 w-4" />
        </button>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <SparklesIcon className="h-12 w-12 text-[#FF0808] mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Review & Generate</h2>
        <p className="text-gray-600">Review your selections and generate the AI-powered report</p>
      </div>

      {/* Review Summary */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="font-medium text-gray-900 mb-4">Report Configuration:</h3>
        
        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">Data Sources ({selectedTables.length}):</h4>
            <div className="flex flex-wrap gap-2">
              {selectedTables.map(tableName => {
                const table = databaseTables.find(t => t.name === tableName);
                return (
                  <span key={tableName} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                    {table?.displayName} ({table?.recordCount.toLocaleString()} records)
                  </span>
                );
              })}
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">Report Description:</h4>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-sm text-gray-800">{prompt}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Generation Status */}
      {isGenerating && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
          <Cog6ToothIcon className="h-8 w-8 text-blue-600 mx-auto mb-3 animate-spin" />
          <h3 className="font-medium text-blue-900 mb-2">Generating Report...</h3>
          <p className="text-blue-700 text-sm">AI is analyzing your data and creating the report. This may take a few moments.</p>
        </div>
      )}

      <div className="flex justify-between">
        <button
          onClick={() => setCurrentStep(2)}
          disabled={isGenerating}
          className="flex items-center gap-2 border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50 disabled:opacity-50"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          Back
        </button>
        <button
          onClick={handleGenerateReport}
          disabled={isGenerating}
          className="flex items-center gap-2 bg-[#FF0808] text-white px-6 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <SparklesIcon className="h-4 w-4" />
          {isGenerating ? 'Generating...' : 'Generate Report'}
        </button>
      </div>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-6">
      <div className="text-center">
        <CheckCircleIcon className="h-12 w-12 text-green-600 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Report Generated!</h2>
        <p className="text-gray-600">Your AI-powered report has been successfully created</p>
      </div>

      {generatedReport && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-1">{generatedReport.title}</h3>
              <p className="text-gray-600 text-sm">{generatedReport.description}</p>
            </div>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
              {generatedReport.chartType}
            </span>
          </div>

          {/* Mock Chart Visualization */}
          <div className="bg-gray-50 p-6 rounded-lg mb-4">
            <div className="h-64 flex items-end justify-center space-x-4">
              {generatedReport.data.map((item, index) => (
                <div key={index} className="flex flex-col items-center">
                  <div
                    className="bg-[#FF0808] rounded-t"
                    style={{
                      height: `${(item.value / 800) * 200}px`,
                      width: '40px'
                    }}
                  />
                  <span className="text-xs text-gray-600 mt-2">{item.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Insights */}
          <div className="mb-4">
            <h4 className="font-medium text-gray-900 mb-2">AI Insights:</h4>
            <ul className="space-y-1">
              {generatedReport.insights.map((insight, index) => (
                <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                  <span className="text-[#FF0808] mt-1">•</span>
                  {insight}
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button className="flex items-center gap-2 bg-[#FF0808] text-white px-4 py-2 rounded-lg hover:bg-red-700">
              <EyeIcon className="h-4 w-4" />
              View Full Report
            </button>
            <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50">
              <ArrowDownTrayIcon className="h-4 w-4" />
              Export
            </button>
            <button className="flex items-center gap-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50">
              <DocumentTextIcon className="h-4 w-4" />
              Save to Reports
            </button>
          </div>
        </div>
      )}

      <div className="flex justify-between">
        <button
          onClick={() => {
            setCurrentStep(1);
            setSelectedTables([]);
            setPrompt('');
            setGeneratedReport(null);
          }}
          className="flex items-center gap-2 border border-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-50"
        >
          Create New Report
        </button>
        <button
          onClick={() => window.location.href = '/reports'}
          className="bg-[#FF0808] text-white px-6 py-2 rounded-lg hover:bg-red-700"
        >
          Back to Reports
        </button>
      </div>
    </div>
  );

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1: return renderStep1();
      case 2: return renderStep2();
      case 3: return renderStep3();
      case 4: return renderStep4();
      default: return renderStep1();
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <SparklesIcon className="h-8 w-8 text-[#FF0808]" />
          <h1 className="text-3xl font-bold text-gray-900">AI Report Generator</h1>
        </div>
        <p className="text-gray-600">Create intelligent reports and visualizations using AI-powered analysis</p>
      </div>

      {/* Step Indicator */}
      {renderStepIndicator()}

      {/* Step Content */}
      <div className="bg-white rounded-lg border border-gray-200 p-8">
        {renderCurrentStep()}
      </div>
    </div>
  );
}