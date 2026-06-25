#!/usr/bin/env bash
set -euo pipefail

scriptDir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
projectRoot="$(cd "${scriptDir}/.." && pwd)"
htmlFile="${scriptDir}/resume.html"
outputFile="${projectRoot}/public/resume/RajatP_Devops.pdf"

chromePaths=(
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
  "/Applications/Chromium.app/Contents/MacOS/Chromium"
  "google-chrome"
  "chromium"
)

chromeBin=""
for candidate in "${chromePaths[@]}"; do
  if command -v "${candidate}" >/dev/null 2>&1 || [[ -x "${candidate}" ]]; then
    chromeBin="${candidate}"
    break
  fi
done

if [[ -z "${chromeBin}" ]]; then
  echo "Error: Chrome or Chromium is required to generate the resume PDF." >&2
  exit 1
fi

mkdir -p "$(dirname "${outputFile}")"

"${chromeBin}" \
  --headless=new \
  --disable-gpu \
  --no-sandbox \
  --virtual-time-budget=5000 \
  --print-to-pdf="${outputFile}" \
  --no-pdf-header-footer \
  "file://${htmlFile}"

echo "Generated ${outputFile}"
