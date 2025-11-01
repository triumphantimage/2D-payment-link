# 2D Crypto Payment Link System

A Node.js/Express.js application for generating dynamic cryptocurrency payment links with QR codes, supporting 160+ cryptocurrencies through NOWPayments gateway integration.

## 🚀 Features

- **Dynamic Payment Link Generation** with QR codes and URI support
- **NOWPayments Gateway Integration** (160+ cryptocurrencies: BTC, ETH, USDT, USDC, BNB, TRX, LTC, DOGE, and more)
- **IPN Webhook Processing** with HMAC SHA-512 signature verification
- **Real-time Payment Status Tracking** with blockchain confirmations
- **Complete REST API** with 15+ endpoints
- **MongoDB Database** for payment links, transactions, and webhook logs
- **Security Features**: Rate limiting, input sanitization, webhook verification
- **Production-Ready** with comprehensive error handling

## 📋 Prerequisites

- **Node.js** v18+ and npm
- **MongoDB** v6+ (running locally or remote)
- **NOWPayments Account** with API credentials
- **ngrok** (optional, for local IPN webhook testing)

## 🛠️ Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd 2d-crypto-payment
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and configure the following:

```env
# Server Configuration
NODE_ENV=development
PORT=3000

# NOWPayments Configuration
NOWPAYMENTS_API_KEY=your_api_key_here
NOWPAYMENTS_API_URL=https://api.nowpayments.io/v1
NOWPAYMENTS_IPN_SECRET=your_ipn_secret_here
NOWPAYMENTS_IPN_CALLBACK_URL=https://your-domain.com/api/v1/webhooks/nowpayments

# Invoice Configuration
INVOICE_EXPIRY_HOURS=1

# Database Configuration
DATABASE=mongodb://localhost:27017/2d-crypto-payment

# Application URLs
APP_URL=http://localhost:3000
FRONTEND_URL=http://localhost:3000

# Logging
LOG_LEVEL=debug
```

### 4. Start MongoDB

**macOS (Homebrew):**
```bash
brew services start mongodb-community
```

**Linux (systemd):**
```bash
sudo systemctl start mongod
```

**Docker:**
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 5. Obtain NOWPayments API Credentials

