"""SFX stem for the 8 Dec 2026 reel - Git config hooks defeat the agent sandbox.
Mirrors modules/score.js event for event. Run: SFX_WAV=<repo>/library/sfx/ python3 mix_githooks.py out.wav"""
import numpy as np, math, sys
from scipy.io import wavfile
from scipy.signal import resample_poly

SR = 48000
DUR = 63.4
import os
W = os.environ.get('SFX_WAV', 'library/sfx/')  # folder of the library WAVs (repo: library/sfx/)
T = dict(hook=0, block=5.0, moved=15.0, keys=20.0, past=30.0, chain=36.0, read=45.0, advisory=50.0, close=55.0, brand=61.0)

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

# 1 hook (0.0): ENTER lands, the monitor shows a process that should not be there
click(0.55, -2); land(0.55, -7); pop(0.66, -10, 0.3)
SLOT(1.25); slam(1.95, -2)
letters(0, 'The repo ran', 21, 2.45, 0.34); letters(0, 'a program', 22, 2.78, 0.34)
land(3.4, -8, 0.4); whip(4.6, -5, 0.6, 1)

# 2 block (5.0): the hardening is typed, then every script in the folder dies
b = T['block']
pop(b + 0.25, -9, -0.3); typing(b + 0.7, 24, 15)
land(b + 2.45, -7, 0.35); slam(b + 3.0, -4, -0.2)
whip(b + 4.0, -5, 0, 2); SLOT(b + 4.5)
for i in range(5):
    a = b + 5.3 + i * 0.42
    land(a, -11 + i * 0.8, -0.4 + i * 0.2); pop(a + 0.02, -14, -0.4 + i * 0.2)
stamp(b + 7.85, 0); whip(b + 9.4, -5, -0.6, 1)

# 3 moved (15.0): the config file is still bright, and still carries hooks
m = T['moved']
pop(m + 0.1, -9, 0.3); SLOT(m + 0.95)
click(m + 1.55, -2); shutter(m + 1.8, -9)
letters(m, 'Into config', 31, 1.95, 0.36)
land(m + 2.6, -8, 0.4); pop(m + 3.5, -8, -0.3); whip(m + 4.6, -5, 0, 2)

# 4 keys (20.0): command, event, and a clone that brings both
k = T['keys']
pop(k + 0.2, -9, -0.3); SLOT(k + 0.55); slam(k + 0.9, -4, -0.3)
SLOT(k + 1.5); pop(k + 2.3, -8, 0.3)
fast(k + 3.15, -11, 0.5); SLOT(k + 3.3); pop(k + 4.1, -8, 0.3)
whip(k + 6.3, -5, 0, 1); land(k + 6.6, -7, -0.4)
letters(k, 'Its own', 41, 7.35, 0.3); letters(k, 'config', 42, 7.62, 0.3)
whip(k + 9.4, -5, 0.6, 2)

# 5 past (30.0): the wire goes round the padlock and into the keys
p = T['past']
whip(p + 0.1, -5, -0.6, 1); slam(p + 0.85, -4)
SLOT(p + 1.2); SLOT(p + 1.5); land(p + 1.55, -9, -0.4)
fast(p + 2.1, -13, -0.4, 0.8); fast(p + 2.55, -13, 0.4, 0.75)
shutter(p + 3.12, -8)
letters(p, 'The keys', 51, 3.75, 0.36); whip(p + 5.5, -5, 0, 2)

# 6 chain (36.0): four cards, each firing the next
c = T['chain']
pop(c + 0.2, -9, -0.3)
for i, a in enumerate([1.5, 2.6, 3.7]):
    slam(c + a, -4, -0.4 + i * 0.4)
    fast(c + a + 0.52, -12); pop(c + a + 0.76, -9)
stamp(c + 5.0, 0)
land(c + 5.9, -7, 0.4); pop(c + 7.0, -8, -0.3); whip(c + 8.4, -5, -0.6, 1)

# 7 read (45.0): one tear, and the word is the other word
r = T['read']
whip(r + 0.1, -5, 0.6, 2); land(r + 0.55, -7)
sub(r + 1.56, -11, 2.0); stamp(r + 2.06, 0); glitch(r + 2.06, -8, 2)
pop(r + 2.5, -8, -0.3); land(r + 3.2, -8, 0.4); whip(r + 4.6, -5, 0, 1)

# 8 advisory (50.0): three IDs, the newest on top
v = T['advisory']
pop(v + 0.2, -9, -0.3)
slam(v + 0.95, -5, -0.3); slam(v + 1.5, -4, 0.3)
stamp(v + 2.15, 0)
letters(v, 'The third key', 71, 2.9, 0.36)
land(v + 3.05, -7, 0.4); pop(v + 3.9, -8, -0.3); whip(v + 4.5, -5, 0.6, 2)

# 9 close (55.0): run the check, read the scope column
x = T['close']
whip(x + 0.1, -5, -0.6, 1); typing(x + 0.6, 28, 20)
pop(x + 2.2, -10, -0.3); pop(x + 2.5, -10)
click(x + 2.85, -2); shutter(x + 3.05, -8); land(x + 3.1, -7, 0.4)
letters(x, 'Run it first', 81, 3.5, 0.34)
pop(x + 4.0, -9, -0.3); pop(x + 4.6, -8, 0.3)
big_whoosh(x + 5.45, -9, 4)

# 10 brand sting (61.0)
z = T['brand']
fast(z + 0.1, -8); glitch(z + 0.2, -10, 1)
put('Dramatic_Impact', z + 0.55, at=0.84, db=0, trim=(1.0, None), fade=0.6); shutter(z + 0.56, -6)

stem = out[: int(DUR * SR)]
kk = int(0.6 * SR); stem[-kk:] *= np.linspace(1, 0, kk)[:, None]
stem *= 10 ** (-1 / 20) / max(1e-6, np.abs(stem).max())
wavfile.write(sys.argv[1], SR, (stem * 32767).astype(np.int16))
