from app.config import get_settings


def get_evidence_status() -> list[dict]:
    settings = get_settings()
    return [
        {"name": "OpenAI API", "configured": bool(settings.openai_api_key), "status": "configured" if settings.openai_api_key else "missing"},
        {"name": "OpenAlex", "configured": False, "status": "optional future integration"},
        {"name": "Crossref", "configured": False, "status": "optional future integration"},
        {"name": "Google Patents parsing", "configured": True, "status": "partial metadata extraction"},
        {"name": "Lens", "configured": False, "status": "optional future integration"},
        {"name": "Local database", "configured": True, "status": "configured"},
    ]
