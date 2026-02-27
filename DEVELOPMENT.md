# Development Guide

Everything you need to develop and enhance X Bot Detector.

## Project Overview

```
x-bot-detector/
├── Frontend (React + Vite)
│   ├── src/pages/SearchPage.jsx - Main search interface
│   ├── src/pages/ResultsPage.jsx - Results display
│   └── src/styles/ - Component styles
├── Backend (Express + Node.js)
│   ├── server.js - Main Express app
│   ├── services/scrapeService.js - X profile scraping
│   └── services/botDetection.js - Bot analysis algorithm
└── Config files - vite.config.js, package.json, etc.
```

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

Frontend will be at `http://localhost:5173`
Backend will be at `http://localhost:3000`

### 3. Make Changes
- Edit React components in `src/`
- Vite will hot-reload frontend automatically
- Backend changes require manual restart

## Frontend Development

### Structure
- **SearchPage.jsx**: Handle input, make API calls
- **ResultsPage.jsx**: Display profile data and bot score
- **CSS files**: Responsive styling with gradients

### Key Features to Enhance

#### 1. Add Search History
```javascript
// In SearchPage.jsx
const [history, setHistory] = useState([]);

const saveToHistory = (handle) => {
  setHistory([handle, ...history.slice(0, 9)]);
  localStorage.setItem('history', JSON.stringify(history));
};
```

#### 2. Compare Multiple Profiles
```javascript
// Add comparison view
const [comparisons, setComparisons] = useState([]);
```

#### 3. Enhanced Visualizations
```javascript
// Install: npm install recharts
import { LineChart, Line, XAxis, YAxis } from 'recharts';

<LineChart data={data}>
  <XAxis dataKey="date" />
  <YAxis />
  <Line type="monotone" dataKey="botScore" stroke="#667eea" />
</LineChart>
```

#### 4. Keyboard Shortcuts
```javascript
// Add keyboard shortcuts for power users
useEffect(() => {
  const handleKeyDown = (e) => {
    if (e.ctrlKey && e.key === 'k') {
      focusInput();
    }
  };
  window.addEventListener('keydown', handleKeyDown);
  return () => window.removeEventListener('keydown', handleKeyDown);
}, []);
```

## Backend Development

### Structure
- **server.js**: Express setup, routes
- **scrapeService.js**: Fetches X profile data
- **botDetection.js**: Analyzes bot likelihood

### Improving Web Scraping

#### 1. Use Puppeteer for JavaScript-heavy pages
```javascript
const puppeteer = require('puppeteer');

async function scrapeWithPuppeteer(handle) {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.goto(`https://x.com/${handle}`);
  
  const data = await page.evaluate(() => {
    // Extract data from DOM
    return {
      followers: document.querySelector('[aria-label*="followers"]').textContent
    };
  });
  
  await browser.close();
  return data;
}
```

#### 2. Add Caching
```javascript
const NodeCache = require('node-cache');
const cache = new NodeCache({ stdTTL: 3600 }); // 1 hour

app.post('/analyze', async (req, res) => {
  const { handle } = req.body;
  const cached = cache.get(handle);
  
  if (cached) {
    return res.json(cached);
  }
  
  const result = await scrapeProfile(handle);
  cache.set(handle, result);
  res.json(result);
});
```

#### 3. Implement Rate Limiting
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: 'Too many requests, please try again later'
});

app.post('/analyze', limiter, async (req, res) => {
  // ...
});
```

#### 4. Add Error Handling Middleware
```javascript
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});
```

### Improving Bot Detection

#### 1. Machine Learning Integration
```javascript
// Use tensorflow.js for pattern recognition
const tf = require('@tensorflow/tfjs');

async function predictBot(features) {
  const model = await tf.loadLayersModel('file://./model/model.json');
  const input = tf.tensor2d([features]);
  const prediction = model.predict(input);
  return prediction.dataSync()[0];
}
```

#### 2. Add Tweet Analysis
```javascript
async function analyzeTweets(handle) {
  // Analyze recent tweets for sentiment, spamminess
  const tweets = await scrapeRecentTweets(handle);
  
  return {
    sentimentScore: calculateSentiment(tweets),
    spamIndicators: detectSpamPatterns(tweets),
    averageLength: tweets.reduce((a, b) => a + b.length, 0) / tweets.length
  };
}
```

#### 3. Historical Tracking
```javascript
// Store historical data
const db = require('better-sqlite3')('bot-detector.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS profiles (
    id INTEGER PRIMARY KEY,
    handle TEXT,
    botScore INTEGER,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

function saveProfile(handle, botScore) {
  const stmt = db.prepare('INSERT INTO profiles (handle, botScore) VALUES (?, ?)');
  stmt.run(handle, botScore);
}
```

## Testing

### Unit Tests with Jest
```bash
npm install --save-dev jest
```

