# --------------------------------
# Visitor Management System
# Version 0.1.5
# File: test_repositories.py
# Copyright: BigJ @2026
# --------------------------------


import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from packages.database.visitor_repository import VisitorRepository
from packages.database.host_repository import HostRepository
from packages.database.visit_repository import VisitRepository
from packages.database.nda_repository import NdaRepository
from packages.database.signature_repository import SignatureRepository

pytestmark = pytest.mark.integration


def test_repositories():
    visitors = VisitorRepository()
    hosts = HostRepository()
    visits = VisitRepository()
    nda = NdaRepository()
    signatures = SignatureRepository()

    assert visitors.count() == len(visitors.get_all())
    assert hosts.count() == len(hosts.get_all())
    assert visits.count() == len(visits.get_all())
    assert signatures.count() == len(signatures.get_all())
    assert nda.count() > 0
    assert nda.get_active() is not None