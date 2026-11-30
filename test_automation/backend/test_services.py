# --------------------------------
# Visitor Management System
# Version 0.1.5
# File: test_services.py
# Copyright: BigJ @2026
# --------------------------------


import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from backend.services.visitor_service import VisitorService
from backend.services.host_service import HostService
from backend.services.visit_service import VisitService
from backend.services.nda_service import NdaService
from backend.services.signature_service import SignatureService
from packages.database.host_repository import HostRepository
from packages.database.signature_repository import SignatureRepository
from packages.database.visit_repository import VisitRepository
from packages.database.visitor_repository import VisitorRepository

pytestmark = pytest.mark.integration


def test_services():
    visitors = VisitorService()
    hosts = HostService()
    visits = VisitService()
    nda = NdaService()
    signatures = SignatureService()

    assert visitors.get_visitor_count() == VisitorRepository().count()
    assert hosts.get_host_count() == HostRepository().count()
    assert visits.get_visit_count() == VisitRepository().count()
    assert signatures.get_signature_count() == SignatureRepository().count()
    assert nda.get_active_nda() is not None, "No active NDA is configured"