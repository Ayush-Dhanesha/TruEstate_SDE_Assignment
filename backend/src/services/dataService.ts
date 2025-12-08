import { SalesRecord, RawCSVRow } from '../models/types';
import { SalesRecordModel } from '../models/SalesRecord';
import * as fs from 'fs';
import * as path from 'path';
import { parse } from 'csv-parse';

class DataService {
  private salesData: SalesRecord[] = [];
  private initialized: boolean = false;

  
  async initialize(): Promise<void> {
    if (this.initialized) return;

    try {
      console.log('Loading CSV data...');
      const startTime = Date.now();
      
      this.salesData = await this.loadFromCSVStream();
      this.initialized = true;
      
      const loadTime = ((Date.now() - startTime) / 1000).toFixed(2);
      console.log(`✓ Loaded ${this.salesData.length.toLocaleString()} sales records in ${loadTime}s`);
      console.log(`Memory usage: ${Math.round(process.memoryUsage().heapUsed / 1024 / 1024)}MB`);
    } catch (error) {
      console.error('Error loading CSV data:', error);
      throw error;
    }
  }

  getAllRecords(): SalesRecord[] {
    return this.salesData;
  }
  
  
  private loadFromCSVStream(): Promise<SalesRecord[]> {
    return new Promise((resolve, reject) => {
      const csvPath = path.join(__dirname, '..', 'truestate_assignment_dataset.csv');
      const salesRecords: SalesRecord[] = [];
      let recordCount = 0;

      // Create read stream
      const stream = fs.createReadStream(csvPath, { encoding: 'utf-8' });
      
      // Create CSV parser with streaming
      const parser = parse({
        columns: true,
        skip_empty_lines: true,
        trim: true,
        cast: false,
        relax_quotes: true,
        relax_column_count: true
      });

      parser.on('data', (row: RawCSVRow) => {
        try {
          const record = SalesRecordModel.fromRawCSV(row);
          salesRecords.push(record);
          recordCount++;

          // Log progress every 100k records
          if (recordCount % 100000 === 0) {
            console.log(`  Processed ${recordCount.toLocaleString()} records...`);
          }
        } catch (error) {
          console.error(`Error processing record ${recordCount}:`, error);
        }
      });

      parser.on('end', () => {
        resolve(salesRecords);
      });

      stream.on('error', (error) => {
        reject(error);
      });

      // File → Read Stream → CSV Parser → Process Each Row
     //Memory efficient: Only holds current row in memory
      stream.pipe(parser);
    });
  }
  isInitialized(): boolean {
    return this.initialized;
  }
}

// Export singleton instance
export const dataService = new DataService();
