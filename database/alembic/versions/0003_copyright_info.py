# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: 0003_copyright_info.py
# Copyright: BigJ @2026
# --------------------------------

from pathlib import Path

from alembic import op


revision = "0003_copyright_info"
down_revision = "0002_required_nda_seed"
branch_labels = None
depends_on = None


def upgrade():
    sql = Path(__file__).resolve().parents[2] / "schema" / "copyright.sql"
    op.execute(sql.read_text(encoding="utf-8"))


def downgrade():
    op.execute("DROP TABLE IF EXISTS copyright_info")
