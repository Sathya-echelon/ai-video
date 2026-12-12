"""SFX stem builder template (copy, then set DUR, T and the scene events) - builds the stem from Sathya's library, timed to the film's scene clock."""
import numpy as np, math, sys
from scipy.io import wavfile
from scipy.signal import resample_poly

SR = 48000
DUR = 63.9
import os
W = os.environ.get('SFX_WAV', 'library/sfx/')  # folder of the library WAVs (repo: library/sfx/)
T = dict(hook=0, release=5.0, rates=10.0, guess=15.0, lookahead=22.0, whole=27.0, context=32.0, rewrite=42.0, rule=51.0, loop=57.5, brand=61.5)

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
# 1 hook: live words stream in (two land wrong), same day, the stamp
for x in [0.04, 0.28, 0.52]: key(x, -12, pan=-0.3)
put('Glitch_1', 0.04, at=0.05, db=-14, pan=-0.4)
slam(0.35, -5, 0.3)
stamp(1.5, -1); whip(4.6, -5, 0.6, 1)
# 2 release: lower third, two cards, stickers, kickers
e = T['release']
SLOT(e + 0.35); SLOT(e + 0.85); SLOT(e + 1.15)
land(e + 1.6, -8, -0.4); land(e + 1.8, -8, 0.4)
pop(e + 2.4, -10, -0.2); pop(e + 2.9, -10, 0.2)
whip(e + 4.6, -5, 0, 2)
# 3 rates: tapes, counters, underline, footnotes
r = T['rates']
slam(r + 0.5, -5, -0.3); count(r + 0.6, 0.9, -12); land(r + 0.7, -9, 0.4)
slam(r + 1.3, -5, 0.3); count(r + 1.4, 0.9, -12); land(r + 1.5, -9, 0.4)
fast(r + 1.8, -12)
pop(r + 2.9, -7, -0.2); pop(r + 3.4, -7, 0.2)
whip(r + 4.6, -5, -0.6, 1)
# 4 guess: headline, cursor scrub, words pop, the guess wobbles, the tape
g = T['guess']
letters(g, 'Guessing', 31, 0.4, 0.45)
put('Glitch_Beat', g + 0.6, at=0.0, db=-24, trim=(0, 4.8), fade=0.8)
for i, a in enumerate([1.3, 2.2, 2.9, 3.8]): pop(g + a, -7, -0.4 + i * 0.25)
pop(g + 4.3, -6, 0.4); put('Glitch_2', g + 4.35, at=0.15, db=-14)
slam(g + 5.5, -5, -0.2); whip(g + 6.6, -5, 0.6, 2)
# 5 lookahead: tape, headline, the window opens, stopwatch ticks, the node
l = T['lookahead']
slam(l + 0.3, -5, -0.3); letters(l, 'a fraction', 41, 0.5, 0.35); letters(l, 'of a second', 42, 0.9, 0.4)
fast(l + 1.75, -10); click(l + 1.9, -6)
land(l + 2.4, -8, 0.4)
for i in range(9): key(l + 2.5 + i * 0.25, -16, pan=0.4)
slam(l + 3.0, -4, -0.2); whip(l + 4.6, -5, -0.6, 1)
# 6 whole: tape, headline, the whole waveform lights, arrows both ways, labels, loupe
h = T['whole']
slam(h + 0.3, -5, 0.3); letters(h, 'Both ways', 51, 0.6, 0.35)
big_whoosh(h + 1.9, -10, 4)
fast(h + 2.2, -10, -0.6); fast(h + 2.2, -10, 0.6)
pop(h + 2.5, -7, -0.5); pop(h + 2.65, -7, 0.5); land(h + 3.0, -8)
whip(h + 4.6, -5, 0, 2)
# 7 context: their/there lock, tilt, Perera/Pereira lock, decide it
c = T['context']
letters(c, 'earlier ones', 61, 0.5, 0.5)
pop(c + 1.7, -7, -0.4); pop(c + 1.85, -7, 0.2); fast(c + 2.75, -10, 0.6)
fast(c + 3.35, -12, -0.4); click(c + 3.5, -2); land(c + 3.6, -8, 0.4)
big_whoosh(c + 5.05, -11, 3)
pop(c + 6.0, -7, -0.4); pop(c + 6.15, -7, 0.2)
for i in range(0, 22, 2): key(c + 6.8 + i / 24, -12, pan=(0.3 if i % 4 else -0.3))
click(c + 8.2, -2); land(c + 8.2, -8, 0.4)
letters(c, 'decide it', 62, 8.5, 0.4); whip(c + 9.6, -5, 0.6, 1)
# 8 rewrite: tape, caption streams, the save + shutter, two rewrites, the stamp
w = T['rewrite']
slam(w + 0.3, -5, -0.3)
for i in range(8): key(w + 0.6 + i * 0.2, -13, pan=-0.2 + i * 0.05)
land(w + 1.9, -8, -0.5); pop(w + 2.15, -6, -0.4)
click(w + 2.38, -3); put('Camera_Focus__Shutter', w + 2.4, at=0.0, db=-4, fade=0.2); fast(w + 2.7, -9); land(w + 2.95, -9)
put('Glitch_1', w + 3.1, at=0.05, db=-12, pan=0.3); key(w + 3.1, -9, 0.3)
put('Glitch_1', w + 3.7, at=0.05, db=-12, pan=-0.3); key(w + 3.7, -9, -0.3)
stamp(w + 4.6, -1); pop(w + 6.0, -9)
whip(w + 8.6, -5, 0, 2)
# 9 rule: kicker, lane one, lane two
u = T['rule']
slam(u + 0.5, -5, -0.3); land(u + 0.7, -9, -0.5); fast(u + 1.05, -11)
letters(u, 'Live', 71, 1.2, 0.25); land(u + 1.4, -9, 0.4); pop(u + 1.6, -9)
slam(u + 2.4, -5, 0.3); land(u + 2.6, -9, -0.5); fast(u + 2.95, -11)
slam(u + 3.2, -3, 0.2); pop(u + 3.7, -9)
whip(u + 6.1, -5, -0.6, 1)
# 10 loop: the future, the blue marks, the stamp
p = T['loop']
letters(p, 'the future', 81, 0.4, 0.4); click(p + 0.9, -6)
stamp(p + 1.5, 0); pop(p + 2.3, -9); fast(p + 3.85, -8)
# 11 brand sting
b = T['brand']
fast(b + 0.1, -8); glitch(b + 0.2, -10, 1)
put('Dramatic_Impact', b + 0.55, at=0.84, db=0, trim=(1.0, None), fade=0.6); shutter(b + 0.56, -6)
stem = out[: int(DUR * SR)]
k = int(0.6 * SR); stem[-k:] *= np.linspace(1, 0, k)[:, None]
stem *= 10 ** (-1 / 20) / max(1e-6, np.abs(stem).max())
wavfile.write(sys.argv[1], SR, (stem * 32767).astype(np.int16))
