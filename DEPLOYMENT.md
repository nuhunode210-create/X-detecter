# Deployment Guide

Complete guide for deploying X Bot Detector to production.

## Option 1: Vercel (Recommended - Easiest)

Vercel is perfect for this full-stack app and offers free tier hosting.

### Prerequisites
- GitHub account
- Vercel account (sign up at https://vercel.com)

### Steps

1. **Push code to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/x-bot-detector.git
git push -u origin main
```

2. **Connect to Vercel**
   - Go to https://vercel.com/new
   - Import your GitHub repository
   - Click "Import"

3. **Configure Project**
   - Framework: "Other"
   - Root Directory: "./"
   - Build Command: `npm run build`
   - Output Directory: "dist"
   - Environment Variables: (leave empty for now)

4. **Deploy**
   - Click "Deploy"
   - Vercel will automatically build and deploy

5. **Configure Serverless Function**

Create `vercel.json` in project root:
```json
{
  "version": 2,
  "builds": [
    {
      "src": "backend/server.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/api/(.*)",
      "dest": "backend/server.js"
    },
    {
      "src": "/(.*)",
      "dest": "/index.html"
    }
  ]
}
```

Your app will be live at: `https://x-bot-detector.vercel.app` (or your custom domain)

## Option 2: Netlify

### Prerequisites
- Netlify account (https://netlify.com)
- GitHub repository

### Steps

1. **Prepare for deployment**
```bash
npm run build
```

2. **Deploy to Netlify**
   - Go to https://app.netlify.com/teams/yourteam/sites
   - Click "New site from Git"
   - Connect to GitHub
   - Select your repository

3. **Build Settings**
   - Build Command: `npm run build`
   - Publish Directory: `dist`

4. **Deploy**
   - Click "Deploy site"
   - Monitor deployment progress

**Note**: For the backend API, you may need to use Netlify Functions or deploy the backend separately.

### Backend on a Separate Service
Deploy the backend to:
- Heroku (free tier limited)
- Railway.app
- Render.com
- AWS Lambda

Then update `VITE_API_URL` environment variable in frontend.

## Option 3: Self-Hosted (VPS)

### Prerequisites
- VPS/Server (AWS EC2, DigitalOcean, Linode, etc.)
- Domain name (optional)
- SSH access to server

### Steps

1. **Connect to Server**
```bash
ssh root@your_server_ip
```

2. **Install Dependencies**
```bash
# Update system
apt update && apt upgrade -y

# Install Node.js
curl -sL https://deb.nodesource.com/setup_18.x | sudo -E bash -
apt install -y nodejs

# Install Nginx (reverse proxy)
apt install -y nginx

# Install PM2 (process manager)
npm install -g pm2
```

3. **Clone Repository**
```bash
cd /var/www
git clone https://github.com/yourusername/x-bot-detector.git
cd x-bot-detector
npm install
```

4. **Build Frontend**
```bash
npm run build
```

5. **Start Backend with PM2**
```bash
pm2 start backend/server.js --name "x-bot-detector"
pm2 save
pm2 startup
```

6. **Configure Nginx**

Create `/etc/nginx/sites-available/x-bot-detector`:
```nginx
upstream backend {
    server 127.0.0.1:3000;
}

server {
    listen 80;
    server_name yourdomain.com;

    root /var/www/x-bot-detector/dist;
    index index.html;

    # Frontend
    location / {
        try_files $uri /index.html;
    }

    # Backend API
    location /api/ {
        proxy_pass http://backend/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

7. **Enable Site**
```bash
ln -s /etc/nginx/sites-available/x-bot-detector /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

8. **Set Up SSL with Let's Encrypt**
```bash
apt install -y certbot python3-certbot-nginx
certbot --nginx -d yourdomain.com
```

## Option 4: Docker Deployment

### Create Dockerfile
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npm run build

EXPOSE 3000 5173

CMD ["npm", "run", "dev"]
```

### Build and Run
```bash
docker build -t x-bot-detector .
docker run -p 3000:3000 -p 5173:5173 x-bot-detector
```

## Environment Configuration

Create `.env.production`:
```
NODE_ENV=production
PORT=3000
```

Update frontend for production API:

In `src/pages/SearchPage.jsx`, change:
```javascript
const apiUrl = process.env.VITE_API_URL || 'https://yourdomain.com/api';
```

## Performance Optimization

### Frontend
- Gzip compression enabled by default in Vercel/Netlify
- Images optimized
- CSS minified with Vite

### Backend
- Enable compression middleware:
```javascript
const compression = require('compression');
app.use(compression());
```

- Cache headers:
```javascript
app.use(express.static('dist', {
  maxAge: '1d',
  etag: false
}));
```

## Monitoring

### Vercel Dashboard
- Automatic error tracking
- Performance metrics
- Deployment history

### Self-Hosted
Install monitoring tools:
```bash
# PM2 monitoring
pm2 monit

# Or install New Relic, Sentry, etc.
```

## Security

### Recommended Headers
Add to backend:
```javascript
const helmet = require('helmet');
app.use(helmet());
```

### Rate Limiting
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
});

app.use('/api/', limiter);
```

## Troubleshooting

### CORS Issues
Ensure backend CORS allows your frontend domain:
```javascript
app.use(cors({
  origin: ['https://yourdomain.com', 'http://localhost:5173'],
  credentials: true
}));
```

### API Not Responding
- Check backend is running: `pm2 list`
- Check port: `netstat -tlnp | grep 3000`
- Check logs: `pm2 logs x-bot-detector`

### High Memory Usage
- Restart backend: `pm2 restart x-bot-detector`
- Check for memory leaks in scraping service
- Enable clustering: `pm2 start backend/server.js -i max`

## Backup & Maintenance

### Regular Updates
```bash
cd /var/www/x-bot-detector
git pull origin main
npm install
npm run build
pm2 restart x-bot-detector
```

### Log Rotation
```bash
# Install logrotate
apt install logrotate

# PM2 handles its own logs automatically
```

## Cost Estimates (Monthly)

| Service | Cost | Notes |
|---------|------|-------|
| Vercel | Free-$20 | Great for startups |
| Netlify | Free-$19 | Good for frontend |
| DigitalOcean | $5-$10 | Cheapest VPS |
| AWS EC2 | $5-$15 | Scalable |
| Railway.app | Pay-as-you-go | Good for backend |

Recommended: **Vercel (free tier) for both frontend and backend**

## Next Steps

1. Deploy to Vercel
2. Set up custom domain
3. Monitor performance
4. Gather user feedback
5. Iterate on bot detection algorithm