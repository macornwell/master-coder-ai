#!/bin/bash
set -e

rm -Rf ./dist
npm run tsc
cp README.md ./dist
cp -R ./bin/ ./dist/
rm ./dist/bin/build.sh

sed -i -e 's/..\/dist\//..\//g' ./dist/bin/mcp_server.js
