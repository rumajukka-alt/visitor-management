# --------------------------------
# Visitor Management System
# Version 0.1.4
# File: visits.py
# Copyright: BigJ @2026
# --------------------------------


from fastapi import APIRouter

from backend.services.visit_service import VisitService

router = APIRouter()

service = VisitService()


@router.get("/visits")
def get_visits():

    return service.get_visits()