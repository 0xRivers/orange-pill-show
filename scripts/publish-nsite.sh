#!/usr/bin/env bash

set -euo pipefail

cd "$(dirname "$0")/.."

echo "=== VALIDATING OPS ==="
mise exec -- pnpm check

echo "=== PUBLISHING OPS NSITE ==="
ngit --signer ops-ngit nsite publish dist \
  --title "Orange Pill Show" \
  --description "Independent global media powered by people, Bitcoin and Nostr." \
  --blossom-server https://blossom.primal.net \
  --relay wss://nsite.run \
  --relay wss://relay.damus.io \
  --relay wss://relay.ditto.pub \
  --concurrency 1 \
  --json

echo "=== PUBLICATION COMMAND COMPLETED ==="
