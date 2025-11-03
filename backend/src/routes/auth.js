// Basic signup, login, me, logout
import { Router } from 'express';
import db from '../db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { randomUUID } from 'crypto';

const r = Router();

// Register a new user
r.post('/signup', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' });

  const hash = bcrypt.hashSync(password, 10);
  try {
    db.prepare(`INSERT INTO users (id,email,password,createdAt) VALUES (?,?,?,?)`)
      .run(randomUUID(), email, hash, new Date().toISOString());
    res.json({ ok: true });
  } catch (e) {
    if (String(e).includes('UNIQUE')) return res.status(409).json({ error: 'Email exists' });
    res.status(500).json({ error: 'Internal error' });
  }
});

// Login: verify password and set JWT cookie
r.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  const user = db.prepare('SELECT * FROM users WHERE email=?').get(email);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign({ uid: user.id, email: user.email }, config.jwtSecret, { expiresIn: '7d' });
  res.cookie(config.cookieName, token, {
    httpOnly: true, sameSite: 'lax', secure: false, maxAge: 7*24*60*60*1000
  });
  res.json({ user: { id: user.id, email: user.email } });
});

// Return current user from cookie
r.get('/me', (req, res) => {
  const token = req.cookies?.[config.cookieName];
  if (!token) return res.json({ user: null });
  try {
    const payload = jwt.verify(token, config.jwtSecret);
    res.json({ user: { id: payload.uid, email: payload.email } });
  } catch { res.json({ user: null }); }
});

// Clear cookie
r.post('/logout', (_req, res) => {
  res.clearCookie(config.cookieName);
  res.json({ ok: true });
});

export default r;

