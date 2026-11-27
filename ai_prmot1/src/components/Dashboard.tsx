import React, { useState, useEffect } from 'react';
import { Download, Users, Target, TrendingUp, Brain } from 'lucide-react';
import { AIPromptInput } from './AIPromptInput';
import { CandidateTable } from './CandidateTable';
import { AdvancedFilters } from './AdvancedFilters';
import { parseCSV } from '../utils/csvParser';
import { analyzePrompt } from '../utils/aiPromptAnalyzer';
import { filterCandidates, sortCandidates } from '../utils/candidateFilter';
import { exportToExcel } from '../utils/excelExport';
import type { Candidate, FilterCriteria } from '../types/candidate';

export const Dashboard: React.FC = () => {
  const [allCandidates, setAllCandidates] = useState<Candidate[]>([]);
  const [filteredCandidates, setFilteredCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [aiLoading, setAiLoading] = useState(false);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [currentPrompt, setCurrentPrompt] = useState('');
  const [activeFilters, setActiveFilters] = useState<FilterCriteria>({});

  useEffect(() => {
    loadCandidateData();
  }, []);

  const loadCandidateData = async () => {
    try {
      // Load the CSV data from the public folder
      const response = await fetch('/Dataset_candidates.csv');
      const csvText = await response.text();
      const candidates = parseCSV(csvText);
      
      setAllCandidates(candidates);
      setFilteredCandidates(candidates);
    } catch (error) {
      console.error('Error loading candidate data:', error);
      // Fallback to empty array if CSV loading fails
      setAllCandidates([]);
      setFilteredCandidates([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAIPrompt = async (prompt: string) => {
    setAiLoading(true);
    setCurrentPrompt(prompt);
    
    try {
      // Simulate AI processing delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const criteria = analyzePrompt(prompt);
      setActiveFilters(criteria);
      
      const filtered = filterCandidates(allCandidates, criteria);
      setFilteredCandidates(filtered);
    } catch (error) {
      console.error('Error processing AI prompt:', error);
    } finally {
      setAiLoading(false);
    }
  };

  const handleAdvancedFilter = (criteria: FilterCriteria) => {
    setActiveFilters(criteria);
    const filtered = filterCandidates(allCandidates, criteria);
    setFilteredCandidates(filtered);
  };

  const handleSort = (sortBy: string, sortOrder: 'asc' | 'desc') => {
    const sorted = sortCandidates(filteredCandidates, sortBy, sortOrder);
    setFilteredCandidates(sorted);
  };

  const handleReset = () => {
    setActiveFilters({});
    setCurrentPrompt('');
    setFilteredCandidates(allCandidates);
    setShowAdvancedFilters(false);
  };

  const handleExport = () => {
    const timestamp = new Date().toISOString().split('T')[0];
    exportToExcel(filteredCandidates, `candidates_${timestamp}.csv`);
  };

  const stats = {
    total: allCandidates.length,
    filtered: filteredCandidates.length,
    averageScore: filteredCandidates.length > 0 
      ? (filteredCandidates.reduce((sum, c) => sum + c.total_score, 0) / filteredCandidates.length).toFixed(1)
      : '0',
    topPercentile: filteredCandidates.length > 0 
      ? Math.max(...filteredCandidates.map(c => c.percentile)).toFixed(1)
      : '0'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <div className="h-8 w-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Brain className="h-5 w-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-gray-900">RecruiterHub</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">Welcome back, Recruiter</span>
              <button className="bg-purple-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-purple-700 transition-colors duration-200">
                + Post New Job
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">{stats.filtered}</div>
                <div className="text-sm text-gray-500">Candidates Found</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Target className="h-8 w-8 text-green-600" />
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">{stats.averageScore}</div>
                <div className="text-sm text-gray-500">Average Score</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <TrendingUp className="h-8 w-8 text-purple-600" />
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">{stats.topPercentile}%</div>
                <div className="text-sm text-gray-500">Top Percentile</div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <Brain className="h-8 w-8 text-orange-600" />
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold text-gray-900">{stats.total}</div>
                <div className="text-sm text-gray-500">Total Database</div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Prompt Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-2">AI-Powered Candidate Search</h2>
            <p className="text-sm text-gray-600">
              Use natural language to find the perfect candidates. Try queries like "Show me Python developers from IIT" or "Find top 10 candidates with AI skills"
            </p>
          </div>
          
          <AIPromptInput onPromptSubmit={handleAIPrompt} isLoading={aiLoading} />
          
          {currentPrompt && (
            <div className="mt-4 p-3 bg-purple-50 rounded-lg border border-purple-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Brain className="h-4 w-4 text-purple-600" />
                  <span className="text-sm font-medium text-purple-800">AI Analysis:</span>
                  <span className="text-sm text-purple-700">"{currentPrompt}"</span>
                </div>
                <button
                  onClick={handleReset}
                  className="text-purple-600 hover:text-purple-800 transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Filters and Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center space-x-4">
            <AdvancedFilters
              onFilterChange={handleAdvancedFilter}
              onReset={handleReset}
              isOpen={showAdvancedFilters}
              onToggle={() => setShowAdvancedFilters(!showAdvancedFilters)}
            />
            
            {Object.keys(activeFilters).length > 0 && (
              <span className="text-sm text-gray-600">
                {filteredCandidates.length} of {allCandidates.length} candidates
              </span>
            )}
          </div>

          <button
            onClick={handleExport}
            disabled={filteredCandidates.length === 0}
            className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-md text-sm font-medium hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            <Download className="h-4 w-4 mr-2" />
            Export to Excel
          </button>
        </div>

        {/* Candidates Table */}
        <CandidateTable
          candidates={filteredCandidates}
          onSort={handleSort}
          loading={loading || aiLoading}
        />
      </div>
    </div>
  );
};