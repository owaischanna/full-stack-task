# Campaign Management API

A robust RESTful API for managing advertising campaigns with JWT authentication, validation, pagination, and rate limiting.

## 📋 Features

- ✅ Full CRUD operations for campaigns
- 🔐 JWT-based authentication
- ✔️ Input validation and error handling
- 📄 Pagination, filtering, and sorting
- 🚦 Rate limiting (100 req/min per IP)
- 🗄️ PostgreSQL with connection pooling
- 🔄 Database migrations system
- 📚 RESTful design principles

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v18+)  
- PostgreSQL (v12+)
- npm or yarn

### 1. Initialize Database

```bash
# Create PostgreSQL database
createdb campaigns_db

# Or using psql:
psql -U postgres -c "CREATE DATABASE campaigns_db;"
```

### 2. Environment Configuration

```bash
# Copy .env.example to .env
cp .env.example .env

# Edit .env with your PostgreSQL credentials
```

Example `.env`:
```
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=campaigns_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRY=24h
FRONTEND_URL=http://localhost:5173
```

### 3. Install Dependencies

```bash
# From backend directory
npm install
```

### 4. Run Database Migrations

```bash
# Execute all pending migrations
npm run migrate:up
```

### 5. Start the Server

```bash
# Development mode (with hot reload)
npm run dev

# Production mode
npm start
```

The server will start on `http://localhost:5000`

## 📚 API Endpoints

### Authentication

**POST** `/api/auth/login`
- Login with demo credentials
- Request body:
  ```json
  {
    "email": "admin@example.com",
    "password": "demo123"
  }
  ```
- Returns JWT token

### Campaigns

All campaign endpoints require JWT authentication via `Authorization: Bearer <token>` header.

**GET** `/api/campaigns`
- List all campaigns with pagination, filtering, and sorting
- Query parameters:
  - `page` (default: 1)
  - `limit` (default: 10, max: 100)
  - `client_id` (optional)
  - `status` (optional: active, paused, completed, archived)
  - `sort` (default: created_at)
  - `order` (default: DESC)

**POST** `/api/campaigns`
- Create new campaign
- Request body:
  ```json
  {
    "name": "Summer Campaign",
    "client_id": 1,
    "objective": "awareness",
    "budget": 10000,
    "status": "active"
  }
  ```

**GET** `/api/campaigns/:id`
- Get single campaign with full metrics

**PUT** `/api/campaigns/:id`
- Update campaign (all fields optional)
- Request body:
  ```json
  {
    "name": "Updated Name",
    "objective": "conversion",
    "budget": 15000,
    "status": "paused"
  }
  ```

**DELETE** `/api/campaigns/:id`
- Soft delete a campaign (marks deleted_at timestamp)

## 🔐 Authentication Flow

1. **Login** at `/api/auth/login` with credentials
2. **Receive** JWT token in response
3. **Include** token in Authorization header: `Authorization: Bearer <token>`
4. **Make** authenticated requests to protected endpoints

## ⚠️ Error Handling

All errors follow standard format:
```json
{
  "success": false,
  "message": "Error description",
  "error": "ERROR_CODE",
  "details": ["Additional info"]
}
```

### Common Error Codes

- `MISSING_TOKEN` - No authentication token provided
- `INVALID_TOKEN` - Token is invalid or expired
- `MISSING_CREDENTIALS` - Email/password missing
- `INVALID_CREDENTIALS` - Wrong email or password
- `CAMPAIGN_NOT_FOUND` - Campaign with ID doesn't exist
- `VALIDATION_ERROR` - Input validation failed
- `DUPLICATE_CAMPAIGN` - Campaign name already exists

## 📊 Database Schema

### campaigns table
- `id` - UUID primary key
- `name` - Campaign name (unique)
- `client_id` - Client identifier
- `objective` - awareness | consideration | conversion
- `budget` - Campaign budget amount
- `spend` - Actual spending amount
- `status` - active | paused | completed | archived
- `created_at` - Timestamp
- `updated_at` - Timestamp
- `deleted_at` - Soft delete timestamp
- `created_by` - User who created
- `updated_by` - User who updated

## 🧪 Testing with Postman

1. Import `postman_collection.json` into Postman
2. Set `BASE_URL` variable to `http://localhost:5000`
3. Run Login request first to get token
4. Token will be automatically set for subsequent requests

## 🚀 Production Deployment

### Environment Changes

1. Set `NODE_ENV=production`
2. Change JWT_SECRET to a strong value
3. Update database credentials
4. Enable HTTPS
5. Configure proper CORS origins
6. Set reasonable rate limits
7. Enable database backups

### Performance Tips

- Use connection pooling (already configured)
- Add database indexes (migrations create them)
- Implement caching for frequently accessed data
- Use pagination for large datasets
- Monitor API usage with rate limiting

## 📝 Development Notes

- Database queries use parameterized queries to prevent SQL injection
- Soft deletes preserve data integrity for auditing
- JWT tokens expire after 24 hours (configurable)
- All endpoints validate input before processing
- Error messages are descriptive but secure

## 🤝 Contributing

When adding new features:
1. Create migration files in `/migrations` folder
2. Follow naming: `NNN_description.sql`
3. Add validation middleware for new endpoints
4. Update API documentation
5. Test with Postman collection

## 📄 License

ISC
