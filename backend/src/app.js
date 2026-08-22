import express from 'express';
import cors from 'cors';
import { ENV } from './config/env.js';
import { UPLOADS_LOST_DIR, ensureDirectoriesExist } from './config/paths.js';
import { testDatabaseConnection } from './config/database.js';
import { notFound, errorMiddleware } from './middleware/errorMiddleware.js';

import authRoutes from './routes/authRoutes.js';
import lostReportRoutes from './routes/lostReportRoutes.js';
import foundReportRoutes from './routes/foundReportRoutes.js';
import matchRoutes from './routes/matchRoutes.js';
import conversationRoutes from './routes/conversationRoutes.js';
import notificationRoutes from './routes/notificationRoutes.js';
import adminRoutes from './routes/adminRoutes.js';

ensureDirectoriesExist();

const app = express();

// CORS Configuration
app.use(
  cors({
    origin: [ENV.CLIENT_URL, 'http://localhost:5173', 'http://localhost:5174', 'http://localhost:5175', 'http://localhost:5180', 'http://localhost:3000'],
    credentials: true,
  })
);

// Body Parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Public static image serving for PUBLIC lost reports only (Section 54)
// (Found images are NOT served statically, but through the authenticated /api/found-reports/:id/image endpoint per Section 53)
app.use('/uploads/lost', express.static(UPLOADS_LOST_DIR));

// API Health Check (Reports real MySQL database connection status via SELECT 1)
app.get('/api/health', async (req, res) => {
  try {
    const isDbConnected = await testDatabaseConnection();
    if (isDbConnected) {
      return res.status(200).json({
        success: true,
        backend: 'ok',
        database: 'connected',
        timestamp: new Date().toISOString(),
      });
    }
    return res.status(503).json({
      success: false,
      backend: 'ok',
      database: 'disconnected',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    return res.status(503).json({
      success: false,
      backend: 'ok',
      database: 'disconnected',
      error: err.message,
      timestamp: new Date().toISOString(),
    });
  }
});

// API Route Mounts
app.use('/api/auth', authRoutes);
app.use('/api/users', authRoutes);
app.use('/api/lost-reports', lostReportRoutes);
app.use('/api/found-reports', foundReportRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/conversations', conversationRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/admin', adminRoutes);

// Error Handling
app.use(notFound);
app.use(errorMiddleware);

export default app;
