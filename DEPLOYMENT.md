# Deployment Guide

## Quick Start (Local Development)

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:3000
```

## Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

## Deployment Options

### 1. Vercel (Recommended)
The easiest way to deploy Next.js applications:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### 2. Docker

Create `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t sms .
docker run -p 3000:3000 sms
```

### 3. Traditional Server (Node.js)

```bash
# SSH into your server
ssh user@server.com

# Clone repository
git clone https://github.com/nabeel935/bromcom-2-mis-school-syterm.git
cd bromcom-2-mis-school-syterm

# Install and build
npm install
npm run build

# Use PM2 to keep it running
npm install -g pm2
pm2 start npm --name "sms" -- start
pm2 save
pm2 startup
```

### 4. Other Platforms

- **Netlify**: Connect your GitHub repo and select "npm run build" and "npm start"
- **Railway**: Push to GitHub and connect via Railway dashboard
- **Heroku**: Use `Procfile` with `web: npm start`
- **AWS**: Use Elastic Beanstalk or EC2 with Node.js

## Environment Setup

Copy `.env.example` to `.env.local` if needed:
```bash
cp .env.example .env.local
```

## Performance Optimization

- The app uses Next.js caching and optimization automatically
- Tailwind CSS is purged for production
- Static pages are pre-rendered at build time

## Browser Compatibility

- Requires modern browser with localStorage support
- IE11 not supported (use evergreen browsers only)

## Notes

- All data is stored in browser localStorage
- No backend database required
- To enable audio for lockdown siren, add `/public/sounds/lockdown-siren.mp3`

## Monitoring

Check logs with PM2:
```bash
pm2 logs sms
pm2 status sms
```

## Updating

```bash
cd bromcom-2-mis-school-syterm
git pull origin main
npm install
npm run build
pm2 restart sms
```
