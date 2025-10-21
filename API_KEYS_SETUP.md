# API Keys Setup Guide for AROGO Healthcare System

## 🔑 Required API Keys

### **1. Gemini API Key (REQUIRED)**
- **Provider**: Google AI
- **Website**: https://makersuite.google.com/app/apikey
- **Cost**: FREE with generous limits
- **Purpose**: Primary AI provider for medical consultations

**Steps to get Gemini API Key:**
1. Go to https://makersuite.google.com/app/apikey
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated key

### **2. OpenAI API Key (OPTIONAL - Recommended)**
- **Provider**: OpenAI
- **Website**: https://platform.openai.com/api-keys
- **Cost**: Pay-per-use (starts with $5 free credit for new accounts)
- **Purpose**: Backup AI provider when Gemini fails

**Steps to get OpenAI API Key:**
1. Go to https://platform.openai.com/signup
2. Create account and verify email
3. Go to API Keys section
4. Click "Create new secret key"
5. Copy the generated key

### **3. Anthropic API Key (OPTIONAL)**
- **Provider**: Anthropic (Claude)
- **Website**: https://console.anthropic.com/
- **Cost**: Pay-per-use
- **Purpose**: Additional backup AI provider

## 📁 Environment Setup

### **Step 1: Create .env file**
Create a file named `.env` in your `backend` directory with the following content:

```env
# REQUIRED: Gemini API Key (Primary AI Provider)
GEMINI_API_KEY=your_actual_gemini_api_key_here

# OPTIONAL: Backup AI Providers (Improves reliability)
OPENAI_API_KEY=your_actual_openai_api_key_here
ANTHROPIC_API_KEY=your_actual_anthropic_api_key_here

# Your existing MongoDB and other keys
MONGODB_URL=your_mongodb_connection_string
```

### **Step 2: Install Optional Packages (if using backup providers)**
```bash
cd backend
pip install openai anthropic
```

## 🚀 **Minimum Setup (Just to get started)**

If you want to start testing immediately, you only need:

1. **Gemini API Key** (free from Google)
2. Add it to `.env` file:
```env
GEMINI_API_KEY=your_gemini_key_here
```

The system will work with just Gemini. The OpenAI and Anthropic keys are backup options that improve reliability but are not required for basic functionality.

## 🔍 **System Behavior**

- **With only Gemini**: System uses Gemini AI, falls back to intelligent rule-based responses if Gemini fails
- **With Gemini + OpenAI**: If Gemini fails, tries OpenAI, then falls back to rule-based responses
- **With all three**: Maximum reliability - tries Gemini → OpenAI → Claude → rule-based responses

## 🎯 **Recommended Setup Priority**

1. **Start with**: Gemini API key only (free, gets system working)
2. **Add later**: OpenAI API key for improved reliability
3. **Optional**: Anthropic for maximum redundancy

## 🛡️ **Security Notes**

- Never commit API keys to version control
- Keep your `.env` file secure
- Add `.env` to your `.gitignore` file
- Regenerate keys if they're accidentally exposed

---

**Next Steps**: Once you've added at least the Gemini API key to your `.env` file, restart your backend server and test the improved medical consultation system!