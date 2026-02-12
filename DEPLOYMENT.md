# Deployment Guide - Claude PWA

Quick guides for deploying your Claude PWA to popular hosting platforms.

## 🚀 Netlify (Easiest - Drag & Drop)

### Method 1: Drag & Drop
1. Go to [Netlify Drop](https://app.netlify.com/drop)
2. Drag your `ClaudePWA` folder onto the page
3. Wait for deployment (30 seconds)
4. Get your URL: `https://random-name.netlify.app`
5. Done! ✨

### Method 2: GitHub Integration
1. Push your code to GitHub
2. Go to [Netlify](https://app.netlify.com/)
3. Click "New site from Git"
4. Connect your repository
5. Deploy settings:
   - Build command: (leave empty)
   - Publish directory: `/`
6. Click "Deploy site"

**Custom Domain (Optional):**
- Site settings > Domain management > Add custom domain

---

## 🌐 Vercel

### Deploy from GitHub
1. Push code to GitHub
2. Go to [Vercel](https://vercel.com/)
3. Click "New Project"
4. Import your repository
5. Configure:
   - Framework Preset: Other
   - Root Directory: `./`
   - Build Command: (leave empty)
   - Output Directory: (leave empty)
6. Click "Deploy"

### Deploy from CLI
```bash
npm i -g vercel
cd ClaudePWA
vercel
```

Your site: `https://your-project.vercel.app`

---

## 📄 GitHub Pages

### Setup
1. Create a repository on GitHub
2. Upload your PWA files
3. Go to Settings > Pages
4. Source: Deploy from a branch
5. Branch: main, folder: / (root)
6. Save

Your site: `https://username.github.io/repository-name/`

### Using GitHub Desktop
1. Create new repository
2. Add files to repository folder
3. Commit changes
4. Push to GitHub
5. Enable Pages in settings

---

## ☁️ Cloudflare Pages

### Deploy from GitHub
1. Go to [Cloudflare Pages](https://pages.cloudflare.com/)
2. Click "Create a project"
3. Connect to Git
4. Select your repository
5. Build settings:
   - Build command: (empty)
   - Build output directory: `/`
6. Click "Save and Deploy"

### Using Wrangler CLI
```bash
npm install -g wrangler
wrangler pages publish ClaudePWA
```

---

## 🐙 Render

1. Go to [Render](https://render.com/)
2. New > Static Site
3. Connect repository
4. Configure:
   - Build Command: (empty)
   - Publish Directory: `.`
5. Create Static Site

---

## 🔥 Firebase Hosting

### Setup
```bash
npm install -g firebase-tools
firebase login
cd ClaudePWA
firebase init hosting
```

Configuration:
- Public directory: `.`
- Single-page app: No
- Set up automatic builds: No

### Deploy
```bash
firebase deploy --only hosting
```

Your site: `https://project-id.web.app`

---

## 🌊 Surge.sh (Super Quick)

### One-Command Deploy
```bash
npm install -g surge
cd ClaudePWA
surge
```

Follow prompts:
- Project path: (press Enter)
- Domain: Choose or use random
- Done!

Update anytime: `surge` in the same directory

---

## 📦 Comparison

| Platform | Free Tier | Custom Domain | Speed | Difficulty |
|----------|-----------|---------------|-------|------------|
| Netlify | Yes | Yes | ⚡⚡⚡ | ⭐ Easiest |
| Vercel | Yes | Yes | ⚡⚡⚡ | ⭐ Easy |
| GitHub Pages | Yes | Yes | ⚡⚡ | ⭐⭐ Easy |
| Cloudflare | Yes | Yes | ⚡⚡⚡ | ⭐⭐ Easy |
| Render | Yes | Yes | ⚡⚡ | ⭐⭐ Easy |
| Firebase | Yes | Yes | ⚡⚡⚡ | ⭐⭐⭐ Medium |
| Surge | Yes | Yes* | ⚡⚡ | ⭐ Easiest |

*Surge custom domain requires paid plan

---

## ✅ Post-Deployment Checklist

After deploying:

1. **Test Installation**
   - Open your site
   - Look for install prompt
   - Install and test

2. **Verify PWA**
   - Open DevTools > Lighthouse
   - Run PWA audit
   - Should score 90+

3. **Test on Mobile**
   - Open on phone
   - Install to home screen
   - Test offline (after initial load)

4. **Check HTTPS**
   - Ensure site uses HTTPS
   - Required for PWA features

5. **Add Icons**
   - Generate icons if you haven't
   - Replace placeholder icons
   - Redeploy

---

## 🔧 Environment Variables (Optional)

Some platforms support environment variables if you want to move API key handling to backend:

### Netlify
```bash
# netlify.toml
[build.environment]
  API_KEY = "your-key"
```

### Vercel
```bash
# Add in Vercel dashboard
# Settings > Environment Variables
```

Note: Current implementation uses client-side API key storage. For production, consider a backend proxy.

---

## 🌍 Custom Domain Setup

### Common Steps
1. Buy domain (Namecheap, Google Domains, etc.)
2. Add domain in hosting platform
3. Update DNS records:
   - Type: A or CNAME
   - Name: @ or www
   - Value: (provided by platform)
4. Wait for DNS propagation (5min - 48hrs)

### SSL/HTTPS
All platforms provide free SSL certificates automatically!

---

## 📊 Monitoring & Analytics (Optional)

Add analytics to track usage:

### Google Analytics
```html
<!-- Add to index.html <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA-ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA-ID');
</script>
```

### Plausible (Privacy-friendly)
```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

---

## 🔄 Updating Your PWA

### After Making Changes
1. Update version in `service-worker.js`:
   ```javascript
   const CACHE_NAME = 'claude-chat-v2'; // Increment version
   ```
2. Commit and push changes
3. Platform auto-deploys
4. Users get update on next visit

---

## 🆘 Common Issues

### PWA not installing
- Check you're using HTTPS
- Verify manifest.json is accessible
- Check console for errors

### Changes not appearing
- Hard refresh (Ctrl+Shift+R)
- Clear service worker cache
- Increment cache version

### Icons not showing
- Verify icon files exist
- Check manifest.json paths
- Clear cache and reinstall

---

## 💡 Pro Tips

1. **Use Netlify/Vercel** for easiest experience
2. **Enable HTTPS** always (required for PWA)
3. **Test mobile** before sharing
4. **Use Lighthouse** to verify PWA score
5. **Custom domain** makes it more professional
6. **Update cache version** when making changes

---

Need help? Check the README.md or hosting platform docs!
