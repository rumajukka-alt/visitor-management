# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: 0004_kiosk_session_log.py
# Copyright: BigJ @2026
# --------------------------------

from pathlib import Path

from alembic import op


revision = "0004_kiosk_session_log"
down_revision = "0003_copyright_info"
branch_labels = None
depends_on = None


def upgrade():
    sql = Path(__file__).resolve().parents[2] / "schema" / "kiosk_session_log.sql"
    op.execute(sql.read_text(encoding="utf-8"))


def downgrade():
    op.execute("DROP TABLE IF EXISTS kiosk_session_log")
