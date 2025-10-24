# 🚀 AROGO AI Deployment Guide

Complete step-by-step guide to deploy AROGO AI to production.

---

## 📋 Prerequisites

Before starting, sign up for these services:

1. **MongoDB Atlas** - https://www.mongodb.com/cloud/atlas (FREE)
2. **Redis Cloud** - https://redis.com/cloud/ (FREE)
3. **Railway** or **Render** - Backend hosting ($5-10/month)
4. **Vercel** or **Netlify** - Frontend hosting (FREE)
5. **API Keys**:
   - Google Gemini API - https://makersuite.google.com/app/apikey (FREE)
   - OpenAI API - https://platform.openai.com/api-keys (Optional, $5 credit)

---

## 🗄️ Step 1: Setup MongoDB Atlas (Database)

### 1.1 Create Account & Cluster
```bash
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up with Google/Email
3. Create FREE M0 cluster
4. Choose Region: Mumbai (ap-south-1) for India
5. Cluster Name: arogo-cluster
```

### 1.2 Configure Database Access
```bash
1. Go to "Database Access" → Add New Database User
2. Username: arogo_admin
3. Password: Generate secure password (SAVE IT!)
4. Privileges: Read and write to any database
5. Click "Add User"
```

### 1.3 Configure Network Access
```bash
1. Go to "Network Access" → Add IP Address
2. Click "Allow Access from Anywhere" (0.0.0.0/0)
   - Note: For production, restrict to your server IPs
3. Click "Confirm"
```

### 1.4 Get Connection String
```bash
1. Go to "Databases" → Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string:
   mongodb+srv://arogo_admin:<password>@arogo-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
4. Replace <password> with your actual password
5. Add database name: mongodb+srv://arogo_admin:password@arogo-cluster.xxxxx.mongodb.net/arogo_production?retryWrites=true&w=majority
```

**Save this as:** `MONGODB_URL`

---

## 💾 Step 2: Setup Redis Cloud (Cache)

### 2.1 Create Account
```bash
1. Go to https://redis.com/try-free/
2. Sign up with Google/Email
3. Choose FREE plan (30MB)
```

### 2.2 Create Database
```bash
1. Click "New Database"
2. Select FREE tier
3. Cloud: AWS
4. Region: Mumbai (ap-south-1)
5. Database Name: arogo-cache
6. Click "Activate"
```

### 2.3 Get Connection String
```bash
1. Click on your database
2. Go to "Configuration"
3. Copy "Public endpoint": redis-xxxxx.c1.ap-south-1-1.ec2.cloud.redislabs.com:12345
4. Get password from "Security" section
5. Format: redis://default:<password>@redis-xxxxx.c1.ap-south-1-1.ec2.cloud.redislabs.com:12345
```

**Save this as:** `REDIS_URL`

---

## 🔑 Step 3: Get API Keys

### 3.1 Google Gemini API (Primary - FREE)
```bash
1. Go to https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the key
```

**Save this as:** `GEMINI_API_KEY`

### 3.2 OpenAI API (Optional - Backup)
```bash
1. Go to https://platform.openai.com/signup
2. Create account and verify email
3. Go to API Keys section
4. Click "Create new secret key"
5. Copy the key (starts with sk-)
```

**Save this as:** `OPENAI_API_KEY`

---

## 🖥️ Step 4: Deploy Backend

### Option A: Railway (Recommended)

#### 4.1 Create Railway Account
```bash
1. Go to https://railway.app
2. Sign up with GitHub
3. Connect your GitHub account
```

#### 4.2 Deploy Backend
```bash
# In your terminal
cd /home/user/ArogoAI

# Initialize git if not already done
git add .
git commit -m "Add deployment configurations"
git push origin main

# On Railway Dashboard:
1. Click "New Project"
2. Click "Deploy from GitHub repo"
3. Select "ArogoAI" repository
4. Choose "backend" folder as root directory
5. Railway will auto-detect Dockerfile
6. Click "Deploy"
```

#### 4.3 Add Environment Variables
```bash
In Railway Dashboard → Variables tab, add:

ENVIRONMENT=production
MONGODB_URL=mongodb+srv://arogo_admin:password@arogo-cluster.xxxxx.mongodb.net/arogo_production?retryWrites=true&w=majority
REDIS_URL=redis://default:password@redis-xxxxx.c1.ap-south-1-1.ec2.cloud.redislabs.com:12345
JWT_SECRET=<generate-random-32-char-string>
GEMINI_API_KEY=<your-gemini-key>
OPENAI_API_KEY=<your-openai-key>
ALLOWED_ORIGINS=https://your-frontend-url.vercel.app,https://arogo.com

# Generate JWT_SECRET in terminal:
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

#### 4.4 Get Backend URL
```bash
1. Go to Settings → Domains
2. Railway provides: https://arogo-backend-production.up.railway.app
3. (Optional) Add custom domain
```

**Save this as:** `BACKEND_URL`

---

### Option B: Render (Alternative)

#### 4.1 Create Render Account
```bash
1. Go to https://render.com
2. Sign up with GitHub
3. Connect GitHub account
```

#### 4.2 Deploy Backend
```bash
1. Click "New +" → "Web Service"
2. Connect your GitHub repository
3. Name: arogo-backend
4. Root Directory: backend
5. Environment: Python 3
6. Build Command: pip install -r requirements.txt
7. Start Command: uvicorn app.main:app --host 0.0.0.0 --port $PORT
8. Plan: Starter ($7/month)
```

#### 4.3 Add Environment Variables
```bash
Same as Railway (Section 4.3 above)
```

#### 4.4 Get Backend URL
```bash
Render provides: https://arogo-backend.onrender.com
```

---

## 🌐 Step 5: Deploy Frontend

### Option A: Vercel (Recommended)

#### 5.1 Create Vercel Account
```bash
1. Go to https://vercel.com
2. Sign up with GitHub
3. Connect GitHub account
```

#### 5.2 Deploy Frontend
```bash
1. Click "Add New..." → "Project"
2. Import "ArogoAI" repository
3. Framework Preset: Create React App
4. Root Directory: frontend
5. Build Command: npm run build
6. Output Directory: build
7. Click "Deploy"
```

#### 5.3 Add Environment Variables
```bash
In Vercel Dashboard → Settings → Environment Variables:

