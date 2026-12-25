"""Validate short clips and build a silent video from decoded pixels only."""
from fractions import Fraction
from io import BytesIO

import av

MAX_BYTES = 12 * 1024 * 1024
MAX_SECONDS = 8


def silent_mp4(raw: bytes) -> tuple[bytes, int]:
    # Never remux untrusted audio, attached files, names or metadata to the provider.
    if raw[4:8] == b"ftyp":
        container = "mov"
    elif raw.startswith(b"\x1a\x45\xdf\xa3"):
        container = "matroska"
    else:
        raise ValueError("Select an MP4 or WebM file.")
    target = BytesIO()
    with av.open(BytesIO(raw), format=container, options={"protocol_whitelist": "pipe"}) as src:
        if len(src.streams.video) != 1:
            raise ValueError("Expected one video stream.")
        stream = src.streams.video[0]
        if stream.codec_context.name not in {"h264", "hevc", "vp8", "vp9"}:
            raise ValueError("Unsupported codec.")
        if not (32 <= stream.width <= 1920 and 32 <= stream.height <= 1920):
            raise ValueError("Invalid frame size.")
        if stream.duration and float(stream.duration * stream.time_base) > MAX_SECONDS + 0.05:
            raise ValueError("Too long.")
        scale = min(1, 960 / max(stream.width, stream.height))
        count, previous, start = 0, -1, None
        with av.open(target, "w", format="mp4") as dest:
            out = dest.add_stream("libx264", rate=30)
            out.width = int(stream.width * scale) // 2 * 2
            out.height = int(stream.height * scale) // 2 * 2
            out.pix_fmt = "yuv420p"
            out.options = {"preset": "veryfast", "crf": "22"}
            for i, frame in enumerate(src.decode(stream)):
                if i >= 512 or frame.time is None or max(frame.width, frame.height) > 1920:
                    raise ValueError("Invalid video.")
                if start is None:
                    start = frame.time
                    if frame.rotation:
                        out.set_display_rotation(frame.rotation)
                elapsed = frame.time - start
                if not 0 <= elapsed < MAX_SECONDS:
                    raise ValueError("Invalid duration.")
                tick = round(elapsed * 30)
                if tick <= previous:
                    continue
                converted = frame.reformat(out.width, out.height, format=out.pix_fmt)
                converted.pts, converted.time_base = tick, Fraction(1, 30)
                for packet in out.encode(converted):
                    dest.mux(packet)
                count += 1
                previous = tick
                if target.tell() > MAX_BYTES:
                    raise ValueError("Output too large.")
            if count < 3:
                raise ValueError("Too few frames.")
            for packet in out.encode():
                dest.mux(packet)
    if target.tell() > MAX_BYTES:
        raise ValueError("Output too large.")
    return target.getvalue(), count
