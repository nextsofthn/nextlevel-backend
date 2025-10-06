import prisma from '../config/db.js';

export const topVendidos = async (req, res) => {
  try {
    const { desde, hasta, limit = 10 } = req.query;

    const resultado = await prisma.$queryRaw`
      SELECT p.id as producto_id, p.nombre, p.sku, SUM(v.cantidad) as cantidad_vendida, SUM(v."totalLinea") as monto_total
      FROM "Venta" v
      JOIN "Producto" p ON p.id = v."productoId"
      GROUP BY p.id, p.nombre, p.sku
      ORDER BY cantidad_vendida DESC
      LIMIT ${parseInt(limit)};
    `;

    res.json(resultado);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const slowVendidos = async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const resultado = await prisma.$queryRaw`
      SELECT p.id as producto_id, p.nombre, p.sku, COALESCE(SUM(v.cantidad),0) as cantidad_vendida
      FROM "Producto" p
      LEFT JOIN "Venta" v ON p.id = v."productoId"
      GROUP BY p.id, p.nombre, p.sku
      ORDER BY cantidad_vendida ASC
      LIMIT ${parseInt(limit)};
    `;
    res.json(resultado);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
