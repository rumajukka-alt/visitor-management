from fastapi import APIRouter

from backend.services.visit_service import VisitService

router = APIRouter()

service = VisitService()


@router.get("/visits")
def get_visits():

    return service.get_visits()