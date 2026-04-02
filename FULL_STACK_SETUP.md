# Full-Stack Campaign Management Application - Setup Guide

This is a complete full-stack application for managing advertising campaigns. It consists of a React frontend and a Node.js/Express REST API backend.

## 📁 Project Structure

```
full-stack-task/
├── src/                        # React frontend application
│   ├── components/            # React components
│   ├── App.jsx               # Main app component
│   └── main.jsx              # React entry point
├── backend/                   # Express REST API
│   ├── src/                  # API source code
│   ├── migrations/           # Database migrations
│   ├── package.json         # API dependencies
│   └── README.md            # API documentation
├── public/                  # Static assets
├── package.json            # Frontend dependencies
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS config
└── README.md              # Frontend documentation
```

## 🛠️ Prerequisites

Install the following before starting:

1. **Node.js** (v18+) - https://nodejs.org/
2. **PostgreSQL** (v12+) - https://www.postgresql.org/download/
3. **npm** (comes with Node.js)
4. **Git** (optional but recommended)

## 🚀 Quick Start (All-in-One)

### Step 1: Setup Backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your PostgreSQL credentials
npm run migrate:up
npm run dev
```

**Expected output:**
```
✅ Server is running on http://localhost:5000
```

### Step 2: Setup Frontend (in a new terminal)

```bash
cd ..
npm install
npm run dev
```

**Expected output:**
```
  VITE v8.0.1  ready in 234 ms

  ➜  Local:   http://localhost:5173/
```

### Step 3: Access the Application

- **Frontend:** http://localhost:5173
- **API:** http://localhost:5000/api
- **API Docs:** Check `backend/openapi.yaml`

## 📊 Application Architecture

### Frontend (React + Vite + Tailwind)

**Features:**
- ✅ Campaign Dashboard with KPI metrics
- ✅ Campaign filtering, sorting, pagination
- ✅ Performance charts (30-day trends)
- ✅ AI-Assisted Creative Brief Builder (4-step form)
- ✅ PDF export for creative direction
- ✅ Dark mode support
- ✅ Fully responsive (mobile-first design)
- ✅ Sidebar navigation with client/campaign lists

**Components:**
- `Dashboard.jsx` - Main dashboard view
- `KPICard.jsx` - Metric cards
- `CampaignTable.jsx` - Sortable data table
- `PerformanceChart.jsx` - Recharts visualization
- `Sidebar.jsx` - Navigation sidebar
- `CreativeBriefBuilder.jsx` - Multi-step form
- `AIOutputDisplay.jsx` - PDF-exportable output

### Backend (Express + PostgreSQL)

**Features:**
- ✅ RESTful API with 6 endpoints
- ✅ JWT authentication
- ✅ CRUD operations for campaigns
- ✅ Pagination, filtering, sorting
- ✅ Input validation
- ✅ Rate limiting
- ✅ Database migrations
- ✅ Error handling

**Endpoints:**
```
POST   /api/auth/login              - Get JWT token
GET    /api/campaigns              - List campaigns
POST   /api/campaigns              - Create campaign
GET    /api/campaigns/:id          - Get campaign
PUT    /api/campaigns/:id          - Update campaign
DELETE /api/campaigns/:id          - Delete campaign
```

## 🔗 Frontend-Backend Integration

### Current State

The frontend uses **mock data** from `src/data/campaigns.json`. To connect to the real API:

### Step 1: Replace Mock Data with API Calls

Edit `src/components/Dashboard.jsx`:

```javascript
// Instead of importing mock data:
// import campaigns from '../data/campaigns.json'

// Use API calls:
const fetchCampaigns = async () => {
  try {
    const token = localStorage.getItem('authToken');
    const response = await fetch('http://localhost:5000/api/campaigns', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (!response.ok) throw new Error('Failed to fetch');
    const data = await response.json();
    setCampaigns(data.data.campaigns);
  } catch (error) {
    console.error('Error fetching campaigns:', error);
  }
};
```

### Step 2: Implement Login Flow

Add authentication to `src/App.jsx`:

```javascript
const handleLogin = async (email, password) => {
  const response = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  
  const data = await response.json();
  localStorage.setItem('authToken', data.data.token);
  setIsAuthenticated(true);
};
```

### Step 3: Create an API Service

Create `src/services/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:5000/api';

export const apiCall = async (endpoint, options = {}) => {
  const token = localStorage.getItem('authToken');
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { 'Authorization': `Bearer ${token}` }),
    ...options.headers
  };
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers
  });
  
  if (!response.ok) throw new Error(`API error: ${response.statusCode}`);
  return response.json();
};

