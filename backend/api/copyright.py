# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: copyright.py
# Copyright: BigJ @2026
# --------------------------------

from fastapi import APIRouter, HTTPException

from backend.services.copyright_service import CopyrightService

router = APIRouter()

service = CopyrightService()


@router.get("/copyright")
def get_copyright_info():

    copyright_info = service.get_info()
    if copyright_info is None:
        raise HTTPException(
            status_code=503,
            detail="Copyright information is not configured.",
        )

    return copyright_info