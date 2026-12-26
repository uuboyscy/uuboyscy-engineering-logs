"""A small, read-only demo service. It only listens on this computer."""
import json
from http.server import BaseHTTPRequestHandler, HTTPServer

BOOKS = [
    {'id': 1, 'title': 'Data Pipelines 101'},
    {'id': 2, 'title': 'Python for Data Work'},
]

PAGE = b'''<!doctype html>
<html lang="en"><meta charset="utf-8"><title>Demo Book Catalog</title>
<h1>Demo Book Catalog</h1>
<button id="load">Load books</button>
<pre id="result"></pre>
<script>
  document.querySelector('#load').onclick = async () => {
    const response = await fetch('/api/books');
    document.querySelector('#result').textContent =
      JSON.stringify(await response.json(), null, 2);
  };
</script>
</html>
'''


class DemoHandler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path == '/':
            self.send_body('text/html; charset=utf-8', PAGE)
        elif self.path == '/api/books':
            payload = json.dumps({'books': BOOKS}).encode('utf-8')
            self.send_body('application/json', payload)
        else:
            self.send_error(404)

    def send_body(self, content_type, body):
        self.send_response(200)
        self.send_header('Content-Type', content_type)
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == '__main__':
    with HTTPServer(('127.0.0.1', 8765), DemoHandler) as server:
        print('Open http://127.0.0.1:8765 in your browser.', flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
