import express, { Application } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import routes from './routes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { requestLogger } from './middleware/common';
import connectDB from './config/database';

// Load environment variables
dotenv.config();

// Create Express application
const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging
app.use(requestLogger);

// Database Connection Middleware
// This ensures DB is connected before any route handler is executed
app.use(async (_req, res, next) => {
  try {
    console.log('Middleware: Ensuring DB connection...');
    await connectDB();
    console.log('Middleware: DB connection ensured');
    next();
  } catch (error) {
    console.error('Database connection failed:', error);
    res.status(500).json({ 
      error: 'Database connection failed', 
      details: error instanceof Error ? error.message : 'Unknown error' 
    });
  }
});

// API routes
app.use('/api', routes);

// Root endpoint
app.get('/', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'Retail Sales Management System API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      sales: '/api/sales',
      filters: '/api/sales/filters',
      statistics: '/api/sales/statistics'
    }
  });
});

// 404 handler
app.use(notFoundHandler);

// Error handler (must be last)
app.use(errorHandler);

// Start server only if not running in Vercel/Serverless environment
// Vercel sets process.env.VERCEL to '1'
if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════╗
║  Retail Sales Management System API       ║
╠════════════════════════════════════════════╣
║  Server running on port ${PORT}              ║
║  Environment: ${process.env.NODE_ENV || 'development'}                 ║
║                                            ║
║  API Endpoints:                            ║
║  - GET  /                                  ║
║  - GET  /api/health                        ║
║  - GET  /api/sales                         ║
║  - GET  /api/sales/filters                 ║
║  - GET  /api/sales/statistics              ║
║  - GET  /api/sales/:customerId             ║
╚════════════════════════════════════════════╝
    `);
  });
}

export default app;
