import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// Cache the connection promise to prevent concurrent connection attempts
let cachedPromise: Promise<typeof mongoose> | null = null;

const connectDB = async (): Promise<void> => {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/truestate_sales';

  if (!mongoURI) {
    throw new Error('MONGODB_URI is not defined');
  }

  // If already connected, return
  if (mongoose.connection.readyState >= 1) {
    return;
  }

  // If a connection is already being established, wait for it
  if (cachedPromise) {
    await cachedPromise;
    return;
  }

  // Start a new connection
  cachedPromise = mongoose.connect(mongoURI, {
    serverSelectionTimeoutMS: 5000, // Fail faster if network is down
    socketTimeoutMS: 45000,
  });

  try {
    await cachedPromise;
    console.log('MongoDB Connected Successfully');
  } catch (error) {
    cachedPromise = null; // Reset promise on failure
    console.error('Error connecting to MongoDB:', error);
    throw error;
  }
};

export default connectDB;
