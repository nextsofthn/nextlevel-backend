import express from 'express';
import multer from 'multer';
import { crearProducto, listarProductos } from '../controllers/productoController.js';
import { authenticate } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const upload = multer({ dest: 'tmp/' });
const router = express.Router();

router.get('/', authenticate, listarProductos);
router.post('/', authenticate, authorize(['ADMIN','CAJERA']), upload.single('imagen'), crearProducto);

export default router;
