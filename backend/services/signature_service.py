# --------------------------------
# Visitor Management System
# Version 0.1.2
# File: signature_service.py
# Copyright: BigJ @2026
# --------------------------------


from packages.database.signature_repository import SignatureRepository


class SignatureService:

    def __init__(self):

        self.repository = SignatureRepository()

    def get_signatures(self):

        return self.repository.get_all()

    def get_signature_count(self):

        return self.repository.count()