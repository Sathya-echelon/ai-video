"""SFX stem for the 01 Dec 2026 AI for Real Life reel (model routing / the savings ceiling).
Mirrors modules/score.js event for event, built from the house library WAVs.
Run: SFX_WAV=<ai4reallife-video>/library/sfx/ python3 mix_routing.py Routing_Ceiling_SFX_stem.wav"""
import numpy as np, math, sys
from scipy.io import wavfile
from scipy.signal import resample_poly

SR = 48000
DUR = 64.4
import os
W = os.environ.get('SFX_WAV', 'library/sfx/')  # folder of the library WAVs (repo: library/sfx/)
T = dict(hook=0, flat=5.0, sorts=14.0, lanes=19.0, bill=26.0, ratio=35.0, mix=42.0, wrong=46.0, audit=54.5, brand=62.0)

_cache = {}
def load(name):
    if name not in _cache:
        sr, a = wavfile.read(W + name + '.wav'); _cache[name] = a.astype(np.float32) / 32768
    return _cache[name]

out = np.zeros((int(DUR * SR) + SR, 2), np.float32)

def put(name, t, at=0.0, db=0.0, pan=0.0, rate=1.0, trim=None, fade=0.08, fadein=0.0):
    """Place `name` so that sample time `at` (seconds, after trim) lands on film time t."""
    a = load(name)
    if trim:
        a = a[int(trim[0] * SR): int(trim[1] * SR) if trim[1] else None]
    if rate != 1.0:
        up, down = int(round(1000 / rate)), 1000
        a = resample_poly(a, up, down, axis=0).astype(np.float32)
        at = at / rate
    a = a.copy()
    n = len(a)
    if fade and n > 2:
        k = min(n, int(fade * SR)); a[-k:] *= np.linspace(1, 0, k)[:, None]
    if fadein:
        k = min(n, int(fadein * SR)); a[:k] *= np.linspace(0, 1, k)[:, None]
    g = 10 ** (db / 20)
    l, r = math.cos((pan + 1) * math.pi / 4) * math.sqrt(2), math.sin((pan + 1) * math.pi / 4) * math.sqrt(2)
    a[:, 0] *= g * l; a[:, 1] *= g * r
    s = int(round((t - at) * SR))
    if s < 0: a = a[-s:]; s = 0
    e = min(len(out), s + len(a)); out[s:e] += a[: e - s]

def rng(seed):
    s = [seed & 0xffffffff]
    def f():
        s[0] = (s[0] * 1664525 + 1013904223) & 0xffffffff
        return s[0] / 4294967296
    return f

# ── sample bank ──
KEYS = [3.94, 4.16, 4.475, 7.98, 8.185, 8.48, 10.405, 10.825, 12.115, 12.485, 12.735, 14.385, 14.585, 16.68, 19.15, 22.01]
SH = [0.53, 2.98, 5.59, 8.195]            # analog shutter clicks
R = rng(4242)
def key(t, db=-6, pan=0.0, rate=None):
    k = KEYS[int(R() * len(KEYS))]
    put('Mechanical_Keyboard', t, at=0.0, db=db, pan=pan, rate=rate or (0.94 + R() * 0.14), trim=(k - 0.01, k + 0.2), fade=0.05)
def letters(base, txt, seed, t0, span, db=-7):
    r = rng(seed)
    for i, c in enumerate(txt):
        x = base + t0 + r() * span
        if c != ' ': key(x, db, pan=(i / max(1, len(txt) - 1) - 0.5) * 0.8)
def count(t, d, db=-10, start=0.11, end=0.035):
    x = t
    while x < t + d:
        p = (x - t) / d; key(x, db + 3 * p, pan=(R() - 0.5) * 0.6, rate=1.0 + 0.15 * p)
        x += start + (end - start) * p
def shutter(t, db=-4, pan=0.0, i=None):
    c = SH[i if i is not None else int(R() * len(SH))]
    put('Analog_Shutter', t, at=0.0, db=db, pan=pan, trim=(c - 0.005, c + 0.32), fade=0.1)
def click(t, db=-2, pan=0.0, rate=1.0):
    put('1_Click_Mouse', t, at=0.03, db=db, pan=pan, rate=rate)
def whip(t, db=-6, pan=0.0, which=1):     # t = the fastest instant of the move
    n = {1: 'Deep_Whoosh_1', 2: 'Deep_Whoosh_2'}[which]
    put(n, t, at=0.52, db=db, pan=pan, fade=0.4)
