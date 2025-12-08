import connectDB from '../config/database';
import { SalesModel } from '../models/SalesRecord';
import { dataService } from '../services/dataService';

const seedData = async () => {
  try {
    await connectDB();

    // Check if data already exists
    const count = await SalesModel.countDocuments();
    if (count > 0) {
      console.log(`Database already contains ${count} records. Skipping seed.`);
      process.exit(0);
    }

    console.log('Initializing data service to load CSV...');
    await dataService.initialize();
    const records = dataService.getAllRecords();

    console.log(`Found ${records.length} records to insert.`);

    // Insert in batches to avoid memory issues or timeouts
    const batchSize = 5000;
    for (let i = 0; i < records.length; i += batchSize) {
      const batch = records.slice(i, i + batchSize);
      await SalesModel.insertMany(batch);
      console.log(`Inserted records ${i} to ${i + batch.length}`);
    }

    console.log('Data seeding completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
