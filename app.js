const express = require('express');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const helmet = require('helmet');
const mongoSanitize = require('express-mongo-sanitize');
const hpp = require('hpp');
const cookieParser = require('cookie-parser');
const cors = require('cors');

const AppError = require('./utils/appError');
const globalErrorHandler = require('./controllers/errorController');

// Route imports (to be created)
const paymentLinkRouter = require('./routes/paymentLinkRoutes');
const webhookRouter = require('./routes/webhookRoutes');
const transactionRouter = require('./routes/transactionRoutes');

const app = express();

// 1) GLOBAL MIDDLEWARES
app.use(helmet());

// Enable CORS
app.use(cors());

// Dev logging
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Enable 'trust proxy' to allow Express to use the 'X-Forwarded-For' header (needed for ngrok)
app.set('trust proxy', false);

// Limit requests from same API
const limiter = rateLimit({
  max: 100,
  windowMs: 15 * 60 * 1000,
  message: 'Too many requests from this IP, please try again in 15 minutes!',
});
app.use('/api', limiter);

// Body parser, reading data from body into req.body
app.use(express.json({ limit: '3mb' }));
app.use(express.urlencoded({ extended: true, limit: '3mb' }));
app.use(cookieParser());

// Data sanitization against NoSQL query injection
app.use(mongoSanitize());

// Prevent parameter pollution
app.use(
  hpp({
    whitelist: ['amount', 'currency', 'status'],
  })
);

// 2) ROUTES

// Health check
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to 2D Crypto Payment API',
    status: 'Server is running',
    version: '1.0.0',
  });
});

app.get('/api/v1/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/v1/payment-links', paymentLinkRouter);
app.use('/api/v1/webhooks', webhookRouter);
app.use('/api/v1/transactions', transactionRouter);

// Handle undefined routes
app.all('*', (req, res, next) => {
  next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
});

// Global error handler
app.use(globalErrorHandler);

module.exports = app;
