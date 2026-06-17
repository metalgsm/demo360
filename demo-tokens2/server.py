#!/usr/bin/env python3
"""
Simple HTTP server for NFT Marketplace SPA
Serves on port 4204 with proper SPA routing and cache headers
"""
import http.server
import socketserver
import os
from pathlib import Path
import mimetypes

PORT = 4204
DIRECTORY = Path(__file__).parent

class SPAHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DIRECTORY), **kwargs)
    
    def do_GET(self):
        # Remove query string and normalize path
        path = self.path.split('?')[0]
        
        # Try to serve the requested file
        file_path = DIRECTORY / path.lstrip('/')
        
        # If it's a directory or doesn't exist, serve index.html (SPA routing)
        if not file_path.is_file():
            file_path = DIRECTORY / 'index.html'
        
        # Set appropriate headers
        if file_path.name.endswith('.html'):
            self.send_response(200)
            self.send_header('Content-type', 'text/html; charset=utf-8')
            self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        else:
            self.send_response(200)
            mime_type, _ = mimetypes.guess_type(str(file_path))
            if mime_type:
                self.send_header('Content-type', mime_type)
            if file_path.suffix in ['.js', '.css', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.woff', '.woff2']:
                self.send_header('Cache-Control', 'public, max-age=2592000, immutable')
            else:
                self.send_header('Cache-Control', 'public, max-age=3600')
        
        self.end_headers()
        
        try:
            with open(file_path, 'rb') as f:
                self.wfile.write(f.read())
        except IOError:
            self.send_error(404)
    
    def log_message(self, format, *args):
        print(f"[HTTP] {self.client_address[0]} - {format % args}")

if __name__ == '__main__':
    with socketserver.TCPServer(("", PORT), SPAHandler) as httpd:
        print(f"🚀 NFT Marketplace SPA serving on http://localhost:{PORT}")
        print(f"📁 Serving from: {DIRECTORY}")
        print(f"💻 Open http://localhost:{PORT} in your browser")
        print(f"⌨️  Press Ctrl+C to stop")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n👋 Server stopped")
