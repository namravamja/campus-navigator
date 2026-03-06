# Contributing to Campus Navigator

Thank you for considering contributing to the Campus Navigator project! This document provides guidelines and instructions for contributing.

## Getting Started

### Prerequisites
- Basic knowledge of HTML, CSS, and JavaScript
- Text editor or IDE (VS Code recommended)
- Git (for version control)
- Node.js (for future development tools)

### Setting Up Development Environment

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/campus-navigator.git
   cd Campus-Navigator
   ```

2. **Open in your editor**
   ```bash
   code .  # for VS Code
   ```

3. **Start a local server**
   ```bash
   npx http-server -p 8080
   ```

4. **Open in browser**
   ```
   http://localhost:8080
   ```

## Code Style Guidelines

### HTML
- Use semantic HTML tags
- Use meaningful IDs and classes
- Add comments for complex structures
- Keep indentation consistent (2 spaces)

```html
<!-- Example -->
<section id="admissions" class="section">
    <h2>Admissions</h2>
    <!-- Content -->
</section>
```

### CSS
- Use meaningful class names (BEM methodology)
- Group related styles together
- Use CSS variables for colors and spacing
- Add comments for major sections
- Mobile-first approach

```css
/* Layout Section */
.container {
    display: grid;
    gap: var(--spacing-md);
}

/* Component */
.card {
    /* Properties */
}
```

### JavaScript
- Use camelCase for function and variable names
- Add JSDoc comments for all functions
- Use descriptive names
- Keep functions focused and single-responsibility
- Use const/let (avoid var)

```javascript
/**
 * Displays a specific section
 * @param {string} sectionId - The ID of the section to display
 * @returns {void}
 */
function showSection(sectionId) {
    // Implementation
}
```

## Making Changes

### 1. Create a Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### 2. Make Your Changes
- Keep commits atomic (one feature per commit)
- Write clear commit messages
- Test your changes

### 3. Commit Your Changes
```bash
git add .
git commit -m "feat: add parking status real-time updates"
```

### Commit Message Format
```
type(scope): description

feat(parking): add real-time updates
fix(portal): resolve login validation bug
docs(readme): update installation steps
style(css): format spacing in header
refactor(js): simplify section toggle logic
test(auth): add login test cases
```

**Types:**
- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Code style changes (no logic changes)
- `refactor` - Code refactoring
- `test` - Adding tests
- `chore` - Build, dependencies, etc.

### 4. Push Your Branch
```bash
git push origin feature/your-feature-name
```

### 5. Create a Pull Request
- Provide a clear title
- Include description of changes
- Reference related issues
- Ensure tests pass

## Testing Your Changes

### Browser Testing
- [ ] Test on Chrome
- [ ] Test on Firefox
- [ ] Test on Safari
- [ ] Test on Edge
- [ ] Test on mobile browsers

### Functionality Testing
- [ ] Test all navigation
- [ ] Test all interactive elements
- [ ] Test forms and inputs
- [ ] Test responsive design

### Cross-Device Testing
- [ ] Desktop (1920x1080)
- [ ] Tablet (768x1024)
- [ ] Mobile (375x667)

## Development Workflow Example

### Adding a New Feature: Student Schedule

1. **Create branch**
   ```bash
   git checkout -b feature/student-schedule
   ```

2. **Add HTML** (index.html)
   ```html
   <div id="schedule" class="section">
       <h2>My Schedule</h2>
       <div class="schedule-container" id="scheduleContainer">
           <!-- Content loads here -->
       </div>
   </div>
   ```

3. **Add CSS** (css/styles.css)
   ```css
   .schedule-container {
       display: grid;
       gap: 15px;
   }
   
   .schedule-item {
       background: #f8f9fa;
       padding: 15px;
       border-radius: 8px;
   }
   ```

4. **Add JavaScript** (js/script.js)
   ```javascript
   /**
    * Load student schedule
    */
   function loadSchedule() {
       const container = document.getElementById('scheduleContainer');
       // Load and display schedule
   }
   ```

5. **Add to navigation** (index.html sidebar)
   ```html
   <button class="nav-btn" onclick="show('schedule')">
       <i class="fas fa-clock"></i> Schedule
   </button>
   ```

6. **Test thoroughly**
   - Test all browsers
   - Test responsiveness
   - Check console for errors

7. **Commit and push**
   ```bash
   git add .
   git commit -m "feat(schedule): add student schedule viewer"
   git push origin feature/student-schedule
   ```

## Documentation Guidelines

### Comments in Code
```javascript
// For single line
// This does something

/* 
 * For multiple lines
 * explaining complex logic
 */

/**
 * JSDoc format for functions
 * @param {type} paramName - Description
 * @returns {type} Description
 */
```

### Documentation Files
- Update README.md for user-facing changes
- Update STRUCTURE.md for code structure changes
- Add comments in code for complex logic

## Reporting Issues

### Bug Reports
Include:
- Browser/device information
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Console errors

### Feature Requests
Include:
- Clear description of feature
- Use cases
- Proposed implementation (if any)
- Sketches/wireframes (if applicable)

## Review Process

1. **Code Review**
   - Check code style compliance
   - Verify functionality
   - Test on multiple browsers
   - Check for security issues

2. **Approval**
   - Requires at least 1 approval
   - All tests must pass
   - No breaking changes without discussion

3. **Merge**
   - Squash commits if needed
   - Update CHANGELOG
   - Close related issues

## Performance Guidelines

### CSS
- Minimize selector specificity
- Avoid inline styles
- Use CSS variables for theming
- Optimize for mobile first

### JavaScript
- Minimize DOM manipulation
- Use event delegation
- Avoid global variables
- Lazy load when possible

### Assets
- Compress images
- Use appropriate formats
- Optimize for web
- Minimal HTTP requests

## Accessibility Guidelines

Ensure content is accessible:
- [ ] Proper heading hierarchy
- [ ] Alt text for images
- [ ] Color contrast compliance
- [ ] Keyboard navigation support
- [ ] ARIA labels where needed

## Security Guidelines

- Never commit sensitive data (.env files)
- Validate user input
- Use HTTPS in production
- Keep dependencies updated
- Follow OWASP guidelines

## Resources

### Learning Resources
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Tricks](https://css-tricks.com/)
- [JavaScript.info](https://javascript.info/)

### Tools
- VS Code
- Git
- Chrome DevTools
- Lighthouse

### References
- [Semantic HTML](https://www.w3schools.com/html/html5_semantic_elements.asp)
- [CSS Best Practices](https://cssguidelin.es/)
- [JavaScript Style Guide](https://google.github.io/styleguide/javascriptguide.xml)

## Questions?

- Create an issue with the `question` label
- Check existing issues first
- Be detailed and respectful

## Code of Conduct

- Be respectful and inclusive
- Assume good intent
- Provide constructive feedback
- Help others learn

## Recognition

Contributors will be:
- Added to CONTRIBUTORS.md
- Mentioned in release notes
- Given appropriate credit

---

**Happy Contributing!** 🚀

Thank you for helping improve Campus Navigator!
