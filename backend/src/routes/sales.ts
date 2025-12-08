import { Router } from 'express';
import { salesController } from '../controllers/salesController';

const router = Router();

router.get('/', (req, res, next) => salesController.listSales(req, res, next));


router.get('/filters', (req, res, next) => salesController.getFilterOptions(req, res, next));


router.get('/statistics', (req, res, next) => salesController.getStatistics(req, res, next));


router.get('/:customerId', (req, res, next) => salesController.getSaleByCustomerId(req, res, next));

export default router;
