import React from 'react';
import { useLoaderData, useSearchParams } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import StatsCard from '../components/StatsCard';
import DataTable from '../components/DataTable';
import Pagination from '../components/Pagination';

const GenericPage: React.FC<{ title: string }> = ({ title }) => {
  const { salesData, pagination, stats } = useLoaderData() as any;
  const [searchParams, setSearchParams] = useSearchParams();

  const handlePageChange = (page: number) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('page', page.toString());
    setSearchParams(newParams);
  };

  return (
    <div className="flex h-screen bg-slate-900">
      <Sidebar />
      <div className="flex-1 overflow-y-auto">
        <div className="bg-slate-800 border-b border-slate-700 shadow-sm sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <h1 className="text-2xl font-bold text-white">{title}</h1>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-6">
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

          <DataTable data={salesData} loading={false} />
          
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

export default GenericPage;
