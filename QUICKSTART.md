# Interior & Architecture Design Website - Quick Start Guide

## 🎯 Project Status

### ✅ Completed
- **Backend API** (100% Complete)
  - All models, controllers, routes created
  - Authentication system with JWT
  - File upload handling
  - Email notification system
  - MongoDB integration

- **Frontend Structure** (Partially Complete)
  - Project setup
  - Main App component with routing
  - Navbar component (responsive)
  - Footer component (dynamic)
  - Home page (complete with all sections)
  - Modern CSS design system

### 🚧 Remaining Work
- Architecture & Interior page
- Category Listing page
- Project Details page
- About page
- Contact page
- Admin Panel (complete application)

## 🚀 Quick Start Instructions

### Step 1: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 2: Configure Environment

The `.env` file is already created. Update these values:

1. **MongoDB**: If you don't have MongoDB installed locally, use MongoDB Atlas:
   - Go to https://www.mongodb.com/cloud/atlas
   - Create a free cluster
   - Get your connection string
   - Update `MONGODB_URI` in `.env`

2. **Email (Gmail)**:
   - Enable 2-Step Verification in your Google Account
   - Generate an App Password: https://myaccount.google.com/apppasswords
   - Update `EMAIL_USER` and `EMAIL_PASS` in `.env`

### Step 3: Start Backend

```bash
cd backend
npm start
```

You should see:
```
✅ MongoDB Connected Successfully
🚀 Server is running on port 5000
```

### Step 4: Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Step 5: Create Frontend Environment File

Create `frontend/.env`:
```
REACT_APP_API_URL=http://52.66.134.139:5002/api
```

### Step 6: Start Frontend

```bash
cd frontend
npm start
```

The website will open at `http://localhost:3000`

## 📝 What You'll See

### Home Page Features:
1. **Banner Slider** - Dynamic hero images (you'll need to add via admin panel)
2. **About Section** - Company information
3. **Team Carousel** - Team members slider
4. **Contact Form** - Working inquiry form with email notifications

## 🔑 Admin Access

### Default Credentials:
- **Email**: admin@example.com
- **Password**: admin123

**⚠️ IMPORTANT**: Change these credentials after first login!

## 📊 Testing the System

### 1. Test Backend API

Open your browser or Postman:

**Health Check**:
```
GET http://52.66.134.139:5002/api/health
```

**Login**:
```
POST http://52.66.134.139:5002/api/auth/login
Body: {
  "email": "admin@example.com",
  "password": "admin123"
}
```

You'll receive a JWT token. Use this token for protected routes:
```
Authorization: Bearer YOUR_TOKEN_HERE
```

### 2. Add Sample Data

Use Postman or create the admin panel to add:

**Upload Banner**:
```
POST http://52.66.134.139:5002/api/banners
Headers: Authorization: Bearer YOUR_TOKEN
Body (form-data):
  - image: [select image file]
  - title: "Welcome to Our Studio"
```

**Create Category**:
```
POST http://52.66.134.139:5002/api/categories
Headers: Authorization: Bearer YOUR_TOKEN
Body (form-data):
  - image: [select image file]
  - title: "Home Interior"
  - description: "Residential interior design projects"
```

**Add Team Member**:
```
POST http://52.66.134.139:5002/api/team
Headers: Authorization: Bearer YOUR_TOKEN
Body (form-data):
  - image: [select image file]
  - name: "John Doe"
  - designation: "Lead Designer"
  - description: "Expert in modern interior design"
```

### 3. Test Contact Form

Go to `http://localhost:3000` and scroll to the contact form.
Fill it out and submit. You should receive:
- Email to admin
- Confirmation email to user
- Success message on the website

## 🎨 Customization

### Colors
Edit `frontend/src/index.css` and modify CSS variables:
```css
:root {
  --primary: #2C3E50;
  --secondary: #E67E22;
  --accent: #3498DB;
}
```

### Fonts
Currently using:
- Headings: 'Playfair Display'
- Body: 'Inter'

Change in `frontend/src/index.css`

## 📱 Pages Overview

### Completed:
- ✅ Home (`/`) - Banner, About, Team, Contact Form

### To Create:
- 🚧 Architecture & Interior (`/architecture-interior`) - Category cards grid
- 🚧 Category Listing (`/category/:slug`) - Projects in category
- 🚧 Project Details (`/project/:slug`) - Full project with gallery
- 🚧 About (`/about`) - Full about page
- 🚧 Contact (`/contact`) - Dedicated contact page

### Admin Panel (Separate App):
- 🚧 Login
- 🚧 Dashboard
- 🚧 All management pages

## 🐛 Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running locally, OR
- Use MongoDB Atlas cloud database

### Email Not Sending
- Check Gmail App Password is correct
- Make sure 2-Step Verification is enabled
- Check spam folder

### Port Already in Use
Backend (5000):
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

Frontend (3000):
```bash
# Use different port
set PORT=3001 && npm start
```

### CORS Errors
- Backend already has CORS enabled
- Make sure frontend is calling correct API URL

## 📦 Project Structure

```
interior-project/
├── backend/                 ✅ Complete
│   ├── config/             ✅ DB & Email config
│   ├── models/             ✅ All 8 models
│   ├── controllers/        ✅ All controllers
│   ├── routes/             ✅ All routes
│   ├── middleware/         ✅ Auth & Upload
│   ├── uploads/            📁 Image storage
│   ├── .env                ✅ Environment vars
│   ├── server.js           ✅ Express server
│   └── package.json        ✅ Dependencies
│
├── frontend/               🚧 Partial
│   ├── public/            ✅ HTML template
│   ├── src/
│   │   ├── components/    ✅ Navbar, Footer
│   │   ├── pages/         🚧 Home (complete), others pending
│   │   ├── services/      ✅ API service
│   │   ├── App.js         ✅ Main app
│   │   ├── index.css      ✅ Global styles
│   │   └── index.js       ✅ Entry point
│   └── package.json       ✅ Dependencies
│
└── admin/                  ❌ Not started
    └── (To be created)
```

## 🎯 Next Steps

1. **Test Current Setup**:
   - Start backend
   - Start frontend
   - View home page
   - Test contact form

2. **Add Sample Data**:
   - Use Postman to add banners
   - Add team members
   - Create categories
   - Add projects

3. **Complete Remaining Pages**:
   - Architecture & Interior page
   - Category listing
   - Project details
   - About page
   - Contact page

4. **Build Admin Panel**:
   - Create new React app
   - Implement all admin pages
   - Add authentication
   - Connect to backend API

5. **Deploy**:
   - Backend → Railway/Render
   - Frontend → Vercel/Netlify
   - Database → MongoDB Atlas

## 📞 Need Help?

Check these files for reference:
- `README.md` - Full project documentation
- `IMPLEMENTATION.md` - Detailed implementation guide
- Backend code - Fully commented
- Frontend code - Component examples

## 🎉 You're Ready!

The foundation is complete. Follow the steps above to:
1. Start the backend
2. Start the frontend
3. See the home page in action
4. Add your content via API
5. Complete remaining pages

Good luck with your Interior & Architecture Design website! 🏠✨
