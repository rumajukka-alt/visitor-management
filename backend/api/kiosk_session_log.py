# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: kiosk_session_log.py
# Copyright: BigJ @2026
# --------------------------------

import json
from json import JSONDecodeError
from typing import Literal

from fastapi import APIRouter, HTTPException, Query, Request
from pydantic import BaseModel, Field, ValidationError

from backend.services.kiosk_session_log_service import KioskSessionLogService

router = APIRouter()

service = KioskSessionLogService()


class KioskEventRequest(BaseModel):
    event_type: Literal["OPEN", "CLOSE"]
    device_identifier: str = Field(min_length=1, max_length=255)
    user_agent: str = Field(default="", max_length=2048)


async def parse_event_payload(request: Request):
    content_type = request.headers.get("content-type", "").split(";", maxsplit=1)[0]

    try:
        body = await request.body()
        if content_type == "application/json":
            payload = json.loads(body)
        elif content_type == "text/plain":
            payload = json.loads(body.decode("utf-8"))
        else:
            raise HTTPException(
                status_code=415,
                detail="Content-Type must be application/json or text/plain.",
            )
        return KioskEventRequest.model_validate(payload)
    except (JSONDecodeError, UnicodeDecodeError, ValidationError) as error:
        raise HTTPException(
            status_code=422,
            detail="Invalid kiosk event payload.",
        ) from error


@router.post("/kiosk/event", status_code=202)
async def record_kiosk_event(request: Request):
    event = await parse_event_payload(request)
    ip_address = (
        request.headers.get("x-real-ip")
        or (request.client.host if request.client else None)
    )

    service.create_event(
        event_type=event.event_type,
        device_identifier=event.device_identifier,
        user_agent=event.user_agent,
        ip_address=ip_address,
    )

    return {"status": "recorded"}


@router.get("/kiosk/events")
def get_kiosk_events(limit: int = Query(default=100, ge=1, le=500)):

    return service.get_latest(limit=limit)