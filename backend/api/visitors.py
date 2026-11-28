# --------------------------------
# Visitor Management System
# Version 0.1.1
# File: visitors.py
# Copyright: BigJ @2026
# --------------------------------


from fastapi import APIRouter

from backend.services.visitor_service import VisitorService

router = APIRouter()

service = VisitorService()


@router.get("/visitors")
def get_visitors():

    return service.get_visitors()


@router.get("/visitors/count")
def get_visitor_count():

    return {
        "count": service.get_visitor_count()
    }