# Deployment Guide

## Option 1: Deploy to Vercel (Recommended - Easiest)

### Steps:
1. **Login to Vercel:**
   ```bash
   vercel login
   ```
   This will open a browser window for authentication.

2. **Deploy to Production:**
   ```bash
   vercel --prod
   ```

3. **Your app will be live at:** `https://your-project-name.vercel.app`

---

## Option 2: Deploy via Vercel Web Interface

1. Go to [vercel.com](https://vercel.com)
2. Sign up/Login with GitHub
3. Click "Add New Project"
4. Import your GitHub repository: `https://github.com/Nitish1301/Third-project.git`
5. Vercel will auto-detect Vite and configure everything
6. Click "Deploy"

---

## Option 3: Deploy to Netlify

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Login:
   ```bash
   netlify login
   ```

3. Deploy:
   ```bash
   netlify deploy --prod --dir=dist
   ```

---

## Option 4: Deploy to GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to package.json scripts:
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

---

## Build Command
The project is already built. The `dist` folder contains the production files.

To rebuild:
```bash
npm run build
```


