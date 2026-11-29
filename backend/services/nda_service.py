# --------------------------------
# Visitor Management System
# Version 0.1.4
# File: nda_service.py
# Copyright: BigJ @2026
# --------------------------------


from packages.database.nda_repository import NdaRepository


class NdaService:

    def __init__(self):

        self.repository = NdaRepository()

    def get_active_nda(self, language_code="fi"):

        return self.repository.get_active(language_code)