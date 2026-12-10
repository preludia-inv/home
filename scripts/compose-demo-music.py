"""Render the four original, instrumental Preludia demos with Python and FFmpeg."""

import array
import math
import subprocess
import tempfile
import wave
from pathlib import Path

RATE = 22050
SCORES = {
    "orbita": (74, ((57, 60, 64, 71), (53, 57, 60, 64), (60, 64, 67, 74), (55, 59, 62, 69)),
               (76, None, 79, 81, 84, 81, 79, 76, 77, None, 81, 84, 88, 84, 81, 77)),
    "jardin": (81, ((55, 59, 62, 69), (52, 55, 59, 64), (48, 52, 55, 62), (50, 54, 57, 64)),
               (71, 74, 76, None, 74, 71, 69, None, 67, 72, 76, None, 74, 69, 66, None)),
    "cine": (68, ((50, 53, 57, 64), (46, 50, 53, 57), (53, 57, 60, 67), (48, 52, 55, 62)),
             (69, None, 72, 74, 77, None, 76, 72, 69, 72, 75, None, 74, None, 72, 67)),
    "arcade": (96, ((57, 60, 64, 67), (60, 64, 67, 71), (55, 59, 62, 69), (53, 57, 60, 64)),
               (76, 79, 83, 84, 81, 79, 76, 72, 74, 79, 81, 79, 77, 81, 84, 81)),
}


def render(name, score, workdir, output):
    bpm, chords, melody = score
    beat = 60 / bpm
    mix = [0.0] * int(32 * beat * RATE)
    arcade = name == "arcade"

    def note(midi, when, duration, volume, pad=False):
        step = math.tau * 440 * 2 ** ((midi - 69) / 12) / RATE
        offset = int(when * beat * RATE)
        length = min(int(duration * beat * RATE), len(mix) - offset)
        for i in range(length):
            phase = i * step
            t = i / RATE
            if pad:
                env = min(1.0, t / 0.28, (length - i) / (RATE * 0.52))
                tone = math.sin(phase) + 0.28 * math.sin(phase * 1.003)
            else:
                env = min(1.0, t / 0.014) * math.exp(-2.8 * t)
                env *= min(1.0, (length - i) / (RATE * 0.18))
                tone = math.sin(phase) + 0.18 * math.sin(phase * 2)
                tone += (0.23 if arcade else 0.09) * math.sin(phase * 3)
            mix[offset + i] += tone * env * volume

    for bar in range(8):
        chord = chords[bar % 4]
        start = bar * 4
        note(chord[0] - 12, start, 3.75, 0.13, True)
        for pitch in chord[1:]:
            note(pitch, start, 3.9, 0.038, True)
        for index, position in enumerate((0.5, 1, 1.5, 2.5, 3, 3.5)):
            note(chord[(index + bar) % 4], start + position, 1.25, 0.06)
        for index in range(4):
            pitch = melody[(bar * 4 + index) % len(melody)]
            if pitch is not None:
                note(pitch + (12 if bar == 4 and index == 0 else 0), start + index, 1.7, 0.10)

    peak = max(map(abs, mix))
    edge = int(RATE * 0.4)
    pcm = array.array("h", (
        round(value / peak * 16000 * min(1, index / edge, (len(mix) - 1 - index) / edge))
        for index, value in enumerate(mix)
    ))
    path = workdir / f"{name}.wav"
    with wave.open(str(path), "wb") as file:
        file.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        file.writeframes(pcm.tobytes())
    subprocess.run([
        "ffmpeg", "-loglevel", "error", "-y", "-i", str(path), "-b:a", "56k",
        str(output / f"{name}.mp3"),
    ], check=True)


if __name__ == "__main__":
    destination = Path(__file__).resolve().parent.parent / "public" / "audio"
    destination.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as directory:
        for theme, score in SCORES.items():
            render(theme, score, Path(directory), destination)
