import { Router } from 'express';
import salesRoutes from './sales';

const router = Router();

// Mount route modules
router.use('/sales', salesRoutes);

// Health check endpoint
router.get('/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'API is running',
    timestamp: new Date().toISOString()
  });
});

export default router;
