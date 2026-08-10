# Inventory App (MVP)

Tech:
- Next.js + TypeScript
- Prisma + SQLite
- Tailwind CSS

Quick start (on your machine):
1. Install dependencies:
   npm install

2. Generate Prisma client:
   npm run prisma:generate

3. Push schema to SQLite DB:
   npm run prisma:push

4. Seed data:
   npm run seed

5. Start dev server:
   npm run dev
   Open http://localhost:3000

API:
- GET /api/products
- POST /api/products
- GET /api/products/[id]
- PUT /api/products/[id]
- DELETE /api/products/[id]

Notes:
- For production, switch datasource in prisma/schema.prisma to Postgres and run migrations.
- Next steps I can add on request: authentication, CSV import/export, suppliers, multi-warehouse, barcode scanning, improved UI.
