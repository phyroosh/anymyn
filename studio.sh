#!/usr/bin/env bash
# ANYMYN STUDIO — Single Command Launcher
# Binds strictly to 127.0.0.1:4242
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

echo "=========================================================="
echo "  Starting ANYMYN STUDIO — Local Video Control Center"
echo "  Target URL: http://127.0.0.1:4242"
echo "=========================================================="

# Check if port 4242 is held by a lingering process and free it
if command -v lsof >/dev/null 2>&1; then
  LINGERING_PID="$(lsof -ti :4242 2>/dev/null || true)"
  if [ -n "$LINGERING_PID" ]; then
    echo "[ANYMYN Studio] Releasing lingering process (PID: $LINGERING_PID) on port 4242..."
    kill -15 $LINGERING_PID 2>/dev/null || kill -9 $LINGERING_PID 2>/dev/null || true
    sleep 0.3
  fi
fi

# Strip ephemeral IDE sandbox proxy variables when paired with /tmp/proxy_cert_*
# so long-lived Studio server survives IDE restarts without ECONNREFUSED on Google APIs.
if [[ "${NODE_EXTRA_CA_CERTS:-}" == /tmp/proxy_cert_* ]] || [[ "${SSL_CERT_FILE:-}" == /tmp/proxy_cert_* ]] || [[ -n "${ANTIGRAVITY_SOURCE_METADATA:-}" ]]; then
  unset HTTP_PROXY HTTPS_PROXY http_proxy https_proxy ALL_PROXY all_proxy \
        NODE_EXTRA_CA_CERTS SSL_CERT_FILE CURL_CA_BUNDLE GIT_SSL_CAINFO \
        REQUESTS_CA_BUNDLE PIP_CERT AWS_CA_BUNDLE npm_config_cafile \
        GRPC_DEFAULT_SSL_ROOTS_FILE_PATH
fi

exec node studio/control-center/server.js "$@"
