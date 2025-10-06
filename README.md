# Next Pos HN - Backend

Este backend contiene API para facturación, inventario, cotizaciones y usuarios con roles (ADMIN, CAJERA, CONTABILIDAD).
Tecnologías: Node.js, Express, Prisma, PostgreSQL.

## Pasos rápidos (local)

1. Copia `.env.example` a `.env` y configura `DATABASE_URL` y `JWT_SECRET`.
2. Instala dependencias:
   npm install
3. Genera cliente Prisma y migra:
   npx prisma generate
   npx prisma migrate dev --name init
4. Corre seed:
   node prisma/seed.js
5. Levanta servidor:
   npm run dev

Usuarios de prueba:
- admin@nextlevel.test / admin123 (ADMIN)
- cajera@nextlevel.test / cajera123 (CAJERA)
- conta@nextlevel.test / conta123 (CONTABILIDAD)

Notas:
- Si no configuras S3, las imágenes se guardarán en src/uploads y se servirán en /uploads/<nombre>.
- CAI en este scaffold es mock; integra proveedor real en src/controllers/facturaController.js
