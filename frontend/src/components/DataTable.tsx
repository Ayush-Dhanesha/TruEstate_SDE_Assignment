import React from 'react';
import type { SalesRecord } from '../types/api';

interface DataTableProps {
  data: SalesRecord[];
  loading?: boolean;
}

const DataTable: React.FC<DataTableProps> = ({ data, loading = false }) => {
  if (loading) {
    return (
      <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-lg overflow-hidden">
        <div className="p-8 text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>
          <p className="mt-2 text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-lg overflow-hidden">
        <div className="p-8 text-center text-slate-400">
          No sales records found
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-700">
          <thead className="bg-slate-900/50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Transaction ID
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Date
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Customer ID
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Customer Name
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Phone Number
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Gender
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Age
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Product Category
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Quantity
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Total Amount
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Customer Region
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Product ID
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-slate-400 uppercase tracking-wider">
                Employee Name
              </th>
            </tr>
          </thead>
          <tbody className="bg-slate-800 divide-y divide-slate-700">
            {data.map((record) => (
              <tr key={record.customerId + record.date + record.productId} className="hover:bg-slate-700/50 transition-colors">
                <td className="px-4 py-3 whitespace-nowrap text-sm text-white font-medium">
                  {record.transactionId || 'N/A'}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-400">
                  {new Date(record.date).toLocaleDateString()}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-400">
                  {record.customerId}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-white">
                  {record.customerName}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-400">
                  {record.phoneNumber}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-400">
                  {record.gender}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-400">
                  {record.age}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-400">
                  {record.productCategory}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-400">
                  {record.quantity}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-emerald-400">
                  ₹{record.totalAmount.toLocaleString()}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-400">
                  {record.customerRegion}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-400">
                  {record.productId}
                </td>
                <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-400">
                  {record.employeeName}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
