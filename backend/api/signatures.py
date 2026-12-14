# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: signatures.py
# Copyright: BigJ @2026
# --------------------------------


from fastapi import APIRouter

from backend.services.signature_service import SignatureService

router = APIRouter()

service = SignatureService()


@router.get("/signatures")
def get_signatures():

    return service.get_signatures()


@router.get("/signatures/report")
def get_signed_visitors():

    return service.get_signed_visitors()