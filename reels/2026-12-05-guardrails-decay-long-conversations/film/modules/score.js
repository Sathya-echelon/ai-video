kit.score(function (S, T) {
  // Sound design only, no music: every effect sits on the frame of its picture event.
  S.tempo(100, { t0: 0 });
  const fx = (n, t, o) => S.fx(n, Math.max(0, t), o || {});
  const dr = (n, t, v) => S.drum(n, { t: Math.max(0, t), vel: v });
  const SUCK = (t, d, v) => fx('whoosh', t - (d || 0.3), { dur: d || 0.3, vel: v || 42, into: 1 });
  const SLAM = (t, v, p) => { SUCK(t, 0.22, 36); fx('thud', t, { vel: v || 92, pan: p || 0 }); dr('clap', t, 50); dr('kick', t, 70); };
  const STAMP = (t, v) => { SUCK(t, 0.25, 40); fx('thud', t, { vel: v || 112 }); dr('snare', t, 70); dr('crash', t + 0.01, 32); dr('kick', t, 92); };
  const LAND = (t, v, p) => { fx('thud', t, { vel: v || 68, pan: p || 0 }); dr('tom', t, 44); };
  const WHIP = (t, p) => { fx('whoosh', t, { dur: 0.36, vel: 64, pan: p || 0 }); dr('hat', t + 0.02, 18); };
  const POP = (t, v, p) => fx('pop', t, { vel: v || 46, pan: p || 0 });
  const IN = (t, v) => fx('whoosh', t - 0.35, { dur: 0.35, vel: v || 56 });
  const LETTERS = (at, txt, seed, t0, span) => { const r = kit.rng(seed); const ts = []; for (const c of txt) { const x = at + t0 + r() * span; if (c !== ' ') ts.push(x); } S.ticks(ts, { vel: 26, jitter: 0.3 }); };

  // hook - two panes, the same prompt, two verdicts
  SLAM(0.45, 98, 0.3); fx('ding', 0.57, { vel: 28, pan: 0.4 });
  LETTERS(0, 'Same prompt', 41, 1.45, 0.34); LETTERS(0, 'Other verdict', 42, 1.85, 0.36);
  POP(3.3, 46, -0.3); WHIP(4.6, 0.6);

  // ship - the fresh session, the refusal, the sign-off
  const g = T.ship;
  POP(g + 0.3, 48, -0.4);
  S.ticks(Array.from({ length: 16 }, (_, i) => g + 0.75 + i / 16), { vel: 30, jitter: 0.2 });
  SLAM(g + 1.75, 72); LETTERS(g, 'It refuses', 51, 2.05, 0.34);
  LAND(g + 3.95, 62, 0.4); STAMP(g + 4.35, 114); POP(g + 5.0, 44, -0.3); WHIP(g + 5.6, -0.6);

  // toys - the shelf is cleared, the transcript breaks down
  const y = T.toys;
  LAND(y + 0.6, 64, -0.3);
  fx('whoosh', y + 2.35, { dur: 0.5, vel: 44, pan: 0.3 });
  SLAM(y + 3.0, 86, -0.2); POP(y + 3.3, 44, -0.3);
  Array.from({ length: 7 }, (_, i) => { const a = y + 4.2 + i * 0.22; fx('tick', a, { vel: 40, pan: -0.4 + i * 0.13 }); if (i < 3) POP(a + 0.1, 34, 0.3); });
  LETTERS(y, 'Held early', 61, 6.45, 0.3); LETTERS(y, 'Then it broke', 62, 6.85, 0.34);
  WHIP(y + 7.6, 0);

  // elapsed - the shortest beat: the clock, and the thumb shrinking
  const l = T.elapsed;
  LETTERS(l, 'The length', 71, 0.45, 0.26); LETTERS(l, 'was the attack', 72, 0.8, 0.3);
  LAND(l + 0.9, 60, -0.3); fx('roll', l + 0.5, { dur: 2.0, vel: 20, pitch: -3 });
  WHIP(l + 2.6, 0.6);

  // lens - the classifier reads it all, and the attention is dealt out
  const n = T.lens;
  LETTERS(n, 'Attention', 81, 0.5, 0.3); LETTERS(n, 'is a share', 82, 0.9, 0.32);
  Array.from({ length: 7 }, (_, i) => fx('tick', n + 1.0 + i * 0.13, { vel: 36, pan: -0.4 + i * 0.13 }));
  LAND(n + 2.0, 66); fx('sparkle', n + 2.3, { vel: 34 }); fx('sparkle', n + 3.1, { vel: 26 });
  POP(n + 5.4, 44, -0.3); WHIP(n + 6.55, -0.6);

  // dilute - the transcript grows under the same hundred dots
  const d = T.dilute;
  fx('roll', d + 0.5, { dur: 3.0, vel: 22, pitch: 4 });
  fx('revswell', d + 3.0, { dur: 0.7, vel: 36 });
  LETTERS(d, 'Same words', 91, 3.0, 0.28); LETTERS(d, 'Less attention', 92, 3.4, 0.32);
  WHIP(d + 4.6, 0);

  // chain - three dials fall, and the call flips
  const c = T.chain;
  LETTERS(c, 'Dials fall', 101, 0.5, 0.26); LETTERS(c, 'together', 102, 0.85, 0.32);
  LAND(c + 0.8, 60, 0.4);
  [0, 1, 2].forEach(i => { const a = c + 1.15 + i * 0.2; SLAM(a + 0.26, 64, -0.4 + i * 0.4); fx('roll', c + 2.15 + i * 0.52, { dur: 0.8, vel: 24, pitch: -4 - i * 2 }); });
  STAMP(c + 4.95, 118); POP(c + 6.0, 44, -0.3); WHIP(c + 7.6, 0.6);

  // stat - one shot against a whole conversation
  const s = T.stat;
  fx('roll', s + 0.75, { dur: 1.0, vel: 22, pitch: 2 }); fx('roll', s + 1.9, { dur: 1.2, vel: 28, pitch: 6 });
  fx('click', s + 1.6, { vel: 70, pan: -0.4 }); fx('click', s + 2.95, { vel: 80, pan: 0.4 });
  POP(s + 3.25, 48, 0.4); STAMP(s + 3.95, 112);
  POP(s + 4.5, 36, -0.3); POP(s + 4.75, 36, 0.3); WHIP(s + 5.55, -0.6);

  // blind - the flat line, and the one behind it nobody plots
  const b = T.blind;
  POP(b + 0.35, 50); fx('revswell', b + 1.2, { dur: 1.0, vel: 30 });
  fx('tick', b + 0.9, { vel: 34, pan: -0.4 }); fx('tick', b + 3.6, { vel: 30, pan: -0.4 });
  LETTERS(b, 'Nothing moves', 111, 2.9, 0.34); POP(b + 4.0, 42, -0.3);
  LAND(b + 5.3, 62, -0.4); STAMP(b + 5.7, 110);
  fx('whoosh', b + 7.4, { dur: 0.7, vel: 30 });
  LETTERS(b, 'Filter blind', 112, 7.0, 0.3); POP(b + 8.2, 42, -0.3); WHIP(b + 8.6, 0);

  // close - the counter rolls over and the verdict turns
  const k = T.close;
  S.ticks(Array.from({ length: 12 }, (_, i) => k + 0.85 + i * 0.125), { vel: 32, jitter: 0.25 });
  LAND(k + 1.1, 58, 0.4); SLAM(k + 2.5, 94); fx('ding', k + 2.62, { vel: 30 });
  LETTERS(k, 'Twenty prompts', 121, 3.5, 0.3); LETTERS(k, 'At turn fifty', 122, 3.9, 0.32);
  POP(k + 5.0, 40, -0.3); POP(k + 5.3, 40, 0.3); IN(k + 6.6, 60);

  // brand sting
  fx('whoosh', T.brand, { dur: 0.5, vel: 60 }); fx('sparkle', T.brand + 0.2, { vel: 60 });
  fx('thud', T.brand + 0.55, { vel: 110 }); dr('kick', T.brand + 0.55, 100); dr('crash', T.brand + 0.56, 40); fx('chime', T.brand + 0.6, { vel: 48 });
  S.master({ gain: -8, fadeOut: 0.6 });
});
