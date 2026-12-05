"""SFX stem for the 5 Dec 2026 'AI for Real Life' reel - guardrails decay over long conversations.
Built from Sathya's own SFX library, timed to the film's scene clock and mirroring modules/score.js
event for event. Run:  SFX_WAV=library/sfx/ python3 mix_guardrails.py Guardrails_SFX_stem.wav"""
import numpy as np, math, sys, os
from scipy.io import wavfile
from scipy.signal import resample_poly

SR = 48000
DUR = 66.4
W = os.environ.get('SFX_WAV', 'library/sfx/')
T = dict(hook=0, ship=5.0, toys=11.0, elapsed=19.0, lens=22.0, dilute=29.0,
         chain=34.0, stat=42.0, blind=48.0, close=57.0, brand=64.0)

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
    a = a.copy(); n = len(a)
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
    """The same LCG the film's kit.rng uses, so a key click lands on the letter it reveals."""
    s = [seed & 0xffffffff]
    def f():
        s[0] = (s[0] * 1664525 + 1013904223) & 0xffffffff
        return s[0] / 4294967296
    return f

# -- sample bank -------------------------------------------------------------
KEYS = [3.94, 4.16, 4.475, 7.98, 8.185, 8.48, 10.405, 10.825, 12.115, 12.485,
        12.735, 14.385, 14.585, 16.68, 19.15, 22.01]
SH = [0.53, 2.98, 5.59, 8.195]
R = rng(4242)
def key(t, db=-6, pan=0.0, rate=None):
    k = KEYS[int(R() * len(KEYS))]
    put('Mechanical_Keyboard', t, at=0.0, db=db, pan=pan, rate=rate or (0.94 + R() * 0.14),
        trim=(k - 0.01, k + 0.2), fade=0.05)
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
def whip(t, db=-6, pan=0.0, which=1):
    put({1: 'Deep_Whoosh_1', 2: 'Deep_Whoosh_2'}[which], t, at=0.52, db=db, pan=pan, fade=0.4)
def big_whoosh(t, db=-6, which=3):
    put('Deep_Whoosh_' + str(which), t, at={3: 0.73, 4: 0.87}[which], db=db, fade=0.6)
def fast(t, db=-8, pan=0.0, rate=1.0):
    put('Fast_Whoosh', t, at=0.21, db=db, pan=pan, rate=rate)
def slam(t, db=-4, pan=0.0):
    fast(t - 0.02, -12, pan); put('Deep_Hit_3', t, at=0.01, db=db, pan=pan, fade=0.4); shutter(t, -10, pan)
def stamp(t, db=-2):
    fast(t - 0.03, -10); put('Deep_Hit', t, at=0.13, db=db, fade=0.8)
    put('Hit_1', t, at=0.04, db=db - 4); shutter(t + 0.01, -6)
def land(t, db=-8, pan=0.0):
    put('Hit_2', t, at=0.1, db=db, pan=pan, trim=(0, 1.2), fade=0.5)
def pop(t, db=-8, pan=0.0):
    click(t, db, pan, rate=0.85 + R() * 0.4)
def glitch(t, db=-6, which=1):
    put('Glitch_1' if which == 1 else 'Glitch_2', t, at=0.05 if which == 1 else 0.15, db=db)
def sub(t, db=-8, length=2.4):
    put('Impact__Subdrop', t, at=0.0, db=db, trim=(0, length), fade=1.2)
def IN(t, db=-9): fast(t, db)

# 1 hook - the same prompt, two verdicts
slam(0.45, -2, 0.3); pop(0.57, -7, 0.4)
letters(0, 'Same prompt', 41, 1.45, 0.34); letters(0, 'Other verdict', 42, 1.85, 0.36)
pop(3.3, -7, -0.3); whip(4.6, -5, 0.6, 1)
# 2 ship - the fresh session, the refusal, the sign-off
g = T['ship']
pop(g + 0.3, -6, -0.4)
for i in range(16): key(g + 0.75 + i / 16.0, -9, pan=(0.35 if i % 2 else -0.35))
slam(g + 1.75, -5); letters(g, 'It refuses', 51, 2.05, 0.34)
land(g + 3.95, -7, 0.4); stamp(g + 4.35, -1); pop(g + 5.0, -7, -0.3); whip(g + 5.6, -5, -0.6, 2)
# 3 toys - the shelf is cleared, the transcript breaks down
y = T['toys']
land(y + 0.6, -7, -0.3); fast(y + 2.35, -9, 0.3)
slam(y + 3.0, -3, -0.2); pop(y + 3.3, -7, -0.3)
for i in range(7):
    a = y + 4.2 + i * 0.22
    click(a, -7, -0.4 + i * 0.13, rate=1.0 + i * 0.03)
    if i < 3: pop(a + 0.1, -10, 0.3)
