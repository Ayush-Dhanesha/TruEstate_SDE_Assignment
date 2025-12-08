/**
 * Type definitions for Sales Record
 * Represents a complete sales transaction with customer, product, sales, and operational data
 */

export interface SalesRecord {
  // Customer Fields
  customerId: string;
  customerName: string;
  phoneNumber: string;
  gender: string;
  age: number;
  customerRegion: string;
  customerType: string;

  // Product Fields
  productId: string;
  productName: string;
  brand: string;
  productCategory: string;
  tags: string;

  // Sales Fields
  quantity: number;
  pricePerUnit: number;
  discountPercentage: number;
  totalAmount: number;
  finalAmount: number;

  // Operational Fields
  date: string;
  paymentMethod: string;
  orderStatus: string;
  deliveryType: string;
  storeId: string;
  storeLocation: string;
  salespersonId: string;
  employeeName: string;
}

/**
 * Filter criteria for querying sales records
 */
export interface SalesFilters {
  search?: string;
  customerRegion?: string[];
  gender?: string[];
  minAge?: number;
  maxAge?: number;
  productCategory?: string[];
  tags?: string[];
  paymentMethod?: string[];
  startDate?: Date;
  endDate?: Date;
}

/**
 * Sorting options
 */
export interface SortOptions {
  sortBy?: 'date' | 'quantity' | 'customerName';
  order?: 'asc' | 'desc';
}

/**
 * Pagination options
 */
export interface PaginationOptions {
  page: number;
  pageSize: number;
}

/**
 * Pagination metadata
 */
export interface PaginationMetadata {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

/**
 * Paginated response structure
 */
export interface PaginatedResponse<T> {
  data: T[];
  pagination: PaginationMetadata;
}

/**
 * Query parameters from request
 */
export interface SalesQueryParams {
  search?: string;
  region?: string | string[];
  gender?: string | string[];
  minAge?: string;
  maxAge?: string;
  category?: string | string[];
  tags?: string | string[];
  paymentMethod?: string | string[];
  startDate?: string;
  endDate?: string;
  sortBy?: string;
  order?: string;
  page?: string;
  pageSize?: string;
}

/**
 * Raw CSV row data structure from the CSV file
 */
export interface RawCSVRow {
  'Transaction ID': string;
  'Date': string;
  'Customer ID': string;
  'Customer Name': string;
  'Phone Number': string;
  'Gender': string;
  'Age': string;
  'Customer Region': string;
  'Customer Type': string;
  'Product ID': string;
  'Product Name': string;
  'Brand': string;
  'Product Category': string;
  'Tags': string;
  'Quantity': string;
  'Price per Unit': string;
  'Discount Percentage': string;
  'Total Amount': string;
  'Final Amount': string;
  'Payment Method': string;
  'Order Status': string;
  'Delivery Type': string;
  'Store ID': string;
  'Store Location': string;
  'Salesperson ID': string;
  'Employee Name': string;
}