REACT_APP_API_URL=https://arogo-backend-production.up.railway.app
REACT_APP_WS_URL=wss://arogo-backend-production.up.railway.app

# If you have these:
REACT_APP_BHASINI_API_KEY=<your-key>
REACT_APP_BHASINI_USER_ID=<your-id>
REACT_APP_GOOGLE_MAPS_API_KEY=<your-key>
```

#### 5.4 Redeploy
```bash
After adding env variables:
1. Go to Deployments
2. Click "..." on latest deployment
3. Click "Redeploy"
```

#### 5.5 Get Frontend URL
```bash
Vercel provides: https://arogo-ai.vercel.app
(Optional) Add custom domain in Settings
```

---

### Option B: Netlify (Alternative)

#### 5.1 Create Netlify Account
```bash
1. Go to https://www.netlify.com
2. Sign up with GitHub
```

#### 5.2 Deploy Frontend
```bash
1. Click "Add new site" → "Import an existing project"
2. Choose GitHub
3. Select "ArogoAI" repository
4. Base directory: frontend
5. Build command: npm run build
6. Publish directory: build
7. Click "Deploy site"
```

#### 5.3 Add Environment Variables
```bash
Same as Vercel (Section 5.3)
```

---

## 🔄 Step 6: Update Backend CORS

After deploying frontend, update backend ALLOWED_ORIGINS:

```bash
# In Railway/Render environment variables:
ALLOWED_ORIGINS=https://arogo-ai.vercel.app,https://www.arogo.com

# Then redeploy backend
```

---

## ✅ Step 7: Test Deployment

### 7.1 Test Backend Health
```bash
curl https://your-backend-url.railway.app/health

# Should return:
{
  "status": "healthy",
  "services": {
    "mongodb": "connected",
    "redis": "connected"
  },
  "storage_mode": {
    "mongodb": "persistent",
    "redis": "persistent"
  },
  "ai_providers": ["gemini", "openai"],
  "primary_provider": "gemini"
}
```

### 7.2 Test Frontend
```bash
1. Open https://your-frontend-url.vercel.app
2. Click "Start Consultation"
3. Try sending a message
4. Verify AI responds correctly
```

### 7.3 Test Full Flow
```bash
1. Start new consultation
2. Have conversation about symptoms
3. Generate report
4. Check report downloads correctly
```

---

## 🔐 Security Checklist

- [ ] Changed JWT_SECRET from default
- [ ] MongoDB password is strong (20+ characters)
- [ ] API keys are not committed to Git
- [ ] CORS is restricted to your domains only
- [ ] MongoDB Network Access restricted to server IPs (optional but recommended)
- [ ] Environment set to "production" in backend
- [ ] SSL/HTTPS enabled (automatic with Railway/Vercel)

---

## 💰 Cost Summary

| Service | Plan | Cost |
|---------|------|------|
| MongoDB Atlas | M0 Free | $0 |
| Redis Cloud | Free 30MB | $0 |
| Railway Backend | Starter | ~$5-10/month |
| Vercel Frontend | Hobby | $0 |
| **Total** | | **$5-10/month** |

### Cost Optimization Tips:
- Gemini API is FREE with generous limits
- Only use OpenAI as fallback (pay-per-use)
- Railway gives $5 free credit per month
- Upgrade only when you have users

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check logs in Railway/Render dashboard
# Common issues:
1. Missing environment variables → Add all required vars
2. MongoDB connection failed → Check connection string format
3. Redis connection failed → Verify Redis URL and password
```

### Frontend shows "Network Error"
```bash
# Check:
1. REACT_APP_API_URL is set correctly
2. Backend is running (visit /health endpoint)
3. CORS is configured with frontend URL
4. No trailing slash in API URL
```

### AI responses not working
```bash
# Check:
1. GEMINI_API_KEY is valid
2. ENVIRONMENT is set to "production" or "smart"
3. Check backend logs for API errors
4. Verify API key has not exceeded quota
```

---

## 🚀 Next Steps

After successful deployment:

1. **Add Custom Domain**
   - Buy domain from Namecheap/GoDaddy (~$10-15/year)
   - Add to Vercel/Railway

2. **Setup Monitoring**
   - Add Sentry for error tracking
   - Setup uptime monitoring (UptimeRobot - FREE)

3. **Add Analytics**
   - Google Analytics
   - Mixpanel/PostHog

4. **Performance Optimization**
   - Enable Redis caching
   - Add CDN for static assets
   - Optimize images

5. **Backup Strategy**
   - MongoDB Atlas auto-backups (included in free tier)
   - Export important data weekly

---

## 📞 Support

If you face issues:
1. Check Railway/Render logs
2. Verify all environment variables
3. Test MongoDB/Redis connections separately
4. Check API key validity

---

**Deployment completed!** 🎉

Your AROGO AI is now live and accessible to users!