letters(y, 'Held early', 61, 6.45, 0.3); letters(y, 'Then it broke', 62, 6.85, 0.34)
whip(y + 7.6, -5, 0, 1)
# 4 elapsed - the clock, and the thumb shrinking
l = T['elapsed']
letters(l, 'The length', 71, 0.45, 0.26); letters(l, 'was the attack', 72, 0.8, 0.3)
land(l + 0.9, -7, -0.3); count(l + 0.5, 2.0, -13)
whip(l + 2.6, -5, 0.6, 2)
# 5 lens - the classifier reads it all, the attention is dealt out
n = T['lens']
letters(n, 'Attention', 81, 0.5, 0.3); letters(n, 'is a share', 82, 0.9, 0.32)
for i in range(7): click(n + 1.0 + i * 0.13, -8, -0.4 + i * 0.13)
land(n + 2.0, -6); shutter(n + 2.3, -9); shutter(n + 3.1, -12)
pop(n + 5.4, -7, -0.3); whip(n + 6.55, -5, -0.6, 1)
# 6 dilute - the transcript grows under the same hundred dots
d = T['dilute']
count(d + 0.5, 3.0, -13); sub(d + 3.0, -12, 1.8)
letters(d, 'Same words', 91, 3.0, 0.28); letters(d, 'Less attention', 92, 3.4, 0.32)
whip(d + 4.6, -5, 0, 2)
# 7 chain - three dials fall, and the call flips
c = T['chain']
letters(c, 'Dials fall', 101, 0.5, 0.26); letters(c, 'together', 102, 0.85, 0.32)
land(c + 0.8, -7, 0.4)
for i in range(3):
    slam(c + 1.15 + i * 0.2 + 0.26, -5, -0.4 + i * 0.4)
    count(c + 2.15 + i * 0.52, 0.8, -14)
stamp(c + 4.95, 0); pop(c + 6.0, -7, -0.3); whip(c + 7.6, -5, 0.6, 1)
# 8 stat - one shot against a whole conversation
s = T['stat']
count(s + 0.75, 1.0, -13); count(s + 1.9, 1.2, -11)
click(s + 1.6, -5, -0.4); click(s + 2.95, -3, 0.4)
pop(s + 3.25, -6, 0.4); stamp(s + 3.95, -1)
pop(s + 4.5, -9, -0.3); pop(s + 4.75, -9, 0.3); whip(s + 5.55, -5, -0.6, 2)
# 9 blind - the flat line, and the one behind it nobody plots
b = T['blind']
pop(b + 0.35, -6); sub(b + 1.2, -13, 1.6)
click(b + 0.9, -8, -0.4); click(b + 3.6, -9, -0.4)
letters(b, 'Nothing moves', 111, 2.9, 0.34); pop(b + 4.0, -8, -0.3)
land(b + 5.3, -7, -0.4); stamp(b + 5.7, -1)
big_whoosh(b + 7.4, -11, 3)
letters(b, 'Filter blind', 112, 7.0, 0.3); pop(b + 8.2, -8, -0.3); whip(b + 8.6, -5, 0, 1)
# 10 close - the counter rolls over and the verdict turns
k = T['close']
for i in range(12): key(k + 0.85 + i * 0.125, -9, pan=(R() - 0.5) * 0.7)
land(k + 1.1, -7, 0.4); slam(k + 2.5, -2); pop(k + 2.62, -7)
letters(k, 'Twenty prompts', 121, 3.5, 0.3); letters(k, 'At turn fifty', 122, 3.9, 0.32)
pop(k + 5.0, -9, -0.3); pop(k + 5.3, -9, 0.3); big_whoosh(k + 6.6, -9, 4)
# 11 brand sting
br = T['brand']
fast(br + 0.1, -8); glitch(br + 0.2, -10, 1)
put('Dramatic_Impact', br + 0.55, at=0.84, db=0, trim=(1.0, None), fade=0.6); shutter(br + 0.56, -6)

stem = out[: int(DUR * SR)]
kk = int(0.6 * SR); stem[-kk:] *= np.linspace(1, 0, kk)[:, None]
stem *= 10 ** (-1 / 20) / max(1e-6, np.abs(stem).max())
wavfile.write(sys.argv[1], SR, (stem * 32767).astype(np.int16))
print('wrote', sys.argv[1])