def big_whoosh(t, db=-6, which=3):         # peak lands on t
    put('Deep_Whoosh_' + str(which), t, at={3: 0.73, 4: 0.87}[which], db=db, fade=0.6)
def fast(t, db=-8, pan=0.0, rate=1.0):     # little slide, peak on t
    put('Fast_Whoosh', t, at=0.21, db=db, pan=pan, rate=rate)
def slam(t, db=-4, pan=0.0):               # tapes and number lands
    fast(t - 0.02, -12, pan); put('Deep_Hit_3', t, at=0.01, db=db, pan=pan, fade=0.4); shutter(t, -10, pan)
def stamp(t, db=-2):                       # the big stamps
    fast(t - 0.03, -10); put('Deep_Hit', t, at=0.13, db=db, fade=0.8); put('Hit_1', t, at=0.04, db=db - 4); shutter(t + 0.01, -6)
def land(t, db=-8, pan=0.0):               # stickers landing
    put('Hit_2', t, at=0.1, db=db, pan=pan, trim=(0, 1.2), fade=0.5)
def pop(t, db=-8, pan=0.0):
    click(t, db, pan, rate=0.85 + R() * 0.4)
def glitch(t, db=-6, which=1):
    if which == 1: put('Glitch_1', t, at=0.05, db=db)
    else: put('Glitch_2', t, at=0.15, db=db)
def sub(t, db=-8, length=2.4):
    put('Impact__Subdrop', t, at=0.0, db=db, trim=(0, length), fade=1.2)


def SLOT(t): click(t, -4); land(t + 0.05, -12)
def IN(t, db=-9): fast(t, db)
def SLAM(t, db=-4, pan=0.0): slam(t, db, pan)
def STAMP(t, db=-1): stamp(t, db)
def LAND(t, db=-8, pan=0.0): land(t, db, pan)
def WHIP(t, pan=0.0, which=1): whip(t, -5, pan, which)
def POP(t, db=-7, pan=0.0): pop(t, db, pan)

# 1 hook: the parameter count finishes, the stickers land, ON PURPOSE is stamped
POP(0.95, -6, -0.4); POP(1.3, -7, 0.4); STAMP(2.5, -1); WHIP(4.55, 0.6, 1)

# 2 flat: one cheap rate stamped on every job, then the quality gauge drops
g = T['flat']
SLAM(g + 0.45, -3, -0.3)
for i in range(5):
    a = g + 0.9 + i * 0.3; p = -0.4 + i * 0.2
    LAND(a, -9, p); SLAM(a + 0.18, -5, p)
POP(g + 2.7, -6, -0.4); POP(g + 3.3, -7, -0.3); WHIP(g + 5.2, -0.5, 2)
letters(g, 'Quality', 41, 6.0, 0.34); letters(g, 'collapses', 42, 6.26, 0.36)
LAND(g + 6.9, -7); sub(g + 6.9, -12, 1.6)
POP(g + 7.4, -7, -0.3); STAMP(g + 7.95, -1); WHIP(g + 8.6, 0.0, 1)

# 3 sorts: a request goes in, an arrow comes out, the answer bubble is crossed off
e = T['sorts']
letters(e, 'It only', 51, 0.32, 0.34); letters(e, 'sorts', 52, 0.58, 0.30)
SLAM(e + 1.05, -4); fast(e + 1.25, -9, -0.5); LAND(e + 1.58, -9, -0.2)
count(e + 2.0, 0.45, -13); SLOT(e + 2.45)
POP(e + 2.5, -6, 0.4); POP(e + 2.75, -7, 0.5); POP(e + 3.0, -7, -0.4)
click(e + 3.5, -5); click(e + 3.65, -5)
POP(e + 3.95, -6, -0.4); WHIP(e + 4.6, 0.6, 2)

# 4 lanes: the inbox fans out into three destinations
n = T['lanes']
SLAM(n + 0.6, -3, -0.3); SLAM(n + 1.35, -4)
for i in range(3):
    a = n + 2.0 + i * 0.78; p = -0.5 + i * 0.5
    count(a, 0.34, -14); POP(a + 0.3, -7, p); SLAM(a + 0.52, -5, p)
WHIP(n + 6.6, 0.0, 1)

