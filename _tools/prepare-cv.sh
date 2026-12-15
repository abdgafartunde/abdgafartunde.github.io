#!/usr/bin/env bash
set -euo pipefail

source_file="${1:-CV.tex}"
destination="${2:-CV.pdf}"
fallback_url="${3:-https://abdgafartunde.github.io/CV.pdf}"
workdir=$(mktemp -d "${RUNNER_TEMP:-${TMPDIR:-/tmp}}/website-cv.XXXXXX")
staged_file=''
trap 'rm -rf "$workdir"; if [[ -n "$staged_file" ]]; then rm -f "$staged_file"; fi' EXIT

command -v pdfinfo >/dev/null || { echo 'CV validation requires pdfinfo.' >&2; exit 1; }
valid_pdf() {
    [[ -s "$1" ]] &&
        [[ "$(head -c 5 "$1")" == '%PDF-' ]] &&
        tail -c 1024 "$1" | grep -aEq '^%%EOF[[:space:]]*$' &&
        pdfinfo "$1" >/dev/null
}

compiled="$workdir/$(basename "${source_file%.tex}").pdf"
if latexmk -cd -pdf -interaction=nonstopmode -halt-on-error -outdir="$workdir" "$source_file" && valid_pdf "$compiled"; then
    candidate="$compiled"
    echo 'CV.pdf compiled and validated.'
else
    echo 'CV compilation failed; downloading the currently live CV.' >&2
    candidate="$workdir/fallback.pdf"
    curl --fail --silent --show-error --location --retry 2 --output "$candidate" "$fallback_url"
    valid_pdf "$candidate" || { echo 'Downloaded CV is not a valid, complete PDF; stopping publication.' >&2; exit 1; }
    source_fingerprint=$(openssl dgst -md5 < "$source_file" | awk '{print tolower($NF)}')
    fallback_fingerprint=$(LC_ALL=C pdfinfo -custom "$candidate" |
        sed -n 's/^CVSourceFingerprint:[[:space:]]*//p' | tr '[:upper:]' '[:lower:]')
    if [[ -z "$source_fingerprint" || "$fallback_fingerprint" != "$source_fingerprint" ]]; then
        echo 'The live CV does not match the current LaTeX source. A fresh compilation is required.' >&2
        exit 1
    fi
    echo 'The fallback CV matches the current LaTeX source.'
fi

# Only replace the destination after validation; keep partial files out of builds.
staged_file=$(mktemp "$(dirname "$destination")/.cv-publish.XXXXXX")
cp "$candidate" "$staged_file"
chmod 0644 "$staged_file"
mv "$staged_file" "$destination"
staged_file=''
