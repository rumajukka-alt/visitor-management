from packages.database.nda_repository import NdaRepository


class NdaService:

    def __init__(self):

        self.repository = NdaRepository()

    def get_active_nda(self):

        return self.repository.get_active()