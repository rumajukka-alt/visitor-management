# --------------------------------
# Visitor Management System
# Version 0.1.4
# File: test_visitor_repository.py
# Copyright: BigJ @2026
# --------------------------------


import sys
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from packages.database.visitor_repository import VisitorRepository

pytestmark = pytest.mark.integration


def test_repository():
    repo = VisitorRepository()
    visitors = repo.get_all()
    assert isinstance(visitors, list)
    assert repo.count() == len(visitors)