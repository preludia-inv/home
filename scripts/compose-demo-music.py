"""Render the original instrumental demo tracks with Python and FFmpeg."""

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
    "marea": (83, ((57, 61, 64, 71), (54, 57, 61, 64), (50, 54, 57, 61), (52, 56, 59, 66)),
              (76, 73, None, 71, 69, None, 73, 76, 78, 76, 73, None, 71, 68, 71, None)),
    "correo": (65, ((60, 64, 67, 71), (57, 60, 64, 67), (53, 57, 60, 64), (55, 59, 62, 65)),
               (79, None, 76, None, 72, 76, 79, None, 81, 79, 76, None, 74, 71, 67, None)),
    "cordillera": (90, ((62, 66, 69, 73), (59, 62, 66, 69), (55, 59, 62, 66), (57, 61, 64, 69)),
                   (74, 78, 81, None, 83, 81, 78, None, 79, 74, 71, 74, 76, 81, 85, None)),
    "vinilo": (94, ((53, 57, 60, 64), (55, 58, 62, 65), (52, 55, 59, 62), (57, 60, 64, 67)),
               (72, 76, None, 75, 74, 77, 81, None, 79, 76, None, 74, 72, 69, 67, None)),
    "archivo": (108, ((60, 64, 67, 69), (57, 60, 64, 67), (62, 65, 69, 72), (55, 59, 62, 65)),
                (76, 79, 84, None, 81, 76, 72, 76, 77, 81, None, 84, 83, 79, 74, None)),
    "atelier": (70, ((63, 67, 70, 74), (60, 63, 67, 70), (56, 60, 63, 67), (58, 62, 65, 70)),
                (79, 82, 86, None, 84, 79, None, 75, 72, 75, 80, None, 77, 74, 70, None)),
    "origami": (63, ((55, 62, 67, 69), (52, 59, 64, 67), (48, 55, 60, 64), (50, 57, 62, 66)),
                (79, None, 81, None, 83, None, 76, None, 79, 76, None, 72, 69, None, 74, None)),
    "vitral": (76, ((56, 60, 63, 67), (53, 56, 60, 63), (61, 65, 68, 72), (63, 67, 70, 74)),
               (80, 84, None, 87, 89, 87, 84, None, 85, 84, 80, 77, 79, 82, 86, None)),
    "runway": (109, ((57, 60, 64, 67), (53, 57, 60, 64), (55, 59, 62, 67), (52, 56, 59, 64)),
                (76, 79, None, 84, 81, 77, 76, None, 79, 83, None, 86, 80, 83, 76, None)),
    "mariposa": (86, ((60, 64, 67, 74), (57, 60, 64, 71), (53, 57, 60, 69), (55, 59, 62, 67)),
                  (84, 79, 76, None, 72, 76, 81, 84, 81, 77, 72, None, 74, 79, 83, None)),
    "mixtape": (101, ((58, 62, 65, 69), (55, 58, 62, 65), (51, 55, 58, 62), (53, 57, 60, 63)),
                 (77, 81, 84, 82, 79, 74, None, 77, 75, 79, 82, 86, 84, 81, 77, None)),
    "manga": (113, ((62, 66, 69, 73), (54, 57, 61, 64), (55, 59, 62, 66), (57, 61, 64, 67)),
               (81, 85, 86, 90, 88, 85, 81, None, 83, 86, 91, 90, 88, 85, 81, None)),
    "aurora": (72, ((59, 62, 66, 69), (55, 59, 62, 66), (62, 66, 69, 73), (57, 61, 64, 67)),
                (83, None, 86, 90, 91, 90, None, 86, 85, 81, 90, None, 88, 85, None, 81)),
    "cereza": (114, ((60, 64, 67, 70), (57, 61, 64, 67), (62, 65, 69, 72), (55, 59, 62, 65)),
                (79, 82, 84, 88, 85, 81, 79, None, 77, 81, 84, 86, 83, 79, 77, None)),
    "selva": (80, ((62, 65, 69, 72), (58, 62, 65, 69), (53, 57, 60, 64), (60, 64, 67, 70)),
              (77, None, 81, 84, 82, 77, 74, 77, 76, 81, None, 84, 82, 79, 76, None)),
    "glaseado": (88, ((65, 69, 72, 76), (62, 65, 69, 72), (58, 62, 65, 69), (60, 64, 67, 70)),
                  (77, 81, 84, None, 86, 84, 81, 77, 82, 81, 77, None, 79, 76, 72, None)),
}


def render(name, score, workdir, output):
    bpm, chords, melody = score
    beat = 60 / bpm
    mix = [0.0] * int(32 * beat * RATE)
    arcade = name in ("arcade", "manga", "mixtape", "cereza")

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
