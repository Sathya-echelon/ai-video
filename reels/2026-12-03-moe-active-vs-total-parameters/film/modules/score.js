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

  // hook - the total is already rolling, the active count drops in under it
  fx('roll', 0, { dur: 0.55, vel: 22, pitch: 6 });
  SLAM(0.55, 70, -0.3);
  SLAM(1.25, 86, 0.2); fx('roll', 1.35, { dur: 0.8, vel: 24, pitch: -3 });
  SLAM(2.2, 72, 0.3); STAMP(2.95, 116);
  POP(3.5, 48, 0.4); POP(3.9, 42, -0.3); WHIP(4.6, -0.6);

  // spec - the spec sheet scrolls past the headline number
  const s = T.spec;
  LAND(s + 0.5, 64); POP(s + 1.15, 46, 0.4);
  fx('roll', s + 1.6, { dur: 0.9, vel: 20, pitch: 4 }); fx('roll', s + 3.0, { dur: 1.6, vel: 22, pitch: 2 });
  S.ticks([s + 1.6, s + 2.5, s + 3.0, s + 4.6], { vel: 30 });
  POP(s + 4.75, 44, -0.3); WHIP(s + 5.4, 0);
  LETTERS(s, 'Almost', 41, 6.55, 0.28); LETTERS(s, 'Nothing', 43, 6.9, 0.34);
  POP(s + 7.6, 44, 0.3); WHIP(s + 9.5, 0.6);

  // experts - 256 cells draw in, one token fires eight of them plus the shared one
  const e = T.experts;
  SLAM(e + 0.5, 74, -0.3);
  S.ticks(Array.from({ length: 14 }, (_, i) => e + 0.8 + i * 0.038), { vel: 22, jitter: 0.4 });
  fx('whoosh', e + 1.9, { dur: 0.4, vel: 48, pan: -0.6 });
  [0, 1, 2, 3, 4, 5, 6, 7].forEach(i => POP(e + 2.32 + i * 0.075, 46, -0.5 + i * 0.14));
  POP(e + 2.3, 40, -0.3);
  SLAM(e + 3.25, 84, 0.3); fx('ding', e + 3.3, { vel: 30 });
  POP(e + 3.3, 40, 0.3); WHIP(e + 4.6, 0.6);

  // split - two panels, nine lit against all 256
  const p = T.split;
  SLAM(p + 0.52, 72, 0.3);
  LAND(p + 1.0, 62, -0.5); LAND(p + 1.2, 62, 0.5);
  [0, 1, 2, 3, 4, 5, 6, 7, 8].forEach(i => POP(p + 1.35 + i * 0.045, 34, -0.4));
  SLAM(p + 1.9, 76, -0.4); fx('tick', p + 2.0, { vel: 42 });
  POP(p + 2.45, 42, -0.3);
  fx('roll', p + 2.9, { dur: 2.0, vel: 18, pitch: 7 });
  SLAM(p + 4.2, 76, 0.4); fx('tick', p + 4.3, { vel: 42 });
  POP(p + 5.1, 42, 0.3); WHIP(p + 7.5, -0.6);

  // router - the token hops at random while every cell warms up
  const r = T.router;
  LETTERS(r, 'Anywhere', 47, 0.52, 0.4);
  POP(r + 0.9, 48, 0.5);
  fx('revswell', r + 1.15, { dur: 1.3, vel: 32 });
  Array.from({ length: 11 }, (_, i) => fx('tick', r + 2.05 + i * 0.42, { vel: 40, pan: (i % 3 - 1) * 0.5 }));
  POP(r + 5.1, 44, -0.3); STAMP(r + 6.0, 118); WHIP(r + 7.45, 0);

  // math - the adding machine prints half a terabyte
  const m = T.math;
  POP(m + 0.6, 42, -0.3); POP(m + 1.0, 48, 0.4); POP(m + 1.25, 42, -0.3);
  fx('roll', m + 1.85, { dur: 0.35, vel: 26, pitch: 3 });
  fx('roll', m + 2.3, { dur: 0.8, vel: 26, pitch: -2 }); LAND(m + 3.1, 70);
  POP(m + 3.5, 42, -0.3); WHIP(m + 4.9, 0);
  LETTERS(m, 'Half a', 51, 6.3, 0.3); LETTERS(m, 'Terabyte', 53, 6.62, 0.36);
  POP(m + 7.35, 42, -0.3); POP(m + 7.7, 42, 0.3); WHIP(m + 8.5, 0.6);

  // gpus - eight cards, a bar that nearly fills, then the KV cache
  const g = T.gpus;
  [0, 1, 2, 3, 4, 5, 6, 7].forEach(i => POP(g + 0.5 + i * 0.07, 40, (i % 4 - 1.5) * 0.4));
  SLAM(g + 1.2, 74, -0.3); SLAM(g + 1.7, 82, 0);
  fx('revswell', g + 2.1, { dur: 1.6, vel: 36 });
  SLAM(g + 3.75, 86, -0.4); POP(g + 4.45, 42, -0.3);
  fx('whoosh', g + 4.3, { dur: 0.9, vel: 44, pan: 0.6 }); fx('thud', g + 5.3, { vel: 66, pan: 0.4 });
  POP(g + 5.55, 42, 0.3); WHIP(g + 6.5, 0);

  // bill - two line items land on the invoice
  const b = T.bill;
  SLAM(b + 0.45, 74, -0.3);
  SLAM(b + 1.05, 88, -0.4); SLAM(b + 1.75, 88, 0.4);
  POP(b + 2.2, 48, 0.4); POP(b + 2.7, 42, -0.3); WHIP(b + 3.55, -0.6);

  // card - both numbers ringed, then the hosted price
  const c = T.card;
  LAND(c + 0.45, 64);
  POP(c + 1.1, 46, 0.3); POP(c + 1.15, 44, 0.5); POP(c + 1.6, 46, 0.3);
  POP(c + 2.5, 50, 0.4); fx('sparkle', c + 2.6, { vel: 30 });
  SLAM(c + 2.85, 84, -0.3); POP(c + 3.3, 42, 0.3); WHIP(c + 4.0, 0.6);

  // close - back to the two numbers, the last line reveals
  const k = T.close;
  POP(k + 0.08, 40, -0.3); POP(k + 0.2, 40, 0.3);
  LETTERS(k, 'Free weights', 61, 0.5, 0.3);
  LETTERS(k, 'Billed by the', 63, 1.05, 0.32);
  LETTERS(k, 'Gigabyte', 67, 1.45, 0.3);
  POP(k + 2.3, 44, -0.3); IN(k + 3.5, 62);

  // brand sting
  fx('whoosh', T.brand, { dur: 0.5, vel: 60 }); fx('sparkle', T.brand + 0.2, { vel: 60 });
  fx('thud', T.brand + 0.55, { vel: 110 }); dr('kick', T.brand + 0.55, 100); dr('crash', T.brand + 0.56, 40); fx('chime', T.brand + 0.6, { vel: 48 });
  S.master({ gain: -8, fadeOut: 0.6 });
});
