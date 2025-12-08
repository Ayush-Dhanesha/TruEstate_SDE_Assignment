import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

// Disable buffering globally to prevent hangs when connection is lost
mongoose.set('bufferCommands', false);

// Cache the connection promise to prevent concurrent connection attempts
let cachedPromise: Promise<typeof mongoose> | null = null;

const connectDB = async (): Promise<void> => {
  const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/truestate_sales';

  if (!mongoURI) {
    throw new Error('MONGODB_URI is not defined');
  }

  console.log(`MongoDB Connection State: ${mongoose.connection.readyState}`);

  if (mongoose.connection.readyState === 1) {
    console.log('Already connected');
    return;
  }

  if (cachedPromise) {
    console.log('Waiting for existing connection promise...');
    try {
      await cachedPromise;
      if ((mongoose.connection.readyState as number) === 1) {
        return;
      }
    } catch (e) {
      console.error('Cached promise failed, retrying...');
      cachedPromise = null;
    }
  }

  console.log('Initiating new MongoDB connection...');
  
  cachedPromise = mongoose.connect(mongoURI, {
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
    family: 4,
    bufferCommands: false,
  });

  try {
    await cachedPromise;
    console.log('MongoDB Connected Successfully');
  } catch (error) {
    cachedPromise = null;
    console.error('Error connecting to MongoDB:', error);
    throw error;
  }
};

export default connectDB;
