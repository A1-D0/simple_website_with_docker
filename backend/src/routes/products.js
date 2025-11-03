// Product listing + detail
import { Router } from 'express';
import db from '../db.js';

const r = Router();

// Paginated product list
r.get('/', (req, res) => {
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 12);
  const offset = (page - 1) * limit;

  const items = db.prepare(`SELECT * FROM products LIMIT ? OFFSET ?`)
    .all(limit, offset)
    .map(p => ({ ...p, sizes: JSON.parse(p.sizes||'[]'), colors: JSON.parse(p.colors||'[]') }));

  const total = db.prepare('SELECT COUNT(*) as n FROM products').get().n;
  res.json({ items, page, total });
});

// Single product by id or slug
r.get('/:idOrSlug', (req, res) => {
  const { idOrSlug } = req.params;
  const p = db.prepare('SELECT * FROM products WHERE id=? OR slug=?')
    .get(idOrSlug, idOrSlug);
  if (!p) return res.status(404).json({ error: 'Not found' });
  res.json({ ...p, sizes: JSON.parse(p.sizes||'[]'), colors: JSON.parse(p.colors||'[]') });
});

export default r;

