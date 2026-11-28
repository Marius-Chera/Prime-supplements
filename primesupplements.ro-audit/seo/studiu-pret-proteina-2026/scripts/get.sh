#!/bin/bash
# get.sh URL OUT
curl -s -L --compressed --max-time 30 -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36" -H "Accept-Language: ro-RO,ro;q=0.9" "$1" -o "$2"; echo "$(stat -c %s "$2" 2>/dev/null) $1"
