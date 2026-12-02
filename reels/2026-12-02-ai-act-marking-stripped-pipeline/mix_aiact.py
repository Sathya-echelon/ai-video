"""SFX stem for the 2 Dec 2026 reel (EU AI Act Article 50 marking). Mirrors modules/score.js event for event.
Run: SFX_WAV=<ai4reallife-video>/library/sfx/ python3 mix_aiact.py AIAct_Marking_SFX_stem.wav"""
import numpy as np, math, sys
from scipy.io import wavfile
from scipy.signal import resample_poly

SR = 48000
DUR = 63.4
import os
W = os.environ.get('SFX_WAV', 'library/sfx/')  # folder of the library WAVs (repo: library/sfx/)
T = dict(hook=0, today=5.0, vendor=10.0, split=15.0, tag=20.0, strip=29.0, mark=38.0, both=47.0, fine=52.0, close=57.0, brand=61.0)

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



def IN(t, db=-9): fast(t, db)

# 1 hook: the upload bar finishes and the credential rows go with it
count(0.0, 0.95, -15); pop(0.95, -6, 0.3)
fast(1.05, -6); glitch(1.05, -10, 1)
pop(1.6, -6, 0.4); stamp(2.6, -1); pop(3.4, -7, -0.3); whip(4.6, -5, 0.6, 1)

# 2 today: the date, the book and the two obligations
g = T['today']
letters(g, '2 Dec 2026', 41, 0.5, 0.4)
pop(g + 0.78, -6, 0.5); slam(g + 1.1, -4, -0.3); land(g + 1.5, -8, -0.4)
slam(g + 2.1, -6, 0.3); slam(g + 2.35, -6, 0.3)
pop(g + 2.85, -7, 0.4); stamp(g + 3.5, -1); whip(g + 4.6, -5, -0.6, 2)

# 3 vendor: the drawer swallows it
v = T['vendor']
letters(v, 'Vendor', 43, 0.45, 0.3); letters(v, 'Problem', 44, 0.78, 0.32)
pop(v + 1.05, -8, -0.4); pop(v + 1.3, -8, -0.4); land(v + 1.35, -8, 0.4)
fast(v + 2.0, -10, 0.4); land(v + 2.45, -7, 0.5); land(v + 2.7, -7, 0.5)
pop(v + 2.95, -7, -0.3); stamp(v + 3.55, -1); whip(v + 4.6, -5, 0.6, 1)

# 4 split: the world divides
s = T['split']
letters(s, 'They break', 47, 0.42, 0.3); letters(s, 'opposite ways', 48, 0.7, 0.34)
pop(s + 1.2, -6); count(s + 1.45, 0.6, -14)
slam(s + 2.2, -5, -0.5); slam(s + 2.45, -5, 0.5)
pop(s + 2.7, -8, -0.5); pop(s + 2.9, -8, 0.5)
shutter(s + 3.1, -10, -0.5); shutter(s + 3.3, -10, 0.5); whip(s + 4.6, -5, 0.6, 2)

# 5 tag: the manifest hangs on the outside of the container
a = T['tag']
letters(a, 'A signed', 51, 0.5, 0.32); letters(a, 'block', 52, 0.82, 0.3)
land(a + 1.25, -7); fast(a + 1.85, -10, 0.5)
pop(a + 2.0, -6, 0.5); slam(a + 2.55, -6, 0.4); pop(a + 3.1, -8, -0.3)
whip(a + 4.6, -5, 0, 1)
letters(a, 'Beside', 53, 5.1, 0.3); letters(a, 'the pixels', 54, 5.4, 0.32)
land(a + 5.7, -7); fast(a + 6.2, -10, 0.5)
pop(a + 6.35, -6, 0.5); stamp(a + 7.25, 0); whip(a + 8.6, -5, -0.6, 2)

