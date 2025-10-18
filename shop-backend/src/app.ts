import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import productsRouter from './routes/products';
import categoriesRouter from './routes/categories';
import { logger } from './utils/logger';

const app = express();

app.use(helmet());

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: {
    error: 'Too many requests from this IP, please try again later.',
  },
  standardHeaders: true,
  legacyHeaders: false,
  skip: req => {
    return req.path === '/api/v1/health';
  },
});

app.use('/api/', limiter);

const corsOptions = {
  origin: (
    origin: string | undefined,
    callback: (err: Error | null, allow?: boolean) => void
  ) => {
    if (process.env.NODE_ENV === 'development' || !process.env.NODE_ENV) {
      logger.info('CORS request', {
        origin,
        nodeEnv: process.env.NODE_ENV || 'development',
      });
    }

    if (process.env.NODE_ENV === 'development' || !process.env.NODE_ENV) {
      if (
        !origin ||
        origin.includes('localhost') ||
        origin.includes('127.0.0.1')
      ) {
        if (process.env.NODE_ENV === 'development' || !process.env.NODE_ENV) {
          logger.info('CORS allowed (localhost)', { origin });
        }
        return callback(null, true);
      }

      const allowedOrigins = [
        'http://localhost:5173',
        'http://127.0.0.1:5173',
        'http://localhost:3000',
        'http://127.0.0.1:3000',
      ];

      if (allowedOrigins.includes(origin)) {
        if (process.env.NODE_ENV === 'development' || !process.env.NODE_ENV) {
          logger.info('CORS allowed (exact match)', { origin });
        }
        return callback(null, true);
      }
    }

    if (process.env.NODE_ENV === 'production') {
      if (!origin) {
        logger.warn('CORS blocked: No origin in production', { origin });
        return callback(new Error('Origin required in production'), false);
      }

      const allowedOrigins = [
        process.env.FRONTEND_URL,
        process.env.ADMIN_URL,
      ].filter(Boolean);

      if (allowedOrigins.length === 0) {
        logger.error(
          'CORS configuration error: No allowed origins configured for production'
        );
        return callback(new Error('CORS configuration error'), false);
      }

      if (allowedOrigins.includes(origin)) {
        logger.info('CORS allowed (production)', { origin });
        return callback(null, true);
      }

      logger.warn('CORS blocked (production)', {
        origin,
        allowedOrigins,
        nodeEnv: process.env.NODE_ENV,
      });
      return callback(new Error('Not allowed by CORS'), false);
    }

    logger.warn('CORS blocked (unknown environment)', {
      origin,
      nodeEnv: process.env.NODE_ENV,
    });
    callback(new Error('Not allowed by CORS'), false);
  },
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
};

app.use(cors(corsOptions));

// Logging middleware
app.use(
  morgan('combined', {
    stream: {
      write: (message: string) => {
        logger.info('HTTP Request', { message: message.trim() });
      },
    },
  })
);

// Body parsing middleware with size limits
app.use(
  express.json({
    limit: '1mb',
    verify: (req, res, buf) => {
      if (buf.length > 1024 * 1024) {
        // 1MB
        throw new Error('Request body too large');
      }
    },
  })
);
app.use(
  express.urlencoded({
    extended: true,
    limit: '1mb',
  })
);

// Routes
app.use('/api/v1/products', productsRouter);
app.use('/api/v1/categories', categoriesRouter);

// Health check endpoint
app.get('/api/v1/health', (req, res) => {
  logger.info('Health check requested', { ip: req.ip });
  res.json({
    status: 'OK',
    message: 'Shop Backend API is running',
    timestamp: new Date().toISOString(),
  });
});

// 404 handler
app.use((req, res) => {
  logger.warn('Route not found', {
    method: req.method,
    url: req.url,
    ip: req.ip,
  });
  res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use(
  (
    err: Error | unknown,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    const errorMessage = err instanceof Error ? err.message : 'Unknown error';
    const errorStack = err instanceof Error ? err.stack : undefined;

    logger.error('Unhandled error', {
      message: errorMessage,
      stack: errorStack,
      method: req.method,
      url: req.url,
      ip: req.ip,
      userAgent: req.get('User-Agent'),
    });
    res.status(500).json({ error: 'Internal server error' });
  }
);

export default app;
