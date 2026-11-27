import React, { useState } from 'react';
import { Filter, X } from 'lucide-react';
import type { FilterCriteria } from '../types/candidate';

interface AdvancedFiltersProps {
  onFilterChange: (criteria: FilterCriteria) => void;
  onReset: () => void;
  isOpen: boolean;
  onToggle: () => void;
}

export const AdvancedFilters: React.FC<AdvancedFiltersProps> = ({
  onFilterChange,
  onReset,
  isOpen,
  onToggle
}) => {
  const [filters, setFilters] = useState<FilterCriteria>({});

  const handleFilterChange = (key: keyof FilterCriteria, value: any) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    setFilters({});
    onReset();
  };

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-200"
      >
        <Filter className="h-4 w-4 mr-2" />
        Advanced Filters
      </button>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-medium text-gray-900">Advanced Filters</h3>
        <button
          onClick={onToggle}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* College Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">College Name</label>
          <select
            value={filters.college || ''}
            onChange={(e) => handleFilterChange('college', e.target.value || undefined)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="">All Colleges</option>
            <option value="IIT">IIT Institutes</option>
            <option value="NIT">NIT Institutes</option>
            <option value="Vignan">Vignan Institutes</option>
            <option value="Narayanamma">G. Narayanamma Institute</option>
            <option value="MVSR">MVSR Engineering College</option>
          </select>
        </div>

        {/* Degree */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Degree</label>
          <select
            value={filters.degree || ''}
            onChange={(e) => handleFilterChange('degree', e.target.value || undefined)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="">All Degrees</option>
            <option value="B.E./B.Tech">B.E./B.Tech</option>
            <option value="BCA">BCA</option>
            <option value="MCA">MCA</option>
            <option value="B.Sc">B.Sc</option>
          </select>
        </div>

        {/* Branch */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Branch</label>
          <select
            value={filters.branch || ''}
            onChange={(e) => handleFilterChange('branch', e.target.value || undefined)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="">All Branches</option>
            <option value="Computer Science">Computer Science</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Electronics">Electronics & Communication</option>
            <option value="Electrical">Electrical & Electronics</option>
            <option value="Mechanical">Mechanical Engineering</option>
          </select>
        </div>

        {/* Year of Passing */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Year of Passing</label>
          <select
            value={filters.yearOfPassing || ''}
            onChange={(e) => handleFilterChange('yearOfPassing', e.target.value ? parseInt(e.target.value) : undefined)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="">All Years</option>
            <option value="2025">2025</option>
            <option value="2026">2026</option>
            <option value="2027">2027</option>
            <option value="2028">2028</option>
          </select>
        </div>

        {/* GEST Band */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">GEST Band</label>
          <select
            value={filters.gestBand || ''}
            onChange={(e) => handleFilterChange('gestBand', e.target.value || undefined)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="">All Bands</option>
            <option value="A++">A++</option>
            <option value="A+">A+</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
          </select>
        </div>

        {/* Min Score */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Score</label>
          <input
            type="number"
            value={filters.minScore || ''}
            onChange={(e) => handleFilterChange('minScore', e.target.value ? parseFloat(e.target.value) : undefined)}
            placeholder="0"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        {/* Max Score */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Maximum Score</label>
          <input
            type="number"
            value={filters.maxScore || ''}
            onChange={(e) => handleFilterChange('maxScore', e.target.value ? parseFloat(e.target.value) : undefined)}
            placeholder="1000"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        {/* Min Percentile */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Percentile</label>
          <input
            type="number"
            value={filters.minPercentile || ''}
            onChange={(e) => handleFilterChange('minPercentile', e.target.value ? parseFloat(e.target.value) : undefined)}
            placeholder="0"
            max="100"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        {/* Search Query */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Search</label>
          <input
            type="text"
            value={filters.searchQuery || ''}
            onChange={(e) => handleFilterChange('searchQuery', e.target.value || undefined)}
            placeholder="Search by name, college, skills..."
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex items-center justify-end space-x-3 mt-6 pt-4 border-t border-gray-200">
        <button
          onClick={handleReset}
          className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors duration-200"
        >
          Clear All Filters
        </button>
        <button
          onClick={onToggle}
          className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm font-medium hover:bg-purple-700 transition-colors duration-200"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
};