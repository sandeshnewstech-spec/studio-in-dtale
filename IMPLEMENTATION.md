# Interior & Architecture Design Website - Implementation Guide

## ✅ Completed Backend Structure

### Models Created
- ✅ Admin.js - Admin authentication with password hashing
- ✅ Banner.js - Hero/banner image management
- ✅ About.js - About Us page content
- ✅ Team.js - Team members management
- ✅ Category.js - Project categories (Home, Office, Hotel, Showroom)
- ✅ Project.js - Projects with galleries and details
- ✅ Contact.js - Contact information and social media
- ✅ Inquiry.js - Contact form submissions

### Controllers Created
- ✅ authController.js - Login, profile management, password change
- ✅ bannerController.js - CRUD operations for banners
- ✅ aboutController.js - Get/Update about content
- ✅ teamController.js - Full CRUD for team members
- ✅ categoryController.js - Full CRUD for categories
- ✅ projectController.js - Full CRUD for projects with image galleries
- ✅ contactController.js - Get/Update contact details
- ✅ inquiryController.js - Create inquiries + email notifications

### Routes Created
- ✅ auth.js - Authentication endpoints
- ✅ banners.js - Banner management
- ✅ about.js - About Us management
- ✅ team.js - Team management
- ✅ categories.js - Category management
- ✅ projects.js - Project management with multi-file upload
- ✅ contact.js - Contact management
- ✅ inquiries.js - Inquiry management

### Middleware Created
- ✅ auth.js - JWT authentication
- ✅ upload.js - Multer file upload with validation

### Configuration
- ✅ db.js - MongoDB connection
- ✅ email.js - Nodemailer email service
- ✅ server.js - Express server setup
- ✅ .env - Environment variables

## 🚧 Frontend Structure (To Be Implemented)

### Main Website (React.js)

#### Pages
1. **Home Page** (`/`)
   - Banner/Hero Section (dynamic images from API)
   - About Us Section (dynamic content)
   - Our Team Section (carousel with team cards)
   - Contact & Inquiry Section (map, details, form)

2. **Architecture & Interior Page** (`/architecture-interior`)
   - Category Cards Grid (4 cards: Home, Office, Hotel, Showroom)
   - Click on category → navigate to category listing

3. **Category Listing Page** (`/category/:slug`)
   - List of projects in selected category
   - Each project shows thumbnail + short description
   - Click on project → navigate to project details

4. **Project Details Page** (`/project/:slug`)
   - Image gallery (multiple images)
   - Full project description
   - Project metadata (location, area, year, client)

5. **About Us Page** (`/about`)
   - Fully dynamic content from API
   - Mission & Vision
   - Images

6. **Contact Us Page** (`/contact`)
   - Google Maps integration
   - Contact details (dynamic)
   - Inquiry form
   - Social media links

#### Components
- **Navbar** - Dynamic menu with 4 items
- **Footer** - Contact info, social links
- **BannerSlider** - Hero image carousel
- **TeamCarousel** - Team members slider
- **ProjectCard** - Project thumbnail card
- **CategoryCard** - Category card
- **InquiryForm** - Contact form with validation
- **Loader** - Loading spinner

#### Services
- **api.js** - Axios instance with base URL
- **bannerService.js** - Fetch banners
- **aboutService.js** - Fetch about content
- **teamService.js** - Fetch team members
- **categoryService.js** - Fetch categories
- **projectService.js** - Fetch projects
- **contactService.js** - Fetch contact details
- **inquiryService.js** - Submit inquiry

### Admin Panel (React.js)

#### Pages
1. **Login** (`/admin/login`)
   - Email/password authentication
   - JWT token storage

2. **Dashboard** (`/admin/dashboard`)
   - Statistics overview
   - Recent inquiries
   - Quick actions

3. **Banner Management** (`/admin/banners`)
   - Upload banner images
   - Reorder banners
   - Delete banners

4. **About Management** (`/admin/about`)
   - Edit about content
   - Upload/change image
   - Update mission & vision

5. **Team Management** (`/admin/team`)
   - Add team members
   - Edit team member details
   - Delete team members
   - Reorder team members

6. **Category Management** (`/admin/categories`)
   - Add categories
   - Edit category details
   - Delete categories (with validation)

7. **Project Management** (`/admin/projects`)
   - Add projects with thumbnail + gallery
   - Edit project details
   - Delete projects
   - Assign to categories

8. **Contact Management** (`/admin/contact`)
   - Update contact details
   - Update map URL
   - Update social media links

9. **Inquiry Management** (`/admin/inquiries`)
   - View all inquiries
   - Mark as read/replied
   - Delete inquiries

10. **Profile** (`/admin/profile`)
    - Update admin profile
    - Change password

#### Components
- **AdminNavbar** - Admin navigation
- **Sidebar** - Admin menu
- **ProtectedRoute** - Auth guard
- **Table** - Data table component
- **Form** - Reusable form component
- **ImageUpload** - Image upload component
- **Modal** - Confirmation modal

## 📦 Installation Steps

### 1. Backend Setup

```bash
cd backend
npm install
```

Update `.env` file with your credentials:
- MongoDB URI
- Email credentials (Gmail App Password)
- JWT secret

Start backend:
```bash
npm start
```

Backend will run on: `http://52.66.134.139:5002`

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend will run on: `http://localhost:3000`

### 3. Admin Panel Setup

```bash
cd admin
npm install
npm start
```

Admin panel will run on: `http://localhost:3001`

## 🎨 Design Guidelines

### Color Scheme
- Primary: #2C3E50 (Dark Blue-Gray)
- Secondary: #E67E22 (Orange)
- Accent: #3498DB (Blue)
- Background: #ECF0F1 (Light Gray)
- Text: #2C3E50 (Dark)

### Typography
- Headings: 'Playfair Display', serif
- Body: 'Inter', sans-serif

### UI/UX Features
- Smooth scrolling
- Fade-in animations
- Hover effects on cards
- Responsive grid layouts
- Mobile-first design
- Loading states
- Error handling
- Toast notifications

## 🔐 Security Features

- JWT authentication for admin
- Password hashing with bcrypt
- File upload validation
- CORS configuration
- Input sanitization
- Protected routes

## 📧 Email Configuration

For Gmail:
1. Enable 2-Step Verification
2. Generate App Password
3. Use App Password in EMAIL_PASS

## 🚀 Deployment

### Backend
- Deploy to Railway, Render, or Heroku
- Use MongoDB Atlas for database
- Set environment variables

### Frontend & Admin
- Deploy to Vercel or Netlify
- Update API base URL in production

## 📝 API Documentation

All API endpoints are documented in the README.md file.

## 🧪 Testing

Test the following workflows:
1. Admin login
2. Upload banner images
3. Create categories
4. Create projects with galleries
5. Submit inquiry (check email)
6. Update about content
7. Manage team members

## 🎯 Next Steps

1. Complete frontend React components
2. Implement admin panel
3. Add Google Maps integration
4. Test email functionality
5. Add image optimization
6. Implement SEO meta tags
7. Add analytics
8. Performance optimization
9. Security audit
10. Deploy to production

## 📞 Support

For issues or questions, refer to the documentation or check the code comments.
