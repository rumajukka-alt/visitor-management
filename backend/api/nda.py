from fastapi import APIRouter

from backend.services.nda_service import NdaService

router = APIRouter()

service = NdaService()


@router.get("/nda/active")
def get_active_nda():

    return service.get_active_nda()