# 6 strip: re-encode builds a new container and the block falls off
k = T['strip']
letters(k, 'A new', 57, 0.48, 0.28); letters(k, 'container', 58, 0.78, 0.34)
land(k + 1.15, -8, -0.4); count(k + 1.7, 0.5, -14); slam(k + 2.0, -4, 0.4)
big_whoosh(k + 3.0, -12, 3)
put('Deep_Hit_2', k + 3.45, at=0.02, db=-8, pan=0.3, fade=0.5)
pop(k + 3.7, -8, -0.3); whip(k + 4.6, -5, 0, 2)
letters(k, 'Not altered', 59, 5.1, 0.34)
slam(k + 5.75, -6, -0.4); pop(k + 6.1, -7)
slam(k + 6.4, -6, 0.4); glitch(k + 6.75, -11, 2)
pop(k + 6.95, -6, 0.4); stamp(k + 7.55, 0); whip(k + 8.6, -5, 0.6, 1)

# 7 mark: the pattern pressed into the pixels survives every copy
m = T['mark']
letters(m, 'Inside', 61, 0.48, 0.3); letters(m, 'the pixels', 62, 0.76, 0.32)
land(m + 1.15, -8); sub(m + 1.7, -12, 1.8); shutter(m + 2.3, -9)
pop(m + 2.35, -6, 0.4); pop(m + 3.2, -8, -0.3); whip(m + 4.6, -5, 0, 1)
letters(m, 'Still there', 63, 5.1, 0.32)
for i in range(3): land(m + 5.6 + i * 0.3, -9, -0.5 + i * 0.5)
for i in range(3): slam(m + 6.5 + i * 0.26, -6, -0.5 + i * 0.5)
stamp(m + 7.55, 0); whip(m + 8.6, -5, 0.6, 2)

# 8 both: two layers on one asset
b = T['both']
letters(b, 'Both', 67, 0.45, 0.26); letters(b, 'layers', 68, 0.72, 0.3)
land(b + 1.1, -8, -0.4); slam(b + 1.75, -5, 0.4); slam(b + 2.15, -5, 0.4)
count(b + 2.7, 0.38, -14); pop(b + 3.25, -8, -0.3); whip(b + 4.6, -5, 0, 1)

# 9 fine: the exemption you earn, and the ceiling
f = T['fine']
slam(f + 0.65, -6, -0.4); slam(f + 0.95, -6, -0.4)
pop(f + 1.25, -6, 0.4); slam(f + 1.95, -3, -0.3)
sub(f + 2.25, -12, 1.2); count(f + 2.3, 0.78, -12)
put('Deep_Hit', f + 3.05, at=0.13, db=-3, fade=0.8)
pop(f + 2.6, -7, 0.4); pop(f + 3.2, -8, -0.3); pop(f + 3.55, -8, -0.3)
whip(f + 4.6, -5, -0.6, 2)

# 10 close: the cursor goes for Verify
c = T['close']
letters(c, 'Check one', 71, 0.42, 0.28); letters(c, 'published asset', 72, 0.68, 0.3)
land(c + 1.0, -8); pop(c + 1.85, -6, 0.4)
click(c + 2.5, -1); pop(c + 2.72, -7); pop(c + 2.9, -8, -0.3)
big_whoosh(c + 3.6, -9, 4)

# 11 brand sting
br = T['brand']
big_whoosh(br + 0.5, -7, 3); glitch(br + 0.2, -11, 1)
put('Dramatic_Impact', br + 0.55, at=0.84, db=4, trim=(1.0, None), fade=0.7); shutter(br + 0.56, -5)
sub(br + 0.52, -5, 1.9); put('Deep_Hit', br + 0.55, at=0.13, db=-2, fade=0.8)

stem = out[: int(DUR * SR)]
kk = int(0.6 * SR); stem[-kk:] *= np.linspace(1, 0, kk)[:, None]
stem *= 10 ** (-1 / 20) / max(1e-6, np.abs(stem).max())
wavfile.write(sys.argv[1], SR, (stem * 32767).astype(np.int16))
