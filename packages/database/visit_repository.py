# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: visit_repository.py
# Copyright: BigJ @2026
# --------------------------------

from uuid import uuid4

from packages.database.db_utils import get_connection


class RegistrationReferenceError(Exception):

    def __init__(self, reference, message):
        super().__init__(message)
        self.reference = reference


class VisitRepository:

    def anonymize_expired_visitors(self, retention_days):
        conn = get_connection()

        try:
            with conn:
                with conn.cursor() as cur:
                    cur.execute(
                        """
                        UPDATE signatures AS signature
                        SET signature_data = '',
                            ip_address = NULL
                        FROM visits AS visit
                        WHERE signature.visit_id = visit.id
                          AND signature.signed_at <=
                              NOW() - (%s * INTERVAL '1 day')
                          AND (
                              signature.signature_data <> ''
                              OR signature.ip_address IS NOT NULL
                          )
                        """,
                        (retention_days,),
                    )
                    anonymized_signatures = cur.rowcount

                    cur.execute(
                        """
                        UPDATE visitors AS visitor
                        SET first_name = 'Anonymized',
                            last_name = 'Visitor',
                            company = 'Anonymized',
                            email = NULL,
                            phone = NULL,
                            updated_at = NOW()
                        WHERE EXISTS (
                            SELECT 1
                            FROM visits AS visit
                            JOIN signatures AS signature
                              ON signature.visit_id = visit.id
                            WHERE visit.visitor_id = visitor.id
                              AND signature.signed_at <=
                                  NOW() - (%s * INTERVAL '1 day')
                        )
                          AND (
                              visitor.first_name <> 'Anonymized'
                              OR visitor.last_name <> 'Visitor'
                              OR visitor.company <> 'Anonymized'
                              OR visitor.email IS NOT NULL
                              OR visitor.phone IS NOT NULL
                          )
                        """,
                        (retention_days,),
                    )
                    anonymized_visitors = cur.rowcount
        finally:
            conn.close()

        return {
            "signatures": anonymized_signatures,
            "visitors": anonymized_visitors,
        }

    def create_check_in(
        self,
        first_name,
        last_name,
        company,
        email,
        phone,
        host_id,
        nda_document_id,
        signature_data,
        ip_address=None,
    ):
        visitor_id = uuid4()
        visit_id = uuid4()
        signature_id = uuid4()
        conn = get_connection()

        try:
            with conn:
                with conn.cursor() as cur:
                    cur.execute(
                        "SELECT id FROM hosts WHERE id = %s AND active = TRUE",
                        (str(host_id),),
                    )
                    if cur.fetchone() is None:
                        raise RegistrationReferenceError(
                            "host", "The selected host is not active."
                        )

                    cur.execute(
                        """
                        SELECT id
                        FROM nda_documents
                        WHERE id = %s AND active = TRUE
                        """,
                        (str(nda_document_id),),
                    )
                    if cur.fetchone() is None:
                        raise RegistrationReferenceError(
                            "nda_document", "The selected NDA is no longer active."
                        )

                    cur.execute(
                        """
                        SELECT id
                        FROM nda_versions
                        WHERE is_active = TRUE
                        ORDER BY effective_from DESC
                        LIMIT 1
                        """
                    )
                    active_nda_version = cur.fetchone()
                    if active_nda_version is None:
                        raise RegistrationReferenceError(
                            "nda_version", "No active NDA version is configured."
                        )

                    cur.execute(
                        """
                        INSERT INTO visitors (
                            id, first_name, last_name, company, email, phone
                        )
                        VALUES (%s, %s, %s, %s, %s, %s)
                        """,
                        (
                            str(visitor_id),
                            first_name,
                            last_name,
                            company,
                            email,
                            phone,
                        ),
                    )
                    cur.execute(
                        """
                        INSERT INTO visits (
                            id, visitor_id, host_id, nda_version_id,
                            nda_document_id, actual_arrival, status
                        )
                        VALUES (%s, %s, %s, %s, %s, NOW(), 'CHECKED_IN')
                        """,
                        (
                            str(visit_id),
                            str(visitor_id),
                            str(host_id),
                            str(active_nda_version[0]),
                            str(nda_document_id),
                        ),
                    )
                    cur.execute(
                        """
                        INSERT INTO signatures (
                            id, visit_id, signed_at, signature_data, ip_address
                        )
                        VALUES (%s, %s, NOW(), %s, %s)
                        """,
                        (
                            str(signature_id),
                            str(visit_id),
                            signature_data,
                            ip_address,
                        ),
                    )
        finally:
            conn.close()

        return {
            "visitor_id": str(visitor_id),
            "visit_id": str(visit_id),
        }

    def get_all(self):

        conn = get_connection()

        try:

            cur = conn.cursor()

            cur.execute("""
                SELECT
                    vs.id,
                    v.first_name,
                    v.last_name,
                    h.first_name,
                    h.last_name,
                    vs.status,
                    vs.actual_arrival
                FROM visits vs
                JOIN visitors v
                    ON vs.visitor_id = v.id
                JOIN hosts h
                    ON vs.host_id = h.id
                ORDER BY vs.actual_arrival DESC
            """)

            return cur.fetchall()

        finally:

            conn.close()

    def count(self):

        conn = get_connection()

        try:

            cur = conn.cursor()

            cur.execute("""
                SELECT COUNT(*)
                FROM visits
            """)

            return cur.fetchone()[0]

        finally:

            conn.close()