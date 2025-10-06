import express from 'express';
import { crearFactura, listarFacturas } from '../controllers/facturaController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();
router.get('/', authenticate, listarFacturas);
router.post('/', authenticate, authorize(['ADMIN','CAJERA']), crearFactura);
export default router;
