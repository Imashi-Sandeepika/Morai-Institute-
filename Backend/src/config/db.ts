import { Pool } from 'pg';
import { NextFunction, Request, Response } from 'express';
import dotenv from 'dotenv';
dotenv.config();

const DB_POOL_MAX = Number(process.env.DB_POOL_MAX || 20);
const DB_POOL_IDLE_TIMEOUT_MS = Number(process.env.DB_POOL_IDLE_TIMEOUT_MS || 30000);
const DB_POOL_CONNECTION_TIMEOUT_MS = Number(process.env.DB_POOL_CONNECTION_TIMEOUT_MS || 30000);
const DB_QUERY_TIMEOUT_MS = Number(process.env.DB_QUERY_TIMEOUT_MS || 30000);
const DB_STATEMENT_TIMEOUT_MS = Number(process.env.DB_STATEMENT_TIMEOUT_MS || 30000);
const DB_POOL_MAX_USES = Number(process.env.DB_POOL_MAX_USES || 7500);
const DB_QUEUE_LIMIT = Number(process.env.DB_QUEUE_LIMIT || DB_POOL_MAX * 4);

const shouldUseSsl = process.env.DB_SSL === 'true' || process.env.NODE_ENV === 'production';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  max: DB_POOL_MAX,
  idleTimeoutMillis: DB_POOL_IDLE_TIMEOUT_MS,
  connectionTimeoutMillis: DB_POOL_CONNECTION_TIMEOUT_MS,
  query_timeout: DB_QUERY_TIMEOUT_MS,
  statement_timeout: DB_STATEMENT_TIMEOUT_MS,
  maxUses: DB_POOL_MAX_USES,
  keepAlive: true,
  allowExitOnIdle: false,
  ssl: shouldUseSsl ? { rejectUnauthorized: false } : undefined
});

// Prevent process crashes from unexpected idle-client errors.
pool.on('error', (error: Error) => {
  console.error('Unexpected PostgreSQL pool error:', error.message);
});

export const dbOverloadGuard = (_req: Request, res: Response, next: NextFunction): void => {
  if (pool.waitingCount > DB_QUEUE_LIMIT) {
    res.status(503).json({
      success: false,
      message: 'Server is busy. Please retry in a few seconds.'
    });
    return;
  }

  next();
};

export const testDatabaseConnection = async (): Promise<void> => {
  await pool.query('SELECT 1');
};

export default pool;