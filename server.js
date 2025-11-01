const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Safety Net for Uncaught Exceptions
process.on('uncaughtException', (err) => {
  console.log(err.name, err.message, err.stack);
  console.log('UNCAUGHT EXCEPTION! Shutting down...');
  process.exit(1);
});

// Load environment variables - override any existing env vars
dotenv.config({ override: true });

const app = require('./app');

// Local MongoDB Connection
const DB = process.env.DATABASE;

// Connect to MongoDB
mongoose
  .connect(DB)
  .then(() => console.log('✅ DB connection successful!'))
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });

// Start Server
const port = parseInt(process.env.PORT, 10) || 3000;

const server = app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 API URL: http://localhost:${port}/api/v1`);
});

// Safety Net for Unhandled Rejections
process.on('unhandledRejection', (err) => {
  console.log(err.name, err.message);
  console.log('UNHANDLED REJECTION! Shutting down...');
  server.close(() => {
    process.exit(1);
  });
});
