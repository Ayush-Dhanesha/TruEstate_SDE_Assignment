import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// Disable buffering globally to prevent hangs when connection is lost
mongoose.set('bufferCommands', false);

// Cache the connection promise to prevent concurrent connection attempts
let cachedPromise: Promise<typeof mongoose> | null = null;

const connectDB = async (): Promise<void> => {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/truestate_sales';

  // Log connection attempt (be careful not to log full URI with password)
  console.log('Connecting to MongoDB...');
  console.log('Connection State:', mongoose.connection.readyState);

  if (!mongoURI) {
    throw new Error('MONGODB_URI is not defined');
  }

  // If already connected, return
  if (mongoose.connection.readyState === 1) {
    console.log('Using existing connection');
    return;
  }

  // If connecting, wait for the existing promise
  if (mongoose.connection.readyState === 2 && cachedPromise) {
    console.log('Waiting for existing connection request...');
    await cachedPromise;
    return;
  }

  // If disconnected or other state, start a new connection
  console.log('Starting new connection...');
  cachedPromise = mongoose.connect(mongoURI, {
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    bufferCommands: false, // Disable buffering to fail fast if not connected
  })
  .then((mongoose) => {
    console.log('MongoDB Connected Successfully');
    return mongoose;
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error);
    cachedPromise = null;
    throw error;
  });

  await cachedPromise;
};

export default connectDB;
