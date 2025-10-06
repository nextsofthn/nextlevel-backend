import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes.js';
import productoRoutes from './routes/productoRoutes.js';
import clienteRoutes from './routes/clienteRoutes.js';
import facturaRoutes from './routes/facturaRoutes.js';
import reporteRoutes from './routes/reporteRoutes.js';
import path from 'path';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// servir uploads local
app.use('/uploads', express.static(path.join(process.cwd(), 'src', 'uploads')));

app.use('/api/auth', authRoutes);
app.use('/api/productos', productoRoutes);
app.use('/api/clientes', clienteRoutes);
app.use('/api/facturas', facturaRoutes);
app.use('/api/reportes', reporteRoutes);

app.get('/', (req, res) => res.send('Next Pos HN API OK'));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
