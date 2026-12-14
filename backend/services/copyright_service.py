# --------------------------------
# Visitor Management System
# Version 0.1.7
# File: copyright_service.py
# Copyright: BigJ @2026
# --------------------------------

from packages.database.copyright_repository import CopyrightRepository


class CopyrightService:

    def __init__(self):

        self.repository = CopyrightRepository()

    def get_info(self):

        return self.repository.get_info()