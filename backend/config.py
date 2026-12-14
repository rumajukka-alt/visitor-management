# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: config.py
# Copyright: BigJ @2026
# --------------------------------

import os

from dotenv import load_dotenv

load_dotenv()


def get_visitor_retention_days():
    value = os.getenv("VISITOR_RETENTION_DAYS", "365")
    try:
        days = int(value)
    except ValueError as error:
        raise ValueError("VISITOR_RETENTION_DAYS must be a positive integer.") from error

    if days < 1:
        raise ValueError("VISITOR_RETENTION_DAYS must be a positive integer.")

    return days
