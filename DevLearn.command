#!/bin/bash

# Get the directory where this script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Change to the app directory
cd "$SCRIPT_DIR"

# Check if Python3 is available
if ! command -v python3 &> /dev/null; then
    osascript << 'APPLESCRIPT'
tell application "System Events"
    display dialog "Python3 がインストールされていません。" buttons {"OK"} default button 1
end tell
APPLESCRIPT
    exit 1
fi

# Install requirements if needed
pip3 install -q -r requirements.txt 2>/dev/null

# Show a notification
osascript << 'APPLESCRIPT'
display notification "DevLearn を起動しています..." with title "Webアプリ開発学習" subtitle "ブラウザが開きます..."
APPLESCRIPT

# Start Flask in the background first
python3 app.py &
FLASK_PID=$!

# Wait until Flask is ready (max 10 seconds)
for i in {1..20}; do
    if curl -s http://localhost:5001 > /dev/null 2>&1; then
        break
    fi
    sleep 0.5
done

# Get local IP for smartphone access
LOCAL_IP=$(ipconfig getifaddr en0 2>/dev/null || ipconfig getifaddr en1 2>/dev/null || echo "")

# Show smartphone URL in a dialog
if [ -n "$LOCAL_IP" ]; then
    osascript << APPLESCRIPT
display notification "スマホから: http://${LOCAL_IP}:5001" with title "DevLearn 起動完了" subtitle "同じWiFiに繋いでアクセス"
APPLESCRIPT
fi

# Open the browser
open "http://localhost:5001"

# Keep the script running (Flask stays alive)
wait $FLASK_PID
