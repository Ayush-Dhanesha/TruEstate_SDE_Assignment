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
  
  // Legacy/Computed fields (kept for compatibility if needed, but should align with backend)
  transactionId?: string; // Mapped from _id usually
}

export interface SalesQueryParams {
  search?: string;
  region?: string[];
  gender?: string[];
  ageMin?: number;
  ageMax?: number;
  productCategory?: string[];
  tags?: string[];
  paymentMethod?: string[];
  startDate?: string;
  endDate?: string;
  sortBy?: 'date' | 'quantity' | 'customerName';
  order?: 'asc' | 'desc';
  page?: number;
  pageSize?: number;
}

export interface PaginationInfo {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface SalesListResponse {
  success: boolean;
  data: SalesRecord[];
  pagination: PaginationInfo;
}

export interface SalesStatsResponse {
  success: boolean;
  statistics: {
    totalRecords: number;
    totalRevenue: number;
    totalQuantity: number;
    totalDiscount: number;
    averageOrderValue: number;
    uniqueCustomers: number;
  };
}

export interface FilterOptionsResponse {
  success: boolean;
  filters: {
    regions: string[];
    genders: string[];
    productCategories: string[];
    paymentMethods: string[];
    tags: string[];
    ageRange: {
      min: number;
      max: number;
    };
  };
}
