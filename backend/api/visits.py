# --------------------------------
# Visitor Management System
# Version 0.1.5
# File: visits.py
# Copyright: BigJ @2026
# --------------------------------


from uuid import UUID

from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel, Field

from backend.services.visit_service import VisitService
from packages.database.visit_repository import RegistrationReferenceError

router = APIRouter()

service = VisitService()


class CheckInRequest(BaseModel):
    first_name: str = Field(min_length=1, max_length=100)
    last_name: str = Field(default="", max_length=100)
    company: str = Field(min_length=1, max_length=255)
    email: str = Field(min_length=1, max_length=255)
    phone: str | None = Field(default=None, max_length=100)
    host_id: UUID
    nda_document_id: UUID
    signature_data: str = Field(min_length=30, max_length=2_000_000)


@router.get("/visits")
def get_visits():

    return service.get_visits()


@router.post("/visits/check-in", status_code=201)
def check_in_visitor(check_in: CheckInRequest, request: Request):
    try:
        return service.check_in_visitor(
            **check_in.model_dump(),
            ip_address=request.client.host if request.client else None,
        )
    except RegistrationReferenceError as error:
        status_code = 503 if error.reference == "nda_version" else 404
        raise HTTPException(status_code=status_code, detail=str(error)) from error