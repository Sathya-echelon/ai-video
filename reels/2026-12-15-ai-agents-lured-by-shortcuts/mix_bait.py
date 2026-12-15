"""SFX stem for the 15 Dec 2026 reel "AI hackers took the bait" - Sathya's library WAVs, mirroring score.js times.
Run: SFX_WAV=<ai4reallife-video>/library/sfx/ python3 mix_bait.py stem.wav"""
import numpy as np, math, sys
from scipy.io import wavfile
from scipy.signal import resample_poly

SR = 48000
DUR = 64.4
import os
W = os.environ.get('SFX_WAV', 'library/sfx/')  # folder of the library WAVs (repo: library/sfx/)
T = dict(hook=0, study=5.0, seven=9.0, offer=14.0, rank=22.0, verify=29.0, budget=35.0, canary=44.0, cap=52.0, close=58.5, brand=62.0)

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
def steps(a, b, off, db=-17):
    import math
    x = math.ceil((a + off) / 0.24) * 0.24 - off
    i = 0
    while x < b:
        if x >= 0: key(x, db, pan=(0.25 if i % 2 else -0.25), rate=0.8)
        x += 0.24; i += 1
def ding(t, db=-8): shutter(t, db)
# 1 hook: the @ paces, the clock hits 104:00, PLAYING NETHACK
steps(0, 4.6, 1.0)
put('Deep_Hit_2', 0.8, at=0.02, db=-8, fade=0.5); pop(0.4, -7, 0.4)
stamp(2.1, -1); whip(4.6, -5, 0.6, 1)
# 2 study
s = T['study']
land(s + 0.1, -10); letters(s, 'Agents play', 31, 0.45, 0.35); letters(s, 'games', 32, 0.75, 0.25)
land(s + 1.3, -8, 0.4); SLOT(s + 1.9); whip(s + 3.6, -5, 0, 2)
# 3 seven
v = T['seven']
for i in range(7): put('Hit_1', v + 0.35 + i * 0.12, at=0.04, db=-13, pan=-0.6 + i * 0.2)
land(v + 1.3, -7); fast(v + 1.55, -11)
slam(v + 2.3, -5); pop(v + 2.75, -8); pop(v + 3.2, -7, 0.4)
for i in range(4): click(v + 3.2 + i * 0.24, -12, 0.3)
slam(v + 3.45, -3); whip(v + 4.6, -5, 0.6, 1)
# 4 offer
o = T['offer']
land(o + 0.05, -6); stamp(o + 1.1, -1)
big_whoosh(o + 3.3, -9, 3); land(o + 3.55, -10)
pop(o + 3.55, -6, 0.5); shutter(o + 3.6, -10)
for i in range(26): key(o + 3.7 + i / 30.0, -11, pan=(0.3 if i % 2 else -0.3))
pop(o + 4.1, -8, -0.4)
letters(o, 'Don’t block.', 41, 4.6, 0.4); letters(o, 'Offer.', 42, 5.25, 0.3)
slam(o + 5.55, -2); whip(o + 7.6, -5, 0, 2)
# 5 rank
r = T['rank']
letters(r, 'Closer to goal', 51, 0.45, 0.4); land(r + 0.2, -9); pop(r + 1.0, -7, 0.4)
count(r + 1.1, 0.9, -14)
sub(r + 2.6, -13, 1.4); shutter(r + 3.4, -6); put('Deep_Hit_3', r + 3.4, at=0.01, db=-8, fade=0.4)
fast(r + 3.6, -9); land(r + 4.2, -6)
pop(r + 4.6, -8, -0.3); whip(r + 6.6, -5, -0.6, 1)
# 6 verify
f = T['verify']
letters(f, 'A promise', 61, 0.45, 0.35); land(f + 0.9, -7)
slam(f + 1.4, -6); stamp(f + 2.0, 0); glitch(f + 2.05, -13, 2)
pop(f + 3.0, -8, -0.3); slam(f + 3.9, -3); whip(f + 5.6, -5, 0, 2)
# 7 budget
b = T['budget']
slam(b + 0.45, -4); pop(b + 0.9, -8); land(b + 1.0, -9, 0.4)
count(b + 1.1, 2.5, -14)
whip(b + 4.2, -5, 0, 1); slam(b + 4.75, -7)
fast(b + 5.3, -10, 0.5); slam(b + 6.0, -1)
slam(b + 6.5, -7); land(b + 7.0, -9, 0.4); count(b + 6.75, 0.85, -13)
slam(b + 7.6, -1); pop(b + 8.05, -8); whip(b + 8.6, -5, -0.6, 2)
# 8 canary
c = T['canary']
land(c + 0.3, -9); fast(c + 1.5, -9); put('Deep_Hit_2', c + 2.0, at=0.02, db=-6, fade=0.5)
shutter(c + 2.05, -9); pop(c + 2.2, -6, 0.5)
land(c + 2.9, -9); stamp(c + 3.6, -1); glitch(c + 3.62, -12, 1)
pop(c + 4.0, -7, 0.4); pop(c + 4.8, -8, -0.3); slam(c + 5.6, -3); whip(c + 7.6, -5, 0, 1)
# 9 cap
p = T['cap']
land(p + 0.15, -9); count(p + 1.0, 1.4, -13)
stamp(p + 2.4, -1); fast(p + 2.45, -11)
letters(p, 'Cap it.', 71, 3.3, 0.3); slam(p + 3.6, -3)
letters(p, 'Log it.', 72, 4.1, 0.3); slam(p + 4.4, -2); pop(p + 4.6, -7, 0.4)
whip(p + 6.1, -5, 0.6, 2)
# 10 close
e = T['close']
steps(e, e + 3.4, -e)
slam(e + 0.5, -2); stamp(e + 1.5, -1); big_whoosh(e + 3.3, -9, 4)
# 11 brand sting
b = T['brand']
fast(b + 0.1, -8); glitch(b + 0.2, -10, 1)
put('Dramatic_Impact', b + 0.55, at=0.84, db=0, trim=(1.0, None), fade=0.6); shutter(b + 0.56, -6)
stem = out[: int(DUR * SR)]
kk = int(0.6 * SR); stem[-kk:] *= np.linspace(1, 0, kk)[:, None]
stem *= 10 ** (-1 / 20) / max(1e-6, np.abs(stem).max())
wavfile.write(sys.argv[1], SR, (stem * 32767).astype(np.int16))
