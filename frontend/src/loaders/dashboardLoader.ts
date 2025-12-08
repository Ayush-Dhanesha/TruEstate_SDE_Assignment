import type { LoaderFunctionArgs } from 'react-router-dom';
import { fetchSales, fetchSalesStats, fetchFilterOptions } from '../services/api';
import type { SalesQueryParams } from '../types/api';

export async function dashboardLoader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const searchParams = url.searchParams;

  const params: SalesQueryParams = {
    page: Number(searchParams.get('page')) || 1,
    pageSize: Number(searchParams.get('pageSize')) || 10,
    sortBy: (searchParams.get('sortBy') as any) || 'date',
    order: (searchParams.get('order') as any) || 'desc',
    search: searchParams.get('search') || undefined,
    startDate: searchParams.get('startDate') || undefined,
    endDate: searchParams.get('endDate') || undefined,
    ageMin: searchParams.get('ageMin') ? Number(searchParams.get('ageMin')) : undefined,
    ageMax: searchParams.get('ageMax') ? Number(searchParams.get('ageMax')) : undefined,
    region: searchParams.getAll('region'),
    gender: searchParams.getAll('gender'),
    productCategory: searchParams.getAll('category'), // Note: API uses 'category' in query string but 'productCategory' in type
    tags: searchParams.getAll('tags'),
    paymentMethod: searchParams.getAll('paymentMethod'),
  };

  // Clean up empty arrays
  if (params.region?.length === 0) delete params.region;
  if (params.gender?.length === 0) delete params.gender;
  if (params.productCategory?.length === 0) delete params.productCategory;
  if (params.tags?.length === 0) delete params.tags;
  if (params.paymentMethod?.length === 0) delete params.paymentMethod;

  const [salesResponse, statsResponse, filtersResponse] = await Promise.all([
    fetchSales(params),
    fetchSalesStats(params),
    fetchFilterOptions()
  ]);

  return {
    salesData: salesResponse.success ? salesResponse.data : [],
    pagination: salesResponse.success ? salesResponse.pagination : null,
    stats: statsResponse.success ? statsResponse.statistics : null,
    filterOptions: filtersResponse.success ? filtersResponse.filters : null,
    currentParams: params
  };
}
