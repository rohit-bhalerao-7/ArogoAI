# ⚡ Quick Deploy Guide (15 Minutes)

Follow these steps to deploy AROGO AI quickly.

---

## 1️⃣ Setup Databases (5 minutes)

### MongoDB Atlas
```bash
1. Visit: https://www.mongodb.com/cloud/atlas
2. Sign up → Create FREE M0 cluster → Region: Mumbai
3. Database Access → Add User (save password!)
4. Network Access → Allow 0.0.0.0/0
5. Connect → Copy connection string
   Format: mongodb+srv://user:pass@cluster.xxxxx.mongodb.net/arogo_production
```

### Redis Cloud
```bash
1. Visit: https://redis.com/try-free/
2. Sign up → Create FREE database → Region: Mumbai
3. Copy Public endpoint + password
   Format: redis://default:pass@host:port
```

---

## 2️⃣ Get API Keys (2 minutes)

```bash
1. Gemini API (FREE): https://makersuite.google.com/app/apikey
   → Create API Key → Copy it

2. (Optional) OpenAI: https://platform.openai.com/api-keys
   → Create key → Copy it
```

---

## 3️⃣ Deploy Backend (4 minutes)

### Using Railway
```bash
1. Visit: https://railway.app
2. Sign up with GitHub
3. New Project → Deploy from GitHub → Select "ArogoAI"
4. Root directory: backend
5. Add Environment Variables:
   - ENVIRONMENT=production
   - MONGODB_URL=<from step 1>
   - REDIS_URL=<from step 1>
   - JWT_SECRET=<generate random 32 chars>
   - GEMINI_API_KEY=<from step 2>
   - ALLOWED_ORIGINS=https://your-app.vercel.app
6. Deploy!
7. Copy your Railway URL: https://xxx.up.railway.app
```

### Generate JWT Secret
```bash
# In terminal:
python -c "import secrets; print(secrets.token_urlsafe(32))"
```

---

## 4️⃣ Deploy Frontend (3 minutes)

### Using Vercel
```bash
1. Visit: https://vercel.com
2. Sign up with GitHub
3. New Project → Import "ArogoAI" → Root: frontend
4. Add Environment Variables:
   - REACT_APP_API_URL=https://xxx.up.railway.app
   - REACT_APP_WS_URL=wss://xxx.up.railway.app
5. Deploy!
6. Copy your Vercel URL: https://arogo.vercel.app
```

---

## 5️⃣ Update Backend CORS (1 minute)

```bash
1. Go back to Railway
2. Edit ALLOWED_ORIGINS:
   ALLOWED_ORIGINS=https://arogo.vercel.app
3. Redeploy backend
```

---

## ✅ Test (1 minute)

```bash
1. Visit: https://arogo.vercel.app
2. Start consultation
3. Send test message
4. Verify AI responds
```

---

## 🎉 Done!

Your app is live at:
- **Frontend**: https://arogo.vercel.app
- **Backend**: https://xxx.up.railway.app

**Total Cost**: ~$5-10/month (only backend hosting)

---

## 🆘 Issues?

### "Network Error" in frontend
```bash
→ Check REACT_APP_API_URL is set correctly
→ No trailing slash in URL
→ Backend is running (visit /health)
```

### Backend won't start
```bash
→ Check all environment variables are set
→ MongoDB URL format is correct
→ Redis URL includes password
```

### AI not responding
```bash
→ GEMINI_API_KEY is valid
→ ENVIRONMENT=production
→ Check Railway logs for errors
```

---

For detailed guide, see: [DEPLOYMENT.md](./DEPLOYMENT.md)
