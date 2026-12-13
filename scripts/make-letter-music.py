"""Composes the soft background music for the letter: a slow, warm pad (Dmaj9 – Bm7 – Gmaj7 – Asus2)
with a few quiet felt-piano-like notes and a long, soft reverb. Seamless loop, ~2 minutes.
Original, generated here, so there is nothing to license.
    python3 scripts/make-letter-music.py   →  private/media/letter-music.mp3
"""
import subprocess, wave, os
import numpy as np

SR = 44100
CHORD_S = 9.0                     # seconds per chord
rng = np.random.default_rng(24122018)
m2f = lambda m: 440.0 * 2 ** ((m - 69) / 12)

# D3=50 … (MIDI numbers)
CHORDS = [
    (38, [50, 54, 57, 61, 64]),   # Dmaj9   (bass D2)
    (35, [50, 54, 57, 59]),       # Bm7     (bass B1)
    (31, [47, 50, 54, 55]),       # Gmaj7   (bass G1)
    (33, [45, 52, 57, 59, 61]),   # Asus2/A (bass A1)
]
CYCLES = 4
N = int(SR * CHORD_S * len(CHORDS) * CYCLES)
t = np.arange(N) / SR
out = np.zeros((N, 2))

def env_chord(k):
    """Raised-cosine swell for chord k, overlapping its neighbours by 3 s (wraps for a seamless loop)."""
    start, length, x = k * CHORD_S, CHORD_S, 3.0
    pos = (t - start + x) % (N / SR)
    e = np.zeros(N)
    up = pos < 2 * x
    e[up] = 0.5 - 0.5 * np.cos(np.pi * pos[up] / (2 * x))
    mid = (pos >= 2 * x) & (pos < length)
    e[mid] = 1
    down = (pos >= length) & (pos < length + 2 * x)
    e[down] = 0.5 + 0.5 * np.cos(np.pi * (pos[down] - length) / (2 * x))
    return e

for k in range(len(CHORDS) * CYCLES):
    bass, notes = CHORDS[k % len(CHORDS)]
    e = env_chord(k)
    sig = np.zeros((N, 2))
    for j, m in enumerate(notes):
        f = m2f(m)
        for d, pan in ((-0.0016, 0.25), (0.0, 0.5), (0.0019, 0.75)):   # gentle chorus, spread left→right
            ph = rng.uniform(0, 2 * np.pi)
            v = np.sin(2 * np.pi * f * (1 + d) * t + ph) + 0.12 * np.sin(4 * np.pi * f * (1 + d) * t + ph)
            v *= 0.6 + 0.4 * np.sin(2 * np.pi * (0.05 + 0.02 * j) * t + ph)   # slow breathing
            sig[:, 0] += v * (1 - pan); sig[:, 1] += v * pan
    sig *= 0.045
    b = 0.10 * np.sin(2 * np.pi * m2f(bass) * t)
    sig[:, 0] += b; sig[:, 1] += b
    out += sig * e[:, None]

# a few soft "felt piano" notes from the D major pentatonic, unhurried
PENTA = [74, 76, 78, 81, 83, 86]
pos = 2.0
while pos < N / SR - 1:
    m = PENTA[rng.integers(len(PENTA))]
    f, i0 = m2f(m), int(pos * SR)
    L = int(SR * 4.5)
    tt = np.arange(L) / SR
    note = (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(4 * np.pi * f * tt) * np.exp(-tt * 3)) * np.exp(-tt * 1.1) * (1 - np.exp(-tt * 60))
    pan = rng.uniform(0.3, 0.7)
    idx = (np.arange(L) + i0) % N
    out[idx, 0] += note * 0.05 * (1 - pan); out[idx, 1] += note * 0.05 * pan
    pos += rng.uniform(2.8, 5.5)

# long soft reverb (circular, so the loop point is seamless)
L = int(SR * 4.0)
tt = np.arange(L) / SR
ir = np.stack([rng.standard_normal(L), rng.standard_normal(L)], 1) * np.exp(-tt * 1.6)[:, None]
k = 40; ir = np.apply_along_axis(lambda c: np.convolve(c, np.ones(k) / k, "same"), 0, ir)   # darker tail
ir /= np.sqrt((ir ** 2).sum(0))
wet = np.stack([np.real(np.fft.ifft(np.fft.fft(out[:, c]) * np.fft.fft(ir[:, c], N))) for c in range(2)], 1)
mix = 0.55 * out + 0.9 * wet
# gentle low-pass for warmth
k = 6; mix = np.apply_along_axis(lambda c: np.convolve(np.concatenate([c[-k:], c]), np.ones(k) / k, "valid")[: len(c)], 0, mix)
mix /= np.abs(mix).max() / 0.6

tmp = "/tmp/letter-music.wav"
with wave.open(tmp, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
os.makedirs("private/media", exist_ok=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", "loudnorm=I=-20:TP=-3:LRA=7", "-ar", "44100",
                "-c:a", "libmp3lame", "-b:a", "128k", "private/media/letter-music.mp3"], check=True)
os.remove(tmp)
print(f"✓ private/media/letter-music.mp3 · {N / SR:.0f}s loop")
