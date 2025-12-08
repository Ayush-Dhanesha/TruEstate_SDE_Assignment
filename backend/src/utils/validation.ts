import { PaginationOptions, SortOptions } from '../models/types';


export function validatePagination(page?: string, pageSize?: string): PaginationOptions {
  const parsedPage = parseInt(page || '1', 10);
  const parsedPageSize = parseInt(pageSize || '10', 10);

  const validPage = !isNaN(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const validPageSize = !isNaN(parsedPageSize) && parsedPageSize > 0 && parsedPageSize <= 100 
    ? parsedPageSize 
    : 10;

  return {
    page: validPage,
    pageSize: validPageSize
  };
}


export function validateAgeRange(
  minAge?: string, 
  maxAge?: string
): { minAge: number | undefined; maxAge: number | undefined } {
  const parsedMin = minAge ? parseInt(minAge, 10) : undefined;
  const parsedMax = maxAge ? parseInt(maxAge, 10) : undefined;

  const validMin = parsedMin !== undefined && !isNaN(parsedMin) && parsedMin >= 0 ? parsedMin : undefined;
  const validMax = parsedMax !== undefined && !isNaN(parsedMax) && parsedMax >= 0 ? parsedMax : undefined;

  // Ensure min is not greater than max
  if (validMin !== undefined && validMax !== undefined && validMin > validMax) {
    return { minAge: undefined, maxAge: undefined };
  }

  return { minAge: validMin, maxAge: validMax };
}


export function validateDateRange(
  startDate?: string, 
  endDate?: string
): { startDate: Date | undefined; endDate: Date | undefined } {
  let validStart: Date | undefined = undefined;
  let validEnd: Date | undefined = undefined;

  if (startDate) {
    const start = new Date(startDate);
    if (!isNaN(start.getTime())) {
      validStart = start;
    }
  }

  if (endDate) {
    const end = new Date(endDate);
    if (!isNaN(end.getTime())) {
      validEnd = end;
    }
  }

  // Ensure start is not after end
  if (validStart && validEnd && validStart > validEnd) {
    return { startDate: undefined, endDate: undefined };
  }

  return { startDate: validStart, endDate: validEnd };
}


export function parseMultiSelect(value?: string | string[]): string[] {
  if (!value) return [];
  
  if (Array.isArray(value)) {
    return value.filter(v => v && v.trim()).map(v => v.trim());
  }
  
  if (typeof value === 'string') {
    return value.split(',').map(v => v.trim()).filter(v => v);
  }
  
  return [];
}

export function validateSort(sortBy?: string, order?: string): SortOptions {
  const validSortFields: Array<'date' | 'quantity' | 'customerName'> = ['date', 'quantity', 'customerName'];
  const validOrders: Array<'asc' | 'desc'> = ['asc', 'desc'];

  const validSortBy = sortBy && validSortFields.includes(sortBy as any) 
    ? (sortBy as 'date' | 'quantity' | 'customerName')
    : undefined;
  const validOrder = order && validOrders.includes(order as any) 
    ? (order as 'asc' | 'desc')
    : 'desc';

  return { sortBy: validSortBy, order: validOrder };
}

export function sanitizeSearchQuery(query?: string): string {
  if (!query || typeof query !== 'string') return '';
  return query.trim();
}