Create `backend/services/__tests__/botDetection.test.js`:
```javascript
const botDetection = require('../botDetection');

describe('botDetection', () => {
  test('should detect high-frequency bot', () => {
    const profile = {
      followers: 100,
      following: 1000,
      totalPosts: 10000,
      accountAge: '1 month',
      postsPerDay: 100,
      bio: '',
      engagement: { avgLikes: 5, engagementRate: 0.1 }
    };
    
    const result = botDetection.analyzeBotLikelihood(profile);
    expect(result.score).toBeGreaterThan(70);
  });
});
```

### Run Tests
```bash
npm test
```

## API Endpoint Development

### Add New Endpoint: Batch Analysis
```javascript
app.post('/batch-analyze', async (req, res) => {
  const { handles } = req.body;
  
  const results = await Promise.all(
    handles.map(handle => scrapeProfile(handle))
  );
  
  const analysis = results.map(data => ({
    ...data,
    botAnalysis: botDetection.analyzeBotLikelihood(data)
  }));
  
  res.json({ results: analysis });
});
```

### Add New Endpoint: Compare Profiles
```javascript
app.post('/compare', async (req, res) => {
  const { handles } = req.body;
  
  const profiles = await Promise.all(
    handles.map(h => scrapeProfile(h))
  );
  
  const comparison = {
    avgFollowers: profiles.reduce((a, p) => a + p.followers, 0) / profiles.length,
    avgBotScore: profiles.reduce((a, p) => a + botDetection.analyzeBotLikelihood(p).score, 0) / profiles.length,
    profiles: profiles
  };
  
  res.json(comparison);
});
```

## Database Integration

### Add SQLite Database

```javascript
// backend/db.js
const Database = require('better-sqlite3');
const db = new Database('bot-detector.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS profiles (
    id INTEGER PRIMARY KEY,
    handle TEXT UNIQUE,
    data JSON,
    bot_score INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

module.exports = db;
```

### Cache Results
```javascript
// In scrapeService.js
const db = require('../db');

async function scrapeProfile(handle) {
  // Check cache first
  const cached = db.prepare('SELECT data FROM profiles WHERE handle = ?').get(handle);
  if (cached) {
    return JSON.parse(cached.data);
  }
  
  // Fetch fresh data
  const data = await fetchFromX(handle);
  
  // Store in cache
  db.prepare('INSERT OR REPLACE INTO profiles (handle, data) VALUES (?, ?)')
    .run(handle, JSON.stringify(data));
  
  return data;
}
```

## Performance Optimization

### 1. Frontend Optimization
```javascript
// Use React.memo to prevent unnecessary rerenders
const SearchPage = React.memo(({ onSearch }) => {
  // ...
});

// Use useCallback for memoized callbacks
const handleSearch = useCallback((handle) => {
  onSearch(handle);
}, []);
```

### 2. Backend Optimization
```javascript
// Add request compression
const compression = require('compression');
app.use(compression());

// Enable connection pooling
const pool = new http.Agent({ keepAlive: true });
```

### 3. Image Optimization
```javascript
// Lazy load profile images
<img loading="lazy" src={profileImage} alt={handle} />
```

## Logging

### Add Logging Service
```javascript
// backend/utils/logger.js
const fs = require('fs');
const path = require('path');

function log(level, message, data = {}) {
  const timestamp = new Date().toISOString();
  const logEntry = JSON.stringify({ timestamp, level, message, ...data });
  console.log(logEntry);
  
  if (process.env.NODE_ENV === 'production') {
    fs.appendFileSync(path.join(__dirname, '../logs/app.log'), logEntry + '\n');
  }
}

module.exports = { log };
```

## Debugging

### Enable Debug Logging
```bash
DEBUG=* npm run dev
```

### VS Code Debugging
Create `.vscode/launch.json`:
```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "program": "${workspaceFolder}/backend/server.js",
      "restart": true,
      "console": "integratedTerminal"
    }
  ]
}
```

## Code Style

### Use ESLint
```bash
npm install --save-dev eslint
npx eslint --init
```

### Format with Prettier
```bash
npm install --save-dev prettier
npx prettier --write src/ backend/
```

## Common Tasks

### Add a New Feature
1. Create component/route
2. Add styling
3. Add error handling
4. Test thoroughly
5. Update documentation

### Fix a Bug
1. Locate bug in code
2. Write test case that fails
3. Fix bug
4. Verify test passes
5. Clean up and document

### Optimize Performance
1. Profile with DevTools
2. Identify bottlenecks
3. Implement optimization
4. Measure improvement
5. Document changes

## Resources

- **Vite Docs**: https://vitejs.dev
- **React Docs**: https://react.dev
- **Express Docs**: https://expressjs.com
- **Cheerio Docs**: https://cheerio.js.org
- **X API Docs**: https://developer.twitter.com/en/docs/twitter-api

## Need Help?

- Check existing issues
- Search documentation
- Ask in discussions
- Report bugs with details