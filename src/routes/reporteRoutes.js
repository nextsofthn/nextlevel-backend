import express from 'express';
import { topVendidos, slowVendidos } from '../controllers/reporteController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();
router.get('/top-vendidos', authenticate, authorize(['ADMIN','CONTABILIDAD']), topVendidos);
router.get('/slow-vendidos', authenticate, authorize(['ADMIN','CONTABILIDAD']), slowVendidos);
export default router;
