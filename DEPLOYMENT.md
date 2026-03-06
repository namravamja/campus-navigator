# GitHub Deployment Guide - Campus Navigator

A complete step-by-step guide to deploy your Campus Navigator project to GitHub and make it live using GitHub Pages.

---

## 📋 Prerequisites

Before starting, ensure you have:
- [ ] Git installed on your computer
- [ ] GitHub account (free account is fine)
- [ ] Terminal/Command Prompt access
- [ ] Your project folder ready

---

## 🚀 STEP 1: Install Git (if not already installed)

### **Mac:**
```bash
# Install using Homebrew
brew install git

# Verify installation
git --version
```

### **Windows:**
1. Download from: https://git-scm.com/download/win
2. Run the installer and follow steps
3. Open Command Prompt and verify:
```bash
git --version
```

### **Linux:**
```bash
sudo apt-get install git

# Verify installation
git --version
```

---

## 🔐 STEP 2: Configure Git (First Time Only)

```bash
# Set your name
git config --global user.name "Your Name"

# Set your email (use the same email as GitHub account)
git config --global user.email "your.email@example.com"

# Verify configuration
git config --list
```

---

## 📁 STEP 3: Initialize Git in Your Project

```bash
# Navigate to your project folder
cd /Users/namra/Downloads/Campus-Navigator

# Initialize git repository
git init

# Check status
git status
```

---

## ✅ STEP 4: Stage and Commit Your Files

```bash
# Stage all files
git add .

# Verify what's staged
git status

# Create initial commit
git commit -m "Initial commit: Campus Navigator project setup"
```

---

## 🐙 STEP 5: Create GitHub Repository

1. **Go to GitHub:** https://github.com
2. **Sign in** to your account
3. **Create new repository:**
   - Click `+` icon → `New repository`
   - **Repository name:** `campus-navigator` (or your preferred name)
   - **Description:** Campus Navigation Web Application for Silver Oak University
   - **Visibility:** `Public` (required for free GitHub Pages)
   - **DO NOT** initialize with README (we already have one)
   - Click **Create repository**

---

## 🔗 STEP 6: Connect Local Repository to GitHub

```bash
# Add remote repository (replace USERNAME with your GitHub username)
git remote add origin https://github.com/USERNAME/campus-navigator.git

# Rename branch to main (GitHub default)
git branch -M main

# Verify connection
git remote -v
```

---

## 📤 STEP 7: Push Code to GitHub

```bash
# Push your code to GitHub
git push -u origin main

# On subsequent pushes, just use:
git push
```

**First time push may ask for:**
- GitHub username
- Personal Access Token (if 2FA enabled)

### **Create Personal Access Token (If Needed):**
1. Go to: https://github.com/settings/tokens
2. Click `Generate new token (classic)`
3. Select scopes: `repo`, `workflow`
4. Generate and copy token
5. Use token as password when pushing

---

## 🌐 STEP 8: Enable GitHub Pages

### **Method 1: Settings Tab (Recommended)**

1. **Go to your repository:** https://github.com/USERNAME/campus-navigator
2. **Click `Settings`** tab
3. **Scroll left sidebar** → Click **`Pages`**
4. **Under "Build and deployment":**
   - **Source:** Select `Deploy from a branch`
   - **Branch:** Select `main`
   - **Folder:** Select `/ (root)`
   - Click **Save**
5. Wait 1-2 minutes for deployment
6. You'll see: **"Your site is live at https://USERNAME.github.io/campus-navigator/"**

### **Method 2: Using gh-pages Branch**

```bash
# Install gh-pages package
npm install --save-dev gh-pages

# Add to package.json scripts:
# "deploy": "git push origin $(git subtree split --prefix . master):gh-pages --force"

# Deploy
npm run deploy
```

---

## ✨ STEP 9: Verify Your Live Site

1. **Wait 2-5 minutes** for GitHub Pages to build and deploy
2. **Visit your live site:**
   ```
   https://USERNAME.github.io/campus-navigator/
   ```
   
   Replace `USERNAME` with your GitHub username

3. **Verify it works:**
   - All navigation buttons work
   - All images load correctly
   - Student portal functions
   - No console errors (check DevTools)

---

## 📝 STEP 10: Update Repository Information

### **Add Repository Topics (Optional but Recommended)**

1. Go to your repository homepage
2. Click gear icon next to "About" section
3. Add topics:
   - `campus-navigator`
   - `university`
   - `web-application`
   - `student-portal`

### **Edit Repository Description**

1. Click gear icon next to "About"
2. Add:
   - **Description:** Campus Navigation Web Application
   - **Website:** (leave blank or add university website)

---

## 🔄 Making Updates After Deployment

After you make changes locally:

```bash
# Check changed files
git status

# Stage changes
git add .

# Commit changes
git commit -m "Description of changes"

# Push to GitHub (auto-deploys to GitHub Pages)
git push

# Wait 1-2 minutes for site to update
```

