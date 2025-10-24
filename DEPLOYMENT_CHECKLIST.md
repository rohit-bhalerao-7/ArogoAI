# ✅ Deployment Checklist

Use this checklist to ensure nothing is missed during deployment.

---

## 📋 Pre-Deployment

### Code Preparation
- [ ] All code committed to Git
- [ ] No `.env` files committed (check with `git status`)
- [ ] Backend `requirements.txt` is up to date
- [ ] Frontend `package.json` has all dependencies
- [ ] Remove any hardcoded API keys or secrets from code

### Testing Locally
- [ ] Backend runs without errors: `uvicorn app.main:app --reload`
- [ ] Frontend builds successfully: `npm run build`
- [ ] Health endpoint works: `curl http://localhost:8000/health`
- [ ] Chat functionality works end-to-end
- [ ] Report generation works

---

## 🗄️ Database Setup

### MongoDB Atlas
- [ ] Account created
- [ ] FREE M0 cluster created in Mumbai region
- [ ] Database user created with strong password
- [ ] Password saved securely (password manager)
- [ ] Network access configured (0.0.0.0/0 for now)
- [ ] Connection string copied and tested
- [ ] Database name added to connection string: `/arogo_production`

### Redis Cloud
- [ ] Account created
- [ ] FREE 30MB database created in Mumbai
- [ ] Public endpoint copied
- [ ] Password saved securely
- [ ] Connection string formatted: `redis://default:password@host:port`
- [ ] Connection tested

---

## 🔑 API Keys

### Required (FREE)
- [ ] Google Gemini API key obtained
- [ ] Gemini key tested and working
- [ ] Key saved securely

### Optional
- [ ] OpenAI API key (if using as backup)
- [ ] Anthropic API key (if using as tertiary)
- [ ] Google Maps API key (for doctor location features)
- [ ] Bhasini API key (for advanced language support)

---

## 🖥️ Backend Deployment

### Railway/Render Setup
- [ ] Account created and GitHub connected
- [ ] New project/service created
- [ ] Repository connected
- [ ] Root directory set to `backend`
- [ ] Auto-deploy from `main` branch enabled

### Environment Variables Set
- [ ] `ENVIRONMENT=production`
- [ ] `MONGODB_URL=<full-connection-string>`
- [ ] `REDIS_URL=<full-connection-string>`
- [ ] `JWT_SECRET=<random-32-chars>` (not "change_me_in_production")
- [ ] `GEMINI_API_KEY=<your-key>`
- [ ] `OPENAI_API_KEY=<your-key>` (if using)
- [ ] `ALLOWED_ORIGINS=<frontend-url>` (update after frontend deploy)

### Deployment Verification
- [ ] Build succeeded (no errors in logs)
- [ ] Service is running (status: healthy)
- [ ] Health endpoint accessible: `curl https://backend-url/health`
- [ ] Health check shows MongoDB: connected
- [ ] Health check shows Redis: connected
- [ ] Backend URL saved for frontend config

---

## 🌐 Frontend Deployment

### Vercel/Netlify Setup
- [ ] Account created and GitHub connected
- [ ] New project created
- [ ] Repository connected
- [ ] Root directory set to `frontend`
- [ ] Build command: `npm run build`
- [ ] Output directory: `build`
- [ ] Auto-deploy from `main` branch enabled

