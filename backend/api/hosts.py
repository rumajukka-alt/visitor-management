# --------------------------------
# Visitor Management System
# Version 0.1.2
# File: hosts.py
# Copyright: BigJ @2026
# --------------------------------


from fastapi import APIRouter

from backend.services.host_service import HostService

router = APIRouter()

service = HostService()


@router.get("/hosts")
def get_hosts():

    return service.get_hosts()