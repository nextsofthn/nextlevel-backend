import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
const prisma = new PrismaClient();

async function main() {
  const empresa = await prisma.empresa.upsert({
    where: { id: 1 },
    update: {},
    create: { nombre: 'Next Pos HN - Demo', rtn: '08011999000000', direccion: 'Tocoa, Colón' },
  });

  const pwd = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@nextlevel.test' },
    update: {},
    create: { nombre: 'Admin', email: 'admin@nextlevel.test', password: pwd, role: 'ADMIN', empresaId: empresa.id },
  });

  const cajPwd = await bcrypt.hash('cajera123', 10);
  await prisma.user.upsert({
    where: { email: 'cajera@nextlevel.test' },
    update: {},
    create: { nombre: 'Cajera', email: 'cajera@nextlevel.test', password: cajPwd, role: 'CAJERA', empresaId: empresa.id },
  });

  const contPwd = await bcrypt.hash('conta123', 10);
  await prisma.user.upsert({
    where: { email: 'conta@nextlevel.test' },
    update: {},
    create: { nombre: 'Contabilidad', email: 'conta@nextlevel.test', password: contPwd, role: 'CONTABILIDAD', empresaId: empresa.id },
  });

  await prisma.producto.createMany({
    data: [
      { sku: 'ALITAS01', nombre: 'Alitas x10', precioVenta: 250, costo: 150, stock: 100, impuesto: 0.15 },
      { sku: 'PIZZA01', nombre: 'Pizza Familiar', precioVenta: 350, costo: 200, stock: 40, impuesto: 0.15 },
      { sku: 'MOJITO01', nombre: 'Mojito', precioVenta: 80, costo: 30, stock: 200, impuesto: 0.15 }
    ]
  });

  console.log('Seed completado');
}

main().catch(e => { console.error(e); process.exit(1); }).finally(async () => { await prisma.$disconnect(); });
