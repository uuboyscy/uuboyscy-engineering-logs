"""Read and check the documented JSON from the local book catalog."""
import json
from dataclasses import dataclass
from urllib.parse import urlsplit
from urllib.request import urlopen


@dataclass(frozen=True)
class Book:
    id: int
    title: str


def parse_books(payload):
    """Turn a JSON object into books, or stop if required fields are wrong."""
    if not isinstance(payload, dict) or not isinstance(payload.get('books'), list):
        raise ValueError('Expected a books list')

    books = []
    for row in payload['books']:
        if not isinstance(row, dict) or type(row.get('id')) is not int:
            raise ValueError('Expected an integer book id')
        title = row.get('title')
        if not isinstance(title, str) or not title.strip():
            raise ValueError('Expected a non-empty book title')
        books.append(Book(id=row['id'], title=title))
    return books


def fetch_books(base_url='http://127.0.0.1:8765'):
    url = urlsplit(base_url)
    if (url.scheme != 'http' or url.hostname != '127.0.0.1'
            or url.username is not None or url.password is not None
            or url.path not in ('', '/') or url.query or url.fragment):
        raise ValueError('This example accepts only the loopback demo origin')
    with urlopen(base_url.rstrip('/') + '/api/books', timeout=3) as response:
        return parse_books(json.load(response))


if __name__ == '__main__':
    for book in fetch_books():
        print(f'{book.id}: {book.title}')
