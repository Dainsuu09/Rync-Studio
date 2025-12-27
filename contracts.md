# Rync Studio - API Contracts & Integration Plan

## Current State (Frontend with Mock Data)

### Mock Data Files
- `/app/frontend/src/mockData.js` - Contains all mock data
  - heroImages
  - featuredProjects (11 projects)
  - services
  - workProcess
  - testimonials  
  - pricingPlans
  - valueHighlights
  - whyChooseUs
  - socialLinks
  - companyEmail

### Frontend Components Using Mock Data
1. **Contact.jsx** - Contact form (mock submission to console & toast)
2. **Newsletter.jsx** - Newsletter subscription (mock submission to console & toast)

## Backend Implementation Plan

### 1. Database Models (MongoDB)

#### ContactInquiry Model
```python
{
  "id": str (UUID),
  "name": str (required),
  "email": str (required, validated),
  "phone": str (optional),
  "projectType": str (required),
  "budget": str (optional),
  "message": str (required),
  "status": str (enum: "new", "in-progress", "completed"),
  "createdAt": datetime,
  "updatedAt": datetime
}
```

#### NewsletterSubscriber Model
```python
{
  "id": str (UUID),
  "email": str (required, unique, validated),
  "subscribedAt": datetime,
  "status": str (enum: "active", "unsubscribed"),
  "ipAddress": str (optional)
}
```

#### AdminUser Model
```python
{
  "id": str (UUID),
  "username": str (required, unique),
  "email": str (required, unique),
  "passwordHash": str (required),
  "role": str (enum: "admin", "superadmin"),
  "createdAt": datetime,
  "lastLogin": datetime
}
```

### 2. API Endpoints

#### Public Endpoints
- `POST /api/contact` - Submit contact form
  - Request: { name, email, phone, projectType, budget, message }
  - Response: { success: true, message: "Contact form submitted", id: "..." }
  - Validation: email format, required fields

- `POST /api/newsletter/subscribe` - Subscribe to newsletter
  - Request: { email }
  - Response: { success: true, message: "Subscribed successfully" }
  - Validation: email format, check for duplicates

#### Admin Auth Endpoints
- `POST /api/admin/login` - Admin login
  - Request: { username, password }
  - Response: { token: "JWT_TOKEN", user: {...} }
  - Security: JWT token generation, password hashing (bcrypt)

- `POST /api/admin/logout` - Admin logout
  - Headers: Authorization: Bearer {token}
  - Response: { success: true }

#### Admin Protected Endpoints (Require JWT)
- `GET /api/admin/contacts` - Get all contact inquiries
  - Query params: ?page=1&limit=20&status=new
  - Response: { contacts: [...], total: 100, page: 1 }

- `GET /api/admin/contacts/:id` - Get specific inquiry
  - Response: { contact: {...} }

- `PATCH /api/admin/contacts/:id/status` - Update inquiry status
  - Request: { status: "in-progress" }
  - Response: { success: true, contact: {...} }

- `GET /api/admin/newsletters` - Get all newsletter subscribers
  - Query params: ?page=1&limit=20&status=active
  - Response: { subscribers: [...], total: 50 }

- `DELETE /api/admin/newsletters/:id` - Remove subscriber
  - Response: { success: true }

### 3. Security Implementation

- **CORS**: Already configured in server.py
- **Input Validation**: Use Pydantic models for all inputs
- **Rate Limiting**: Implement for public endpoints (optional for MVP)
- **JWT Authentication**: 
  - Secret key from environment variables
  - Token expiration: 24 hours
  - Middleware for protected routes
- **Password Hashing**: bcrypt with salt rounds
- **SQL Injection Prevention**: MongoDB queries are safe by default
- **XSS Prevention**: Input sanitization

### 4. Frontend Integration Changes

#### Files to Update:
1. `/app/frontend/src/components/Contact.jsx`
   - Replace mock submission with API call to `/api/contact`
   - Add error handling
   - Keep toast notifications

2. `/app/frontend/src/components/Newsletter.jsx`
   - Replace mock submission with API call to `/api/newsletter/subscribe`
   - Add error handling
   - Handle duplicate email error

#### New Files to Create:
1. `/app/frontend/src/pages/AdminLogin.jsx`
   - Admin login form
   - JWT token storage in localStorage

2. `/app/frontend/src/pages/AdminDashboard.jsx`
   - Protected route
   - Display contact inquiries in table
   - Display newsletter subscribers
   - Filter & pagination

3. `/app/frontend/src/contexts/AuthContext.jsx`
   - Manage authentication state
   - JWT token management
   - Protected route wrapper

4. `/app/frontend/src/utils/api.js`
   - Centralized API calls
   - Axios instance with interceptors
   - Token attachment to requests

### 5. Environment Variables

#### Backend (.env)
```
MONGO_URL=mongodb://localhost:27017/ (already exists)
DB_NAME=rync_studio (already exists)
JWT_SECRET=<generate secure random string>
JWT_EXPIRATION=86400
ADMIN_USERNAME=admin (for initial setup)
ADMIN_PASSWORD=<hash this on first run>
```

### 6. Testing Checklist

- [ ] Contact form submission (frontend → backend → database)
- [ ] Newsletter subscription (frontend → backend → database)
- [ ] Admin login (JWT generation)
- [ ] Admin dashboard (protected route)
- [ ] View contact inquiries
- [ ] Update inquiry status
- [ ] View newsletter subscribers
- [ ] Form validation (both frontend & backend)
- [ ] Error handling
- [ ] Dark mode compatibility for admin pages

### 7. Implementation Order

1. ✅ Frontend with mock data completed
2. Create database models in backend
3. Implement public API endpoints (contact, newsletter)
4. Test & integrate frontend with public APIs
5. Implement admin authentication (JWT)
6. Create admin dashboard backend APIs
7. Create admin frontend pages
8. Full integration testing
9. Security audit

## Notes
- All timestamps use UTC
- Email validation on both frontend and backend
- Admin dashboard should match Rync Studio design theme
- Mobile-responsive admin panel
- Toast notifications for all user actions
