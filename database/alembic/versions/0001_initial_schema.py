# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: 0001_initial_schema.py
# Copyright: BigJ @2026
# --------------------------------

from pathlib import Path

from alembic import op


revision = "0001_initial_schema"
down_revision = None
branch_labels = None
depends_on = None


def upgrade():
    sql = Path(__file__).with_suffix(".sql").read_text(encoding="utf-8")
    op.execute(sql)


def downgrade():
    op.execute(
        """
        DROP TABLE IF EXISTS audit_log, notifications, signatures, visits,
            nda_documents, nda_versions, visitors, hosts CASCADE
        """
    )
