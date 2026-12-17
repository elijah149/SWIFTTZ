#!/usr/bin/env bash
# One-time setup for Ubuntu: Docker, Node.js, project packages.
# Usage:  bash scripts/setup-ubuntu.sh
set -euo pipefail
cd "$(dirname "$0")/.."

echo ">> Installing Docker, Node.js and npm (needs sudo password)"
sudo apt-get update
sudo apt-get install -y docker.io docker-compose-v2 nodejs npm curl || \
  sudo apt-get install -y docker.io nodejs npm curl
sudo systemctl enable --now docker

if ! groups "$USER" | grep -qw docker; then
  sudo usermod -aG docker "$USER"
  echo
  echo "!! You were added to the 'docker' group."
  echo "!! LOG OUT and LOG IN again (or reboot), then run this script once more."
  exit 0
fi

NODE_MAJOR=$(node -v | sed 's/v\([0-9]*\).*/\1/')
if [ "$NODE_MAJOR" -lt 20 ]; then
  echo "!! Node $(node -v) is too old. Need Node 20+. Install with nvm:"
  echo "   curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash"
  echo "   then open a new terminal and run: nvm install 22"
  exit 1
fi

echo ">> Installing project packages"
npm install

echo ">> Done. Next:  bash scripts/start-local.sh"
