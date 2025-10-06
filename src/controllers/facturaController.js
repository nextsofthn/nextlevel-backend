import prisma from '../config/db.js';
import { generarCaiMock } from '../utils/caiMock.js';

export const crearFactura = async (req, res) => {
  try {
    const { clienteId, items, subtotal, impuestos, total, emitirCai } = req.body;
    let cai = null;
    let numeroAutorizado = null;
    if (emitirCai) {
      cai = generarCaiMock();
      numeroAutorizado = `0001-${Math.floor(Math.random() * 900000 + 100000)}`;
    }

    const f = await prisma.factura.create({
      data: {
        clienteId: clienteId || null,
        items: items,
        subtotal: parseFloat(subtotal),
        impuestos: parseFloat(impuestos),
        total: parseFloat(total),
        cai,
        numeroAutorizado,
        usuarioId: req.user ? req.user.id : null,
      },
    });

    for (const it of items) {
      await prisma.venta.create({
        data: {
          facturaId: f.id,
          productoId: it.productoId,
          cantidad: it.cantidad,
          precioUnit: parseFloat(it.precioUnit),
          totalLinea: parseFloat(it.cantidad * it.precioUnit),
        },
      });
      await prisma.producto.update({ where: { id: it.productoId }, data: { stock: { decrement: it.cantidad } } });
    }

    res.json(f);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const listarFacturas = async (req, res) => {
  try {
    const facturas = await prisma.factura.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(facturas);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
