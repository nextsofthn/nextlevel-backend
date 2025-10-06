import prisma from '../config/db.js';

export const crearCliente = async (req, res) => {
  try {
    const { nombre, rtn, direccion, telefono, email } = req.body;
    const c = await prisma.cliente.create({ data: { nombre, rtn, direccion, telefono, email } });
    res.json(c);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const listarClientes = async (req, res) => {
  try {
    const clientes = await prisma.cliente.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(clientes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
