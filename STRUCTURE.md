# Campus Navigator - File Structure Guide

This document explains the organized structure of the Campus Navigator project.

## Directory Overview

```
Campus-Navigator/
├── index.html              # Main entry point
├── css/                    # Stylesheets
├── js/                     # JavaScript files
├── images/                 # Media assets
├── docs/                   # (Optional) Documentation
├── README.md               # Project documentation
└── STRUCTURE.md            # This file
```

---

## Core Files Explanation

### **index.html** (Entry Point)
- **Purpose**: Main HTML structure
- **Responsibilities**:
  - Semantic markup
  - Section definitions
  - Form elements
  - Navigation structure
- **Best Practices**:
  - Keep it clean (no inline styles or scripts)
  - Use meaningful IDs and classes
  - Maintain proper nesting

### **css/styles.css** (Styling)
- **Purpose**: All visual styling
- **Organization**:
  ```css
  :root {}           /* CSS Variables */
  body {}            /* Base styles */
  .hero {}           /* Header */
  .container {}      /* Layout */
  .sidebar {}        /* Sidebar */
  .nav-btn {}        /* Navigation */
  .content {}        /* Main content */
  .section {}        /* Sections */
  ... more styles ...
  @media {}          /* Responsive queries */
  ```
- **Best Practices**:
  - Use CSS variables for colors
  - Group related styles together
  - Include comments for major sections
  - Use meaningful class names

### **js/script.js** (Functionality)
- **Purpose**: All JavaScript logic
- **Organization**:
  ```javascript
  // Navigation & Section Management
  // Table Toggle Functions
  // Parking Management
  // Student Portal - Authentication
  // Initialize Page
  ```
- **Best Practices**:
  - Use descriptive function names
  - Add JSDoc comments
  - Check for element existence before manipulation
  - Use DOMContentLoaded for initialization

### **images/** (Assets)
- **Purpose**: Store all images
- **File Types**: PNG, JPG, WebP
- **Current Images**:
  - building.png
  - admissioncell.png
  - library.png
  - examhall.png
  - auditorium.png
- **Best Practices**:
  - Use relative paths: `./images/filename.png`
  - Compress images for web
  - Use descriptive filenames

---

## Naming Conventions

### HTML IDs
- Use kebab-case: `id="student-portal"`
- Be descriptive: `id="admissionCell"` not `id="section1"`

### CSS Classes
- Use kebab-case: `class="nav-btn"`
- BEM methodology: `class="dept-card__header"`

### JavaScript Functions
- Use camelCase: `function checkLogin()`
- Action-based names: `showSection()`, `toggleTable()`
- Prefix event handlers: `onclick="showSub('personalInfo')"`

### File Names
- Lowercase with hyphens: `css/styles.css`, not `css/Styles.CSS`
- Descriptive: `js/authentication.js` not `js/auth.js`

---

## Scalability Path

### Phase 1: Current Structure (✓ Completed)
- Single page with all sections
- Static data
- Client-side only

### Phase 2: Component Organization
```
js/
├── script.js              # Main script
├── modules/
│   ├── navigation.js      # Navigation logic
│   ├── parking.js         # Parking functions
│   ├── portal.js          # Student portal functions
│   └── departments.js     # Department functions
```

### Phase 3: Modular Architecture
```
js/
├── modules/
│   ├── core/
│   │   ├── router.js
│   │   └── utils.js
│   ├── features/
│   │   ├── admission.js
│   │   ├── library.js
│   │   └── portal.js
│   └── api.js
```

### Phase 4: Full SPA Structure
```
src/
├── components/          # Reusable components
├── pages/              # Page components
├── services/           # API services
├── utils/              # Utility functions
├── styles/             # Modular CSS
│   ├── components.css
│   ├── pages.css
│   └── variables.css
└── app.js             # Main app file
```

