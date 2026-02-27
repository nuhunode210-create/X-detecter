# X Bot Detector

A fast, free tool to analyze Twitter/X profiles and detect bot-like behavior without requiring an API key or login.

## Features

- **Instant Analysis**: Enter an X handle and get instant results
- **Follower & Following Metrics**: See growth patterns and engagement ratios
- **Posting Frequency**: Analyze posting patterns to detect potential bots
- **Engagement Analysis**: View average likes, replies, and reposts
- **Bot Likelihood Score**: Get a percentage score indicating bot probability
- **Detailed Indicators**: See specific factors contributing to the bot score
- **No API Required**: Uses public data scraping, no authentication needed

## Tech Stack

**Frontend:**
- React 18
- Vite
- CSS3 (responsive design)

**Backend:**
- Node.js
- Express.js
- Cheerio (web scraping)
- Axios (HTTP requests)

## Installation

### 1. Clone or extract the project
```bash
cd x-bot-detector
```

### 2. Install dependencies
```bash
npm install
```

## Development

### Start Development Server

Run both frontend and backend concurrently:

```bash
npm run dev
```

This will start:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3000

### Frontend Only
```bash
npm run frontend
```

### Backend Only
```bash
npm run backend
```

## Project Structure

```
x-bot-detector/
├── src/
│   ├── main.jsx              # React entry point
│   ├── App.jsx               # Main app component
│   ├── index.css             # Global styles
│   ├── pages/
│   │   ├── SearchPage.jsx    # Search interface
│   │   └── ResultsPage.jsx   # Results display
│   └── styles/
│       ├── SearchPage.css
│       └── ResultsPage.css
├── backend/
│   ├── server.js             # Express server
│   └── services/
│       ├── scrapeService.js  # Web scraping logic
│       └── botDetection.js   # Bot detection algorithm
├── index.html                # HTML entry point
├── vite.config.js            # Vite configuration
└── package.json              # Dependencies
```

## How It Works

### 1. **Scraping**
The backend fetches public X profile pages and extracts:
- Follower/following counts
- Total posts
- Account creation date
- Bio and profile information

### 2. **Analysis**
Data is processed to calculate:
- Posts per day
- Follower/following ratio
- Engagement rates

### 3. **Bot Detection**
The algorithm checks for suspicious patterns:
- High follower/following ratio (account follows many, has few followers)
- Excessive posting frequency (>50 posts/day)
- Low engagement with high volume
- New account creation
- Missing bio information
- Unusual engagement patterns

### 4. **Scoring**
A bot likelihood score (0-100) is calculated:
- **0-24%**: Low risk - appears to be a legitimate user
- **25-49%**: Moderate risk - some bot-like characteristics
- **50-74%**: High risk - multiple suspicious patterns detected
- **75-100%**: Very High risk - strong indicators of bot behavior

## API Endpoints

### POST /analyze
Analyzes an X profile for bot-like behavior.

**Request:**
```json
{
  "handle": "username"
}
```

**Response:**
```json
{
  "handle": "username",
  "name": "Display Name",
  "bio": "Account bio",
  "profileImage": "image_url",
  "followers": 10000,
  "following": 500,
  "totalPosts": 5000,
  "accountAge": "2 years",
  "postsPerDay": "7.50",
  "followerFollowingRatio": "20.00",
  "engagement": {
    "avgLikes": 150,
    "avgReplies": 20,
    "avgReposts": 10,
    "engagementRate": "3.50"
  },
  "botScore": 25,
  "botExplanation": "This account appears mostly normal...",
  "indicators": {
    "highFollowerFollowingRatio": false,
    "highPostFrequency": false,
    "lowEngagement": false,
    "newAccount": false,
    "noBio": false
  }
}
```

## Production Deployment

### Vercel Deployment (Recommended)

1. **Build the project:**
```bash
npm run build
```

2. **Create `vercel.json`:**
```json
{
  "version": 2,
  "builds": [
    {
      "src": "backend/server.js",
      "use": "@vercel/node"
    },
    {
      "src": "dist",
      "use": "@vercel/static-builds"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "backend/server.js"
    },
    {
      "src": "/(.*)",
      "dest": "dist/index.html"
    }
  ]
}
```

3. **Push to GitHub and deploy with Vercel**

### Self-Hosted Deployment

1. **Build frontend:**
```bash
npm run build
```

2. **Start backend (production):**
```bash
NODE_ENV=production node backend/server.js
```

3. **Serve frontend with static server:**
```bash
npx serve -s dist
```

## Environment Variables

Optional `.env` file for backend:
```
PORT=3000
NODE_ENV=development
```

## Bot Detection Algorithm Details

### Factors Analyzed

1. **Follower/Following Ratio** (Max: 20 points)
   - Low ratio (<0.5): Suggests account follows indiscriminately (bot behavior)
   - High ratio (>10): May indicate bought followers or inactive account

2. **Posting Frequency** (Max: 25 points)
   - >50 posts/day: Extremely suspicious
   - >20 posts/day: Highly suspicious
   - >10 posts/day: Moderately suspicious

3. **Engagement Rate** (Max: 20 points)
   - Low engagement with high posting volume indicates bot activity
   - Calculates average likes/replies/reposts per post

4. **Account Age** (Max: 15 points)
   - Accounts <30 days old with suspicious activity score higher

5. **Bio Presence** (Max: 10 points)
   - Missing bio is common among bot accounts

6. **Engagement Patterns** (Max: 15 points)
   - High follower count with very low engagement
   - Unusual like/reply/repost ratios

## Limitations

- **Dynamic Content**: X heavily relies on JavaScript. This tool uses public data that's available without authentication.
- **Real-time Accuracy**: Bot behavior constantly evolves; scores are estimates based on statistical patterns
- **False Positives**: Some legitimate accounts may score high (e.g., news bots, automated services)
- **Rate Limiting**: Frequent requests may be rate-limited by X

## Future Improvements

- [ ] Machine learning model for more accurate bot detection
- [ ] Tweet sentiment analysis
- [ ] Historical tracking of account metrics
- [ ] Comment analysis for text-based bot detection
- [ ] Integration with other verification services
- [ ] Browser extension for quick profile checks

## License

MIT License - feel free to use, modify, and distribute

## Disclaimer

This tool is for informational purposes only. Use responsibly and consider the context when evaluating accounts. No single metric definitively identifies a bot; always use judgment when interpreting results.

## Support

For issues, feature requests, or feedback, please create an issue in the repository.