// Usage:
// const campaigns = await apiCall('/campaigns');
// const campaign = await apiCall('/campaigns/1');
// await apiCall('/campaigns', { method: 'POST', body: JSON.stringify(data) });
```

## 🧪 Testing the Integration

### Using Postman

1. Open `backend/postman_collection.json` in Postman
2. Login to get a token
3. Copy the token
4. Update authorization header: `Authorization: Bearer <TOKEN>`
5. Test all endpoints

### Using Browser Console

```javascript
// Test API from React dev tools console:
const token = localStorage.getItem('authToken');
fetch('http://localhost:5000/api/campaigns', {
  headers: { 'Authorization': `Bearer ${token}` }
})
  .then(r => r.json())
  .then(d => console.log(d));
```

## 🔐 Authentication Flow

1. User enters credentials on login page
2. Frontend sends POST to `/api/auth/login`
3. Backend returns JWT token
4. Frontend stores token in localStorage
5. Frontend includes token in all subsequent requests
6. Backend verifies token before processing

**Demo credentials:**
- Email: `admin@example.com`
- Password: `demo123`

## 📱 Frontend Features

### Dashboard Tab
- Real-time KPI metrics (total campaigns, spend, ROI)
- Client filtering and selection
- Campaign status indicators
- 30-day performance chart
- Campaign performance table with sorting
- Date range picker

### Creative Brief Tab
- 4-step form builder:
  - Step 1: Client Information
  - Step 2: Campaign Objective & Budget
  - Step 3: Creative Preferences
  - Step 4: Review & Submit
- AI output generation (simulated)
- PDF export functionality
- Progress indicator
- Field validation

## 🌙 Dark Mode

The app supports full dark mode:
- Toggle in top navigation
- Persisted to localStorage
- Entire UI themed (light/dark)
- Smooth transitions

## 📱 Responsive Design

- **Mobile** (<640px) - Single column, collapsed sidebar
- **Tablet** (640-1024px) - Optimized spacing
- **Desktop** (>1024px) - Full layout with sidebar

## 🚀 Deployment

### Frontend Deployment (Vercel/Netlify)

```bash
npm run build
# Then deploy the dist/ folder
```

### Backend Deployment (Heroku/Railway)

1. Set environment variables on hosting platform
2. Ensure PostgreSQL is available
3. Run migrations on deployment
4. Deploy from `backend/` directory

## ⚙️ Environment Configuration

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_NODE_ENV=development
```

### Backend (.env)
```
NODE_ENV=development
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=campaigns_db
DB_USER=postgres
DB_PASSWORD=postgres
JWT_SECRET=your_secret_key
FRONTEND_URL=http://localhost:5173
```

## 📊 Database Setup

### Create Database

```bash
# Using psql
psql -U postgres -c "CREATE DATABASE campaigns_db;"

# Or using pgAdmin GUI
```

### Run Migrations

```bash
cd backend
npm run migrate:up
```

### Verify Setup

```bash
psql -U postgres -d campaigns_db -c "SELECT * FROM campaigns;"
```

## 🐛 Troubleshooting

### Frontend Issues

**Issue: "Cannot GET /"**
- Make sure `npm run dev` is running
- Check Vite is on port 5173

**Issue: "Failed to fetch" in console**
- Backend not running - run `npm run dev` in backend folder
- CORS issue - check `FRONTEND_URL` in `.env`
- Token missing - user must login first

### Backend Issues

**Issue: "connect ECONNREFUSED 127.0.0.1:5432"**
- PostgreSQL not running
- Check `.env` database credentials
- Verify database exists

**Issue: "duplicate key value violates unique constraint"**
- Campaign name already exists
- Use unique names or clean database

### Integration Issues

**Issue: 401 Unauthorized**
- Token expired - user needs to login again
- Token invalid - check JWT_SECRET in `.env`
- Token missing - Authorization header not sent

**Issue: CORS errors**
- `FRONTEND_URL` in `.env` doesn't match actual frontend URL
- Check backend CORS configuration

## 📚 Documentation Files

1. **README.md** (root) - Frontend documentation
2. **backend/README.md** - API documentation
3. **backend/SETUP.md** - Detailed backend setup
4. **backend/openapi.yaml** - API specification
5. **backend/postman_collection.json** - API testing

## 📈 Development Workflow

### Starting Development

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend (new terminal)
cd ..
npm run dev
```

### Making Changes

- **Frontend changes** - Auto-reload with Vite
- **Backend changes** - Auto-restart with nodemon
- **Database changes** - Create new migration and run `npm run migrate:up`

### Creating New Features

1. Design API endpoint in backend
2. Create database schema if needed
3. Implement controller logic
4. Create route
5. Test with Postman
6. Implement frontend component
7. Connect to API

## 🚀 Next Steps

1. ✅ Run both frontend and backend
2. ✅ Test login functionality
3. ✅ Verify campaign data loads
4. ✅ Test CRUD operations
5. Review code and customize as needed
6. Deploy to production

## 📞 Support

For issues:
1. Check documentation files
2. Verify all prerequisites are installed
3. Check terminal output for error messages
4. Ensure PostgreSQL is running
5. Verify `.env` configuration
6. Check network connectivity

---

**Happy Development! 🚀**
