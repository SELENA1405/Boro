#!/usr/bin/env bash
# Builds the demo site and publishes it to the gh-pages branch, which GitHub Pages serves
# at https://selena1405.github.io/Boro/. Run with: npm run deploy
set -euo pipefail
cd "$(dirname "$0")/.."

# Commit as this repo's own author, so the deploy is credited the same way as other commits.
NAME="$(git config user.name)"
EMAIL="$(git config user.email)"
REMOTE="$(git remote get-url origin)"
SOURCE_COMMIT="$(git rev-parse --short HEAD)"

BASE_PATH=/Boro/ VITE_DEMO=true npm run build
cp dist/index.html dist/404.html   # Pages has no server routing: serve the app for any path
touch dist/.nojekyll               # publish files as they are, without Jekyll

cd dist
rm -rf .git
git init -q -b gh-pages
git add -A
git -c user.name="$NAME" -c user.email="$EMAIL" commit -q -m "Deploy demo site from $SOURCE_COMMIT"
git push -q -f "$REMOTE" gh-pages
rm -rf .git
echo "Deployed. It can take a minute to show at https://selena1405.github.io/Boro/"
