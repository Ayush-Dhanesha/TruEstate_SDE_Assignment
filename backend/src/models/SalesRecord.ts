import mongoose, { Schema, Document } from 'mongoose';
import { SalesRecord, RawCSVRow } from './types';

export interface ISalesRecord extends SalesRecord, Document {}

const SalesRecordSchema: Schema = new Schema({
  customerId: { type: String, required: true, index: true },
  customerName: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  gender: { type: String, required: true },
  age: { type: Number, required: true },
  customerRegion: { type: String, required: true, index: true },
  customerType: { type: String, required: true },

  productId: { type: String, required: true },
  productName: { type: String, required: true },
  brand: { type: String, required: true },
  productCategory: { type: String, required: true, index: true },
  tags: { type: String, required: true, index: true },

  quantity: { type: Number, required: true },
  pricePerUnit: { type: Number, required: true },
  discountPercentage: { type: Number, required: true },
  totalAmount: { type: Number, required: true },
  finalAmount: { type: Number, required: true },

  date: { type: String, required: true, index: true },
  paymentMethod: { type: String, required: true, index: true },
  orderStatus: { type: String, required: true },
  deliveryType: { type: String, required: true },
  storeId: { type: String, required: true },
  storeLocation: { type: String, required: true },
  salespersonId: { type: String, required: true },
  employeeName: { type: String, required: true }
}, {
  timestamps: true,
  bufferCommands: false, // Disable buffering for this model
  autoCreate: false // Disable automatic creation of collection/indexes to prevent timeouts
});

// Add compound index for common filter combinations
SalesRecordSchema.index({ date: -1, customerRegion: 1 });
SalesRecordSchema.index({ date: -1, productCategory: 1 });
SalesRecordSchema.index({ gender: 1 });

// Add text index for search
SalesRecordSchema.index({
  customerName: 'text',
  productName: 'text',
  employeeName: 'text',
  customerId: 'text',
  phoneNumber: 'text'
});

export const SalesModel = mongoose.model<ISalesRecord>('SalesRecord', SalesRecordSchema);

export class SalesRecordModel {
  //every row field from CSV as per RawCSVRow interface
  static fromRawCSV(data: RawCSVRow): SalesRecord {
    return {
      // Customer Fields
      customerId: data['Customer ID'],
      customerName: data['Customer Name'],
      phoneNumber: data['Phone Number'],
      gender: data['Gender'],
      age: this.parseNumber(data['Age'], 0),
      customerRegion: data['Customer Region'],
      customerType: data['Customer Type'],

      // Product Fields
      productId: data['Product ID'],
      productName: data['Product Name'],
      brand: data['Brand'],
      productCategory: data['Product Category'],
      tags: data['Tags'],

      // Sales Fields
      quantity: this.parseNumber(data['Quantity'], 0),
      pricePerUnit: this.parseNumber(data['Price per Unit'], 0),
      discountPercentage: this.parseNumber(data['Discount Percentage'], 0),
      totalAmount: this.parseNumber(data['Total Amount'], 0),
      finalAmount: this.parseNumber(data['Final Amount'], 0),

      // Operational Fields
      date: data['Date'],
      paymentMethod: data['Payment Method'],
      orderStatus: data['Order Status'],
      deliveryType: data['Delivery Type'],
      storeId: data['Store ID'],
      storeLocation: data['Store Location'],
      salespersonId: data['Salesperson ID'],
      employeeName: data['Employee Name']
    };
  }

  /**
   * Safely parses a number value
   */
  private static parseNumber(value: string | number | undefined, defaultValue: number): number {
    if (typeof value === 'number') return value;
    const parsed = Number(value);
    return isNaN(parsed) ? defaultValue : parsed;
  }

  /**
   * Validates a sales record (basic validation)
   */
  static validate(record: SalesRecord): boolean {
    return !!(
      record.customerId &&
      record.customerName &&
      record.productId &&
      record.date
    );
  }
}
