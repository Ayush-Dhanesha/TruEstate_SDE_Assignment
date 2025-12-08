import React, { useState, useEffect } from 'react';
import { useLoaderData, useSearchParams, useNavigation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import FilterBar from '../components/FilterBar';
import StatsCard from '../components/StatsCard';
import DataTable from '../components/DataTable';
import Pagination from '../components/Pagination';
import type { SalesQueryParams } from '../types/api';

const Dashboard: React.FC = () => {
  const { salesData, pagination, stats, filterOptions, currentParams } = useLoaderData() as any;
  const [, setSearchParams] = useSearchParams();
  const navigation = useNavigation();
  const [searchInput, setSearchInput] = useState(currentParams.search || '');

  // Sync search input with URL params when they change externally (e.g. back button)
  useEffect(() => {
    setSearchInput(currentParams.search || '');
  }, [currentParams.search]);

  const loading = navigation.state === 'loading';

  const availableOptions = filterOptions || {
    regions: [],
    genders: [],
    productCategories: [],
    paymentMethods: [],
    tags: [],
  };

  const updateSearchParams = (newFilters: SalesQueryParams) => {
    const params = new URLSearchParams();

    // Helper to append params
    const append = (key: string, value: any) => {
      if (value === undefined || value === null || value === '') return;
      if (Array.isArray(value)) {
        value.forEach(v => params.append(key, v));
      } else {
        params.append(key, String(value));
      }
    };

    append('page', newFilters.page);
    append('pageSize', newFilters.pageSize);
    append('sortBy', newFilters.sortBy);
    append('order', newFilters.order);
    append('search', newFilters.search);
    append('startDate', newFilters.startDate);
    append('endDate', newFilters.endDate);
    append('ageMin', newFilters.ageMin);
    append('ageMax', newFilters.ageMax);
    
    // Arrays
    if (newFilters.region) newFilters.region.forEach(v => params.append('region', v));
    if (newFilters.gender) newFilters.gender.forEach(v => params.append('gender', v));
    if (newFilters.productCategory) newFilters.productCategory.forEach(v => params.append('category', v));
    if (newFilters.tags) newFilters.tags.forEach(v => params.append('tags', v));
    if (newFilters.paymentMethod) newFilters.paymentMethod.forEach(v => params.append('paymentMethod', v));

    setSearchParams(params);
  };

  const handleFilterChange = (newFilters: SalesQueryParams) => {
    // Reset to page 1 on filter change
    updateSearchParams({ ...currentParams, ...newFilters, page: 1 });
  };

  const handlePageChange = (page: number) => {
    updateSearchParams({ ...currentParams, page });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSearchParams({ ...currentParams, search: searchInput, page: 1 });
  };

  const handleClearSearch = () => {
    setSearchInput('');
    updateSearchParams({ ...currentParams, search: '', page: 1 });
  };

  return (
    <div className="flex h-screen bg-slate-900">
      <Sidebar />
      
      <div className="flex-1 overflow-y-auto">
        {/* Top Bar */}
        <div className="bg-slate-800 border-b border-slate-700 shadow-sm sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-white">Sales Management System</h1>
              <form onSubmit={handleSearchSubmit} className="flex-1 max-w-md ml-8">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search by Customer Name, Phone, Employee, Customer ID, or Product"
                    value={searchInput}
                    onChange={handleSearchChange}
                    className="w-full bg-slate-700 border border-slate-600 text-white placeholder-slate-400 rounded-lg px-4 py-2 pr-20 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 flex space-x-1">
                    {searchInput && (
                      <button
                        type="button"
                        onClick={handleClearSearch}
                        className="px-2 py-1 text-xs text-slate-400 hover:text-white"
                      >
                        Clear
                      </button>
                    )}
                    <button
                      type="submit"
                      className="px-3 py-1 bg-indigo-600 text-white text-xs rounded hover:bg-indigo-700"
                    >
                      Search
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-6 py-6">
          {/* Filter Bar */}
          <FilterBar
            filters={currentParams}
            onFilterChange={handleFilterChange}
            availableOptions={availableOptions}
          />

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <StatsCard
              title="Total Units Sold"
              value={stats?.totalQuantity?.toLocaleString() || '0'}
            />
            <StatsCard
              title="Total Amount"
              value={`₹${stats?.totalRevenue?.toLocaleString() || '0'}`}
              subtitle={`${stats?.totalRecords?.toLocaleString() || '0'} Sales Records`}
            />
            <StatsCard
              title="Total Discount"
              value={`₹${stats?.totalDiscount?.toLocaleString() || '0'}`}
              subtitle={`${stats?.totalRecords?.toLocaleString() || '0'} Sales Records`}
            />
          </div>

          {/* Data Table */}
          <DataTable data={salesData} loading={loading} />

          {/* Pagination */}
          {pagination && salesData.length > 0 && (
            <Pagination
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
              onPageChange={handlePageChange}
              hasNextPage={pagination.hasNextPage}
              hasPreviousPage={pagination.hasPreviousPage}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
