from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import get_settings
from app.database import Base, engine
from app.routers import briefing, cases, evidence, health, patents, research

settings = get_settings()
Base.metadata.create_all(bind=engine)

app = FastAPI(title=settings.organization_name, version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(health.router)
app.include_router(research.router)
app.include_router(patents.router)
app.include_router(cases.router)
app.include_router(briefing.router)
app.include_router(evidence.router)
