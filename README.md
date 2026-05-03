# OVGU Innovation Transfer OS

Local-first web application for university Technology Transfer Offices to evaluate research outputs, patents, commercialization opportunities, citation signals, evidence quality, and human review governance.

## Project Structure

```text
ovgu-innovation-transfer-os/
  backend/
    app/
      ai/
      evidence/
      governance/
      routers/
      services/
      utils/
      config.py
      database.py
      main.py
      models.py
      schemas.py
    tests/
    requirements.txt
    .env.example
  frontend/
    src/
      components/
      pages/
      routes/
      services/
      test/
      types/
      utils/
    package.json
    .env.example
  .env.example
  README.md
```

## What Works Now

- FastAPI backend with SQLite persistence
- Research evaluation endpoint with OpenAI path and deterministic fallback
- Patent evaluation endpoint with Google Patents URL patent-number extraction and fallback analysis
- Evidence status, briefing, cases list/detail, and review-state update endpoints
- Governance logic for confidence caps, evidence coverage, missing evidence, and human review requirement
- Frontend dashboard, evaluation flows, cases, evidence sources, briefing, settings, and demo publication/patent inventory pages
- Citation trajectory charting and explained outreach scoring
- Backend tests and frontend sanity tests

## Prerequisites

- Windows 10 or 11
- Python 3.11+
- Node.js 20+
- npm 10+
- PowerShell
- Optional: WSL for helper commands only

## Backend Setup on Windows

```powershell
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
```

Set your OpenAI key in `backend/.env`:

```env
OPENAI_API_KEY=
OPENAI_MODEL=gpt-4.1-mini
DATABASE_URL=sqlite:///./innovation_transfer.db
ORGANIZATION_NAME=OVGU Innovation Transfer OS
CORS_ORIGINS=http://localhost:5173
```

Run the backend:

```powershell
cd backend
.venv\Scripts\activate
uvicorn app.main:app --reload --port 8000
```

## Frontend Setup on Windows

```powershell
cd frontend
npm install
copy .env.example .env
```

Frontend environment variables:

```env
VITE_API_BASE_URL=http://localhost:8000
VITE_ORGANIZATION_NAME=OVGU Innovation Transfer OS
```

Run the frontend:

```powershell
cd frontend
npm install
npm run dev
```

## Optional WSL Helper Usage

WSL can be used for helper commands such as running tests or inspecting logs, but the primary development flow is designed for PowerShell on Windows.

## Tests

Backend:

```powershell
cd backend
.venv\Scripts\activate
pytest
```

Frontend:

```powershell
cd frontend
npm test
```

## Troubleshooting

### Missing API Key

- If `OPENAI_API_KEY` is empty, the backend still runs.
- The UI shows that OpenAI is missing.
- Evaluations fall back to deterministic analysis and are clearly labeled `OpenAI unavailable: deterministic fallback used`.

### CORS Errors

- Ensure `CORS_ORIGINS=http://localhost:5173` in `backend/.env`.
- Restart the backend after changing `.env`.

### Backend Unreachable

- Confirm `uvicorn app.main:app --reload --port 8000` is running in `backend/`.
- Confirm the frontend `VITE_API_BASE_URL` points to `http://localhost:8000`.
- Check Windows firewall prompts if the port is blocked.

### Reset SQLite Database

Delete `backend/innovation_transfer.db` and restart the backend.

PowerShell:

```powershell
Remove-Item .\backend\innovation_transfer.db
```

## Required Environment Variables

Backend:

- `OPENAI_API_KEY`
- `OPENAI_MODEL`
- `DATABASE_URL`
- `ORGANIZATION_NAME`
- `CORS_ORIGINS`

Frontend:

- `VITE_API_BASE_URL`
- `VITE_ORGANIZATION_NAME`

## Known Limitations

- No live OpenAlex, Crossref, Lens, or Google Patents scraping integration yet
- Patent PDF upload is a placeholder only
- Demo publication and patent inventory pages are not yet backed by import pipelines
- AI JSON repair uses OpenAI only when configured; otherwise the system falls back deterministically
- Review workflow is local and single-tenant

## Future Integrations Needed

1. OpenAlex and Crossref enrichment for publication similarity and citation support.
2. Lens or equivalent patent intelligence provider for real citation, assignee, and family data.
3. Full document parsing for patent PDFs and research manuscripts.
4. Authentication, user roles, and institutional workflow permissions.
5. Exportable reports and richer audit/version history.
