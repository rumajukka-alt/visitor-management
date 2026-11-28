from fastapi import APIRouter

from backend.services.signature_service import SignatureService

router = APIRouter()

service = SignatureService()


@router.get("/signatures")
def get_signatures():

    return service.get_signatures()