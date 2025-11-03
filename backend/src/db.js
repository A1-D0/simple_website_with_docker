// SQLite database setup with simple schema + product seed
// import Database from 'better-sqlite3';
//
// const db = new Database('data.sqlite');
import Database from 'better-sqlite3';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

// Ensure ./data exists in the working directory
const dataDir = join(process.cwd(), 'data');
if (!existsSync(dataDir)) mkdirSync(dataDir, { recursive: true });

const dbPath = join(dataDir, 'data.sqlite'); // Use a stable absolute path
const db = new Database(dbPath);  // this will create the file if it doesn't exist

// Create users + products tables if not exist
db.exec(`
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  createdAt TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE,
  name TEXT NOT NULL,
  description TEXT,
  priceCents INTEGER NOT NULL,
  imageUrl TEXT,
  sizes TEXT,  -- JSON string array
  colors TEXT, -- JSON string array
  createdAt TEXT NOT NULL
);
`);

// Seed a few demo products if table empty
const count = db.prepare('SELECT COUNT(*) as n FROM products').get().n;
if (count === 0) {
  const insert = db.prepare(`
    INSERT INTO products (id, slug, name, description, priceCents, imageUrl, sizes, colors, createdAt)
    VALUES (@id, @slug, @name, @description, @priceCents, @imageUrl, @sizes, @colors, @createdAt)
  `);
  const now = new Date().toISOString();
  [
    { id: 'tee-classic', slug: 'tee-classic', name: 'Classic Tee',
      description: 'Soft cotton tee.', priceCents: 2000,
      imageUrl: 'https://example.com/classic.jpg',
      sizes: JSON.stringify(['S','M','L','XL']),
      colors: JSON.stringify(['Black','White']), createdAt: now },
    { id: 'tee-vintage', slug: 'tee-vintage', name: 'Vintage Wash',
      description: 'Retro look.', priceCents: 2800,
      imageUrl: 'https://example.com/vintage.jpg',
      sizes: JSON.stringify(['S','M','L']),
      colors: JSON.stringify(['Faded Black','Gray']), createdAt: now }
  ].forEach(p => insert.run(p));
}

export default db;

