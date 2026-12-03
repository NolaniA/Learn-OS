"""Serve the course locally, no third-party packages."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import webbrowser

if __name__ == '__main__':
    root = Path(__file__).resolve().parent
    url = 'http://127.0.0.1:8765/'
    try:
        server = ThreadingHTTPServer(('127.0.0.1',8765), partial(SimpleHTTPRequestHandler,directory=str(root)))
    except OSError as exc:
        raise SystemExit(f'Cannot start at {url}: {exc}. Close the other service or open index.html directly.')
    print(f'OS Academy: {url} (Ctrl+C to stop)',flush=True)
    try:
        webbrowser.open(url)
        server.serve_forever()
    except KeyboardInterrupt: pass
    finally: server.server_close()
