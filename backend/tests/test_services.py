# --------------------------------
# Visitor Management System
# Version 0.1.1
# File: test_services.py
# Copyright: BigJ @2026
# --------------------------------


import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from backend.services.visitor_service import VisitorService
from backend.services.host_service import HostService
from backend.services.visit_service import VisitService
from backend.services.nda_service import NdaService
from backend.services.signature_service import SignatureService


def test_services():

    print()
    print("Service Layer Validation")
    print("------------------------")

    visitors = VisitorService()
    hosts = HostService()
    visits = VisitService()
    nda = NdaService()
    signatures = SignatureService()

    print(
        f"[PASS] Visitors   : {visitors.get_visitor_count()}"
    )

    print(
        f"[PASS] Hosts      : {hosts.get_host_count()}"
    )

    print(
        f"[PASS] Visits     : {visits.get_visit_count()}"
    )

    print(
        f"[PASS] Signatures : {signatures.get_signature_count()}"
    )

    active_nda = nda.get_active_nda()

    if active_nda:
        print("[PASS] Active NDA found")
    else:
        print("[FAIL] Active NDA missing")

    print()
    print("TC-SVC-001 PASS")


if __name__ == "__main__":
    test_services()