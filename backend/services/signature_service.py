from packages.database.signature_repository import SignatureRepository


class SignatureService:

    def __init__(self):

        self.repository = SignatureRepository()

    def get_signatures(self):

        return self.repository.get_all()

    def get_signature_count(self):

        return self.repository.count()