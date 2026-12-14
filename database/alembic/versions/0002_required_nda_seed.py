# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: 0002_required_nda_seed.py
# Copyright: BigJ @2026
# --------------------------------

from pathlib import Path

from alembic import op


revision = "0002_required_nda_seed"
down_revision = "0001_initial_schema"
branch_labels = None
depends_on = None


def upgrade():
    sql = Path(__file__).with_suffix(".sql").read_text(encoding="utf-8")
    op.execute(sql)


def downgrade():
    pass
