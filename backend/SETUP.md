# Campaign Management API - Setup Guide

This guide will walk you through setting up and running the Campaign Management REST API backend.

## 📋 Prerequisites

Before starting, make sure you have the following installed:

1. **Node.js** (v18 or higher)
   - Download from: https://nodejs.org/
   - Verify: `node --version`

2. **PostgreSQL** (v12 or higher)
   - Download from: https://www.postgresql.org/download/
   - Verify: `psql --version`

3. **npm** (comes with Node.js)
   - Verify: `npm --version`

## 🚀 Step-by-Step Setup

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages:
- express (server framework)
- pg (PostgreSQL client)
- jsonwebtoken (JWT authentication)
- cors (cross-origin requests)
- express-rate-limit (rate limiting)
- uuid (unique IDs)
- nodemon (development server with hot reload)

### Step 3: Create PostgreSQL Database

**Option A: Using Command Line**

```bash
# For Windows PowerShell or macOS/Linux terminal:
psql -U postgres -c "CREATE DATABASE campaigns_db;"
```

**Option B: Using pgAdmin**

1. Open pgAdmin (comes with PostgreSQL installer)
2. Right-click "Databases" → "Create" → "Database"
3. Name: `campaigns_db`
4. Click "Save"

**Option C: Using PostgreSQL psql Console**

```bash
psql -U postgres
```

Then in psql:
```sql
CREATE DATABASE campaigns_db;
\q
```

### Step 4: Configure Environment Variables

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and update with your settings:
   ```env
   NODE_ENV=development
   PORT=5000
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=campaigns_db
   DB_USER=postgres
   DB_PASSWORD=postgres   # Change to your PostgreSQL password
   JWT_SECRET=your_super_secret_key_here
   JWT_EXPIRY=24h
   FRONTEND_URL=http://localhost:5173
   ```

### Step 5: Run Database Migrations

This will create the database tables:

```bash
npm run migrate:up
```

Expected output:
```
🔄 Running database migrations...
⏳ Executing migration: 001_create_campaigns_table.sql
✅ Migration completed: 001_create_campaigns_table.sql
✨ All migrations completed successfully!
```

### Step 6: Start the Development Server

```bash
npm run dev
```

Expected output:
```
✅ Server is running on http://localhost:5000
📝 API Base URL: http://localhost:5000/api
🔐 Make sure PostgreSQL is running and .env is configured
```

## 🧪 Testing the API

### Option 1: Using Postman (Recommended)

1. Open Postman
2. Import `postman_collection.json`:
   - Click Import → Choose File → Select `postman_collection.json`
3. Set variables:
   - Click Environment Gear → Create new environment
   - Add variable: `BASE_URL` = `http://localhost:5000`
4. Test endpoints:
   - First, run "Login" request
   - Token will be automatically saved
   - Use other endpoints

### Option 2: Using cURL

**Login to get token:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"demo123"}'
```

**Copy the token from response, then use it for other requests:**
```bash
curl -X GET http://localhost:5000/api/campaigns \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Option 3: Using Python

```python
import requests

# Login
login_response = requests.post(
    'http://localhost:5000/api/auth/login',
    json={'email': 'admin@example.com', 'password': 'demo123'}
)

token = login_response.json()['data']['token']

# Get campaigns
headers = {'Authorization': f'Bearer {token}'}
response = requests.get(
    'http://localhost:5000/api/campaigns',
    headers=headers
)

print(response.json())
```

## 📊 API Endpoints Quick Reference

### Authentication
- `POST /api/auth/login` - Get JWT token

### Campaigns (Protected)
- `GET /api/campaigns` - List all campaigns
- `POST /api/campaigns` - Create campaign
- `GET /api/campaigns/:id` - Get campaign details
- `PUT /api/campaigns/:id` - Update campaign
- `DELETE /api/campaigns/:id` - Delete campaign

## 🔍 Troubleshooting

### Issue: "Connection refused" when starting server

**Cause:** PostgreSQL is not running

**Solution:**
```bash
# macOS (with Homebrew):
brew services start postgresql

# Windows: 
# Start PostgreSQL from Services
# Or: pg_ctl -D "C:\Program Files\PostgreSQL\15\data" start

# Linux:
sudo systemctl start postgresql
```

### Issue: "ECONNREFUSED 127.0.0.1:5432"

**Cause:** Database connection failed

**Solution:**
1. Check PostgreSQL is running
2. Verify `.env` has correct DB credentials
3. Verify database `campaigns_db` exists

### Issue: "Access denied for user"

**Cause:** Wrong database credentials

**Solution:**
1. Check your PostgreSQL password
2. Update it in `.env`:
   ```env
   DB_USER=your_username
   DB_PASSWORD=your_password
   ```
3. Verify with: `psql -U postgres -p 5432`

### Issue: "no such column" in migration

**Cause:** Tables already exist or migration partially ran

**Solution:**
```bash
# Drop and recreate database
psql -U postgres -c "DROP DATABASE campaigns_db;"
psql -U postgres -c "CREATE DATABASE campaigns_db;"
npm run migrate:up
```

### Issue: Port 5000 is already in use

**Cause:** Another process is using the port

**Solution:**
```bash
# Option 1: Change port in .env
PORT=5001

# Option 2: Kill the process (macOS/Linux)
lsof -ti:5000 | xargs kill -9

# Option 2: Kill the process (Windows PowerShell)
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

## 📝 Creating Custom Migrations

To add new database tables or modify schema:

```bash
npm run migrate:create add_custom_features
```

This creates a file in `migrations/` that you can edit with your SQL.

## 🌐 Connecting Frontend

Update your React frontend API calls:

```javascript
// Use environment variable or constant
const API_BASE_URL = 'http://localhost:5000/api';

// Example fetch with auth
const response = await fetch(`${API_BASE_URL}/campaigns`, {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
});
```

## 📚 Next Steps

1. ✅ Backend API is running
2. 🔗 Connect frontend to backend API
3. 📈 Add more endpoints as needed
4. 🚀 Deploy to production

## 🆘 Getting Help

- Check `README.md` for API documentation
- Review `openapi.yaml` for complete API spec
- Import `postman_collection.json` for testing
- Check server logs for error messages

---

**Happy coding! 🚀**
