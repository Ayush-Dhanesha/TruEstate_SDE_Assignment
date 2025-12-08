import React, { useState, useEffect } from 'react';
import MultiSelect from './MultiSelect';
import type { SalesQueryParams } from '../types/api';

interface FilterBarProps {
  filters: SalesQueryParams;
  onFilterChange: (filters: SalesQueryParams) => void;
  availableOptions: {
    regions: string[];
    genders: string[];
    productCategories: string[];
    paymentMethods: string[];
    tags: string[];
  };
}

const FilterBar: React.FC<FilterBarProps> = ({
  filters,
  onFilterChange,
  availableOptions,
}) => {
  const [localFilters, setLocalFilters] = useState<SalesQueryParams>(filters);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    setLocalFilters(filters);
  }, [filters]);

  const handleChange = (key: keyof SalesQueryParams, value: any) => {
    const updated = { ...localFilters, [key]: value };
    setLocalFilters(updated);
  };

  const applyFilters = () => {
    onFilterChange(localFilters);
  };

  const clearFilters = () => {
    const cleared: SalesQueryParams = {
      search: '',
      region: [],
      gender: [],
      productCategory: [],
      tags: [],
      paymentMethod: [],
      ageMin: undefined,
      ageMax: undefined,
      startDate: undefined,
      endDate: undefined,
      sortBy: 'date',
      order: 'desc',
    };
    setLocalFilters(cleared);
    onFilterChange(cleared);
  };

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-lg p-4 mb-6">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-semibold text-white">Filters</h2>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="px-4 py-2 text-sm font-medium text-slate-300 bg-slate-700 rounded-md hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 focus:ring-offset-slate-800"
        >
          {isExpanded ? 'Hide Filters' : 'Show Filters'}
        </button>
      </div>

      {isExpanded && (
        <div className="mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
            {/* Customer Region */}
            <MultiSelect
              label="Customer Region"
              options={availableOptions.regions.map((r) => ({ value: r, label: r }))}
              value={localFilters.region || []}
              onChange={(value) => handleChange('region', value)}
              placeholder="Select regions"
            />

            {/* Gender */}
            <MultiSelect
              label="Gender"
              options={availableOptions.genders.map((g) => ({ value: g, label: g }))}
              value={localFilters.gender || []}
              onChange={(value) => handleChange('gender', value)}
              placeholder="Select genders"
            />

            {/* Product Category */}
            <MultiSelect
              label="Product Category"
              options={availableOptions.productCategories.map((pc) => ({ value: pc, label: pc }))}
              value={localFilters.productCategory || []}
              onChange={(value) => handleChange('productCategory', value)}
              placeholder="Select categories"
            />

            {/* Payment Method */}
            <MultiSelect
              label="Payment Method"
              options={availableOptions.paymentMethods.map((pm) => ({ value: pm, label: pm }))}
              value={localFilters.paymentMethod || []}
              onChange={(value) => handleChange('paymentMethod', value)}
              placeholder="Select methods"
            />

            {/* Tags */}
            <MultiSelect
              label="Tags"
              options={availableOptions.tags.map((t) => ({ value: t, label: t }))}
              value={localFilters.tags || []}
              onChange={(value) => handleChange('tags', value)}
              placeholder="Select tags"
            />

            {/* Age Range */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Age Range
              </label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={localFilters.ageMin || ''}
                  onChange={(e) => handleChange('ageMin', e.target.value ? parseInt(e.target.value) : undefined)}
                  className="w-1/2 bg-slate-700 border border-slate-600 text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-400"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={localFilters.ageMax || ''}
                  onChange={(e) => handleChange('ageMax', e.target.value ? parseInt(e.target.value) : undefined)}
                  className="w-1/2 bg-slate-700 border border-slate-600 text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-400"
                />
              </div>
            </div>

            {/* Date Range */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={localFilters.startDate || ''}
                onChange={(e) => handleChange('startDate', e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">
                End Date
              </label>
              <input
                type="date"
                value={localFilters.endDate || ''}
                onChange={(e) => handleChange('endDate', e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Sort Options */}
          <div className="flex items-end space-x-4 mb-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Sort by
              </label>
              <select
                value={localFilters.sortBy || 'date'}
                onChange={(e) => handleChange('sortBy', e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="date">Date</option>
                <option value="customerName">Customer Name</option>
                <option value="quantity">Quantity</option>
              </select>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-slate-300 mb-1">
                Order
              </label>
              <select
                value={localFilters.order || 'desc'}
                onChange={(e) => handleChange('order', e.target.value as 'asc' | 'desc')}
                className="w-full bg-slate-700 border border-slate-600 text-white rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3">
            <button
              onClick={applyFilters}
              className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-800"
            >
              Apply Filters
            </button>
            <button
              onClick={clearFilters}
              className="px-6 py-2 bg-slate-700 text-slate-300 rounded-md hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 focus:ring-offset-slate-800"
            >
              Clear All
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FilterBar;
