# 🚀 Deploy the Opioid Profiteering Tracker

Get your tracker live on the web so others can see it. **Vercel is recommended** (easiest, free).

---

## Step 1: Push to GitHub

1. **Create a new repository** on [github.com](https://github.com/new)
   - Name it: `opioid-tracker` (or anything you like)
   - Choose **Public**
   - Don't add README or .gitignore (we already have them)

2. **Initialize git and push** (run in your project folder):

```bash
cd opioid-tracker-complete
git init
git add .
git commit -m "Initial commit: Opioid Profiteering Tracker"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your GitHub username and repo name.

---

## Step 2: Deploy to a Platform

### Option A: Vercel (Recommended ⭐)

**Free, fast, zero config.**

1. Go to [vercel.com](https://vercel.com) and sign in with GitHub
2. Click **Add New** → **Project**
3. Import your GitHub repo (e.g. `opioid-tracker`)
4. Vercel auto-detects Vite — click **Deploy**
5. Done! You get a URL like `opioid-tracker.vercel.app`

**Custom domain:** Project Settings → Domains → Add your domain.

---

### Option B: Railway

**Free tier, simple setup.**

1. Go to [railway.app](https://railway.app) and sign in with GitHub
2. Click **New Project** → **Deploy from GitHub repo**
3. Select your repo
4. Click **Add Variables** — none needed for this app
5. Under **Settings** → **Build**: set **Build Command** to `npm run build`
6. Under **Settings** → **Deploy**: set **Start Command** to `npx serve dist -s`
7. Click **Deploy**
8. Go to **Settings** → **Networking** → **Generate Domain** to get a public URL

---

### Option C: Docker (Self-host or Cloud)

**Portable, runs anywhere.**

1. Build the image:
```bash
docker build -t opioid-tracker .
```

2. Run it:
```bash
docker run -p 8080:80 opioid-tracker
```

3. Open http://localhost:8080

**Deploy to Docker Hub / cloud:**
- Push to [Docker Hub](https://hub.docker.com) or another registry
- Deploy to AWS ECS, Google Cloud Run, Azure Container Apps, etc.

---

### Option D: GitHub Pages

**Free, hosted on GitHub.**

1. Install the gh-pages plugin:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json` scripts:
```json
"deploy": "vite build && gh-pages -d dist"
```

3. In `vite.config.js`, add:
```js
base: '/YOUR_REPO_NAME/',
```

4. Run:
```bash
npm run deploy
```

5. In GitHub repo: **Settings** → **Pages** → Source: **Deploy from branch** → Branch: `gh-pages` → Save

6. Your site will be at `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

---

## Quick Reference

| Platform   | Difficulty | Cost   | URL type                    |
|------------|------------|--------|-----------------------------|
| **Vercel** | ⭐ Easiest | Free   | `yourapp.vercel.app`        |
| **Railway**| ⭐⭐ Easy   | Free tier | `yourapp.up.railway.app` |
| **Docker** | ⭐⭐⭐ Medium | Varies | Your choice                 |
| **GitHub Pages** | ⭐⭐ Easy | Free | `username.github.io/repo`   |

---

## After Deployment

- Share your live URL
- All 11 visualizations work with client-side routing
- No backend or API keys needed
- Data is static (bundled in the app)