1. Sign up at [NOWPayments](https://nowpayments.io)
2. Go to **Settings → API Keys**
3. Generate an API key
4. Set up IPN Secret in **Settings → IPN**
5. Configure IPN callback URL: `https://your-domain.com/api/v1/webhooks/nowpayments`

## 🚀 Running the Application

### Development Mode (with auto-reload)

```bash
npm run start:dev
```

### Production Mode

```bash
npm start
```

The server will start on `http://localhost:3000` (or your configured PORT).

## 🧪 Testing

### Health Check

```bash
curl http://localhost:3000/api/v1/health
```

### Create a Payment Link

```bash
curl -X POST http://localhost:3000/api/v1/payment-links \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Product Purchase",
    "description": "Premium subscription",
    "amount": "50.00",
    "currency": "usd",
    "payCurrency": "btc"
  }'
```

### Test IPN Webhooks Locally

1. **Install ngrok:**
   ```bash
   npm install -g ngrok
   ```

2. **Start ngrok tunnel:**
   ```bash
   ngrok http 3000
   ```

3. **Update `.env` with ngrok URL:**
   ```env
   NOWPAYMENTS_IPN_CALLBACK_URL=https://your-ngrok-url.ngrok-free.app/api/v1/webhooks/nowpayments
   ```

4. **Configure in NOWPayments Dashboard:**
   - Go to Settings → IPN
   - Set IPN callback URL to your ngrok URL

See [docs/NGROK_SETUP.md](docs/NGROK_SETUP.md) for detailed instructions.

## 📚 API Documentation

### Payment Links

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/payment-links` | Create new payment link |
| GET | `/api/v1/payment-links` | List all payment links (with pagination) |
| GET | `/api/v1/payment-links/:id` | Get payment link by ID |
| GET | `/api/v1/payment-links/invoice/:invoiceId` | Get by invoice ID |
| GET | `/api/v1/payment-links/order/:orderId` | Get by order ID |
| GET | `/api/v1/payment-links/:id/sync` | Sync payment status with NOWPayments |

### Webhooks

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/v1/webhooks/nowpayments` | NOWPayments IPN callback |
| GET | `/api/v1/webhooks/logs` | Get webhook logs |
| POST | `/api/v1/webhooks/:id/retry` | Retry failed webhook |

### Transactions

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/transactions` | List all transactions |
| GET | `/api/v1/transactions/:id` | Get transaction by ID |
| GET | `/api/v1/transactions/hash/:txHash` | Get by blockchain hash |
| GET | `/api/v1/transactions/invoice/:invoiceId` | Get by invoice ID |
| GET | `/api/v1/transactions/order/:orderId` | Get by order ID |
| GET | `/api/v1/transactions/pending` | Get pending transactions |
| GET | `/api/v1/transactions/stats` | Get transaction statistics |
| PATCH | `/api/v1/transactions/:id/confirmations` | Update confirmations |

For detailed API documentation and examples, see [docs/TESTING_GUIDE.md](docs/TESTING_GUIDE.md).

## 🏗️ Project Structure

```
.
├── server.js                 # Application entry point
├── app.js                    # Express app configuration
├── .env                      # Environment variables
├── package.json              # Dependencies
├── models/                   # MongoDB schemas
│   ├── paymentLink.js       # Payment link/invoice model
│   ├── transaction.js       # Blockchain transaction model
│   └── webhookLog.js        # IPN webhook logs
├── controllers/              # Business logic
│   ├── paymentLinkController.js
│   ├── webhookController.js
│   ├── transactionController.js
│   └── errorController.js
├── routes/                   # API routes
│   ├── paymentLinkRoutes.js
│   ├── webhookRoutes.js
│   └── transactionRoutes.js
├── services/                 # External integrations
│   ├── nowPayments.js       # NOWPayments API client
│   └── qrcodeService.js     # QR code generation
├── utils/                    # Utilities
│   └── appError.js          # Custom error class
└── docs/                     # Documentation
    ├── DEPLOYMENT.md         # Production deployment guide
    ├── TESTING_GUIDE.md      # API testing guide
    ├── NGROK_SETUP.md        # ngrok setup for IPN testing
    └── PROJECT_REQUIREMENTS_CHECKLIST.md
```

## 🔐 Security Features

- **Rate Limiting**: 100 requests per 15 minutes per IP
- **Input Sanitization**: NoSQL injection prevention
- **Webhook Verification**: HMAC SHA-512 signature validation
- **Parameter Pollution Protection**: HPP middleware
- **Security Headers**: Helmet.js
- **CORS Configuration**: Configurable CORS policy

## 🗃️ Database Models

### PaymentLink (Invoice)
Represents a payment request/invoice created by the merchant.
- Stores invoice data, QR codes, payment URLs
- Tracks overall payment status
- Contains embedded payment summaries from IPN webhooks

### Transaction (Blockchain Payment)
Represents an individual blockchain transaction.
- Tracks blockchain confirmation progress
- Stores detailed transaction data (hash, addresses, amounts)
- Links to parent PaymentLink
- Supports multiple payments per invoice

### WebhookLog
Records all IPN webhook callbacks from NOWPayments.
- Full payload logging
- Retry mechanism for failed webhooks
- Signature verification tracking

## 📦 Deployment

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for comprehensive production deployment instructions, including:

- Server setup
- Environment configuration
- Process management (PM2)
- Nginx reverse proxy
- SSL/HTTPS setup
- NOWPayments production configuration
- Monitoring and logging

## 🐛 Troubleshooting

### MongoDB Connection Issues

```bash
# Check MongoDB status
brew services list | grep mongodb  # macOS
systemctl status mongod            # Linux

# Test connection
mongosh mongodb://localhost:27017/2d-crypto-payment
```

### NOWPayments API Errors

```bash
# Test API key
curl -H "x-api-key: YOUR_API_KEY" https://api.nowpayments.io/v1/status

# Check available currencies
curl -H "x-api-key: YOUR_API_KEY" https://api.nowpayments.io/v1/currencies
```

### IPN Webhooks Not Received

1. **Check ngrok is running**: `ngrok http 3000`
2. **Verify callback URL** in NOWPayments dashboard
3. **Check IPN secret** matches `.env`
4. **View webhook logs**: `GET /api/v1/webhooks/logs`
5. **Check server logs** for signature verification errors

### Environment Variables Not Loading

Ensure `.env` file:
- Is in project root directory
- Has no BOM (byte order mark)
- Uses correct syntax: `KEY=value` (no spaces around `=`)
- Is not ignored by `.gitignore`

## 🔧 Development Tools

### Code Quality

```bash
# Run ESLint
npm run lint

# Auto-fix linting issues
npm run lint:fix

# Format code with Prettier
npm run format

# Check formatting
npm run format:check
```

### Debugging

```bash
# Start with debugger
npm run debug
```

## 📖 Additional Documentation

- [DEPLOYMENT.md](docs/DEPLOYMENT.md) - Production deployment guide
- [TESTING_GUIDE.md](docs/TESTING_GUIDE.md) - API endpoint testing
- [NGROK_SETUP.md](docs/NGROK_SETUP.md) - Local webhook testing setup
- [PROJECT_REQUIREMENTS_CHECKLIST.md](docs/PROJECT_REQUIREMENTS_CHECKLIST.md) - Project progress

## 🌐 Supported Cryptocurrencies

The system supports 160+ cryptocurrencies through NOWPayments, including:

- **Major Coins**: BTC, ETH, LTC, DOGE, XRP, ADA, SOL, DOT
- **Stablecoins**: USDT, USDC, BUSD, DAI
- **Exchange Tokens**: BNB, CRO, HT, OKB
- **DeFi Tokens**: UNI, AAVE, LINK, COMP
- **And many more...**

View full list: [NOWPayments Currencies](https://nowpayments.io/supported-coins/)

## 🔄 Payment Flow

1. **Merchant creates payment link** via API
2. **Customer receives invoice URL** with QR code
3. **Customer selects cryptocurrency** and makes payment
4. **NOWPayments detects payment** on blockchain
5. **IPN webhook sent** to your server
6. **Webhook verified** (HMAC SHA-512 signature)
7. **Payment status updated** in database
8. **Confirmations tracked** until payment complete
9. **Merchant notified** of successful payment

## 📝 License

This project is proprietary and confidential. All rights reserved.

## 👥 Support

For issues or questions:
- Review documentation in `/docs` folder
- Check NOWPayments documentation: https://documenter.getpostman.com/view/7907941/2s93JusNJt
- Contact project maintainer

## 🔗 Useful Links

- [NOWPayments Website](https://nowpayments.io)
- [NOWPayments API Documentation](https://documenter.getpostman.com/view/7907941/2s93JusNJt)
- [NOWPayments Dashboard](https://account.nowpayments.io)
- [Express.js Documentation](https://expressjs.com)
- [MongoDB Documentation](https://docs.mongodb.com)
- [Mongoose Documentation](https://mongoosejs.com)

---

**Version**: 1.0.0
**Last Updated**: October 27, 2025
**Gateway**: NOWPayments
**Framework**: Node.js + Express.js
**Database**: MongoDB
