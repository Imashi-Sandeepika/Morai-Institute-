import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';


import authRoutes from './routes/auth.routes';
import instituteRoutes from './routes/institute.routes';
import classRoutes from './routes/class.routes';
import studentRoutes from './routes/student.routes';
import feeRoutes from './routes/fee.routes';
import attendanceRoutes from './routes/attendance.routes';
import announcementRoutes from './routes/announcement.routes';
import reportRoutes from './routes/report.routes';
import teacherRoutes from './routes/teacher.routes';
import teacherProfileRoutes from './routes/teacher.profile.routes';
import portalRoutes from './routes/portal.routes';
import errorMiddleware from './middleware/error.middleware';
import { generalLimiter } from './middleware/security.middleware';
import regcodeRoutes from './routes/regcode.routes';
import pool, { dbOverloadGuard, testDatabaseConnection } from './config/db';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ── Security ──────────────────────────────
app.use(helmet());
app.use(generalLimiter);
app.use(cors({
  origin: [
    'http://localhost:3000',
    'http://localhost:5173',
    process.env.FRONTEND_URL || 'http://localhost:3000'
  ],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true
}));
app.use(express.json());
app.use(dbOverloadGuard);



// ── Health Check ──────────────────────────
app.get('/', (req, res) => {
  res.json({ message: 'Morai Institute OS API is running' });
});

// ── Routes ────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/institutes', instituteRoutes);
app.use('/api/classes', classRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/fees', feeRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/announcements', announcementRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/teacher', teacherRoutes);
app.use('/api/teachers', teacherProfileRoutes);
app.use('/api/portal', portalRoutes);
app.use('/api/codes', regcodeRoutes);

// ── 404 Handler ───────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
});

// ── Global Error Handler ──────────────────
app.use(errorMiddleware);

const startServer = async (): Promise<void> => {
  try {
    await testDatabaseConnection();
    console.log('PostgreSQL connection established');
  } catch (error) {
    console.error('Warning: Could not establish database connection on startup:', error);
    console.log('Server will start anyway, but database queries may fail');
  }

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
};

startServer().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});

const shutdown = async (signal: string): Promise<void> => {
  console.log(`${signal} received. Closing database pool...`);
  await pool.end();
  process.exit(0);
};

process.on('SIGINT', () => {
  void shutdown('SIGINT');
});

process.on('SIGTERM', () => {
  void shutdown('SIGTERM');
});