"""SFX stem builder template (copy, then set DUR, T and the scene events) - builds the stem from Sathya's library, timed to the film's scene clock."""
import numpy as np, math, sys
from scipy.io import wavfile
from scipy.signal import resample_poly

SR = 48000
DUR = 63.4
import os
W = os.environ.get('SFX_WAV', 'library/sfx/')  # folder of the library WAVs (repo: library/sfx/)
T = dict(hook=0, statement=5.0, backward=14.0, exchange=19.0, tap=25.0, hndl=28.0, forward=38.0, lifetime=44.0, hybrid=47.0, check=54.0, brand=61.0)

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
def clank(t, db=-4, pan=0.0): put('Hit_1', t, at=0.04, db=db, pan=pan); shutter(t, -8, pan)
# 1 hook: the REC dot blinks, the marker slides to 2030?, the stamp
for x in [0.02, 1.02, 2.02, 3.02, 4.02]: key(x, -14)
count(0.05, 2.2, -16)
slam(2.3, -4, 0.4); stamp(2.9, -1); whip(4.6, -5, 0.6, 1)
# 2 statement: the joint statement, two names, what it said
g = T['statement']
SLOT(g + 0.45); land(g + 0.75, -8)
slam(g + 1.45, -3, -0.4); slam(g + 1.95, -3, 0.4)
big_whoosh(g + 4.25, -11, 3)
letters(g, 'Weak spots', 31, 4.75, 0.45)
stamp(g + 6.2, 0); pop(g + 7.25, -7, -0.3); whip(g + 8.6, -5, 0, 2)
# 3 backward: patch day, then the arrow turns round
b = T['backward']
land(b + 0.4, -8, -0.3); fast(b + 0.95, -11); slam(b + 1.2, -4, 0.3); pop(b + 1.55, -6, 0.4)
for x in [1.8, 2.3, 2.8, 3.3, 3.8, 4.3]: key(b + x, -12, 0.4, rate=0.8)
letters(b, 'It fails', 41, 2.0, 0.3); letters(b, 'backward', 42, 2.3, 0.35)
fast(b + 2.1, -10, 0.5)
put('Deep_Whoosh_4', b + 3.6, at=0.87, db=-8, rate=0.8, fade=0.4); put('Deep_Hit_2', b + 3.6, at=0.02, db=-5, fade=0.5)
whip(b + 4.6, -5, 0.6, 1)
# 4 exchange: two laptops swap numbers, both get one key
e = T['exchange']
letters(e, 'A key exchange', 51, 0.45, 0.45)
land(e + 0.6, -8, -0.5); land(e + 0.8, -8, 0.5)
fast(e + 1.8, -10, -0.4); fast(e + 2.0, -10, 0.4); pop(e + 1.7, -7)
pop(e + 2.75, -5, -0.5); shutter(e + 2.78, -9); pop(e + 2.95, -5, 0.5); shutter(e + 2.98, -9)
fast(e + 3.45, -11); stamp(e + 3.85, -1); whip(e + 5.6, -5, 0, 2)
# 5 tap: the wire is copied into the vault
p = T['tap']
letters(p, 'can record it', 61, 0.35, 0.4)
put('Glitch_Beat', p + 0.5, at=0.0, db=-18, trim=(0, 1.0), fade=0.4)
pop(p + 0.6, -7, -0.5); pop(p + 0.85, -6); land(p + 1.1, -7, 0.5); slam(p + 1.4, -5, 0.5)
for i in range(6): shutter(p + 1.6 + i * 0.12, -12, 0.2 + i * 0.1)
whip(p + 2.6, -5, -0.6, 1)
# 6 hndl: years pass, the math cracks, every file opens; the name for it
h = T['hndl']
for x in [1.0, 1.4, 1.8, 2.2]: click(h + x, -6)
land(h + 0.5, -7, -0.4); pop(h + 0.75, -7, 0.3); slam(h + 1.0, -6, 0.3)
count(h + 1.9, 0.55, -14)
stamp(h + 2.45, 0); glitch(h + 2.47, -9, 2); sub(h + 2.45, -12, 1.6)
fast(h + 3.1, -8, -0.4); land(h + 3.4, -7, -0.5)
for j in range(3): pop(h + 3.45 + j * 0.15, -6, -0.5 + j * 0.5)
shutter(h + 3.8, -9); pop(h + 4.0, -8, -0.3)
big_whoosh(h + 4.95, -10, 3)
letters(h, 'Harvest', 71, 5.3, 0.3); letters(h, 'now,', 72, 5.65, 0.3)
letters(h, 'decrypt', 73, 6.15, 0.3); letters(h, 'later', 74, 6.5, 0.3)
put('Deep_Hit_3', h + 6.82, at=0.01, db=-5, fade=0.5)
whip(h + 9.6, -5, 0.6, 2)
# 7 forward: the shield stops a key, broken math gets through
f = T['forward']
slam(f + 0.45, -4, -0.3); pop(f + 0.7, -6)
fast(f + 1.55, -8, 0.6); clank(f + 1.65, -3, 0.3); slam(f + 1.8, -6, -0.3)
big_whoosh(f + 3.2, -9, 4); glitch(f + 3.2, -10, 1); put('Deep_Hit_2', f + 3.2, at=0.02, db=-6, fade=0.5)
slam(f + 3.4, -6, -0.3); stamp(f + 4.25, 0); whip(f + 5.6, -5, 0, 1)
# 8 lifetime: the deadline is the data's lifetime
l = T['lifetime']
letters(l, 'data lifetime', 81, 0.3, 0.4)
for i in range(3): fast(l + 0.95 + i * 0.22, -11, -0.4 + i * 0.2); land(l + 1.2 + i * 0.22, -10)
pop(l + 1.3, -6, 0.4)
for x in [1.5, 1.74, 1.98, 2.22, 2.46]: key(l + x, -12, 0.4, rate=0.75)
pop(l + 1.6, -8, -0.3); whip(l + 2.6, -5, 0.6, 2)
# 9 hybrid: classic + ML-KEM, the hammer fails on each
y = T['hybrid']
letters(y, 'Hybrid', 91, 0.35, 0.3); letters(y, 'key exchange', 92, 0.6, 0.4)
land(y + 1.1, -7, -0.5); land(y + 1.3, -7, 0.5)
slam(y + 1.5, -5, -0.4); slam(y + 1.7, -5, 0.4); pop(y + 2.1, -8, -0.3)
fast(y + 2.5, -10); slam(y + 2.7, -3); shutter(y + 2.75, -9)
fast(y + 3.45, -9, -0.5); clank(y + 3.5, -2, -0.5); fast(y + 4.25, -9, 0.5); clank(y + 4.3, -2, 0.5)
stamp(y + 5.0, 0); whip(y + 6.6, -5, 0, 1)
# 10 check: the key-exchange line types itself; back to the REC dot
c = T['check']
letters(c, 'Check for', 101, 0.35, 0.3); letters(c, 'MLKEM', 102, 0.65, 0.3)
SLOT(c + 1.0)
for i in range(14): key(c + 1.6 + (i + 1) / 16, -8, pan=(0.3 if i % 2 else -0.3))
pop(c + 2.6, -4); shutter(c + 2.65, -8); pop(c + 2.9, -7, 0.4)
slam(c + 4.1, -4, -0.4)
for x in [4.6, 5.6, 6.6]: key(c + x, -15)
slam(c + 4.45, -6, -0.2); slam(c + 4.85, -5, 0.2)
big_whoosh(c + 7.0, -8, 4)
# 11 brand sting
b = T['brand']
fast(b + 0.1, -8); glitch(b + 0.2, -10, 1)
put('Dramatic_Impact', b + 0.55, at=0.84, db=0, trim=(1.0, None), fade=0.6); shutter(b + 0.56, -6)
stem = out[: int(DUR * SR)]
k = int(0.6 * SR); stem[-k:] *= np.linspace(1, 0, k)[:, None]
stem *= 10 ** (-1 / 20) / max(1e-6, np.abs(stem).max())
wavfile.write(sys.argv[1], SR, (stem * 32767).astype(np.int16))
