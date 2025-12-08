import { Request, Response, NextFunction } from 'express';
import { salesService } from '../services/salesService';
import { SalesFilters, SalesQueryParams } from '../models/types';
import {
  validatePagination,
  validateAgeRange,
  validateDateRange,
  parseMultiSelect,
  validateSort,
  sanitizeSearchQuery
} from '../utils/validation';


export class SalesController {
 
  async listSales(req: Request<{}, {}, {}, SalesQueryParams>, res: Response, next: NextFunction): Promise<void> {
    try {
      // Parse and validate query parameters
      const search = sanitizeSearchQuery(req.query.search);
      
      const { minAge, maxAge } = validateAgeRange(req.query.minAge, req.query.maxAge);
      const { startDate, endDate } = validateDateRange(req.query.startDate, req.query.endDate);
      const { sortBy, order } = validateSort(req.query.sortBy, req.query.order);
      const paginationOptions = validatePagination(req.query.page, req.query.pageSize);

      // Build filters object
      const filters: SalesFilters = {
        search: search || undefined,
        customerRegion: parseMultiSelect(req.query.region),
        gender: parseMultiSelect(req.query.gender),
        minAge,
        maxAge,
        productCategory: parseMultiSelect(req.query.category),
        tags: parseMultiSelect(req.query.tags),
        paymentMethod: parseMultiSelect(req.query.paymentMethod),
        startDate,
        endDate
      };

      // Query sales data
      const result = await salesService.querySales(
        filters,
        { sortBy, order },
        paginationOptions
      );

      // Send response
      res.status(200).json({
        success: true,
        ...result
      });
    } catch (error) {
      next(error);
    }
  }

  
  async getFilterOptions(_req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const options = await salesService.getFilterOptions();
      
      res.status(200).json({
        success: true,
        filters: {
          regions: options.regions,
          genders: options.genders,
          productCategories: options.categories,
          paymentMethods: options.paymentMethods,
          tags: options.tags,
          ageRange: {
            min: 18,
            max: 100
          }
        }
      });
    } catch (error) {
      next(error);
    }
  }

  
  async getStatistics(req: Request<{}, {}, {}, SalesQueryParams>, res: Response, next: NextFunction): Promise<void> {
    try {
      // Parse filters (same as listSales)
      const { minAge, maxAge } = validateAgeRange(req.query.minAge, req.query.maxAge);
      const { startDate, endDate } = validateDateRange(req.query.startDate, req.query.endDate);

      const filters: SalesFilters = {
        customerRegion: parseMultiSelect(req.query.region),
        gender: parseMultiSelect(req.query.gender),
        productCategory: parseMultiSelect(req.query.category),
        tags: parseMultiSelect(req.query.tags),
        paymentMethod: parseMultiSelect(req.query.paymentMethod),
        minAge,
        maxAge,
        startDate,
        endDate
      };

      const statistics = await salesService.getStatistics(filters);
      
      res.status(200).json({
        success: true,
        statistics
      });
    } catch (error) {
      next(error);
    }
  }

  
  async getSaleByCustomerId(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { customerId } = req.params;
      const record = await salesService.getRecordByCustomerId(customerId);

      if (!record) {
        res.status(404).json({
          success: false,
          error: 'Sales record not found'
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: record
      });
    } catch (error) {
      next(error);
    }
  }
}

// Export singleton instance
export const salesController = new SalesController();
