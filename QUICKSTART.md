# Quick Start Guide

Get X Bot Detector up and running in 5 minutes.

## Prerequisites

- Node.js 16+ ([Download](https://nodejs.org))
- Git (optional)

## Installation & Setup

### 1. Extract/Clone Project
```bash
# If you have a zip file
unzip x-bot-detector.zip
cd x-bot-detector

# Or clone from GitHub
git clone https://github.com/yourusername/x-bot-detector.git
cd x-bot-detector
```

### 2. Install Dependencies
```bash
npm install
```

This installs all required packages:
- React, Vite (frontend)
- Express, Axios, Cheerio (backend)

⏱️ **Takes 2-3 minutes depending on internet speed**

### 3. Start Development Server
```bash
npm run dev
```

You'll see output like:
```
> vite
  VITE v5.1.0  ready in 123 ms
  ➜  Local:   http://localhost:5173/
```

### 4. Open in Browser
Visit: **http://localhost:5173**

You should see the X Bot Detector home page! 🎉

## Using the Application

### Analyze a Profile

1. **Enter a Handle**
   - Click the search box
   - Type a Twitter/X username (e.g., `elon`, `twitter`, `nasa`)
   - Don't include the @ symbol

2. **Click "Analyze"**
   - The app will fetch public profile data
   - Processing takes 2-5 seconds

3. **View Results**
   - Bot likelihood score (0-100)
   - Followers, following, total posts
   - Engagement metrics
   - Bot detection factors

### Example Profiles to Try
- `twitter` - Official Twitter account
- `nasa` - NASA account
- `github` - GitHub account
- `react` - React account

## What You Can Do

✅ **Can Do:**
- Analyze any public X profile
- See follower/following ratio
- Get engagement metrics
- Get bot likelihood score
- No login required
- No API key required

❌ **Cannot Do:**
- Access private accounts
- See deleted tweets
- Bypass X's privacy protections
- Access restricted data

## Troubleshooting

### Port Already in Use
If you see "Address already in use" error:

**Option 1: Kill existing process**
```bash
# macOS/Linux
lsof -ti:3000 | xargs kill -9
lsof -ti:5173 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Option 2: Use different port**
```bash
PORT=3001 npm run backend
```

### Dependencies Installation Error
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Backend Not Responding
1. Check if backend is running in another terminal
2. Verify port 3000 is accessible
3. Restart with: `npm run backend`

### Blank Results Page
- Wait a few seconds for data to load
- Check browser console for errors (F12)
- Try a different profile handle

## File Structure Overview

```
x-bot-detector/
├── src/
│   ├── pages/
│   │   ├── SearchPage.jsx      ← Home page with search
│   │   └── ResultsPage.jsx     ← Results display page
│   └── styles/                  ← Component styles
├── backend/
│   ├── server.js               ← Express server
│   └── services/
│       ├── scrapeService.js    ← Fetches profile data
│       └── botDetection.js     ← Bot analysis
├── index.html                   ← HTML entry point
├── vite.config.js              ← Vite configuration
└── package.json                ← Dependencies
```

## Development Commands

```bash
# Start both frontend and backend
npm run dev

# Frontend only (requires backend running separately)
npm run frontend

# Backend only (requires frontend running separately)
npm run backend

# Build for production
npm run build
```

## Next Steps

### To Learn More
- Read [README.md](README.md) - Full documentation
- Read [DEVELOPMENT.md](DEVELOPMENT.md) - Development guide
- Read [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment guide

### To Deploy
- **Free & Easy**: Deploy to [Vercel](https://vercel.com/new) - takes 5 minutes
- **Budget Option**: Deploy to [DigitalOcean](https://www.digitalocean.com) - $5/month
- **Self-Hosted**: Use any VPS with Node.js

### To Customize
Edit these files:
- `src/pages/SearchPage.jsx` - Change title, colors, features
- `src/styles/SearchPage.css` - Change design
- `backend/services/botDetection.js` - Adjust bot detection algorithm

## Features

### Current
- ✅ Profile analysis
- ✅ Follower/following metrics
- ✅ Posting frequency analysis
- ✅ Engagement metrics
- ✅ Bot likelihood scoring
- ✅ Responsive design
- ✅ No API key required

### Future Improvements
- 📅 Search history
- 🔄 Compare multiple profiles
- 📊 Charts and graphs
- 💾 Save results
- 🤖 ML-based detection
- 📱 Mobile app

## Tips & Tricks

### Keyboard Shortcuts
- `Enter` - Submit search (when input focused)
- `Esc` - (Future: close results)

### Faster Testing
Keep a terminal with `npm run dev` always running:
- Frontend changes auto-reload (instant)
- Backend changes need manual restart

### Debug Mode
To see API responses:
```javascript
// Add to SearchPage.jsx after fetch response
console.log('API Response:', data);
```

## Performance

- **Search Time**: 2-5 seconds
- **Profile Load**: <1 second
- **No Rate Limits**: Analyze as many profiles as you want
- **Works Offline**: Once profile loads, results display instantly

## Support

### Getting Help
1. Check if problem is in [Troubleshooting](#troubleshooting) above
2. Look through code comments
3. Check browser console (F12) for errors
4. Read DEVELOPMENT.md for detailed guides

### Report Issues
- GitHub Issues (if on GitHub)
- Include error message
- Include steps to reproduce

## Fun Things to Try

1. **Analyze a Bot**
   - Search for `Twitter` - official account
   - Compare with a suspected bot account
   - See the difference in metrics

2. **Analyze Yourself**
   - Search for your own handle
   - See your metrics
   - Share results with friends

3. **Compare Creators**
   - Analyze multiple content creators
   - See who has highest engagement
   - Identify organic vs. bot growth

## What Happens Behind the Scenes

```
You Enter Handle → Frontend API Call → Backend Scrapes X Profile
                                     ↓
                         Bot Detection Algorithm Runs
                                     ↓
                           Results Formatted & Sent Back
                                     ↓
                              Frontend Displays Results
```

## Keyboard Shortcuts (Future)

- `Ctrl+K` - Focus search
- `Ctrl+Enter` - Submit search
- `Esc` - Go back

## Chrome/Safari Tips

- **DevTools**: Press `F12` to open developer tools
- **Console**: See error messages and logs
- **Network**: See API calls and responses
- **Lighthouse**: Check performance

## Next Time You Start

Just run:
```bash
npm run dev
```

And visit http://localhost:5173 🚀

---

**Ready to analyze X profiles? You're all set!**

For more info, check out the [README.md](README.md) file.