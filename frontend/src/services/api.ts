import axios from 'axios';
import type {
  SalesQueryParams,
  SalesListResponse,
  SalesStatsResponse,
  FilterOptionsResponse,
} from '../types/api';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Build query string from SalesQueryParams
 */
function buildQueryString(params: SalesQueryParams): string {
  const searchParams = new URLSearchParams();

  if (params.search) searchParams.append('search', params.search);
  if (params.sortBy) searchParams.append('sortBy', params.sortBy);
  if (params.order) searchParams.append('order', params.order);
  if (params.page) searchParams.append('page', params.page.toString());
  if (params.pageSize) searchParams.append('pageSize', params.pageSize.toString());
  
  // Multi-select arrays
  if (params.region?.length) {
    params.region.forEach(r => searchParams.append('region', r));
  }
  if (params.gender?.length) {
    params.gender.forEach(g => searchParams.append('gender', g));
  }
  if (params.productCategory?.length) {
    params.productCategory.forEach(pc => searchParams.append('category', pc));
  }
  if (params.tags?.length) {
    params.tags.forEach(t => searchParams.append('tags', t));
  }
  if (params.paymentMethod?.length) {
    params.paymentMethod.forEach(pm => searchParams.append('paymentMethod', pm));
  }

  // Age range
  if (params.ageMin !== undefined) searchParams.append('ageMin', params.ageMin.toString());
  if (params.ageMax !== undefined) searchParams.append('ageMax', params.ageMax.toString());

  // Date range
  if (params.startDate) searchParams.append('startDate', params.startDate);
  if (params.endDate) searchParams.append('endDate', params.endDate);

  return searchParams.toString();
}

/**
 * Fetch sales records with filters, sorting, and pagination
 */
export async function fetchSales(params: SalesQueryParams = {}): Promise<SalesListResponse> {
  const queryString = buildQueryString(params);
  const response = await apiClient.get<SalesListResponse>(`/sales?${queryString}`);
  return response.data;
}

/**
 * Fetch aggregated sales statistics
 */
export async function fetchSalesStats(params: SalesQueryParams = {}): Promise<SalesStatsResponse> {
  const queryString = buildQueryString(params);
  const response = await apiClient.get<SalesStatsResponse>(`/sales/statistics?${queryString}`);
  return response.data;
}

/**
 * Fetch available filter options (for dropdowns)
 */
export async function fetchFilterOptions(): Promise<FilterOptionsResponse> {
  const response = await apiClient.get<FilterOptionsResponse>('/sales/filters');
  return response.data;
}

/**
 * Fetch sales by customer ID
 */
export async function fetchSalesByCustomer(customerId: string): Promise<SalesListResponse> {
  const response = await apiClient.get<SalesListResponse>(`/sales/${customerId}`);
  return response.data;
}
