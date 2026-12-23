#!/usr/bin/env python3
"""Serve the workspace so ReClover can launch sibling Eaglercraft builds.

The launcher references clients like ../Eaglercraft 26.3/eagler26.3.html, so the
server root has to be the folder that contains ReClover-Launcher, not the
launcher folder itself.
"""
import functools
import http.server
import os
import socketserver
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8080


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


def main():
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
    with Server(("127.0.0.1", PORT), handler) as httpd:
        print(f"ReClover Launcher: http://localhost:{PORT}/ReClover-Launcher/")
        print(f"Serving workspace:  {ROOT}")
        print("Press Ctrl+C to stop.")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nStopped.")


if __name__ == "__main__":
    main()
