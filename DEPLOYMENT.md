# Deployment Guide

## Plagly Clone Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the easiest way to deploy this Next.js application.

1. Push your code to GitHub/GitLab/Bitbucket

2. Go to [vercel.com](https://vercel.com)

3. Click "Import Project"

4. Select your repository

5. Vercel will automatically:
   - Detect Next.js configuration
   - Install dependencies
   - Build the project
   - Deploy to production

6. Your app will be live at `https://your-project.vercel.app`

### Option 2: Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile

COPY . .

RUN pnpm run build

EXPOSE 3000

CMD ["pnpm", "start"]
```

Build and run:
```bash
docker build -t plagly-clone .
docker run -p 3000:3000 plagly-clone
```

### Option 3: Node.js Server

Requirements:
- Node.js 20.9.0 or higher
- pnpm or npm

Steps:
```bash
# Install dependencies
pnpm install

# Build the application
pnpm run build

# Start the production server
pnpm start
```

The app will be available at `http://localhost:3000`

### Option 4: PM2 (Process Manager)

For production deployment with auto-restart:

```bash
# Install PM2
npm install -g pm2

# Build the app
pnpm run build

# Start with PM2
pm2 start pnpm --name "plagly-clone" -- start

# Save PM2 configuration
pm2 save

# Set PM2 to start on boot
pm2 startup
```

### Environment Variables

No environment variables are required for basic functionality since this uses mock data.

For production, you might want to set:
```env
NODE_ENV=production
PORT=3000
```

### Deployment Checklist

- [ ] Node.js 20.9.0+ installed
- [ ] Dependencies installed (`pnpm install`)
- [ ] Build completed successfully (`pnpm run build`)
- [ ] Server accessible on desired port
- [ ] SSL certificate configured (for HTTPS)
- [ ] Domain name configured (optional)

### Troubleshooting

**Issue**: Build fails with Node version error
**Solution**: Upgrade to Node.js 20.9.0 or higher
```bash
nvm install 20
nvm use 20
```

**Issue**: Port 3000 already in use
**Solution**: Change port in environment
```bash
PORT=3001 pnpm start
```

**Issue**: Module not found errors
**Solution**: Clean install dependencies
```bash
rm -rf node_modules .next
pnpm install
pnpm run build
```

### Performance Optimization

1. **Enable compression** in production
2. **Use CDN** for static assets
3. **Enable caching** headers
4. **Monitor** with tools like Vercel Analytics or Google Analytics

### Security Considerations

1. This is a demo app with mock authentication
2. For production use, implement:
   - Real authentication system
   - Secure session management
   - HTTPS only
   - Rate limiting
   - Input validation
   - CSRF protection

### Scaling

For high traffic:
- Use load balancer
- Deploy multiple instances
- Use Redis for session storage
- Implement caching layer
- Use CDN for static assets