### Environment Variables Set
- [ ] `REACT_APP_API_URL=<backend-url>` (NO trailing slash)
- [ ] `REACT_APP_WS_URL=<backend-ws-url>` (wss://...)
- [ ] `REACT_APP_GOOGLE_MAPS_API_KEY=<key>` (if using)
- [ ] `REACT_APP_BHASINI_API_KEY=<key>` (if using)
- [ ] `REACT_APP_BHASINI_USER_ID=<id>` (if using)

### Deployment Verification
- [ ] Build succeeded (no errors)
- [ ] Site is accessible
- [ ] Landing page loads correctly
- [ ] No console errors in browser
- [ ] Frontend URL saved for backend CORS

---

## 🔗 Integration

### Backend CORS Update
- [ ] Updated `ALLOWED_ORIGINS` with frontend URL
- [ ] Backend redeployed with new CORS settings
- [ ] CORS tested (no CORS errors in browser console)

### Full Integration Test
- [ ] Can access frontend from browser
- [ ] Can click "Start Consultation"
- [ ] Can send text messages
- [ ] AI responds correctly
- [ ] Voice input works (if implemented)
- [ ] Report generates successfully
- [ ] Report downloads as PDF
- [ ] Doctor finder works (if implemented)

---

## 🔐 Security

### Credentials
- [ ] All passwords are strong (20+ characters)
- [ ] JWT_SECRET is unique and random (not default)
- [ ] No API keys in Git history
- [ ] API keys stored in password manager
- [ ] `.env` files are gitignored

### Access Control
- [ ] MongoDB user has minimal required permissions
- [ ] Redis password is strong
- [ ] Consider IP whitelisting for production (MongoDB Network Access)
- [ ] CORS restricted to your domain only (no wildcards in production)

### SSL/HTTPS
- [ ] Backend uses HTTPS (automatic with Railway/Render)
- [ ] Frontend uses HTTPS (automatic with Vercel/Netlify)
- [ ] No mixed content warnings in browser

---

## 📊 Monitoring

### Error Tracking
- [ ] Check Railway/Render logs for backend errors
- [ ] Check Vercel/Netlify logs for frontend errors
- [ ] No repeated errors in logs
- [ ] Error rate is acceptable

### Performance
- [ ] Backend health endpoint responds < 1 second
- [ ] Frontend loads < 3 seconds
- [ ] Chat messages respond < 2 seconds
- [ ] Report generation < 5 seconds

### Uptime
- [ ] Backend stays online (no crashes)
- [ ] Frontend is accessible
- [ ] Database connections stable
- [ ] Consider setting up UptimeRobot (free)

---

## 📱 User Testing

### Basic Flow
- [ ] User can start consultation
- [ ] Conversation flows naturally
- [ ] AI asks relevant medical questions
- [ ] Emergency detection works (test with "severe chest pain")
- [ ] Can generate report after sufficient conversation

### Multi-Language
- [ ] Test Hindi conversation
- [ ] Test Tamil conversation (if needed)
- [ ] AI responds in selected language
- [ ] Report supports multiple languages

### Mobile Experience
- [ ] Works on mobile Chrome
- [ ] Works on mobile Safari
- [ ] Touch interactions work
- [ ] Responsive design looks good
- [ ] Voice input works on mobile

---

## 📝 Documentation

### Internal
- [ ] Deployment credentials saved in password manager
- [ ] Environment variables documented
- [ ] Backend URL documented
- [ ] Frontend URL documented
- [ ] Database connection strings saved

### Public
- [ ] Update README.md with live demo link
- [ ] Add deployment status badge (optional)
- [ ] Document any known issues
- [ ] Add support contact info

---

## 🚀 Post-Deployment

### Domain Setup (Optional)
- [ ] Domain purchased (if planning custom domain)
- [ ] DNS configured for frontend
- [ ] DNS configured for backend API
- [ ] SSL certificates auto-configured
- [ ] Environment variables updated with new domain

### Analytics (Recommended)
- [ ] Google Analytics installed (if desired)
- [ ] Sentry error tracking setup (optional)
- [ ] Usage tracking implemented (optional)

### Backup Strategy
- [ ] MongoDB Atlas auto-backups enabled (FREE tier includes this)
- [ ] Important data export schedule planned
- [ ] Recovery procedure documented

### Maintenance Plan
- [ ] Monitoring schedule set (weekly check)
- [ ] Update procedure documented
- [ ] Rollback procedure documented
- [ ] Cost monitoring setup (Railway/Render dashboards)

---

## 💰 Cost Verification

### Monthly Costs
- [ ] MongoDB Atlas: $0 (FREE tier)
- [ ] Redis Cloud: $0 (FREE tier)
- [ ] Railway Backend: ~$5-10/month
- [ ] Vercel Frontend: $0 (FREE tier)
- [ ] Gemini API: $0 (FREE tier with limits)
- [ ] **Total**: ~$5-10/month ✓

### Cost Alerts
- [ ] Railway spending limit set
- [ ] API usage monitoring enabled
- [ ] Alert if approaching free tier limits

---

## 🎉 Launch

### Pre-Launch
- [ ] All checklist items above completed
- [ ] Full end-to-end test successful
- [ ] Team/stakeholders informed
- [ ] Support channels ready

### Launch
- [ ] Application is live and accessible
- [ ] Share URL with initial users
- [ ] Monitor for first hour after launch
- [ ] Be ready to rollback if critical issues

### Post-Launch (First Week)
- [ ] Monitor error logs daily
- [ ] Check user feedback
- [ ] Verify database performance
- [ ] Confirm costs are as expected
- [ ] Plan next iteration

---

## 📞 Emergency Contacts

If something goes wrong:

1. **Check Status Pages**
   - Railway: https://railway.app/status
   - Vercel: https://www.vercel-status.com
   - MongoDB Atlas: https://status.mongodb.com

2. **Review Logs**
   - Railway/Render dashboard → View logs
   - Check for recent errors

3. **Quick Fixes**
   - Restart backend service
   - Clear Redis cache
   - Redeploy last working version

4. **Rollback Procedure**
   - Railway: Deployments → Select previous → Redeploy
   - Vercel: Deployments → Select previous → Promote to Production

---

**Deployment Date**: _________________

**Deployed By**: _________________

**Status**: _________________

---

✅ **Checklist Complete!** Your AROGO AI is ready for production! 🎉
