# Local dev server: like `python -m http.server`, but with caching disabled so
# the browser always picks up the latest HTML/CSS/JS after an edit.
import http.server
import sys
from urllib.parse import urlsplit


class NoCacheHandler(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.prepare_path():
            super().do_GET()

    def do_HEAD(self):
        if self.prepare_path():
            super().do_HEAD()

    def prepare_path(self):
        path = urlsplit(self.path).path.rstrip('/')
        if self.list_private_path():
            self.send_error(404)
            return False
        if path in {'/mara-vey', '/tesela', '/paxl', '/picklet', '/privacy', '/credits'}:
            self.path = path + '.html'
        return True

    def list_private_path(self):
        from pathlib import Path
        root = Path(self.directory).resolve()
        target = Path(self.translate_path(self.path)).resolve()
        if not target.is_relative_to(root):
            return True
        parts = target.relative_to(root).parts
        return any(part.startswith('.') for part in parts) or bool(parts and parts[0] in {
            'production', 'node_modules',
        })

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


port = int(sys.argv[1]) if len(sys.argv) > 1 else 5500
server = http.server.ThreadingHTTPServer(("127.0.0.1", port), NoCacheHandler)
print(f"Serving on http://localhost:{port} (no-cache)", flush=True)
server.serve_forever()
