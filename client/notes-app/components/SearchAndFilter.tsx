'use client';

import { Search, Filter, X, Folder, Tag } from 'lucide-react';

interface SearchAndFilterProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedLabels: string[];
  onLabelsChange: (labels: string[]) => void;
  categories: string[];
  allLabels: string[];
}

export default function SearchAndFilter({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedLabels,
  onLabelsChange,
  categories,
  allLabels,
}: SearchAndFilterProps) {
  const toggleLabel = (label: string) => {
    if (selectedLabels.includes(label)) {
      onLabelsChange(selectedLabels.filter(l => l !== label));
    } else {
      onLabelsChange([...selectedLabels, label]);
    }
  };

  const clearFilters = () => {
    onSearchChange('');
    onCategoryChange('');
    onLabelsChange([]);
  };

  const hasActiveFilters = searchTerm || selectedCategory || selectedLabels.length > 0;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="flex flex-col space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search notes by title, content, or labels..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Category Filter */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              <Folder className="w-4 h-4 inline mr-1" />
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All Categories</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <div className="flex items-end">
              <button
                onClick={clearFilters}
                className="px-3 py-2 text-gray-600 bg-gray-100 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 flex items-center"
              >
                <X className="w-4 h-4 mr-1" />
                Clear
              </button>
            </div>
          )}
        </div>

        {/* Labels Filter */}
        {allLabels.length > 0 && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Tag className="w-4 h-4 inline mr-1" />
              Filter by Labels
            </label>
            <div className="flex flex-wrap gap-2">
              {allLabels.map((label) => (
                <button
                  key={label}
                  onClick={() => toggleLabel(label)}
                  className={`flex items-center px-3 py-1 rounded-full text-sm transition-colors ${
                    selectedLabels.includes(label)
                      ? 'bg-green-600 text-white'
                      : 'bg-green-100 text-green-800 hover:bg-green-200'
                  }`}
                >
                  <Tag className="w-3 h-3 mr-1" />
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 pt-2 border-t">
            <span className="text-sm text-gray-600">Active filters:</span>
            {searchTerm && (
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                Search: "{searchTerm}"
              </span>
            )}
            {selectedCategory && (
              <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                Category: {selectedCategory}
              </span>
            )}
            {selectedLabels.map((label) => (
              <span key={label} className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">
                Label: {label}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}