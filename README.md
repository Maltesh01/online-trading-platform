# TradeX - Online Trading Platform

A full-stack virtual stock trading app. Users register with ₹1,00,000 virtual cash, watch live-simulated prices, buy/sell shares, and track their portfolio and order history.

**Tech stack:** React.js (Vite), Node.js, Express.js, MongoDB (Mongoose), JWT auth, REST APIs, Git, AWS-ready.

## Features
- Register / login with hashed passwords (bcrypt) and JWT sessions
- Market table with prices that update every 5 seconds (simulated)
- Buy / sell with balance and holdings validation
- Portfolio with average price, last price and P&L
- Order history

## Project structure
```
server/   Express API (models, routes, middleware, seed script)
client/   React frontend (pages, components, auth context)
```

## Run locally
Prerequisites: Node 18+, MongoDB running locally (or a MongoDB Atlas URI).

```bash
# 1. Backend
cd server
cp .env.example .env      # edit JWT_SECRET / MONGO_URI
npm install
npm run seed              # loads sample stocks
npm run dev               # http://localhost:5000

# 2. Frontend (new terminal)
cd client
npm install
npm run dev               # http://localhost:5173
```

## API
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | /api/auth/register | - | Create account |
| POST | /api/auth/login | - | Login, returns JWT |
| GET | /api/auth/me | Yes | Current user, balance, holdings |
| GET | /api/stocks | - | All stocks |
| GET | /api/stocks/:symbol | - | One stock |
| POST | /api/trade | Yes | Place BUY/SELL order |
| GET | /api/trade/orders | Yes | Order history |

## Deploying on AWS
1. **Database:** MongoDB Atlas (free tier) and copy its connection string.
2. **Backend:** EC2 instance (Node + PM2) with `MONGO_URI` and `JWT_SECRET` in env; open port 5000 (or put Nginx in front).
3. **Frontend:** `npm run build` in `client/`, upload `dist/` to S3 with static hosting (optionally CloudFront). Point the API base URL / proxy to your EC2 address.

## Note
Prices are randomly simulated for learning purposes. This is not real trading.
