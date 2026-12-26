import json
import threading
import unittest
from http.server import HTTPServer
from urllib.error import HTTPError
from urllib.request import urlopen

from lab_client import fetch_books, parse_books
from lab_server import DemoHandler


class LabTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = HTTPServer(('127.0.0.1', 0), DemoHandler)
        cls.worker = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.worker.start()
        cls.url = f'http://127.0.0.1:{cls.server.server_port}'

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.worker.join()
        cls.server.server_close()

    def test_demo_page_uses_only_the_local_books_path(self):
        with urlopen(self.url, timeout=3) as response:
            self.assertIn("fetch('/api/books')", response.read().decode())

    def test_client_reads_the_two_book_rows(self):
        books = fetch_books(self.url)
        self.assertEqual([book.id for book in books], [1, 2])
        self.assertEqual(books[0].title, 'Data Pipelines 101')

    def test_unknown_path_returns_404(self):
        with self.assertRaises(HTTPError) as error:
            urlopen(self.url + '/missing', timeout=3)
        self.assertEqual(error.exception.code, 404)

    def test_missing_title_fails_contract(self):
        with self.assertRaisesRegex(ValueError, 'title'):
            parse_books({'books': [{'id': 1}]})

    def test_boolean_id_is_not_an_integer_id(self):
        with self.assertRaisesRegex(ValueError, 'id'):
            parse_books({'books': [{'id': True, 'title': 'Invalid'}]})

    def test_wrong_shape_fails_contract(self):
        with self.assertRaisesRegex(ValueError, 'books'):
            parse_books(json.loads('{"data": []}'))

    def test_local_client_rejects_other_hosts(self):
        with self.assertRaisesRegex(ValueError, 'loopback'):
            fetch_books('https://example.com')


if __name__ == '__main__':
    unittest.main()