---

## 🛠️ Troubleshooting

### **Images not showing**
- ✓ Already fixed with relative paths (`./images/filename.png`)
- Make sure all images are in the `images/` folder

### **CSS/JS not loading**
- Check file paths are relative: `css/styles.css`, `js/script.js`
- Clear browser cache: `Ctrl+Shift+Delete`

### **Site not updating after push**
- Wait 2-5 minutes
- Clear GitHub cache: Go to Settings → Pages → Save again
- Check that main branch is selected in Pages settings

### **404 Error**
- Ensure `index.html` is in the root directory
- Verify repository is set to public
- Check Pages is enabled in Settings

### **HTTPS not working**
- GitHub Pages automatically provides HTTPS
- If still having issues, go to Settings → Pages → Enforce HTTPS

---

## 📊 Project Live Checklist

After deployment, verify:

- [ ] Site is accessible at live URL
- [ ] All navigation items work
- [ ] All images display
- [ ] Student Portal login works
- [ ] Sidebar buttons function correctly
- [ ] Responsive design works on mobile
- [ ] No console errors (DevTools)
- [ ] URL updates with `?tab=` parameters
- [ ] Page refresh maintains current section
- [ ] No mixed content warnings

---

## 🎯 Your Live Site URL

```
https://USERNAME.github.io/campus-navigator/

Example:
https://namra.github.io/campus-navigator/
```

---

## 📚 Repository Best Practices

### **.gitignore** (Already configured)
- Ignores node_modules/
- Ignores .env files
- Ignores build outputs

### **Branches** (Optional for team)
```bash
# Create feature branch
git checkout -b feature/new-feature

# Work on feature, then merge
git checkout main
git merge feature/new-feature
git push
```

### **Commit Message Format**
```
git commit -m "feat: add new feature description"
git commit -m "fix: resolve bug description"
git commit -m "docs: update documentation"
git commit -m "style: format code"
```

---

## 🚀 Advanced Deployment Options

### **Option 1: Vercel (Faster Deployments)**
1. Go to: https://vercel.com
2. Connect GitHub account
3. Import `campus-navigator` repository
4. Deploy (auto-deploys on push)
5. Your site: `campus-navigator.vercel.app`

### **Option 2: Netlify**
1. Go to: https://netlify.com
2. Connect GitHub account
3. Enable auto-deploy
4. Your site: `campus-navigator.netlify.app`

### **Option 3: AWS S3 + CloudFront**
- More complex but highly scalable
- Recommended for future backend integration

---

## 🔐 Security Notes

### **Production Checklist**
- [ ] No passwords in code
- [ ] No API keys exposed
- [ ] HTTPS enabled (GitHub Pages default)
- [ ] Repository is public (for GitHub Pages)
- [ ] No sensitive student data in demo

### **Before Production with Real Data**
- [ ] Set up backend API
- [ ] Implement proper authentication
- [ ] Use environment variables for secrets
- [ ] Add CORS headers
- [ ] Implement rate limiting
- [ ] Add input validation

---

## 📞 Quick Reference Commands

```bash
# Check status
git status

# See all commits
git log

# See recent changes
git diff

# Undo last commit (keep changes)
git reset --soft HEAD~1

# Force push (use carefully!)
git push --force

# Update from GitHub
git pull

# Clone repository locally
git clone https://github.com/USERNAME/campus-navigator.git
```

---

## ✅ Final Verification

1. **Visit your live site**
2. **Test all major features**
3. **Check mobile responsiveness**
4. **Share URL with team**
5. **Monitor for errors**

---

## 📧 Getting Help

- **GitHub Issues:** Go to your repo → Issues → Create issue
- **GitHub Discussions:** Engage with community
- **Stack Overflow:** Tag `github-pages`

---

## 🎉 Success!

Your Campus Navigator is now **live on the internet**! 🚀

**Live URL:** `https://USERNAME.github.io/campus-navigator/`

You can now:
- Share the link with anyone
- Access from any device
- Updates deploy automatically on push

---

## 📈 Next Steps

1. **Add custom domain** (optional)
   - Buy domain
   - Update DNS records
   - Set in GitHub Pages settings

2. **Add backend API** (for data)
   - Node.js/Express server
   - Database (MongoDB, PostgreSQL)
   - API endpoints
   - Deploy on Heroku/Railway

3. **Implement PWA** (Progressive Web App)
   - Service workers
   - Offline support
   - Mobile app feel

4. **Add CI/CD pipeline**
   - GitHub Actions
   - Automated testing
   - Auto-deployment

---

**Congratulations on your first deployment!** 🎊

For updates, questions, or issues:
1. Check GitHub Status page
2. Review your repository Settings
3. Check GitHub Pages documentation
4. Post in GitHub Discussions

---

**Last Updated:** March 7, 2026
**Version:** Deployment Guide v1.0
