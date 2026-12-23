#!/bin/sh
# Double-click on macOS to start the ReClover Launcher server.
cd "$(dirname "$0")" || exit 1
exec python3 serve.py
