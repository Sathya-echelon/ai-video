"""SFX stem for the 3 Dec 2026 reel (MoE active vs total parameters).
Mirrors modules/score.js event for event. Run:  SFX_WAV=<repo>/library/sfx/ python3 mix_moe.py MoE_SFX_stem.wav"""
import numpy as np, math, sys
from scipy.io import wavfile
from scipy.signal import resample_poly

SR = 48000
DUR = 66.4
import os
W = os.environ.get('SFX_WAV', 'library/sfx/')  # folder of the library WAVs (repo: library/sfx/)
T = dict(hook=0, spec=5.0, experts=15.0, split=20.0, router=28.0, math=36.0, gpus=45.0, bill=52.0, card=56.0, close=60.5, brand=64.0)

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
def krng(seed):
    """the film's kit.rng: xorshift32, so the key ticks land on the letters it reveals"""
    s = [seed & 0xffffffff or 1]
    def f():
        x = s[0]
        x = (x ^ ((x << 13) & 0xffffffff)) & 0xffffffff
        xi = x - 0x100000000 if x >= 0x80000000 else x
        x = (x ^ ((xi >> 17) & 0xffffffff)) & 0xffffffff
        x = (x ^ ((x << 5) & 0xffffffff)) & 0xffffffff
        s[0] = x
        return x / 4294967296
    return f
def letters(base, txt, seed, t0, span, db=-7):
    r = krng(seed)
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

# 1 hook: the total is already rolling, the active count drops in beneath it
count(0.02, 0.55, -12)
slam(0.55, -5, -0.3)
slam(1.25, -3, 0.2); count(1.35, 0.8, -12)
slam(2.2, -5, 0.3); stamp(2.95, -1)
pop(3.5, -6, 0.4); pop(3.9, -8, -0.3); whip(4.6, -5, -0.6, 1)

# 2 spec: the spec sheet scrolls past its headline number
s = T['spec']
land(s + 0.5, -8); pop(s + 1.15, -7, 0.4)
count(s + 1.6, 0.9, -13); count(s + 3.0, 1.6, -13)
for x in (1.6, 2.5, 3.0, 4.6): click(s + x, -7, (x % 1) - 0.5)
pop(s + 4.75, -8, -0.3); whip(s + 5.4, -5, 0, 1)
letters(s, 'Almost', 41, 6.55, 0.28); letters(s, 'Nothing', 43, 6.9, 0.34)
pop(s + 7.6, -8, 0.3); whip(s + 9.5, -5, 0.6, 2)

# 3 experts: 256 cells draw in, one token fires eight of them plus the shared one
e = T['experts']
slam(e + 0.5, -5, -0.3)
for i in range(14): pop(e + 0.8 + i * 0.038, -14, (i % 5 - 2) * 0.3)
fast(e + 1.9, -9, -0.6)
for i in range(8): pop(e + 2.32 + i * 0.075, -8, -0.5 + i * 0.14)
pop(e + 2.3, -10, -0.3)
slam(e + 3.25, -4, 0.3); shutter(e + 3.3, -9)
pop(e + 3.3, -10, 0.3); whip(e + 4.6, -5, 0.6, 1)

# 4 split: two panels, nine lit against all 256
p = T['split']
slam(p + 0.52, -5, 0.3)
land(p + 1.0, -8, -0.5); land(p + 1.2, -8, 0.5)
for i in range(9): pop(p + 1.35 + i * 0.045, -12, -0.4)
slam(p + 1.9, -4, -0.4); click(p + 2.0, -6, -0.4)
pop(p + 2.45, -8, -0.3)
count(p + 2.9, 2.0, -15)
slam(p + 4.2, -4, 0.4); click(p + 4.3, -6, 0.4)
pop(p + 5.1, -8, 0.3); whip(p + 7.5, -5, -0.6, 2)

# 5 router: the token hops at random while every cell warms up
r = T['router']
letters(r, 'Anywhere', 47, 0.52, 0.4)
pop(r + 0.9, -6, 0.5); sub(r + 1.15, -13, 1.6)
for i in range(11): click(r + 2.05 + i * 0.42, -8, (i % 3 - 1) * 0.5)
pop(r + 5.1, -8, -0.3); stamp(r + 6.0, 0); whip(r + 7.45, -5, 0, 1)

# 6 math: the adding machine prints half a terabyte
m = T['math']
pop(m + 0.6, -9, -0.3); pop(m + 1.0, -6, 0.4); pop(m + 1.25, -9, -0.3)
count(m + 1.85, 0.35, -13)
count(m + 2.3, 0.8, -12); land(m + 3.1, -7)
pop(m + 3.5, -8, -0.3); whip(m + 4.9, -5, 0, 2)
letters(m, 'Half a', 51, 6.3, 0.3); letters(m, 'Terabyte', 53, 6.62, 0.36)
pop(m + 7.35, -8, -0.3); pop(m + 7.7, -8, 0.3); whip(m + 8.5, -5, 0.6, 1)

# 7 gpus: eight cards, a bar that nearly fills, then the KV cache pushing back
g = T['gpus']
for i in range(8): pop(g + 0.5 + i * 0.07, -10, (i % 4 - 1.5) * 0.4)
slam(g + 1.2, -5, -0.3); slam(g + 1.7, -3, 0)
sub(g + 2.1, -13, 1.8)
slam(g + 3.75, -4, -0.4); pop(g + 4.45, -8, -0.3)
fast(g + 4.3, -8, 0.6); put('Deep_Hit_2', g + 5.3, at=0.02, db=-8, pan=0.4, fade=0.5)
pop(g + 5.55, -8, 0.3); whip(g + 6.5, -5, 0, 2)

# 8 bill: two line items land on the invoice
b = T['bill']
slam(b + 0.45, -5, -0.3)
slam(b + 1.05, -3, -0.4); slam(b + 1.75, -3, 0.4)
pop(b + 2.2, -6, 0.4); pop(b + 2.7, -8, -0.3); whip(b + 3.55, -5, -0.6, 1)

# 9 card: both numbers ringed, then the hosted price
c = T['card']
land(c + 0.45, -8)
pop(c + 1.1, -7, 0.3); pop(c + 1.15, -9, 0.5); pop(c + 1.6, -7, 0.3)
pop(c + 2.5, -6, 0.4); shutter(c + 2.6, -9)
slam(c + 2.85, -4, -0.3); pop(c + 3.3, -8, 0.3); whip(c + 4.0, -5, 0.6, 2)

# 10 close: back to the two numbers, the last line reveals
k = T['close']
pop(k + 0.08, -9, -0.3); pop(k + 0.2, -9, 0.3)
letters(k, 'Free weights', 61, 0.5, 0.3)
letters(k, 'Billed by the', 63, 1.05, 0.32)
letters(k, 'Gigabyte', 67, 1.45, 0.3)
pop(k + 2.3, -8, -0.3); big_whoosh(k + 3.5, -9, 4)

# 11 brand sting
bb = T['brand']
fast(bb + 0.1, -8); glitch(bb + 0.2, -10, 1)
put('Dramatic_Impact', bb + 0.55, at=0.84, db=0, trim=(1.0, None), fade=0.6); shutter(bb + 0.56, -6)

stem = out[: int(DUR * SR)]
kk = int(0.6 * SR); stem[-kk:] *= np.linspace(1, 0, kk)[:, None]
stem *= 10 ** (-1 / 20) / max(1e-6, np.abs(stem).max())
wavfile.write(sys.argv[1], SR, (stem * 32767).astype(np.int16))
