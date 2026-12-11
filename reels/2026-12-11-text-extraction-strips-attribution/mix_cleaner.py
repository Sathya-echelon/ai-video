"""SFX stem builder template (copy, then set DUR, T and the scene events) - builds the stem from Sathya's library, timed to the film's scene clock."""
import numpy as np, math, sys
from scipy.io import wavfile
from scipy.signal import resample_poly

SR = 48000
DUR = 63.4
import os
W = os.environ.get('SFX_WAV', 'library/sfx/')  # folder of the library WAVs (repo: library/sfx/)
T = dict(hook=0, court=4.0, cleaner=14.0, score=19.0, nobody=31.0, law=35.0, yours=46.0, check=53.0, brand=61.0)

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
# 1 hook: byline + footer dissolve, body slides into the drawer, the stamp
for x in [0.05, 0.3, 0.55, 0.8, 1.05]: key(x, -15, pan=0.2)
put('Glitch_1', 0.0, at=0.0, db=-20)
slam(0.25, -7, 0.5)
big_whoosh(2.1, -12, 3); land(2.6, -8, 0.5)
stamp(2.75, -1); whip(3.6, -5, 0.6, 1)
# 2 court: lower third, courthouse, gavel, names, revived; tilt to the allegation
g = T['court']
SLOT(g + 0.45); land(g + 0.7, -8)
pop(g + 1.2, -7, 0.4); clank(g + 1.45, -6, 0.4)
slam(g + 1.9, -3, -0.3); slam(g + 2.4, -3, 0.3); stamp(g + 3.2, 0)
big_whoosh(g + 4.85, -11, 3)
letters(g, 'Bylines', 21, 5.35, 0.35); letters(g, 'stripped', 22, 5.75, 0.4)
stamp(g + 7.3, -1); pop(g + 8.2, -7, -0.3); whip(g + 9.6, -5, 0, 2)
# 3 cleaner: button, click, the page into the shredder
c = T['cleaner']
pop(c + 0.2, -8, 0.4); slam(c + 0.35, -5, -0.3); land(c + 0.45, -9, 0.4)
fast(c + 0.75, -11, -0.5); click(c + 1.05, 0)
put('Glitch_Beat', c + 1.3, at=0.0, db=-16, trim=(0, 1.1), fade=0.3)
pop(c + 1.6, -8, -0.3)
letters(c, 'What’s', 31, 2.55, 0.3); letters(c, 'content?', 32, 2.9, 0.4)
put('Deep_Hit_3', c + 3.3, at=0.01, db=-6, fade=0.5); whip(c + 4.6, -5, -0.6, 1)
# 4 score: rows pop, bars grow, keep line, three strikes, rows slide away; tilt to the rule
s = T['score']
slam(s + 0.7, -5)
for i in range(6): pop(s + 1.2 + i * 0.18, -8, -0.4)
for i in range(6): fast(s + 2.8 + i * 0.32, -13, 0.4, rate=1.0 + i * 0.05)
fast(s + 4.8, -10); click(s + 5.0, -6)
for i in (1, 2, 3): put('Deep_Hit_2', s + 5.6 + i * 0.3, at=0.02, db=-8, pan=-0.3, fade=0.4); shutter(s + 5.6 + i * 0.3, -11)
for i in (1, 2, 3): fast(s + 7.1 + i * 0.12, -11, -0.6)
big_whoosh(s + 7.85, -11, 3)
letters(s, 'Stay', 41, 8.5, 0.25); pop(s + 8.3, -7, 0.4); letters(s, 'Get cut', 42, 9.3, 0.35)
stamp(s + 10.2, 0); whip(s + 11.6, -5, 0, 2)
# 5 nobody: the shredder runs by itself
n = T['nobody']
letters(n, 'No one', 51, 0.55, 0.3); letters(n, 'chose this', 52, 0.95, 0.4)
land(n + 0.4, -8, -0.4); land(n + 0.55, -8, 0.4)
put('Glitch_Beat', n + 1.2, at=0.0, db=-18, trim=(0, 2.2), fade=0.6)
pop(n + 1.5, -8, 0.4); pop(n + 2.2, -8, 0.4); pop(n + 2.4, -6, -0.3)
sub(n + 1.35, -14, 1.6); whip(n + 3.6, -5, 0.6, 1)
# 6 law: copier, the copy, gavel, harm enough; tilt to the range
l = T['law']
land(l + 0.35, -8, -0.4); pop(l + 0.7, -7, 0.3)
for i in range(4): shutter(l + 1.15 + i * 0.12, -12, 0.3)
fast(l + 1.45, -10, 0.3)
pop(l + 1.9, -7, 0.4); slam(l + 2.2, -4, 0.3); clank(l + 2.2, -4)
letters(l, 'Harm', 61, 2.6, 0.25); letters(l, 'enough', 62, 2.95, 0.35)
big_whoosh(l + 5.15, -11, 3)
slam(l + 5.8, -3, -0.2)
count(l + 6.4, 0.7, -12)
land(l + 6.6, -9, 0.4); shutter(l + 7.1, -6); pop(l + 7.3, -7, -0.3)
stamp(l + 8.4, 0); whip(l + 10.6, -5, 0, 1)
# 7 yours: files hop through the cleaner into the database
y = T['yours']
letters(y, 'Same', 71, 0.45, 0.25); letters(y, 'cleaners', 72, 0.8, 0.4)
land(y + 0.5, -9, -0.5); land(y + 0.65, -8); land(y + 0.8, -9, 0.5); slam(y + 1.1, -5, 0.5)
for i in range(4): fast(y + 1.75 + i * 0.5, -12, -0.4 + i * 0.25); pop(y + 2.15 + i * 0.5, -9, 0.5)
put('Glitch_Beat', y + 1.3, at=0.0, db=-19, trim=(0, 2.1), fade=0.5)
big_whoosh(y + 4.25, -11, 3)
letters(y, 'Can’t', 73, 5.0, 0.25); letters(y, 'credit it', 74, 5.35, 0.4)
land(y + 4.7, -9, 0.4); slam(y + 5.9, -4, 0.4); whip(y + 6.6, -5, -0.6, 2)
# 8 check: the chunk, typed values, empty fields ringed; the loop line
k = T['check']
slam(k + 0.5, -4, -0.2); land(k + 0.8, -8)
for s0, a in [('"Long paragraphs stay..."', 1.2), ('null', 1.65), ('null', 2.1), ('null', 2.55)]:
    for i in range(0, len(s0), 2): key(k + a + i / 30, -11, pan=(0.3 if i % 4 else -0.3))
pop(k + 2.6, -6, 0.5)
for j in range(3): put('Deep_Hit_2', k + 2.9 + j * 0.25, at=0.02, db=-10, fade=0.4); click(k + 2.9 + j * 0.25, -8)
pop(k + 3.7, -7, -0.3); big_whoosh(k + 4.65, -11, 3)
letters(k, 'Threw away', 81, 5.1, 0.4); letters(k, 'the author', 82, 5.6, 0.45)
land(k + 5.0, -9, -0.4); stamp(k + 6.5, 0); fast(k + 7.85, -9)
# 9 brand sting
b = T['brand']
fast(b + 0.1, -8); glitch(b + 0.2, -10, 1)
put('Dramatic_Impact', b + 0.55, at=0.84, db=0, trim=(1.0, None), fade=0.6); shutter(b + 0.56, -6)
stem = out[: int(DUR * SR)]
k = int(0.6 * SR); stem[-k:] *= np.linspace(1, 0, k)[:, None]
stem *= 10 ** (-1 / 20) / max(1e-6, np.abs(stem).max())
wavfile.write(sys.argv[1], SR, (stem * 32767).astype(np.int16))
