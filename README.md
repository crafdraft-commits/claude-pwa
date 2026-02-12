# Claude Chat - Progressive Web App (PWA)

A modern, installable Progressive Web App for chatting with Claude AI. Works on any device with a web browser - desktop, mobile, or tablet.

## 🌟 Features

- 💬 **Real-time Chat** - Instant messaging with Claude AI
- 📱 **Install Anywhere** - Works on iOS, Android, Windows, Mac, Linux
- 🎨 **Beautiful UI** - Material Design 3 with dark/light mode
- 🔒 **Secure** - API key stored locally in your browser
- ⚡ **Fast & Lightweight** - No app store required
- 🌐 **Offline Ready** - Works offline after first load (for UI)
- 🔄 **Auto-updates** - Always get the latest version

## 📱 Installation

### Desktop (Chrome, Edge, Brave)
1. Open the PWA in your browser
2. Look for the install icon (⊕) in the address bar
3. Click "Install"
4. The app will open in its own window

### Mobile (iOS)
1. Open in Safari
2. Tap the Share button
3. Scroll down and tap "Add to Home Screen"
4. Tap "Add"

### Mobile (Android)
1. Open in Chrome
2. Tap the menu (⋮)
3. Tap "Install app" or "Add to Home screen"
4. Tap "Install"

## 🚀 Quick Start

### 1. Get Your API Key

1. Visit [Anthropic Console](https://console.anthropic.com/)
2. Sign in or create an account
3. Go to API Keys section
4. Create a new API key
5. Copy the key (starts with `sk-ant-`)

### 2. Deploy the PWA

**Option A: Use a Static Host (Recommended)**

Upload these files to any static hosting service:
- [Netlify](https://www.netlify.com/) - Drop & Deploy
- [Vercel](https://vercel.com/) - Git-based deployment
- [GitHub Pages](https://pages.github.com/) - Free hosting
- [Cloudflare Pages](https://pages.cloudflare.com/) - Fast CDN

**Option B: Run Locally**

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

Then open: `http://localhost:8000`

### 3. Enter Your API Key

1. When you first open the app, you'll see the setup screen
2. Paste your API key
3. Click "Save API Key"
4. Start chatting!

## 📁 File Structure

```
ClaudePWA/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── app.js              # Application logic
├── manifest.json       # PWA configuration
├── service-worker.js   # Offline functionality
├── create-icons.html   # Icon generator helper
└── README.md          # This file
```

## 🎨 Creating Icons

The PWA needs two icon files:
- `icon-192.png` (192x192 pixels)
- `icon-512.png` (512x512 pixels)

**Quick Method:**
1. Open `create-icons.html` in your browser
2. It will auto-generate simple placeholder icons
3. Download and save them in the PWA directory

**Custom Icons:**
1. Create a square image (512x512 recommended)
2. Use [PWA Builder Image Generator](https://www.pwabuilder.com/imageGenerator)
3. Download and replace the icon files

## ⚙️ Configuration

### Change Claude Model

Click the settings icon (⚙️) and select:
- **Claude Sonnet 4.5** - Balanced (Recommended)
- **Claude Opus 4.5** - Most capable
- **Claude Haiku 4.5** - Fastest & cheapest

### Change API Key

1. Click the settings icon (⚙️)
2. Click "Change Key"
3. Confirm
4. Enter new API key

## 🔐 Security & Privacy

- **API Key Storage**: Stored in browser's localStorage (local only)
- **Data**: Never sent to any server except Anthropic's API
- **HTTPS**: Required for PWA features (install, notifications, etc.)
- **No Tracking**: No analytics or external scripts

### Production Security Tips

For production use:
1. Use HTTPS (required for PWA features)
2. Consider implementing a backend proxy for API calls
3. Add rate limiting
4. Implement user authentication if needed

## 🌐 Browser Support

| Browser | Desktop | Mobile |
|---------|---------|--------|
| Chrome  | ✅      | ✅     |
| Edge    | ✅      | ✅     |
| Safari  | ✅      | ✅     |
| Firefox | ✅      | ✅*    |
| Opera   | ✅      | ✅     |

*Firefox mobile has limited PWA support but app still works

## 🎯 Features Breakdown

### Current Features
- ✅ Real-time messaging
- ✅ Message history (session-based)
- ✅ Typing indicators
- ✅ Auto-scrolling
- ✅ Model selection
- ✅ Offline UI caching
- ✅ Installable
- ✅ Dark/Light mode (auto)
- ✅ Responsive design

### Potential Enhancements
- 💭 Conversation persistence (IndexedDB)
- 💭 Markdown rendering
- 💭 Code syntax highlighting
- 💭 Export conversations
- 💭 Image upload support
- 💭 Streaming responses
- 💭 Multiple conversation threads
- 💭 Voice input
- 💭 Push notifications

## 🛠️ Development

### Local Development

```bash
# Clone or download the files
cd ClaudePWA

# Start a local server
python -m http.server 8000

# Open in browser
open http://localhost:8000
```

### Testing PWA Features

1. **Chrome DevTools**:
   - Open DevTools (F12)
   - Go to Application tab
   - Check Service Workers, Manifest, Storage

2. **Lighthouse**:
   - Open DevTools
   - Go to Lighthouse tab
   - Run PWA audit

### Making Changes

1. Edit files as needed
2. Update `CACHE_NAME` in `service-worker.js` to force update
3. Reload the page
4. Clear cache if needed (DevTools > Application > Clear storage)

## 📊 API Usage

### Rate Limits

Check [Anthropic's rate limits](https://docs.claude.com/en/api/rate-limits) for your tier.

### Pricing

Pricing is per token. See [Anthropic Pricing](https://www.anthropic.com/pricing).

Example costs (approximate):
- Haiku 4.5: ~$0.03 per 100 messages
- Sonnet 4.5: ~$0.30 per 100 messages  
- Opus 4.5: ~$1.50 per 100 messages

## 🐛 Troubleshooting

### PWA Won't Install
- Ensure you're using HTTPS (or localhost)
- Check browser console for errors
- Verify manifest.json is accessible
- Make sure icons exist

### API Errors
- **Invalid API key**: Check your key starts with `sk-ant-`
- **Rate limit**: Wait a moment and try again
- **Network error**: Check internet connection
- **Quota exceeded**: Add credits to your Anthropic account

### Messages Not Sending
- Check browser console for errors
- Verify API key is saved
- Check network in DevTools
- Try refreshing the page

### Service Worker Issues
- Clear browser cache
- Unregister old service workers (DevTools > Application)
- Hard reload (Ctrl/Cmd + Shift + R)

## 📚 Resources

### Anthropic
- [Claude API Docs](https://docs.claude.com/en/api/overview)
- [Anthropic Console](https://console.anthropic.com/)
- [Support Center](https://support.anthropic.com/)
- [Pricing](https://www.anthropic.com/pricing)

### PWA Development
- [PWA Builder](https://www.pwabuilder.com/)
- [MDN PWA Guide](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
- [Google PWA Docs](https://web.dev/progressive-web-apps/)

## 🤝 Contributing Ideas

Want to improve this PWA? Consider:
- Better error handling
- Conversation persistence
- Markdown rendering
- Multiple chat threads
- Export/import chats
- Keyboard shortcuts
- Accessibility improvements

## 📄 License

This is a demonstration project. Check Anthropic's terms of service for API usage.

## ⚠️ Disclaimer

This app is not affiliated with Anthropic. It's a third-party client for the Claude API.

## 🆘 Support

For API issues: [Anthropic Support](https://support.anthropic.com/)  
For PWA issues: Check browser console and DevTools

---

Built with ❤️ for the Claude community