# 5 bill: the stack lands, then the formula builds a term at a time
b = T['bill']
letters(b, 'A weighted', 61, 0.32, 0.36); letters(b, 'average', 62, 0.6, 0.32)
LAND(b + 1.15, -8, 0.3); POP(b + 1.95, -7, -0.3); STAMP(b + 2.65, -2)
WHIP(b + 4.1, -0.5, 2)
SLAM(b + 5.2, -3); SLAM(b + 5.95, -5, -0.3)
click(b + 6.45, -6); SLAM(b + 6.7, -5, 0.3)
POP(b + 7.3, -7, 0.4); STAMP(b + 7.55, -1); WHIP(b + 8.55, 0.6, 1)

# 6 ratio: the number counts up and is ringed in pink
r = T['ratio']
count(r + 0.45, 1.6, -12)
for i in range(6): click(r + 0.5 + i * 0.3, -7, (i - 2.5) * 0.18)
LAND(r + 2.1, -8)
count(r + 2.35, 0.62, -13); shutter(r + 3.0, -9)
SLAM(r + 3.3, -5, -0.3); SLAM(r + 3.85, -5, 0.3)
POP(r + 4.4, -7, -0.3); POP(r + 4.9, -8, 0.4); POP(r + 5.5, -8, -0.3)
WHIP(r + 6.6, 0.0, 2)

# 7 mix: the disc lands whole, the small hard wedge carves out
m = T['mix']
letters(m, 'Traffic', 71, 0.24, 0.30); letters(m, 'was easy', 72, 0.5, 0.30)
LAND(m + 0.95, -7); sub(m + 1.15, -12, 1.8)
POP(m + 1.5, -6, -0.3); click(m + 2.3, -7); POP(m + 2.25, -6, 0.4)
POP(m + 2.7, -8, -0.3); WHIP(m + 3.65, 0.6, 1)

# 8 wrong: difficulty is struck out, three categories take its place, then two misroutes
w = T['wrong']
letters(w, 'Sorted by', 81, 0.3, 0.34); letters(w, 'category', 82, 0.58, 0.32)
SLAM(w + 1.0, -4, -0.4); SLAM(w + 1.25, -4, 0.2)
count(w + 1.95, 0.36, -13)
for i in range(3): SLAM(w + 2.7 + i * 0.26, -3, -0.5 + i * 0.5)
POP(w + 3.25, -7, 0.4); POP(w + 3.6, -7, -0.3); WHIP(w + 4.1, -0.5, 2)
SLAM(w + 5.3, -5, -0.5); count(w + 5.65, 0.26, -14)
SLAM(w + 5.95, -2, -0.5); glitch(w + 6.05, -11, 1)
SLAM(w + 6.45, -5, 0.5); count(w + 6.8, 0.26, -14)
SLAM(w + 7.1, -2, 0.5); glitch(w + 7.2, -11, 2)
POP(w + 7.6, -8, -0.3); WHIP(w + 8.1, 0.0, 1)

# 9 audit: the sample gets tagged, then the bar stops dead under the ceiling
u = T['audit']
letters(u, 'Measure', 91, 0.3, 0.30); letters(u, 'your mix', 92, 0.54, 0.30)
POP(u + 1.0, -7, 0.4)
for i in range(4):
    a = u + 1.15 + i * 0.34
    LAND(a, -9, -0.3 + i * 0.2); click(a + 0.16, -3, (i - 1.5) * 0.2)
POP(u + 2.75, -7, -0.3); WHIP(u + 3.5, -0.5, 2)
letters(u, 'Savings', 93, 4.3, 0.30); letters(u, 'ceiling', 94, 4.55, 0.30)
click(u + 4.9, -6); count(u + 4.9, 0.34, -14)
sub(u + 5.35, -11, 2.0); LAND(u + 6.15, -3)
STAMP(u + 6.35, 0); POP(u + 6.85, -8, -0.3)
big_whoosh(u + 7.15, -9, 4)

# 10 brand sting
bd = T['brand']
fast(bd + 0.1, -8); glitch(bd + 0.2, -13, 1)
# the end card is the loudest moment of the film: impact + sub under it
put('Dramatic_Impact', bd + 0.55, at=0.84, db=6, trim=(1.0, None), fade=0.9)
sub(bd + 0.55, -3, 1.6); shutter(bd + 0.56, -6)

stem = out[: int(DUR * SR)]
kk = int(0.6 * SR); stem[-kk:] *= np.linspace(1, 0, kk)[:, None]
stem *= 10 ** (-1 / 20) / max(1e-6, np.abs(stem).max())
wavfile.write(sys.argv[1], SR, (stem * 32767).astype(np.int16))
