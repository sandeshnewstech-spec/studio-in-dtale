# 🎛️ Admin Panel - Interior & Architecture Design

## Overview

This is the **Admin Panel** for the Interior & Architecture Design website. It provides a complete Content Management System (CMS) to manage all website content dynamically.

## ✨ Features

- ✅ **Secure Authentication** - JWT-based login system
- ✅ **Dashboard** - Statistics and recent inquiries overview
- ✅ **Banner Management** - Upload and manage hero banners
- ✅ **About Management** - Edit company information
- ✅ **Team Management** - Add/edit/delete team members
- ✅ **Category Management** - Manage project categories
- ✅ **Project Management** - Add projects with image galleries
- ✅ **Contact Management** - Update contact information
- ✅ **Inquiry Management** - View and manage contact form submissions
- ✅ **Responsive Design** - Works on all devices
- ✅ **Modern UI** - Clean, professional interface

## 🚀 Quick Start

### 1. Install Dependencies

```bash
cd admin
npm install
```

### 2. Configure Environment

The `.env` file is already created with:
```
REACT_APP_API_URL=http://52.66.134.139:5002/api
PORT=3001
```

### 3. Start Admin Panel

```bash
npm start
```

Admin panel will open at: `http://localhost:3001`

## 🔑 Login Credentials

**Default Admin:**
- **Email:** admin@example.com
- **Password:** admin123

**⚠️ IMPORTANT:** Change these credentials after first login!

## 📊 Admin Pages

### 1. Dashboard (`/`)
- View statistics (banners, team, categories, projects, inquiries)
- See recent inquiries
- Quick overview of all content

### 2. Banners (`/banners`)
- Upload banner images
- View all banners
- Delete banners
- **Status:** ✅ Fully Implemented

### 3. About Us (`/about`)
- Edit company title and description
- Update mission and vision
- Upload/change about image
- **Status:** ✅ Fully Implemented

### 4. Team (`/team`)
- Add team members with photos
- Edit member details
- Delete team members
- **Status:** 🚧 Template Ready (needs implementation)

### 5. Categories (`/categories`)
- Create project categories
- Upload category images
- Edit/delete categories
- **Status:** 🚧 Template Ready (needs implementation)

### 6. Projects (`/projects`)
- Add projects with details
- Upload thumbnail and gallery images
- Assign to categories
- Edit/delete projects
- **Status:** 🚧 Template Ready (needs implementation)

### 7. Contact (`/contact`)
- Update email, phone, address
- Set Google Maps URL
- Update social media links
- **Status:** 🚧 Template Ready (needs implementation)

### 8. Inquiries (`/inquiries`)
- View all contact form submissions
- Mark as read/replied
- Delete inquiries
- **Status:** 🚧 Template Ready (needs implementation)

## 🎨 UI Components

### Implemented:
- ✅ Login Page
- ✅ Admin Layout with Sidebar
- ✅ Dashboard with Stats Cards
- ✅ Data Tables
- ✅ Forms with Validation
- ✅ Modal Dialogs
- ✅ File Upload
- ✅ Alert Messages
- ✅ Loading Spinners
- ✅ Responsive Navigation

## 📝 How to Extend

### Adding a New Page

1. Create page component in `src/pages/YourPage.js`
2. Add route in `src/App.js`
3. Add menu item in `src/components/AdminLayout.js`

### Example - Team Management (Full Implementation)

```javascript
// src/pages/Team.js
import React, { useState, useEffect } from 'react';
import api from '../services/api';

const Team = () => {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    designation: '',
    description: '',
  });

  useEffect(() => {
    fetchTeam();
  }, []);

  const fetchTeam = async () => {
    try {
      const response = await api.get('/team');
      setTeam(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('image', selectedFile);
    data.append('name', formData.name);
    data.append('designation', formData.designation);
    data.append('description', formData.description);

    try {
      await api.post('/team', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setShowModal(false);
      fetchTeam();
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this team member?')) {
      try {
        await api.delete(`/team/${id}`);
        fetchTeam();
      } catch (error) {
        console.error('Error:', error);
      }
    }
  };

  // ... rest of component (similar to Banners.js)
};
```

## 🔧 API Integration

All API calls use the `api` service from `src/services/api.js`:

```javascript
import api from '../services/api';

// GET request
const data = await api.get('/endpoint');

// POST with JSON
const result = await api.post('/endpoint', { key: 'value' });

// POST with FormData (file upload)
const formData = new FormData();
formData.append('file', file);
const result = await api.post('/endpoint', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
});

// PUT request
const result = await api.put('/endpoint/:id', data);

// DELETE request
await api.delete('/endpoint/:id');
```

## 🎯 Development Status

### ✅ Completed:
- Project setup
- Authentication system
- Admin layout with sidebar
- Dashboard with statistics
- Banners management (full CRUD)
- About management (full CRUD)
- API service with JWT interceptors
- Responsive design
- Modern UI components

### 🚧 To Complete:
- Team management (CRUD operations)
- Categories management (CRUD operations)
- Projects management (CRUD with galleries)
- Contact management (update operations)
- Inquiries management (view and manage)

**Note:** All placeholder pages have the same structure as Banners and About pages. Simply copy the pattern and adjust for each entity.

## 📱 Responsive Design

- Desktop: Full sidebar navigation
- Tablet: Collapsible sidebar
- Mobile: Hamburger menu with slide-out sidebar

## 🎨 Customization

### Colors

Edit `src/index.css`:
```css
:root {
  --primary: #667eea;
  --secondary: #764ba2;
  --success: #10b981;
  --danger: #ef4444;
}
```

### Logo/Branding

Edit `src/components/AdminLayout.js`:
```jsx
<h2>Your Company Name</h2>
```

## 🚀 Production Build

```bash
npm run build
```

Deploy the `build` folder to:
- Vercel
- Netlify
- AWS S3
- Any static hosting

## 📞 Support

Refer to the main project documentation:
- `../README.md` - Project overview
- `../QUICKSTART.md` - Setup guide
- `../IMPLEMENTATION.md` - Technical details

## 🎉 You're Ready!

The admin panel is set up and ready to use. Login with the default credentials and start managing your website content!

**Admin URL:** `http://localhost:3001`
