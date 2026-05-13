#!/usr/bin/env bash
# Pull the latest code and rebuild the stack.
# Run from the project root on the VPS:
#   bash deploy/deploy.sh
set -euo pipefail

cd "$(dirname "$0")/.."

echo "==> git pull"
git pull --ff-only

echo "==> docker compose build"
docker compose build

echo "==> docker compose up -d"
docker compose up -d --remove-orphans

echo "==> waiting for web to be healthy"
sleep 3
docker compose ps

echo "==> done. tail logs with:  docker compose logs -f"
