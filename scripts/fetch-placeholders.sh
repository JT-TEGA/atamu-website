#!/usr/bin/env bash
# Downloads the AI-generated placeholder scenes (stored in Cloudinary) into public/.
# These are placeholders only: replace with the club's real photos before launch.
set -euo pipefail
base="https://res.cloudinary.com/uptavjvr/image/upload/q_auto:good,f_jpg"
out="$(dirname "$0")/../public/images/placeholders"
mkdir -p "$out"
for n in hero chapter retreat finishing outreach education lecture; do
  curl -fsSL "$base/atamu/placeholders/$n.jpg" -o "$out/$n.jpg"
  echo "✓ $n"
done
