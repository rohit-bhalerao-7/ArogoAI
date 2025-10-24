# 🏥 AROGO AI - Healthcare Democratization Platform

> **Empowering Tier 2/3 India with AI-powered pre-diagnosis conversations in local languages**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.10+](https://img.shields.io/badge/python-3.10+-blue.svg)](https://www.python.org/downloads/)
[![React 18](https://img.shields.io/badge/react-18.x-blue.svg)](https://reactjs.org/)

---

## 🌟 Vision

AROGO AI bridges the healthcare access gap in India by providing:
- 🗣️ **Multilingual AI consultations** (Hindi, Tamil, Telugu, Bengali, English)
- 📋 **Pre-diagnosis reports** for patients and doctors
- 📍 **Location-based doctor recommendations** by specialty
- 🎙️ **Voice-first design** for low-literacy accessibility
- 💰 **Free/low-cost** service for underserved populations

### The Problem
- **1 doctor per 1,445 people** in India
- **70% of population** in Tier 2/3 cities with limited healthcare access
- **Language barriers** prevent rural users from accessing medical information
- **Long travel distances** to reach qualified doctors

### The Solution
AI-powered pre-screening that helps users:
1. Understand their symptoms in local language
2. Get preliminary assessment and actionable recommendations
3. Find nearby qualified doctors based on symptom type
4. Share structured reports with healthcare providers

---

## 🏗️ Architecture

```
┌─────────────────────┐
│  Frontend (React)   │  ← User Interface
│  - Chat Interface   │
│  - Report Viewer    │
│  - Doctor Finder    │
└──────────┬──────────┘
           │ REST API / WebSocket
┌──────────▼──────────┐
│  Backend (FastAPI)  │  ← AI & Logic
│  - Multi-LLM        │
│  - Symptom Analyzer │
│  - Report Generator │
└──────────┬──────────┘
           │
    ┌──────┴──────┐
    │             │
┌───▼────┐  ┌────▼────┐
│MongoDB │  │  Redis  │  ← Data Layer
│(Persist)│  │ (Cache) │
└────────┘  └─────────┘
```

### Tech Stack

**Backend:**
- FastAPI (Python 3.10+)
- MongoDB (database)
- Redis (caching)
- Google Gemini AI (primary)
- OpenAI GPT (fallback)
- Anthropic Claude (backup)

**Frontend:**
- React 18 + Redux Toolkit
- Material-UI
- Axios
- React Router

**Deployment:**
- Railway/Render (backend)
- Vercel/Netlify (frontend)
- MongoDB Atlas (database)
- Redis Cloud (cache)

---

## 🚀 Quick Start

### Local Development

#### Prerequisites
```bash
- Python 3.10+
- Node.js 18+
- MongoDB (optional - uses in-memory in dev mode)
- Redis (optional - uses in-memory in dev mode)
```

#### Backend Setup
```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy environment file
cp .env.example .env
# Edit .env with your API keys (optional for dev mode)

# Run server
uvicorn app.main:app --reload --host 127.0.0.1 --port 8000

# Visit: http://localhost:8000/health
```

#### Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env
# Edit .env with backend URL

# Run development server
npm start

# Visit: http://localhost:3000
```

---

## 🌐 Deployment

### Quick Deploy (15 minutes)
Follow [QUICK_DEPLOY.md](./QUICK_DEPLOY.md) for fastest deployment.

### Detailed Guide
See [DEPLOYMENT.md](./DEPLOYMENT.md) for comprehensive step-by-step instructions.

### Deployment Checklist
Use [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md) to ensure nothing is missed.

### Estimated Cost: **$5-10/month**
- MongoDB Atlas: FREE
- Redis Cloud: FREE
- Backend Hosting: $5-10/month
- Frontend Hosting: FREE
- Gemini AI: FREE (generous limits)

---

## 📁 Project Structure

```
ArogoAI/
├── backend/                 # FastAPI backend
│   ├── app/
│   │   ├── main.py         # Application entry point
│   │   ├── config/         # Database & config
│   │   ├── routes/         # API endpoints
│   │   ├── services/       # Business logic
│   │   ├── models/         # Data models
│   │   ├── schemas/        # Pydantic schemas
│   │   └── utils/          # AI, symptom analysis, etc.
│   ├── requirements.txt    # Python dependencies
│   ├── Dockerfile          # Container config
│   └── .env.example        # Environment template
│
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API calls
│   │   ├── redux/          # State management
│   │   └── App.js          # Main app
│   ├── package.json
│   └── .env.example
│
├── Lovable/                # Reference landing page (Lovable design)
│   └── (reference only - not used in production)
│
├── DEPLOYMENT.md           # Comprehensive deployment guide
├── QUICK_DEPLOY.md         # 15-minute deployment guide
└── DEPLOYMENT_CHECKLIST.md # Deployment verification checklist
```

---

## 🔑 Key Features

### ✅ Implemented
- [x] **Multi-language AI chat** (5 languages)
- [x] **Voice input** (speech-to-text)
- [x] **Symptom analysis** with severity scoring
- [x] **Emergency detection** (auto-detect severe symptoms)
- [x] **PDF report generation** with charts
- [x] **Multi-provider AI fallback** (Gemini → OpenAI → Claude → Heuristic)
- [x] **Environment-aware** (dev/smart/production modes)
- [x] **In-memory fallbacks** for cost-free development
- [x] **Rate limiting** (100 req/min per IP)
- [x] **Real-time chat** (WebSocket + REST)

### 🚧 In Progress
- [ ] **Doctor database integration** (currently mock data)
- [ ] **Location-based doctor search** (geo-query)
- [ ] **Symptom-to-specialty mapping** (routing logic)
- [ ] **Voice output** (text-to-speech for responses)
- [ ] **Appointment booking** (calendar integration)

### 🎯 Planned
- [ ] **WhatsApp integration** (reach users on preferred platform)
- [ ] **SMS fallback** (for basic phone users)
- [ ] **Offline mode** (PWA for low connectivity)
- [ ] **Follow-up system** (check symptom improvement)
- [ ] **Health history** (track consultations over time)
- [ ] **Doctor dashboard** (for healthcare providers)

---

## 🔐 Security

- ✅ API keys via environment variables (never committed)
- ✅ JWT authentication support
- ✅ CORS restrictions
- ✅ Input validation (Pydantic models)
- ✅ Rate limiting
- ✅ HTTPS enforced in production
- ✅ MongoDB authentication
- ✅ Redis password protection

See [SECURITY.md](./SECURITY.md) for details.

---

## 🤝 Contributing

This project is currently in active development. Contributions welcome!

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Rohit Bhalerao**
- Building healthcare accessibility solutions for underserved populations
- Focused on AI-powered social impact in Indian healthcare

---

## 🙏 Acknowledgments

- **Google Gemini** for free AI API access
- **MongoDB Atlas** for free database hosting
- **Redis Cloud** for free cache hosting
- **Railway/Vercel** for affordable hosting solutions
- Indian healthcare workers serving Tier 2/3 cities

---

## 📞 Support

- 📧 Email: [Add your email]
- 🐛 Issues: [GitHub Issues](https://github.com/rohit-bhalerao-7/ArogoAI/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/rohit-bhalerao-7/ArogoAI/discussions)

---

## 🗺️ Roadmap

### Q1 2025
- ✅ MVP: AI chat + report generation
- 🚧 Doctor database integration
- 🚧 Location-based search

### Q2 2025
- Voice output (TTS)
- WhatsApp integration
- Appointment booking

### Q3 2025
- Follow-up system
- Health history tracking
- Doctor dashboard

### Q4 2025
- Offline mode (PWA)
- SMS fallback
- Multi-city expansion

---

**Making quality healthcare accessible to every Indian, regardless of language or location.** 🇮🇳

---

⭐ **Star this repo** if you believe in democratizing healthcare access!
