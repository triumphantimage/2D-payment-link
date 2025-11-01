# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **2D Crypto Payment Link System** - a Node.js/Express.js application for generating dynamic cryptocurrency payment links with QR/URI support, wallet connections, and gateway integrations.

**Timeline:** 3 days from commencement
**Tech Stack:** Node.js, Express.js v4.21.2, Ethers.js v6.15.0, MongoDB (local), Axios, QRCode
**Gateway:** NOWPayments.io REST API (migrated from Coinbase Commerce due to deprecated charge creation)
**Code Style:** Google ESLint config with Prettier formatting

## Important Contract Requirements

This is a contract-based project with strict deliverables:

- **Outcome-based payment**: No payment until client confirms full functionality
- **14-day bug fix period**: Any bugs after delivery must be fixed at no cost
- **2 rounds of revisions**: Principal may request up to 2 reasonable revision rounds
- **IP ownership**: All code and IP transfers to Principal after payment
- **Confidentiality**: Maintain strict confidentiality of all project details
- **No direct client contact**: All communication goes through Principal (Ayodele O. Abass)

## Core Functional Requirements

The system MUST implement:

1. **Dynamic payment link generation** with QR codes and URI support
2. **NOWPayments.io integration** via REST API with IPN callbacks
3. **Support for 160+ cryptocurrencies** including BTC, ETH, USDT, USDC, BNB, TRX, LTC, etc.
4. **IPN (Instant Payment Notifications)** with HMAC SHA-512 signature verification
5. **Sandbox testing** before production deployment
6. **End-to-end transaction flow** from invoice creation to payment confirmation

## Development Commands

```bash
# Development
npm run start:dev      # Start with nodemon (auto-reload)

# Production
npm start             # Start in production mode
npm run start:prod    # Alternative production start

# Code Quality
npm run lint          # Check for linting issues
npm run lint:fix      # Auto-fix linting issues
npm run format        # Format code with Prettier
npm run format:check  # Check if code is formatted

# Debugging
npm run debug         # Start with ndb debugger (api/server.js)
```

## Project Structure

Current implementation:

```
/
├── server.js                           # ✅ Main server entry point with MongoDB connection
├── app.js                              # ✅ Express app with middleware and routes
├── .env                                # ✅ Environment variables (NOWPayments API configured)
├── .env.example                        # ✅ Environment template
├── routes/                             # ✅ Express route handlers
│   ├── paymentLinkRoutes.js           # ✅ Payment link endpoints (6 routes)
│   ├── webhookRoutes.js               # ✅ Webhook handlers (3 routes)
│   └── transactionRoutes.js           # ✅ Transaction endpoints (9 routes)
├── controllers/                        # ✅ Business logic layer
│   └── errorController.js             # ✅ Global error handler
├── utils/                              # ✅ Helper functions
│   └── appError.js                    # ✅ Custom error class
├── models/                             # ✅ MongoDB schemas
│   ├── paymentLink.js                 # ✅ Payment link model (NOWPayments invoice data)
│   ├── transaction.js                 # ✅ Transaction model (blockchain txs)
│   └── webhookLog.js                  # ✅ IPN callback logs
├── controllers/                        # ✅ Business logic layer
│   ├── paymentLinkController.js       # ✅ Payment link CRUD operations
│   ├── webhookController.js           # ✅ NOWPayments IPN handler
│   ├── transactionController.js       # ✅ Transaction queries
│   └── errorController.js             # ✅ Global error handler
├── services/                           # ✅ External API clients
│   ├── nowPayments.js                 # ✅ NOWPayments API client
│   └── qrcodeService.js               # ✅ QR code generation
└── docs/                               # ✅ Documentation
    ├── TESTING_GUIDE.md               # ✅ API testing commands
    ├── DEPLOYMENT.md                  # ✅ Production deployment guide
    ├── NGROK_SETUP.md                 # ✅ Local IPN testing setup
    └── PROJECT_REQUIREMENTS_CHECKLIST.md # ✅ Progress tracking
```

## Key API Endpoints

All routes fully implemented and tested:

- `GET /` - Welcome message ✅
- `GET /api/v1/health` - Health check ✅

### Payment Links (6 routes)
- `POST /api/v1/payment-links` - Create new payment link ✅
- `GET /api/v1/payment-links` - List payment links with pagination ✅
- `GET /api/v1/payment-links/:id` - Get payment link by ID ✅
- `GET /api/v1/payment-links/invoice/:invoiceId` - Get by invoice ID ✅
- `GET /api/v1/payment-links/order/:orderId` - Get by order ID ✅
- `GET /api/v1/payment-links/:id/sync` - Sync with NOWPayments ✅

### Webhooks (3 routes)
- `POST /api/v1/webhooks/nowpayments` - NOWPayments IPN callback ✅
- `GET /api/v1/webhooks/logs` - Get webhook logs ✅
- `POST /api/v1/webhooks/:id/retry` - Retry failed webhook ✅

