from packages.database.host_repository import HostRepository


class HostService:

    def __init__(self):

        self.repository = HostRepository()

    def get_hosts(self):

        return self.repository.get_all()

    def get_host_count(self):

        return self.repository.count()