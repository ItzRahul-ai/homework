# Backend API

Node.js + Express backend with MongoDB.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the values in `.env` with your credentials

3. Start the development server:
```bash
npm run dev
```

4. Start the production server:
```bash
npm start
```

## Project Structure

```
backend/
├── config/         # Configuration files (database, etc.)
├── controllers/    # Request handlers
├── routes/         # API routes
├── models/         # Database models
├── middleware/     # Custom middleware
├── server.js       # Entry point
├── .env            # Environment variables (not in git)
└── .env.example    # Example environment variables
```

## API Endpoints

- `GET /` - API status check

## Environment Variables

See `.env.example` for required environment variables.
