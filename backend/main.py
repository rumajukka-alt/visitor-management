# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: main.py
# Copyright: BigJ @2026
# --------------------------------

import asyncio
import logging
from contextlib import asynccontextmanager, suppress

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.config import get_visitor_retention_days
from backend.api.visitors import router as visitor_router
from backend.api.hosts import router as host_router
from backend.api.visits import router as visit_router
from backend.api.nda import router as nda_router
from backend.api.signatures import router as signature_router
from backend.api.copyright import router as copyright_router
from backend.api.kiosk_session_log import router as kiosk_session_log_router
from backend.services.visit_service import VisitService

logger = logging.getLogger(__name__)


async def _run_visitor_retention(retention_days):
    service = VisitService()

    while True:
        try:
            result = await asyncio.to_thread(
                service.anonymize_expired_visitors,
                retention_days,
            )
        except Exception:
            logger.exception("Could not anonymize expired visitor records.")
            await asyncio.sleep(5 * 60)
            continue

        logger.info(
            "Visitor retention completed: anonymized %s visitor records and "
            "%s signatures (retention: %s days).",
            result["visitors"],
            result["signatures"],
            retention_days,
        )
        await asyncio.sleep(24 * 60 * 60)


@asynccontextmanager
async def lifespan(app):
    retention_days = get_visitor_retention_days()
    retention_task = asyncio.create_task(_run_visitor_retention(retention_days))
    try:
        yield
    finally:
        retention_task.cancel()
        with suppress(asyncio.CancelledError):
            await retention_task

app = FastAPI(
    title="Visitor Management API",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",

        "http://localhost:5174",
        "http://127.0.0.1:5174",

        "http://192.168.1.108:5173",
        "http://192.168.1.108:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(visitor_router)
app.include_router(host_router)
app.include_router(visit_router)
app.include_router(nda_router)
app.include_router(signature_router)
app.include_router(copyright_router)
app.include_router(kiosk_session_log_router)


@app.get("/")
def root():

    return {
        "application": "Visitor Management",
        "status": "running"
    }