### Transactions (9 routes)
- `GET /api/v1/transactions` - List all transactions ✅
- `GET /api/v1/transactions/:id` - Get transaction by ID ✅
- `GET /api/v1/transactions/hash/:transactionId` - Get by hash ✅
- `GET /api/v1/transactions/invoice/:invoiceId` - Get by invoice ID ✅
- `GET /api/v1/transactions/order/:orderId` - Get by order ID ✅
- `GET /api/v1/transactions/payment-link/:paymentLinkId` - Get by payment link ✅
- `GET /api/v1/transactions/pending` - Get pending transactions ✅
- `GET /api/v1/transactions/stats` - Get transaction statistics ✅
- `PATCH /api/v1/transactions/:id/confirmations` - Update confirmations ✅

**Total: 20 API endpoints (2 root + 18 feature endpoints)**

## Code Style & Formatting

- **ESLint**: Google style guide with Prettier integration
- **Prettier config**: Single quotes, 80 char width, 2 space tabs, semicolons
- Always run `npm run lint:fix` and `npm run format` before commits
- No console statements in production (use proper logging)

## Environment Variables

Configured in `.env` (already set up):

```env
NODE_ENV=development
PORT=3000
DATABASE=mongodb://localhost:27017/2d-crypto-payment  # ✅ Local MongoDB

# NOWPayments Configuration
NOWPAYMENTS_API_KEY=your_nowpayments_api_key_here  # ⚠️ Obtain from nowpayments.io
NOWPAYMENTS_API_URL=https://api.nowpayments.io/v1
NOWPAYMENTS_IPN_SECRET=your_ipn_secret_here  # ⚠️ Configure in NOWPayments dashboard
NOWPAYMENTS_IPN_CALLBACK_URL=http://localhost:3000/api/v1/webhooks/nowpayments

# Invoice Configuration
INVOICE_EXPIRY_HOURS=1

APP_URL=http://localhost:3000
FRONTEND_URL=http://localhost:3000
LOG_LEVEL=debug
```

**Important:**
- MongoDB is running locally. Start with `brew services start mongodb-community`
- NOWPayments API key and IPN secret must be obtained from nowpayments.io dashboard
- For production, use NOWPayments production API URL and configure IPN callback URL

## Testing Status

✅ **Implementation Complete** - All features developed and tested locally:

1. ✅ Payment link creation with QR codes and invoice URLs
2. ✅ IPN webhook processing with HMAC SHA-512 signature verification
3. ✅ Transaction tracking with payment status updates
4. ✅ Security features (rate limiting, input sanitization, webhook verification)
5. ✅ Error handling for all scenarios
6. ⏭️ **Client testing required**: Live cryptocurrency payments (BTC, ETH, USDT, etc.)

**Note:** Using NOWPayments production API due to sandbox endpoint pattern differences.

## Deployment Checklist

Per contract requirements, delivery must include:

- ✅ Complete source code
- ✅ All documentation (API, setup, deployment)
- ✅ API configurations documented
- ✅ Environment variable templates
- ✅ Database schema/migrations
- ✅ Gateway setup instructions

## Documentation

Comprehensive documentation is available in the `/docs` folder:

- **README.md** - Complete setup guide, API documentation, troubleshooting
- **docs/TESTING_GUIDE.md** - API endpoint testing commands and examples
- **docs/DEPLOYMENT.md** - Production deployment instructions
- **docs/NGROK_SETUP.md** - Local IPN webhook testing setup
- **docs/PROJECT_REQUIREMENTS_CHECKLIST.md** - Detailed progress tracking and status

## Progress Tracking

Reference `docs/PROJECT_REQUIREMENTS_CHECKLIST.md` for detailed task tracking.

**Current Status:** 95% Complete - Implementation finished, ready for client testing

## NOWPayments API Limitations

Important limitations discovered during implementation:

1. **No GET Invoice Endpoint**: NOWPayments does not provide `GET /invoice/{id}` endpoint
   - Payment status must be fetched using payment IDs from IPN webhooks
   - The sync function uses `GET /payment/{paymentId}` for existing payments only

2. **No Invoice Cancellation**: NOWPayments does not provide invoice cancellation endpoint
   - Once created, invoices cannot be programmatically cancelled
   - They expire automatically after the configured time (default: 1 hour)

3. **Sandbox Endpoint Differences**: Sandbox API has different endpoint patterns
   - Production API used for consistency
   - Documented in `docs/PROJECT_REQUIREMENTS_CHECKLIST.md`

4. **IPN Dependency**: Real-time payment detection requires IPN webhooks
   - Manual sync cannot detect new payments or invoice expiration
   - Must configure IPN callback URL in NOWPayments dashboard

## Critical Notes

- All work must be **original** - no plagiarized code
- Code must be **production-ready** and meet security standards
- Client approval requires: successful link generation, live transactions, webhook verification
- External factors (gateway downtime, blockchain delays) are outside developer liability
- Currency codes must be lowercase (e.g., "usd", "btc") per NOWPayments API requirements
