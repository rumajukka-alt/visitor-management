# --------------------------------
# Visitor Management System
# Version 0.1.2
# File: test_repositories.py
# Copyright: BigJ @2026
# --------------------------------


import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from packages.database.visitor_repository import VisitorRepository
from packages.database.host_repository import HostRepository
from packages.database.visit_repository import VisitRepository
from packages.database.nda_repository import NdaRepository
from packages.database.signature_repository import SignatureRepository


def test_repositories():

    print()
    print("Repository Validation")
    print("---------------------")

    visitors = VisitorRepository()
    hosts = HostRepository()
    visits = VisitRepository()
    nda = NdaRepository()
    signatures = SignatureRepository()

    print(f"[PASS] Visitors   : {visitors.count()}")
    print(f"[PASS] Hosts      : {hosts.count()}")
    print(f"[PASS] Visits     : {visits.count()}")
    print(f"[PASS] Signatures : {signatures.count()}")
    print(f"[PASS] NDA        : {nda.count()}")

    print()
    print("TC-REP-001 PASS")


if __name__ == "__main__":
    test_repositories()