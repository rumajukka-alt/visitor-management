# --------------------------------
# Visitor Management System
# Version 0.1.6
# File: nda.py
# Copyright: BigJ @2026
# --------------------------------


from fastapi import APIRouter, Query

from backend.services.nda_service import NdaService

router = APIRouter()

service = NdaService()


@router.get("/nda/active")
def get_active_nda(language_code: str = Query(default="fi", min_length=2, max_length=5)):

    nda = service.get_active_nda(language_code)
    if nda is None:
        return None

    return {
        "id": nda[0],
        "version": nda[1],
        "language_code": nda[2],
        "title": nda[3],
        "content": nda[4],
    }