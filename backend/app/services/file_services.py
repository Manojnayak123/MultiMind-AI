from pathlib import Path
from pypdf import PdfReader


UPLOAD_DIR = Path("uploads")
UPLOAD_DIR.mkdir(exist_ok=True)


class FileService:

    def save(self, file):
        filepath = UPLOAD_DIR / file.filename

        with open(filepath, "wb") as f:
            f.write(file.file.read())

        return filepath

    def extract_pdf(self, filepath: Path):

        reader = PdfReader(filepath)

        text = ""

        for page in reader.pages:
            text += page.extract_text() or ""

        return text


file_service = FileService()