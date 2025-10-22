import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import artisanRoutes from './routes/artisan.routes.js';
import categoryRoutes from './routes/category.routes.js';
import env from './config/env.js';
import { errorHandler, notFoundHandler } from './middleware/error-handler.js';

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: env.corsOrigin,
    credentials: true
  })
);
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use('/api/artisans', artisanRoutes);
app.use('/api/categories', categoryRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
