# --------------------------------
# Visitor Management System
# Version 0.1.6
# File: main.py
# Copyright: BigJ @2026
# --------------------------------


from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.api.visitors import router as visitor_router
from backend.api.hosts import router as host_router
from backend.api.visits import router as visit_router
from backend.api.nda import router as nda_router
from backend.api.signatures import router as signature_router

app = FastAPI(
    title="Visitor Management API",
    version="1.0.0"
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


@app.get("/")
def root():

    return {
        "application": "Visitor Management",
        "status": "running"
    }