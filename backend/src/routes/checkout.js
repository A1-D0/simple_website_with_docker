// Checkout simulation (requires auth)
import { Router } from 'express';
import { authRequired } from '../middleware/authRequired.js';

const r = Router();

// Create a fake order (replace with Stripe later)
r.post('/', authRequired, (req, res) => {
  const { items } = req.body || {};
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Cart empty' });
  }
  const orderId = Math.random().toString(36).slice(2);
  res.json({ ok: true, orderId });
});

export default r;

