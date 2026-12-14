# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: visit_service.py
# Copyright: BigJ @2026
# --------------------------------


from packages.database.visit_repository import VisitRepository


class VisitService:

    def __init__(self):

        self.repository = VisitRepository()

    def get_visits(self):

        return self.repository.get_all()

    def check_in_visitor(self, **check_in):

        return self.repository.create_check_in(**check_in)

    def get_visit_count(self):

        return self.repository.count()

    def get_dashboard_data(self):

        return {
            "visitors": self.repository.count()
        }

    def anonymize_expired_visitors(self, retention_days):
        return self.repository.anonymize_expired_visitors(retention_days)