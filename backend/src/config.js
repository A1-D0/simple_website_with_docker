// Centralized config loader
import 'dotenv/config';

export const config = {
  port: process.env.PORT || 4000,                  // API port
  jwtSecret: process.env.JWT_SECRET || 'devsecret',// fallback secret
  cookieName: 'session',                           // name for auth cookie
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173'
};

