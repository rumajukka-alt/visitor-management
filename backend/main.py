from fastapi import FastAPI

from backend.api.visitors import router as visitor_router
from backend.api.hosts import router as host_router
from backend.api.visits import router as visit_router
from backend.api.nda import router as nda_router
from backend.api.signatures import router as signature_router

app = FastAPI(
    title="Visitor Management API",
    version="1.0.0"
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
