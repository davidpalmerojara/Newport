#!/usr/bin/env bash
# Encode a rendered shot for scroll scrubbing (DIRECCION §6.1–6.2).
#   production/blender/film/encode_shot.sh <png-dir> <out-dir> <set> [width] [quality] [--mp4]
#   e.g.  ... shot1/1600 assets/posters/shot1 1600 1600 72 --mp4      (E1)
#         ... shot1/1600 assets/posters/shot1 1280 1280 68            (E0)
#         ... shot1/anim assets/posters/shot1 anim 480 70             (animatic)
# -> <out-dir>/frames-<set>/NNNN.webp (+ <name>-<w>.mp4 / -1280.mp4: H.264 all-intra -g 1, 24 fps, faststart)
set -euo pipefail
src=${1:?png dir}; out=${2:?out dir}; set=${3:?set name}; w=${4:-1600}; q=${5:-72}; name=$(basename "$out")
mkdir -p "$out/frames-$set"
# ffmpeg's libwebp honours -quality (this ImageMagick build ignores it for these PNGs)
ffmpeg -y -loglevel error -i "$src/%04d.png" -vf "scale=$w:-2:flags=lanczos" -c:v libwebp -quality "$q" \
  -compression_level 6 -preset picture -start_number 0 "$out/frames-$set/%04d.webp"
n=$(ls "$out/frames-$set" | wc -l)
h=$(identify -format '%h' "$out/frames-$set/0000.webp")
printf '{"frames": %d, "fps": 24, "sets": {"%s": {"width": %d, "height": %d, "quality": %d}}}\n' "$n" "$set" "$w" "$h" "$q" > "$out/$name.$set.json"
[ -f "$out/$name.json" ] || cp "$out/$name.$set.json" "$out/$name.json"
if [[ " $* " == *" --mp4 "* ]]; then
  for vw in "$w" 1280; do
    ffmpeg -y -loglevel error -framerate 24 -i "$src/%04d.png" -vf "scale=$vw:-2:flags=lanczos" \
      -c:v libx264 -preset slow -crf 22 -g 1 -keyint_min 1 -sc_threshold 0 -pix_fmt yuv420p \
      -movflags +faststart "$out/$name-$vw.mp4"
  done
fi
du -sh "$out/frames-$set"; ls -la "$out"/*.mp4 2>/dev/null || true
