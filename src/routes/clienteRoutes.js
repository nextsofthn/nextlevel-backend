import express from 'express';
import { crearCliente, listarClientes } from '../controllers/clienteController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();
router.get('/', authenticate, listarClientes);
router.post('/', authenticate, authorize(['ADMIN','CAJERA']), crearCliente);
export default router;
