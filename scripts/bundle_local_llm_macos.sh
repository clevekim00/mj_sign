#!/bin/bash
# Assemble a private offline text-refinement runtime from a local MJ Hub build.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
hub="${MJ_HUB_REPO:-$root/../mj_llm_wapper}"
sdk="${MJ_LITERT_SDK_DIR:-$hub/.mj-local-llm-hub/sdk/CLiteRTLM_mac.xcframework/macos-arm64_x86_64}"
model="${MJ_LLM_GENERATION_MODEL:-$hub/.mj-local-llm-hub/models/Qwen3-0.6B.litertlm}"
dest="${SIGN_LLM_BUNDLE:-$root/build/local-llm}"
[[ "$(uname -s)" == Darwin ]] || { echo "Requires a macOS native MJ Hub build" >&2; exit 1; }
[[ ! -e "$dest" ]] || { echo "Bundle already exists. Choose a new SIGN_LLM_BUNDLE path." >&2; exit 1; }
[[ "$dest" = /* ]] || dest="$PWD/$dest"
umask 077
mkdir -p "$(dirname "$dest")"
stage="$(mktemp -d "$dest.XXXXXX")"
trap 'rm -rf "$stage"' EXIT
cp "$hub/target/release/mj-local-llm-hub" "$stage/"
cp "$sdk/libCLiteRTLM_mac.dylib" "$stage/"
cp "$model" "$stage/Qwen3-0.6B.litertlm"
cp "$hub/vendor/mj-llm/catalog/n0.lock.json" "$stage/"
cd "$stage"
python3 - <<'PY'
import hashlib, json
from pathlib import Path
lock = json.loads(Path('n0.lock.json').read_text())
for name, expected in (
    ('Qwen3-0.6B.litertlm', lock['generation_model']['sha256']),
    ('libCLiteRTLM_mac.dylib', lock['sdk']['macos_library_sha256']),
):
    digest = hashlib.sha256()
    with open(name, 'rb') as source:
        for block in iter(lambda: source.read(1024 * 1024), b''):
            digest.update(block)
    if digest.hexdigest() != expected:
        raise SystemExit('Checksum mismatch for ' + name)
    print('Verified ' + name)
PY
cat >run <<'RUN'
#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
export DYLD_LIBRARY_PATH="$PWD"
export MJ_HUB_RUNTIME=mj-llm MJ_HUB_BIND=127.0.0.1
export MJ_HUB_DATA_DIR="$PWD/data" MJ_LLM_MODEL_DIR="$PWD"
export MJ_LLM_GENERATION_MODEL="$PWD/Qwen3-0.6B.litertlm"
MJ_HUB_TOKEN="${MJ_HUB_TOKEN:-}"
if [[ "${1:-serve}" == serve && ${#MJ_HUB_TOKEN} -lt 32 ]]; then
  echo "Set a shared MJ_HUB_TOKEN (at least 32 characters)." >&2
  exit 1
fi
exec ./mj-local-llm-hub "${@:-serve}"
RUN
chmod 700 run
./run recommend > /dev/null
cd "$root"
mv "$stage" "$dest"
echo "Local text runtime ready in $dest"
