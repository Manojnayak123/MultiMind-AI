from abc import ABC, abstractmethod

from app.tools.models import ToolResponse


class BaseTool(ABC):
    def __init__(
        self,
        name: str,
        description: str,
    ):
        self.name = name
        self.description = description

    @abstractmethod
    def run(self, **kwargs) -> ToolResponse:
        pass