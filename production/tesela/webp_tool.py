"""WebP helper for build-compare.mjs (Pillow + its bundled libwebp).

Subcommands (all output is JSON on stdout):
  info                               versions of Pillow and libwebp
  source <in> <out.rgba>             lossless source -> raw RGBA (alpha 255); refuses lossy input
  sweep <src.rgba> <w> <h> <dir> <q...>
                                     encodes the source with libwebp method 6 at every quality
                                     and decodes each file back to raw RGBA with libwebp
  lossless <in.rgba> <w> <h> <out.webp>
                                     pixel-exact lossless WebP (fallbacks and downloads)
  decode <in.webp> <out.rgba>        decodes any WebP to raw RGBA

Run it with `python3 -I` so nothing next to the inputs can shadow a module.
"""

import io
import json
import struct
import sys

from PIL import Image, features


def versions():
    import PIL

    return {"pillow": PIL.__version__, "libwebp": features.version("webp")}


def webp_chunks(data):
    """FourCCs of the top-level RIFF chunks of a WebP file."""
    if data[:4] != b"RIFF" or data[8:12] != b"WEBP":
        raise SystemExit("not a WebP file")
    pos, out = 12, []
    while pos + 8 <= len(data):
        tag = data[pos : pos + 4].decode("latin-1")
        (size,) = struct.unpack("<I", data[pos + 4 : pos + 8])
        out.append(tag)
        pos += 8 + size + (size & 1)
    return out


def to_rgba(im):
    if im.mode in ("RGBA", "LA", "PA") or "transparency" in im.info:
        rgba = im.convert("RGBA")
        if rgba.getextrema()[3][0] != 255:
            raise SystemExit("source has transparency; the comparator only uses opaque images")
        return rgba
    return im.convert("RGB").convert("RGBA")


def cmd_source(src, out):
    with open(src, "rb") as f:
        data = f.read()
    kind = None
    if data[:8] == b"\x89PNG\r\n\x1a\n":
        kind = "png"
    elif data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        chunks = webp_chunks(data)
        if "VP8 " in chunks or "ALPH" in chunks:
            raise SystemExit(f"{src}: lossy WebP (VP8) is not a valid source")
        if "VP8L" not in chunks:
            raise SystemExit(f"{src}: no lossless VP8L bitstream")
        kind = "webp-lossless"
    else:
        raise SystemExit(f"{src}: only PNG or lossless WebP sources are accepted")
    im = Image.open(io.BytesIO(data))
    if getattr(im, "n_frames", 1) != 1:
        raise SystemExit(f"{src}: animated images are not accepted")
    if im.mode not in ("RGB", "RGBA", "L", "LA", "P", "PA"):
        raise SystemExit(f"{src}: unsupported mode {im.mode} (8-bit only)")
    rgba = to_rgba(im)
    with open(out, "wb") as f:
        f.write(rgba.tobytes())
    print(json.dumps({"kind": kind, "width": rgba.width, "height": rgba.height, "bytes": len(data), **versions()}))


def raw(path, w, h):
    with open(path, "rb") as f:
        return Image.frombytes("RGBA", (w, h), f.read())


def decode_webp(data):
    im = Image.open(io.BytesIO(data))
    im.load()
    return to_rgba(im)


def cmd_sweep(src, w, h, outdir, qs):
    im = raw(src, w, h).convert("RGB")
    files = []
    for q in qs:
        buf = io.BytesIO()
        # Only quality and method are set; every other libwebp option stays at its default.
        im.save(buf, "WEBP", quality=q, method=6, lossless=False)
        data = buf.getvalue()
        assert "VP8 " in webp_chunks(data), "expected a lossy VP8 bitstream"
        name = f"{outdir}/q{q}.webp"
        with open(name, "wb") as f:
            f.write(data)
        dec = decode_webp(data)
        assert dec.size == (w, h), "decoded WebP has different dimensions"
        with open(f"{outdir}/q{q}.rgba", "wb") as f:
            f.write(dec.tobytes())
        files.append({"quality": q, "bytes": len(data), "file": name, "rgba": f"{outdir}/q{q}.rgba"})
    print(json.dumps({"files": files, **versions()}))


def cmd_lossless(src, w, h, out):
    im = raw(src, w, h).convert("RGB")
    buf = io.BytesIO()
    im.save(buf, "WEBP", lossless=True, quality=100, method=6, exact=True)
    data = buf.getvalue()
    if decode_webp(data).tobytes() != im.convert("RGBA").tobytes():
        raise SystemExit("lossless WebP did not round-trip exactly")
    with open(out, "wb") as f:
        f.write(data)
    print(json.dumps({"bytes": len(data)}))


def cmd_decode(src, out):
    with open(src, "rb") as f:
        im = decode_webp(f.read())
    with open(out, "wb") as f:
        f.write(im.tobytes())
    print(json.dumps({"width": im.width, "height": im.height}))


def main(argv):
    cmd = argv[0]
    if cmd == "info":
        print(json.dumps(versions()))
    elif cmd == "source":
        cmd_source(argv[1], argv[2])
    elif cmd == "sweep":
        cmd_sweep(argv[1], int(argv[2]), int(argv[3]), argv[4], [int(q) for q in argv[5:]])
    elif cmd == "lossless":
        cmd_lossless(argv[1], int(argv[2]), int(argv[3]), argv[4])
    elif cmd == "decode":
        cmd_decode(argv[1], argv[2])
    else:
        raise SystemExit(f"unknown command {cmd}")


if __name__ == "__main__":
    main(sys.argv[1:])
