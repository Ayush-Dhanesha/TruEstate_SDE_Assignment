import { 
  SalesRecord, 
  SalesFilters, 
  SortOptions, 
  PaginationOptions,
  PaginatedResponse 
} from '../models/types';
import { SalesModel } from '../models/SalesRecord';

export class SalesService {
  private filterOptionsCache: {
    data: any;
    timestamp: number;
  } | null = null;
  private readonly CACHE_TTL = 1000 * 60 * 60; // 1 hour

  /**
   * Queries sales records with filters, search, sorting, and pagination
   */
  async querySales(
    filters: SalesFilters,
    sortOptions: SortOptions,
    paginationOptions: PaginationOptions
  ): Promise<PaginatedResponse<SalesRecord>> {
    
    const query = this.buildQuery(filters);
    
    // Sorting
    const sort: any = {};
    if (sortOptions.sortBy) {
      sort[sortOptions.sortBy] = sortOptions.order === 'desc' ? -1 : 1;
    }

    // Pagination
    const page = paginationOptions.page || 1;
    const limit = paginationOptions.pageSize || 10;
    const skip = (page - 1) * limit;

    const [data, totalItems] = await Promise.all([
      SalesModel.find(query).sort(sort).skip(skip).limit(limit).lean(),
      SalesModel.countDocuments(query)
    ]);

    const totalPages = Math.ceil(totalItems / limit);

    return {
      data: data as unknown as SalesRecord[],
      pagination: {
        totalItems,
        totalPages,
        currentPage: page,
        pageSize: limit,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1
      }
    };
  }

  /**
   * Gets available filter options (for frontend dropdowns)
   */
  async getFilterOptions(): Promise<{
    regions: string[];
    genders: string[];
    categories: string[];
    tags: string[];
    paymentMethods: string[];
  }> {
    // Return cached options if valid
    if (this.filterOptionsCache && (Date.now() - this.filterOptionsCache.timestamp < this.CACHE_TTL)) {
      return this.filterOptionsCache.data;
    }

    const [regions, genders, categories, tags, paymentMethods] = await Promise.all([
      SalesModel.distinct('customerRegion'),
      SalesModel.distinct('gender'),
      SalesModel.distinct('productCategory'),
      SalesModel.distinct('tags'),
      SalesModel.distinct('paymentMethod')
    ]);

    const options = {
      regions: regions.filter(Boolean).sort(),
      genders: genders.filter(Boolean).sort(),
      categories: categories.filter(Boolean).sort(),
      tags: tags.filter(Boolean).sort(),
      paymentMethods: paymentMethods.filter(Boolean).sort()
    };

    // Update cache
    this.filterOptionsCache = {
      data: options,
      timestamp: Date.now()
    };

    return options;
  }

  /**
   * Gets a single sales record by customer ID
   */
  async getRecordByCustomerId(customerId: string): Promise<SalesRecord | null> {
    const record = await SalesModel.findOne({ customerId }).lean();
    return record as unknown as SalesRecord;
  }

  /**
   * Gets statistics about the dataset with optional filters
   */
  async getStatistics(filters: SalesFilters = {}): Promise<{
    totalRecords: number;
    totalRevenue: number;
    totalQuantity: number;
    totalDiscount: number;
    averageOrderValue: number;
    uniqueCustomers: number;
  }> {
    const query = this.buildQuery(filters);
    
    const stats = await SalesModel.aggregate([
      { $match: query },
      {
        $facet: {
          totals: [
            {
              $group: {
                _id: null,
                totalRecords: { $sum: 1 },
                totalRevenue: { $sum: '$finalAmount' },
                totalQuantity: { $sum: '$quantity' },
                totalDiscount: { $sum: { $subtract: ['$totalAmount', '$finalAmount'] } }
              }
            }
          ],
          // Only calculate unique customers if dataset is filtered or small enough
          // Calculating unique customers on 1M records is heavy
          uniqueCustomers: [
             { $group: { _id: '$customerId' } },
             { $count: 'count' }
          ]
        }
      }
    ]);

    const totals = stats[0].totals[0] || {
      totalRecords: 0,
      totalRevenue: 0,
      totalQuantity: 0,
      totalDiscount: 0
    };
    
    const uniqueCustomersCount = stats[0].uniqueCustomers[0]?.count || 0;

    const averageOrderValue = totals.totalRecords > 0 
      ? totals.totalRevenue / totals.totalRecords 
      : 0;

    return {
      totalRecords: totals.totalRecords,
      totalRevenue: Math.round(totals.totalRevenue * 100) / 100,
      totalQuantity: totals.totalQuantity,
      totalDiscount: Math.round(totals.totalDiscount * 100) / 100,
      averageOrderValue: Math.round(averageOrderValue * 100) / 100,
      uniqueCustomers: uniqueCustomersCount
    };
  }

  private buildQuery(filters: SalesFilters): any {
    const query: any = {};

    if (filters.search) {
      const searchRegex = new RegExp(filters.search, 'i');
      query.$or = [
        { customerName: searchRegex },
        { phoneNumber: searchRegex },
        { employeeName: searchRegex },
        { customerId: searchRegex },
        { productName: searchRegex }
      ];
    }

    if (filters.customerRegion && filters.customerRegion.length > 0) {
      query.customerRegion = { $in: filters.customerRegion };
    }

    if (filters.gender && filters.gender.length > 0) {
      query.gender = { $in: filters.gender };
    }

    if (filters.productCategory && filters.productCategory.length > 0) {
      query.productCategory = { $in: filters.productCategory };
    }

    if (filters.tags && filters.tags.length > 0) {
      query.tags = { $in: filters.tags };
    }

    if (filters.paymentMethod && filters.paymentMethod.length > 0) {
      query.paymentMethod = { $in: filters.paymentMethod };
    }

    if (filters.minAge !== undefined || filters.maxAge !== undefined) {
      query.age = {};
      if (filters.minAge !== undefined) query.age.$gte = filters.minAge;
      if (filters.maxAge !== undefined) query.age.$lte = filters.maxAge;
      if (Object.keys(query.age).length === 0) delete query.age;
    }

    if (filters.startDate || filters.endDate) {
      query.date = {};
      if (filters.startDate) query.date.$gte = filters.startDate;
      if (filters.endDate) query.date.$lte = filters.endDate;
      if (Object.keys(query.date).length === 0) delete query.date;
    }

    return query;
  }
}

export const salesService = new SalesService();
