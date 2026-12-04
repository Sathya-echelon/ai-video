"""SFX stem for the 4 Dec 2026 reel (Salesforce agent identity).
Every hit mirrors modules/score.js, so the stem and the in-film score sit on the same frames.
Run: SFX_WAV=<ai4reallife-video>/library/sfx/ python3 mix_agent_identity.py sfx_stem.wav"""
import numpy as np, math, sys
from scipy.io import wavfile
from scipy.signal import resample_poly

SR = 48000
DUR = 66.4
import os
W = os.environ.get('SFX_WAV', 'library/sfx/')  # folder of the library WAVs (repo: library/sfx/)
T = dict(hook=0, login=5.0, split=15.0, doors=20.0, breaks=28.0, deleg=40.0, ceiling=48.0, vendor=54.0, close=57.0, brand=64.0)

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

# ── the cut, scene by scene (mirrors modules/score.js) ──

# hook - frame 0 is already mid-action, so the sound starts on the camera easing out
fast(0.0, -12)
fast(0.9, -14); key(1.45, -8)                       # the pink underline draws under the name
pop(2.2, -7, -0.3); stamp(3.2, -2); whip(4.6, -5, 0.6, 1)

l = T['login']                                      # one credential, two things reaching for it
pop(l + 0.3, -8, -0.3); land(l + 1.05, -8)
pop(l + 1.5, -7, -0.5); pop(l + 1.95, -7, 0.5)
fast(l + 2.6, -14, -0.5); fast(l + 3.2, -14, 0.5)   # the two wires draw
for i in range(8): key(l + 3.56 + i * 0.0625, -9, (i / 7 - 0.5) * 0.7)
slam(l + 4.2, -6, -0.4); slam(l + 4.45, -6, 0.4)
whip(l + 5.3, -6, 0, 2)
letters(l, 'One login', 51, 6.0, 0.34); letters(l, 'Two actors', 52, 6.5, 0.36)
stamp(l + 7.4, -2); SLOT(l + 8.0); SLOT(l + 8.25); whip(l + 9.5, -5, 0.6, 1)

s = T['split']                                      # the badges come apart, the date lands
IN(s + 0.42); land(s + 0.42, -8)
letters(s, 'Agent identity', 61, 0.5, 0.36)
land(s + 1.1, -8, -0.4); land(s + 1.3, -8, 0.4)
fast(s + 1.95, -12); key(s + 2.45, -8)
pop(s + 2.5, -7); stamp(s + 2.95, -2)
slam(s + 3.4, -4); pop(s + 4.0, -8, -0.3); whip(s + 4.6, -5, -0.6, 2)

d = T['doors']                                      # the push through impersonation
whip(d + 0.1, -6, -0.6, 1); pop(d + 0.5, -7)
slam(d + 1.2, -6, -0.5); slam(d + 1.45, -6, 0.5)
fast(d + 2.5, -13)
big_whoosh(d + 4.33, -5, 3); stamp(d + 4.33, -1)    # the cut, inside
pop(d + 5.0, -7, -0.3); pop(d + 5.2, -7, 0.3)
stamp(d + 5.45, -1); letters(d, 'You', 71, 5.95, 0.3)
whip(d + 7.6, -5, -0.6, 2)

b = T['breaks']                                     # three cards, then the pull back
slam(b + 0.3, -4); slam(b + 1.3, -3, -0.3); key(b + 2.4, -10)
whip(b + 3.95, -8, 0.3, 2); slam(b + 4.8, -3, 0.3)
slam(b + 5.6, -8, -0.4); slam(b + 5.9, -8, 0.2)
whip(b + 6.95, -8, -0.3, 1); slam(b + 7.8, -3, -0.3)
slam(b + 8.6, -8, -0.4)
big_whoosh(b + 10.6, -7, 4); stamp(b + 10.6, -1)
whip(b + 11.6, -5, 0.6, 1)

g = T['deleg']                                      # through the other door, then the overlap fills
big_whoosh(g + 1.03, -5, 3); stamp(g + 1.03, -1)
letters(g, 'On your behalf', 81, 1.6, 0.36)
pop(g + 2.3, -8, -0.5); pop(g + 2.6, -8, 0.5)
slam(g + 3.1, -7, -0.5); slam(g + 3.3, -7, 0.5)
pop(g + 3.8, -9, -0.4); pop(g + 4.0, -9, 0.4)
big_whoosh(g + 5.1, -9, 4); shutter(g + 5.05, -10)
slam(g + 5.2, -5); slam(g + 6.0, -4); whip(g + 7.6, -5, 0.6, 2)

c = T['ceiling']                                    # the ceiling swells
whip(c + 0.1, -6, 0.6, 1)
letters(c, 'The ceiling', 91, 0.5, 0.34)
pop(c + 1.6, -7, 0.4); pop(c + 2.0, -8, -0.3)
sub(c + 2.5, -15, 1.6); big_whoosh(c + 3.6, -8, 4)
stamp(c + 4.2, -1); whip(c + 5.6, -5, 0, 2)

v = T['vendor']                                     # the pull back to everything else
big_whoosh(v + 0.55, -8, 3)
letters(v, 'One vendor', 101, 0.5, 0.3)
stamp(v + 0.9, -2)
for i in range(4): pop(v + 1.3 + i * 0.09, -10, -0.6 + i * 0.4)
slam(v + 1.5, -8, -0.5); slam(v + 1.65, -8, 0.4)
pop(v + 2.0, -8, -0.3); whip(v + 2.6, -5, 0, 1)

k = T['close']                                      # the actor resolves, then the last line
land(k + 0.45, -8); slam(k + 0.6, -4); pop(k + 1.1, -7, 0.3)
glitch(k + 1.9, -7, 1); click(k + 1.92, -4)
put('Deep_Hit_2', k + 1.93, at=0.02, db=-8); shutter(k + 2.1, -11)
pop(k + 2.4, -8, -0.3); slam(k + 3.0, -5); whip(k + 4.35, -5, 0.4, 2)
letters(k, 'A person', 111, 4.8, 0.3)
letters(k, 'With extra', 112, 5.3, 0.32)
letters(k, 'Hands', 113, 5.72, 0.26)
stamp(k + 6.3, 0)

br = T['brand']                                     # brand sting
fast(br + 0.1, -8); glitch(br + 0.2, -10, 1)
put('Dramatic_Impact', br + 0.55, at=0.84, db=0, trim=(1.0, None), fade=0.6); shutter(br + 0.56, -6)

stem = out[: int(DUR * SR)]
k2 = int(0.6 * SR); stem[-k2:] *= np.linspace(1, 0, k2)[:, None]
stem *= 10 ** (-1 / 20) / max(1e-6, np.abs(stem).max())
wavfile.write(sys.argv[1], SR, (stem * 32767).astype(np.int16))
