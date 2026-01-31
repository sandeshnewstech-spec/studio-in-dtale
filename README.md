# Interior & Architecture Design Website

A modern, full-stack Interior & Architecture Design website with dynamic content management.

## 🚀 Tech Stack

- **Frontend**: React.js with React Router
- **Backend**: Node.js + Express.js
- **Database**: MongoDB
- **Admin Panel**: React.js (Dynamic CMS)
- **Email**: Nodemailer
- **Image Upload**: Multer
- **Authentication**: JWT

## 📁 Project Structure

```
interior-project/
├── backend/              # Node.js + Express API
│   ├── config/          # Database & environment config
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── controllers/     # Business logic
│   ├── middleware/      # Auth & validation
│   ├── uploads/         # Uploaded images
│   └── server.js        # Entry point
├── frontend/            # React.js main website
│   ├── public/
│   └── src/
│       ├── components/  # Reusable components
│       ├── pages/       # Page components
│       ├── services/    # API calls
│       └── App.js
└── admin/               # React.js admin panel
    ├── public/
    └── src/
        ├── components/
        ├── pages/
        └── App.js
```

## 🎯 Features

### Main Website
- **Dynamic Menu**: 4 menu items (Home, Architecture & Interior, About Us, Contact Us)
- **Home Page**:
  - Hero Banner (dynamic images)
  - About Us Section (dynamic content)
  - Our Team Section (carousel with team cards)
  - Contact & Inquiry Section (map, details, form)
- **Architecture & Interior Page**:
  - Category Cards (4 categories in grid)
  - Category Listing (projects by category)
  - Project Details (gallery + description)
- **About Us Page**: Fully dynamic content
- **Contact Us Page**: Map, details, inquiry form

### Admin Panel
- **Authentication**: Secure login
- **Dashboard**: Overview statistics
- **Banner Management**: Upload/delete banner images
- **About Us Management**: Edit content & images
- **Team Management**: Add/edit/delete team members
- **Category Management**: Manage project categories
- **Project Management**: Add/edit/delete projects with galleries
- **Contact Details**: Update contact information
- **Inquiry Management**: View all inquiries

### Email System
- Admin notification on new inquiry
- User confirmation email

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/interior-design
JWT_SECRET=your_jwt_secret_key_here
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=admin123
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
FRONTEND_URL=http://localhost:3000
```

Start backend:
```bash
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

### Admin Panel Setup

```bash
cd admin
npm install
npm start
```

## 🔑 Default Admin Credentials

- **Email**: admin@example.com
- **Password**: admin123

**⚠️ Change these credentials after first login!**

## 📡 API Endpoints

### Public APIs
- `GET /api/banners` - Get all banners
- `GET /api/about` - Get about us content
- `GET /api/team` - Get all team members
- `GET /api/categories` - Get all categories
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get project details
- `GET /api/contact` - Get contact details
- `POST /api/inquiries` - Submit inquiry

### Admin APIs (Protected)
- `POST /api/auth/login` - Admin login
- `POST /api/banners` - Upload banner
- `DELETE /api/banners/:id` - Delete banner
- `PUT /api/about` - Update about us
- `POST /api/team` - Add team member
- `PUT /api/team/:id` - Update team member
- `DELETE /api/team/:id` - Delete team member
- `POST /api/categories` - Add category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category
- `POST /api/projects` - Add project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project
- `GET /api/inquiries` - Get all inquiries

## 🎨 Design Features

- Modern, responsive UI/UX
- Smooth animations and transitions
- Image carousels and galleries
- Google Maps integration
- Mobile-friendly design
- Premium aesthetics with gradients and modern typography

## 📧 Email Configuration

For Gmail, enable "App Passwords":
1. Go to Google Account Settings
2. Security → 2-Step Verification
3. App Passwords → Generate new password
4. Use this password in EMAIL_PASS

## 🚀 Deployment

### Backend
- Deploy to Heroku, Railway, or DigitalOcean
- Use MongoDB Atlas for production database

### Frontend & Admin
- Deploy to Vercel, Netlify, or AWS S3

## 📝 License

MIT License
