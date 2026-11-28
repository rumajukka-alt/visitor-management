# --------------------------------
# Visitor Management System
# Version 0.1.2
# File: visitor_service.py
# Copyright: BigJ @2026
# --------------------------------

from packages.database.visitor_repository import VisitorRepository


class VisitorService:

    def __init__(self):

        self.repository = VisitorRepository()

    def get_visitors(self):

        return self.repository.get_all()

    def get_visitor_count(self):

        return self.repository.count()