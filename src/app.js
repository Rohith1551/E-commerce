import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import path from 'node:path';
import fs from 'node:fs';

import authRoutes from './routes/auth.routes.js';
import productRoutes from './routes/product.routes.js';
import cartRoutes from './routes/cart.routes.js';
import orderRoutes from './routes/order.routes.js';

export function createApp() {
  const app = express();

  // Middleware
  app.use(morgan('dev'));
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());
  app.use(
    cors({
      origin: process.env.CLIENT_ORIGIN || true, // allow any origin in dev
      credentials: true,
    })
  );

  // Health check
  app.get('/api/health', (_req, res) => res.json({ status: 'ok' }));

  // API routes
  app.use('/api/auth', authRoutes);
  app.use('/api/products', productRoutes);
  app.use('/api/cart', cartRoutes);
  app.use('/api/orders', orderRoutes);

  // Serve static frontend if present
  const staticDir = path.resolve(process.cwd(), '../client/static');
  if (fs.existsSync(staticDir)) {
    app.use(express.static(staticDir));

    // Catch-all for non-API requests using RegExp to avoid PathError
    app.get(/^(?!\/api).*/, (req, res) => {
      res.sendFile(path.join(staticDir, 'index.html'));
    });
  }

  // Global error handler
  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(err.status || 500).json({ message: err.message || 'Server error' });
  });

  return app;
}