### Phase 5: Backend Integration
```
Campus-Navigator/
├── frontend/           # This folder becomes frontend
│   ├── index.html
│   ├── css/
│   ├── js/
│   └── images/
├── backend/            # New backend folder
│   ├── server.js       # Express/Node server
│   ├── routes/         # API routes
│   ├── controllers/    # Business logic
│   ├── models/         # Database models
│   └── middleware/     # Auth, validation
├── database/           # DB scripts
└── config/             # Configuration files
```

---

## Development Workflow

### Adding a New Feature

1. **Plan**: Identify what HTML elements needed
2. **HTML**: Add structure to `index.html`
3. **CSS**: Add styles to `css/styles.css`
4. **JS**: Add functionality to `js/script.js`
5. **Test**: Test across browsers and devices

### Example: Adding a Notification Feature

**1. HTML (index.html)**
```html
<div id="notifications" class="section">
    <div class="notification-list" id="notificationList">
        <!-- Notifications appear here -->
    </div>
</div>
```

**2. CSS (styles.css)**
```css
.notification-list {
    display: grid;
    gap: 10px;
}

.notification-item {
    background: #e8f0fe;
    padding: 15px;
    border-radius: 8px;
}
```

**3. JS (script.js)**
```javascript
function loadNotifications() {
    const list = document.getElementById('notificationList');
    // Fetch and display notifications
}
```

---

## Performance Optimization

### Current Optimizations
- ✓ Single CSS file (minimal HTTP requests)
- ✓ Minimal JavaScript
- ✓ Relative image paths
- ✓ CSS variables for theming

### Future Optimizations
- [ ] Minify CSS and JS
- [ ] Image compression/WebP format
- [ ] Lazy loading for images
- [ ] Code splitting (if using module bundler)
- [ ] Caching strategies
- [ ] CDN for static assets

---

## Security Considerations

### Current Implementation
- Client-side password validation (Demo only)
- No actual authentication

### Future Improvements
- [ ] Server-side authentication
- [ ] HTTPS only
- [ ] CSRF protection
- [ ] Input validation/sanitization
- [ ] Secure session management
- [ ] API rate limiting

---

## Testing Strategy

### Manual Testing
- [ ] Test on Chrome, Firefox, Safari, Edge
- [ ] Test on mobile (iOS, Android)
- [ ] Test all navigation buttons
- [ ] Test student portal login
- [ ] Test responsive design

### Automated Testing (Future)
- Unit tests for JavaScript functions
- Integration tests for API calls
- E2E tests for user workflows

---

## Deployment Guide

### Static Hosting (Current)
1. Upload all files to hosting service
2. Ensure relative paths work
3. Set `index.html` as default document

### With Backend
1. Deploy frontend to CDN
2. Deploy backend to server
3. Configure CORS if needed
4. Set up environment variables

---

## Maintenance Checklist

- [ ] Update dependencies (Font Awesome, libraries)
- [ ] Check for broken links
- [ ] Update contact information
- [ ] Verify all images load correctly
- [ ] Test forms and validations
- [ ] Update documentation
- [ ] Review security practices
- [ ] Optimize performance

---

## Common Tasks

### Change Branding Colors
Edit `css/styles.css`:
```css
:root {
    --blue: #YOUR_COLOR;
    --light-blue: #YOUR_LIGHT_COLOR;
}
```

### Add New Department
1. Add HTML section in `index.html` (duplicate existing)
2. Add toggle function in `js/script.js` (duplicate existing)

### Update Contact Information
Edit in `index.html` sections directly

### Add New Navigation Item
1. Add button in sidebar (index.html)
2. Add corresponding section div (index.html)
3. Add click handler if needed (script.js)

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Images not showing | Check relative paths in CSS |
| Buttons not working | Verify function names in HTML |
| Styles not applying | Check CSS specificity |
| Mobile layout broken | Check media queries in CSS |

---

## Resources & References

- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Tricks](https://css-tricks.com/)
- [JavaScript Info](https://javascript.info/)
- [Font Awesome Icons](https://fontawesome.com/)

---

**Last Updated:** March 7, 2026
**Version:** 1.0
