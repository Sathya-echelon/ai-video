"""SFX stem for the 9 Dec 2026 reel - AI image layers: the wall was never there.
Mirrors modules/score.js event for event. Run: SFX_WAV=<repo>/library/sfx/ python3 mix_layers.py out.wav"""
import numpy as np, math, sys
from scipy.io import wavfile
from scipy.signal import resample_poly

SR = 48000
DUR = 62.4
import os
W = os.environ.get('SFX_WAV', 'library/sfx/')  # folder of the library WAVs (repo: library/sfx/)
T = dict(hook=0, split=5.0, stored=11.0, grid=19.0, madeup=24.0, layer0=30.0, poster=36.0, records=41.0, cap=46.0, close=53.0, brand=60.0)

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
def typing(t0, n, cps, db=-9):
    for i in range(n):
        x = t0 + i / cps
        if x > 0: key(x, db, pan=(R() - 0.5) * 0.7)

# 1 hook (0.0): the product lifts off and flies away; the wall left behind is outlined and stamped
put('Deep_Whoosh_3', 0.9, at=0.73, db=-9, fade=0.6)
shutter(1.3, -9); pop(1.3, -10)
stamp(2.1, 0); slam(2.8, -5, -0.3); whip(4.6, -5, 0.6, 1)

# 2 split (5.0): ticket, the image splits into three sheets, each tagged
s = T['split']
whip(s + 0.05, -5, -0.6, 2); SLOT(s + 0.3)
fast(s + 1.9, -8); glitch(s + 1.7, -14, 1)
slam(s + 2.45, -5, 0.3); slam(s + 2.85, -5, 0.3); slam(s + 3.25, -4, 0.3)
letters(s, '3 layers', 12, 3.9, 0.34); whip(s + 5.6, -5, 0, 1)

# 3 stored (11.0): panel, the top eye switches off
d = T['stored']
whip(d + 0.05, -5, 0, 2); slam(d + 0.6, -4, -0.3)
SLOT(d + 1.2); SLOT(d + 1.5)
letters(d, 'Stored', 31, 2.3, 0.32); letters(d, 'data', 32, 2.62, 0.26)
pop(d + 3.6, -8, 0.4)
click(d + 4.6, -2); shutter(d + 4.65, -10)
slam(d + 5.6, -5, 0.3); whip(d + 7.6, -5, -0.6, 1)

# 4 grid (19.0): the bottle's cells lift away and leave nothing
g = T['grid']
whip(g + 0.05, -5, 0.6, 2); SLOT(g + 0.15); slam(g + 0.5, -4, -0.3); pop(g + 0.9, -8, 0.4)
fast(g + 1.55, -8); glitch(g + 1.8, -12, 2)
letters(g, 'Never', 41, 2.2, 0.3); letters(g, 'recorded', 42, 2.5, 0.36)
stamp(g + 3.1, 0); big_whoosh(g + 4.9, -10, 4)

# 5 madeup (24.0): the pen paints the hole shut, cell by cell
u = T['madeup']
letters(u, 'Make', 51, 0.7, 0.3); letters(u, 'it up', 52, 0.95, 0.3); pop(u + 0.7, -9, 0.4)
for n in range(14):
    key(u + 1.1 + 3.0 * n / 14, -11, pan=(R() - 0.5) * 0.5)
fast(u + 4.3, -11, 0.6); slam(u + 4.5, -5, -0.3); whip(u + 5.6, -5, 0.6, 1)

# 6 layer0 (30.0): source and layer 0, the shelf guessed at the wrong height
l = T['layer0']
whip(l + 0.05, -5, -0.6, 2); letters(l, 'Layer 0', 61, 0.35, 0.34); slam(l + 1.0, -4, 0.3)
SLOT(l + 1.4); SLOT(l + 1.7); slam(l + 1.9, -6, -0.4); slam(l + 2.2, -6, 0.4)
fast(l + 2.6, -12); shutter(l + 2.9, -8); pop(l + 2.9, -10)
pop(l + 3.4, -8, -0.4); slam(l + 3.8, -5, -0.3); stamp(l + 4.6, 0); whip(l + 5.6, -5, 0, 1)

# 7 poster (36.0): fine
o = T['poster']
whip(o + 0.05, -5, 0, 2); land(o + 0.55, -7)
letters(o, 'For a', 71, 1.0, 0.26); letters(o, 'poster', 72, 1.3, 0.34)
fast(o + 2.3, -11); shutter(o + 2.45, -8)
stamp(o + 2.7, -1); whip(o + 4.6, -5, 0.6, 1)

# 8 records (41.0): a listing and a claim, both with something behind
c = T['records']
whip(c + 0.05, -5, -0.6, 2); pop(c + 0.5, -8, -0.4); slam(c + 0.8, -6, -0.4)
pop(c + 1.2, -8, 0.4); slam(c + 1.5, -6, 0.4)
slam(c + 1.9, -4, -0.4); slam(c + 2.2, -4, 0.4); stamp(c + 2.6, 0)
letters(c, 'Behind', 81, 3.05, 0.3); letters(c, 'matters', 82, 3.35, 0.34); whip(c + 4.6, -5, 0, 1)

# 9 cap (46.0): six sheets, the sixth holds three
a = T['cap']
whip(a + 0.05, -5, 0, 2); letters(a, 'Max 6 layers', 91, 0.5, 0.4); pop(a + 1.0, -8, -0.4); slam(a + 1.1, -7, -0.3)
for k in range(6):
    t0 = a + 1.7 + k * 0.32
    fast(t0 + 0.15, -14, 0.3); land(t0 + 0.3, -12 + k * 0.8, 0.3)
fast(a + 3.8, -12); shutter(a + 3.95, -8)
slam(a + 4.0, -4, -0.3); letters(a, 'Grouped', 92, 4.4, 0.32); whip(a + 6.6, -5, -0.6, 1)

# 10 close (53.0): hide, check, draft, ship
x = T['close']
whip(x + 0.05, -5, 0.6, 2); SLOT(x + 0.15); slam(x + 0.6, -4, -0.3)
click(x + 1.0, -3); click(x + 1.5, -3); shutter(x + 1.85, -9)
slam(x + 2.3, -4, 0.3); pop(x + 2.4, -8, 0.4)
fast(x + 3.6, -9); stamp(x + 3.75, 0); sub(x + 3.75, -12, 1.6)
slam(x + 4.4, -4, -0.3); letters(x, 'photographed', 101, 5.0, 0.42)
big_whoosh(x + 6.9, -8, 4)

# 11 brand sting (60.0)
z = T['brand']
fast(z + 0.1, -8); glitch(z + 0.2, -10, 1)
put('Dramatic_Impact', z + 0.55, at=0.84, db=0, trim=(1.0, None), fade=0.6); shutter(z + 0.56, -6)

stem = out[: int(DUR * SR)]
kk = int(0.6 * SR); stem[-kk:] *= np.linspace(1, 0, kk)[:, None]
stem *= 10 ** (-1 / 20) / max(1e-6, np.abs(stem).max())
wavfile.write(sys.argv[1], SR, (stem * 32767).astype(np.int16))
