import rateLimit from 'express-rate-limit'; 

const GENERAL_WINDOW_MS = Number(process.env.GENERAL_RATE_LIMIT_WINDOW_MS || 10 * 60 * 1000);
const GENERAL_MAX_REQUESTS = Number(process.env.GENERAL_RATE_LIMIT_MAX || 500);

// General rate limit — all routes
export const generalLimiter = rateLimit({
  windowMs: GENERAL_WINDOW_MS,
  max: GENERAL_MAX_REQUESTS,
  standardHeaders: true,
  legacyHeaders: false,
  skipFailedRequests: true,
  handler: (req, res) => {       
    res.status(429).json({
      success: false,
      message: 'Too many requests — please wait a moment and try again'
    });
  }
});

// Strict limit — login and register only
export const authLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 50,                       
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {      
    res.status(429).json({
      success: false,
      message: 'Too many login attempts — please try again after 10 minutes'
    });
  }
});

// SMS limit — prevent SMS spam
export const smsLimiter = rateLimit({
  windowMs: 30 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => {       
    res.status(429).json({
      success: false,
      message: 'Too many SMS requests — please try again after 30 minutes'
    });
  }
});