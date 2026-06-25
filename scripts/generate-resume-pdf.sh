#!/usr/bin/env bash
set -euo pipefail

scriptDir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
projectRoot="$(cd "${scriptDir}/.." && pwd)"
htmlFile="${scriptDir}/resume.html"
resumeOutputDir="${projectRoot}/public/resume"
darkResumeOutputDir="${scriptDir}/resume"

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

mkdir -p "${resumeOutputDir}" "${darkResumeOutputDir}"

photoSource="${scriptDir}/images/rajat-porwal.jpg"
photoOptimized="${scriptDir}/images/rajat-porwal-pdf.jpg"

if [[ -f "${photoSource}" ]]; then
  if [[ ! -f "${photoOptimized}" ]] || [[ "${photoSource}" -nt "${photoOptimized}" ]]; then
    sips -s format jpeg -s formatOptions 75 -Z 240 "${photoSource}" --out "${photoOptimized}" >/dev/null
  fi
fi

generateResumePdf() {
  local theme="$1"
  local outputFile="$2"
  local tempHtml

  tempHtml="$(mktemp "${scriptDir}/.resume-${theme}.XXXXXX.html")"
  sed "s/data-theme=\"light\"/data-theme=\"${theme}\"/" "${htmlFile}" > "${tempHtml}"

  "${chromeBin}" \
    --headless=new \
    --disable-gpu \
    --no-sandbox \
    --virtual-time-budget=5000 \
    --print-to-pdf="${outputFile}" \
    --no-pdf-header-footer \
    "file://${tempHtml}"

  rm -f "${tempHtml}"
  echo "Generated ${outputFile}"
}

requestedTheme="${1:-all}"

case "${requestedTheme}" in
  light)
    generateResumePdf light "${resumeOutputDir}/RajatP_Devops.pdf"
    ;;
  dark)
    generateResumePdf dark "${darkResumeOutputDir}/RajatP_Devops_Dark.pdf"
    ;;
  all)
    generateResumePdf light "${resumeOutputDir}/RajatP_Devops.pdf"
    generateResumePdf dark "${darkResumeOutputDir}/RajatP_Devops_Dark.pdf"
    ;;
  *)
    echo "Error: Unknown theme '${requestedTheme}'. Use light, dark, or omit for both." >&2
    exit 1
    ;;
esac
