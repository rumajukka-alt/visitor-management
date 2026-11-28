# --------------------------------
# Visitor Management System
# Version 0.1.1
# File: test_visitor_repository.py
# Copyright: BigJ @2026
# --------------------------------


import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from packages.database.visitor_repository import VisitorRepository


def test_repository():

    repo = VisitorRepository()

    print()
    print("Visitor Repository Test")
    print("-----------------------")

    count = repo.count()

    if count >= 5:
        print(f"[PASS] Visitor count = {count}")
    else:
        print(f"[FAIL] Visitor count = {count}")
        return

    visitors = repo.get_all()

    if len(visitors) >= 5:
        print(f"[PASS] get_all() returned {len(visitors)} rows")
    else:
        print("[FAIL] get_all()")

    print()
    print("TC-REP-001 PASS")


if __name__ == "__main__":
    test_repository()