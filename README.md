# Campus Navigator - Silver Oak University

A modern, responsive campus navigation web application for Silver Oak University providing students with comprehensive campus information, departmental details, facilities, and a student portal.

---

## 📁 Project Structure

```
Campus-Navigator/
├── index.html              # Main HTML file (entry point)
├── css/
│   └── styles.css         # All CSS styling
├── js/
│   └── script.js          # All JavaScript functionality
├── images/                # Image assets
│   ├── building.png
│   ├── admissioncell.png
│   ├── library.png
│   ├── examhall.png
│   └── auditorium.png
├── README.md              # This file
└── docs/                  # (Optional) Documentation folder
```

---

## 📋 File Descriptions

### **index.html**
- Clean semantic HTML structure
- No inline CSS or JavaScript
- Organized by sections with comments
- Responsive meta tags included
- External stylesheet and script references

### **css/styles.css**
- All styling organized in one file
- CSS variables for easy theming (colors, spacing)
- Mobile-responsive design with media queries
- Organized sections with comments
- Smooth animations and transitions

### **js/script.js**
- Well-documented functions with JSDoc comments
- Organized into logical sections:
  - Navigation & Section Management
  - Table Toggle Functions
  - Parking Management
  - Student Portal Authentication
- DOMContentLoaded event for initialization

### **images/**
- All image assets referenced with relative paths
- Works on any device/operating system
- Supports all modern browsers

---

## 🚀 Features

### Campus Navigation
- **Admission Cell** - Program details and fees
- **Central Library** - Library rules and regulations
- **Canteen & Food** - 5 shops with different cuisines
- **Exam Halls** - Exam regulations
- **Auditorium** - Event venue information
- **Departments** - 5 departments with timetables
  - Computer Engineering
  - Mechanical Engineering
  - Electrical Engineering
  - Pharmacy
  - Fashion Designing
- **Parking Status** - Real-time parking availability
- **Student Portal** - Login and access student information

### Responsive Design
- Mobile-friendly interface
- Flexible grid layouts
- Touch-friendly buttons
- Optimized for all screen sizes

### Student Portal
- User authentication (Password: `sou@26`)
- Personal information display
- Gender selection (Male/Female)
- Gmail integration
- Attendance tracking
- Exam portal access
- Secure logout

---

## 🔧 How to Scale

### Adding New Features

#### 1. **Add a New Page/Section**
```html
<!-- In index.html -->
<div id="newSection" class="section">
    <h2>New Feature Title</h2>
    <!-- Content here -->
</div>
```

#### 2. **Add Navigation Button**
```html
<!-- In sidebar -->
<button class="nav-btn" onclick="show('newSection')">
    <i class="fas fa-icon-name"></i> New Feature
</button>
```

#### 3. **Add Styling**
```css
/* In css/styles.css */
#newSection {
    /* Your styles */
}
```

#### 4. **Add Functionality (if needed)**
```javascript
// In js/script.js
function newFeatureFunction() {
    // Your code
}
```

---

### Adding New API Integration

1. Create a new JavaScript file: `js/api.js`
```javascript
// api.js
async function fetchData(endpoint) {
    try {
        const response = await fetch(`/api/${endpoint}`);
        return await response.json();
    } catch (error) {
        console.error('API Error:', error);
    }
}
```

2. Include in `index.html`:
```html
<script src="js/api.js"></script>
<script src="js/script.js"></script>
```

3. Use in `js/script.js`:
```javascript
async function loadData() {
    const data = await fetchData('endpoint');
    // Process data
}
```

---

### Converting to SPA (Single Page Application)

To convert to a full SPA with routing:

1. Add a router library (e.g., Navigo.js)
2. Create separate JS modules for each section
3. Implement lazy loading for content
4. Use a build tool like Webpack or Vite

---

### Adding Database Backend

1. Create a `backend/` folder
2. Set up Node.js/Express or similar
3. Create API endpoints
4. Update `js/api.js` to call backend endpoints

Example:
```javascript
// Backend API endpoint
GET /api/departments
POST /api/login
GET /api/student/:id
```

---

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🎨 Customization Guide

### Changing Colors

Edit CSS variables in `css/styles.css`:
```css
:root {
    --blue: #003399;        /* Primary color */
    --light-blue: #e8f0fe;  /* Accent color */
    --white: #ffffff;       /* Background */
    --accent: #fffffff8;    /* Border color */
}
```

### Changing Fonts

Update font-family in `css/styles.css`:
```css
* {
    font-family: 'Your Font', sans-serif;
}
```

### Modifying Layout

Adjust grid in `css/styles.css`:
```css
.container {
    grid-template-columns: 320px 1fr;  /* Change sidebar width or layout */
}
```

---

## 📝 Password Reference

**Student Portal Login:**
- Password: `sou@26`

---

## 📦 Dependencies

- **Font Awesome 6.0.0** - Icon library (CDN)
- No other external dependencies (vanilla JavaScript)

---

## 🚦 Getting Started

1. Open `index.html` in a web browser
2. Navigate using the sidebar menu
3. Click sections to explore campus information
4. Use Student Portal to login (Password: `sou@26`)

---

## 📝 Future Enhancements

- [ ] Backend database integration
- [ ] User authentication system
- [ ] Real-time notifications
- [ ] Event calendar
- [ ] Faculty directory
- [ ] Course management
- [ ] Online assignment submission
- [ ] Grade tracking
- [ ] Payment portal
- [ ] Mobile app version

---

## 💬 Support & Contribution

For bugs, feature requests, or contributions, please contact the development team.

---

## 📄 License

This project is the property of Silver Oak University.

---

**Last Updated:** March 7, 2026
**Version:** 1.0
