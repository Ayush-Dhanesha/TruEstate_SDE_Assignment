import { SalesRecord, PaginationMetadata, PaginationOptions, SortOptions } from '../models/types';

// Query helper utilities for filtering and sorting

export function matchesSearch(
  record: SalesRecord, 
  searchQuery: string, 
  searchFields: Array<keyof SalesRecord>
): boolean {
  if (!searchQuery) return true;

  const lowerQuery = searchQuery.toLowerCase();
  
  return searchFields.some(field => {
    const fieldValue = record[field];
    if (fieldValue === null || fieldValue === undefined) return false;
    return String(fieldValue).toLowerCase().includes(lowerQuery);
  });
}


export function matchesMultiSelect(
  recordValue: string | number, 
  filterValues: string[]
): boolean {
  if (!filterValues || filterValues.length === 0) return true;
  if (recordValue === null || recordValue === undefined) return false;
  
  return filterValues.some(filterVal => 
    String(recordValue).toLowerCase() === String(filterVal).toLowerCase()
  );
}


export function matchesAgeRange(
  age: number, 
  minAge?: number, 
  maxAge?: number
): boolean {
  if (minAge === undefined && maxAge === undefined) return true;
  if (age === null || age === undefined) return false;
  
  if (minAge !== undefined && age < minAge) return false;
  if (maxAge !== undefined && age > maxAge) return false;

  return true;
}

export function matchesDateRange(
  recordDate: string, 
  startDate?: Date, 
  endDate?: Date
): boolean {
  if (!startDate && !endDate) return true;
  if (!recordDate) return false;

  const date = new Date(recordDate);
  if (isNaN(date.getTime())) return false;

  if (startDate && date < startDate) return false;
  if (endDate && date > endDate) return false;

  return true;
}


export function sortRecords(
  records: SalesRecord[], 
  options: SortOptions
): SalesRecord[] {
  const { sortBy, order = 'desc' } = options;
  
  if (!sortBy) return records;

  const sortedRecords = [...records];
  const multiplier = order === 'asc' ? 1 : -1;

  sortedRecords.sort((a, b) => {
    switch (sortBy) {
      case 'date': {
        const dateA = new Date(a.date).getTime();
        const dateB = new Date(b.date).getTime();
        // Handle invalid dates
        if (isNaN(dateA) || isNaN(dateB)) return 0;
        return (dateA - dateB) * multiplier;
      }

      case 'quantity': {
        return (a.quantity - b.quantity) * multiplier;
      }

      case 'customerName': {
        const nameA = a.customerName.toLowerCase();
        const nameB = b.customerName.toLowerCase();
        return nameA.localeCompare(nameB) * multiplier;
      }

      default:
        return 0;
    }
  });

  return sortedRecords;
}



export function paginate<T>(
  records: T[], 
  options: PaginationOptions
): T[] {
  const { page, pageSize } = options;
  
  // Validate inputs
  if (page < 1 || pageSize < 1 || records.length === 0) {
    return [];
  }
  
  const startIndex = (page - 1) * pageSize;
  
  // Return empty array if page is beyond available data
  if (startIndex >= records.length) {
    return [];
  }
  
  const endIndex = startIndex + pageSize;
  return records.slice(startIndex, endIndex);
}

export function calculatePaginationMetadata(
  totalItems: number, 
  options: PaginationOptions
): PaginationMetadata {
  const { page, pageSize } = options;
  
  // Handle empty dataset
  if (totalItems === 0) {
    return {
      totalItems: 0,
      totalPages: 0,
      currentPage: 1,
      pageSize,
      hasNextPage: false,
      hasPreviousPage: false
    };
  }
  
  const totalPages = Math.ceil(totalItems / pageSize);
  
  // Clamp current page to valid range
  const validPage = Math.max(1, Math.min(page, totalPages));
  
  return {
    totalItems,
    totalPages,
    currentPage: validPage,
    pageSize,
    hasNextPage: validPage < totalPages,
    hasPreviousPage: validPage > 1
  };
}
