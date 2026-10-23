#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
if [[ -n "$(git status --porcelain)" ]]; then
  echo 'Commit changes before deploying.' >&2
  exit 1
fi
if [[ "$(git branch --show-current)" != main ]]; then
  echo 'Deploy from main.' >&2
  exit 1
fi
npm test
git push origin main
commit=$(git rev-parse HEAD)
ssh infiniter@nixpi.tail6650cb.ts.net bash -s -- "$commit" <<'REMOTE'
set -euo pipefail
expected_commit=$1
checkout=/home/infiniter/services/guitar-scales
if [[ ! -d "$checkout/.git" ]]; then
  git clone git@github.com:nagy135/guitar-scales.git "$checkout"
fi
cd "$checkout"
if [[ -n "$(git status --porcelain)" ]]; then
  echo 'The nixpi checkout has local changes; deployment stopped.' >&2
  exit 1
fi
[[ "$(git branch --show-current)" == main ]]
git pull --ff-only origin main
[[ "$(git rev-parse HEAD)" == "$expected_commit" ]]
npm ci --no-audit --no-fund
npm test
npm run build
release="/var/www/guitar/releases/$(git rev-parse --short HEAD)-$(date +%Y%m%d%H%M%S)"
mkdir -p "$release"
cp -R dist/. "$release/"
chmod -R a+rX "$release"
ln -s "$release" "/var/www/guitar/current.$expected_commit.next"
mv -Tf "/var/www/guitar/current.$expected_commit.next" /var/www/guitar/current
echo "Deployed $expected_commit to $release"
REMOTE
curl --fail --silent --show-error https://guitar.infiniter.tech/ >/dev/null
echo 'Live at https://guitar.infiniter.tech'
