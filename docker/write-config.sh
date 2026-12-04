#!/bin/sh
# Writes the runtime config the app reads on startup (see public/config.js).
set -eu

if [ -z "${GIRANDOLE_BASE_URL:-}" ]; then
    echo "red-candle: GIRANDOLE_BASE_URL is not set; the app cannot reach Girandole." >&2
fi

# Escape backslashes and double quotes for the JavaScript string.
url=$(printf '%s' "${GIRANDOLE_BASE_URL:-}" | sed -e 's/\\/\\\\/g' -e 's/"/\\"/g')

printf 'window.__RED_CANDLE_CONFIG__ = { girandoleBaseUrl: "%s" };\n' "$url" \
    > /usr/share/nginx/html/config.js
