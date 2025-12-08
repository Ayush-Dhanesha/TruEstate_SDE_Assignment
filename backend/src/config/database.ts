import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// Cache the connection promise to prevent concurrent connection attempts
let cachedPromise: Promise<typeof mongoose> | null = null;

const connectDB = async (): Promise<void> => {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/truestate_sales';

  console.log('Connecting to MongoDB...');
  console.log('URI defined:', !!process.env.MONGODB_URI);
  console.log('Using URI:', mongoURI.includes('localhost') ? 'localhost' : 'Atlas (Masked)');

  if (!mongoURI) {
    throw new Error('MONGODB_URI is not defined');
  }

  // If already connected, return
  if (mongoose.connection.readyState === 1) {
    return;
  }

  // If connecting, wait for the existing promise
  if (mongoose.connection.readyState === 2 && cachedPromise) {
    await cachedPromise;
    return;
  }

  // If disconnected or other state, start a new connection
  cachedPromise = mongoose.connect(mongoURI, {
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    bufferCommands: false, // Disable buffering to fail fast if not connected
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
