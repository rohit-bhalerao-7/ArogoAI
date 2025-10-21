# ArogoAI Backend

FastAPI service powering AI-assisted pre-diagnostic medical conversations.

## Environments

| ENVIRONMENT | Behavior |
|-------------|----------|
| development | No external LLM calls. Mongo/Redis fall back to in-memory if unreachable. |
| smart       | Attempts LLM calls, but gracefully falls back to heuristic responses. |
| production  | Full provider usage. Failures surfaced. |

## Quick Start (Development)

1. Copy `.env.example` to `.env` and keep `ENVIRONMENT=development`.
2. (Optional) Start MongoDB / Redis; otherwise in-memory stores are used automatically.
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run server:
   ```bash
   python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
   ```
5. Open http://127.0.0.1:8000/health to inspect status.

## Health Endpoint Enhancements
`/health` now returns:
```json
{
  "status": "healthy",
  "services": {"mongodb": "connected|disconnected", "redis": "connected|disconnected"},
  "storage_mode": {"mongodb": "in-memory|persistent", "redis": "in-memory|persistent"},
  "ai_providers": ["gemini", "openai"],
  "primary_provider": "gemini"
}
```

## AI Providers
- Providers are skipped entirely in development to save credits.
- Enable by switching to `ENVIRONMENT=smart` or `production` and adding keys.
- GPT-5 experimental selection:
  - Set `ENABLE_GPT5=true` and optionally `OPENAI_GPT5_MODEL=your-model`.

## Demo Mode Heuristic
Frontend shows a "Demo Mode" badge when running without explicit provider config (or if `REACT_APP_DEMO_MODE=true`). Responses are heuristic and cost-free.

## In-Memory Persistence Notes
Data in development may be lost on restart if Mongo/Redis are not running. For future optional persistence, a JSON write-through layer can be added.

## Next Steps (Optional)
- Consolidate duplicate lifecycle code in `app/main.py`.
- Add minimal test harness (smoke chat + summary).
- Add persistence flag for dev JSON storage.

## Security Reminder
Never commit real API keys. Rotate any accidentally exposed credential immediately.
