import prisma from '../config/db.js';
import { uploadFile } from '../utils/s3.js';

export const crearProducto = async (req, res) => {
  try {
    const file = req.file;
    let imagenUrl = null;
    if (file) imagenUrl = await uploadFile(file);

    const { sku, nombre, descripcion, precioVenta, costo, stock, stockMinimo, impuesto } = req.body;
    const p = await prisma.producto.create({
      data: {
        sku,
        nombre,
        descripcion,
        precioVenta: parseFloat(precioVenta),
        costo: costo ? parseFloat(costo) : undefined,
        stock: stock ? parseInt(stock) : 0,
        stockMinimo: stockMinimo ? parseInt(stockMinimo) : 0,
        impuesto: impuesto ? parseFloat(impuesto) : 0.15,
        imagenUrl,
      },
    });
    res.json(p);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const listarProductos = async (req, res) => {
  try {
    const productos = await prisma.producto.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(productos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
