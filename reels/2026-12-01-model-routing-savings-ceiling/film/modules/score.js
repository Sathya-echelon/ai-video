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
  const SLOT = t => { fx('pop', t, { vel: 62 }); dr('woodblock', t + 0.02, 34); fx('thud', t + 0.05, { vel: 46 }); };
  const IN = (t, v) => fx('whoosh', t - 0.35, { dur: 0.35, vel: v || 56 });
  const LETTERS = (at, txt, seed, t0, span) => { const r = kit.rng(seed); const ts = []; for (const c of txt) { const x = at + t0 + r() * span; if (c !== ' ' && x > 0.02) ts.push(x); } if (ts.length) S.ticks(ts, { vel: 26, jitter: 0.3 }); };

  // hook - the parameter count finishes climbing, the stickers land, ON PURPOSE is stamped
  POP(0.95, 50, -0.4); POP(1.3, 46, 0.4); STAMP(2.5, 114); WHIP(4.55, 0.6);

  // flat - one cheap rate stamped on every job, then the quality gauge drops
  SLAM(T.flat + 0.45, 84, -0.3);
  [0, 1, 2, 3, 4].forEach(i => { const a = T.flat + 0.9 + i * 0.3, p = -0.4 + i * 0.2; LAND(a, 54, p); SLAM(a + 0.18, 72, p); });
  POP(T.flat + 2.7, 48, -0.4); POP(T.flat + 3.3, 44, -0.3); WHIP(T.flat + 5.2, -0.5);
  LETTERS(T.flat, 'Quality', 41, 6.0, 0.34); LETTERS(T.flat, 'collapses', 42, 6.26, 0.36);
  LAND(T.flat + 6.9, 66); fx('revswell', T.flat + 6.9, { dur: 0.6, vel: 34 });
  POP(T.flat + 7.4, 44, -0.3); STAMP(T.flat + 7.95, 110); WHIP(T.flat + 8.6, 0);

  // sorts - a request goes in, an arrow comes out, the answer bubble is crossed off
  LETTERS(T.sorts, 'It only', 51, 0.32, 0.34); LETTERS(T.sorts, 'sorts', 52, 0.58, 0.30);
  SLAM(T.sorts + 1.05, 78); fx('whoosh', T.sorts + 1.25, { dur: 0.35, vel: 44, pan: -0.5 });
  LAND(T.sorts + 1.58, 56, -0.2);
  fx('roll', T.sorts + 2.0, { dur: 0.45, vel: 24, pitch: 7 }); SLOT(T.sorts + 2.45);
  POP(T.sorts + 2.5, 48, 0.4); POP(T.sorts + 2.75, 46, 0.5); POP(T.sorts + 3.0, 44, -0.4);
  fx('tick', T.sorts + 3.5, { vel: 46 }); fx('tick', T.sorts + 3.65, { vel: 46 });
  POP(T.sorts + 3.95, 50, -0.4); WHIP(T.sorts + 4.6, 0.6);

  // lanes - the inbox fans out into three destinations
  SLAM(T.lanes + 0.6, 84, -0.3); SLAM(T.lanes + 1.35, 76);
  [0, 1, 2].forEach(i => { const a = T.lanes + 2.0 + i * 0.78, p = -0.5 + i * 0.5;
    fx('roll', a, { dur: 0.34, vel: 22, pitch: 4 + i * 2, pan: p }); POP(a + 0.3, 46, p); SLAM(a + 0.52, 74, p); });
  WHIP(T.lanes + 6.6, 0);

  // bill - the stack lands, then the formula builds a term at a time
  LETTERS(T.bill, 'A weighted', 61, 0.32, 0.36); LETTERS(T.bill, 'average', 62, 0.6, 0.32);
  LAND(T.bill + 1.15, 62, 0.3); POP(T.bill + 1.95, 44, -0.3); STAMP(T.bill + 2.65, 108);
  WHIP(T.bill + 4.1, -0.5);
  SLAM(T.bill + 5.2, 86); SLAM(T.bill + 5.95, 78, -0.3);
  fx('tick', T.bill + 6.45, { vel: 50 }); SLAM(T.bill + 6.7, 78, 0.3);
  POP(T.bill + 7.3, 44, 0.4); STAMP(T.bill + 7.55, 112); WHIP(T.bill + 8.55, 0.6);

  // ratio - the number counts up and is ringed in pink
  fx('roll', T.ratio + 0.45, { dur: 1.6, vel: 20, pitch: 5 });
  S.ticks([0, 1, 2, 3, 4, 5].map(i => T.ratio + 0.5 + i * 0.3), { vel: 34 });
  LAND(T.ratio + 2.1, 58);
  fx('roll', T.ratio + 2.35, { dur: 0.62, vel: 24, pitch: 8 }); fx('ding', T.ratio + 3.0, { vel: 30 });
  SLAM(T.ratio + 3.3, 76, -0.3); SLAM(T.ratio + 3.85, 76, 0.3);
  POP(T.ratio + 4.4, 44, -0.3); POP(T.ratio + 4.9, 42, 0.4); POP(T.ratio + 5.5, 42, -0.3);
  WHIP(T.ratio + 6.6, 0);

  // mix - the disc lands whole, the small hard wedge carves out
  LETTERS(T.mix, 'Traffic', 71, 0.24, 0.30); LETTERS(T.mix, 'was easy', 72, 0.5, 0.30);
  LAND(T.mix + 0.95, 70); fx('revswell', T.mix + 1.15, { dur: 0.7, vel: 36 });
  POP(T.mix + 1.5, 48, -0.3); fx('tick', T.mix + 2.3, { vel: 40 }); POP(T.mix + 2.25, 48, 0.4);
  POP(T.mix + 2.7, 42, -0.3); WHIP(T.mix + 3.65, 0.6);

  // wrong - difficulty is struck out and three categories take its place, then two misroutes
  LETTERS(T.wrong, 'Sorted by', 81, 0.3, 0.34); LETTERS(T.wrong, 'category', 82, 0.58, 0.32);
  SLAM(T.wrong + 1.0, 78, -0.4); SLAM(T.wrong + 1.25, 78, 0.2);
  fx('roll', T.wrong + 1.95, { dur: 0.36, vel: 26, pitch: -3 });
  [0, 1, 2].forEach(i => SLAM(T.wrong + 2.7 + i * 0.26, 82, -0.5 + i * 0.5));
  POP(T.wrong + 3.25, 46, 0.4); POP(T.wrong + 3.6, 44, -0.3); WHIP(T.wrong + 4.1, -0.5);
  SLAM(T.wrong + 5.3, 74, -0.5); fx('roll', T.wrong + 5.65, { dur: 0.26, vel: 22, pitch: -5 });
  SLAM(T.wrong + 5.95, 88, -0.5); fx('boing', T.wrong + 6.05, { vel: 26 });
  SLAM(T.wrong + 6.45, 74, 0.5); fx('roll', T.wrong + 6.8, { dur: 0.26, vel: 22, pitch: -5 });
  SLAM(T.wrong + 7.1, 88, 0.5); fx('boing', T.wrong + 7.2, { vel: 26 });
  POP(T.wrong + 7.6, 42, -0.3); WHIP(T.wrong + 8.1, 0);

  // audit - the sample gets tagged, then the bar stops dead under the ceiling
  LETTERS(T.audit, 'Measure', 91, 0.3, 0.30); LETTERS(T.audit, 'your mix', 92, 0.54, 0.30);
  POP(T.audit + 1.0, 46, 0.4);
  [0, 1, 2, 3].forEach(i => { const a = T.audit + 1.15 + i * 0.34; LAND(a, 56, -0.3 + i * 0.2); fx('click', a + 0.16, { vel: 72 }); dr('woodblock', a + 0.18, 30); });
  POP(T.audit + 2.75, 44, -0.3); WHIP(T.audit + 3.5, -0.5);
  LETTERS(T.audit, 'Savings', 93, 4.3, 0.30); LETTERS(T.audit, 'ceiling', 94, 4.55, 0.30);
  fx('tick', T.audit + 4.9, { vel: 42 }); fx('roll', T.audit + 4.9, { dur: 0.34, vel: 22, pitch: 6 });
  fx('revswell', T.audit + 5.35, { dur: 0.8, vel: 40 }); LAND(T.audit + 6.15, 82);
  STAMP(T.audit + 6.35, 118); POP(T.audit + 6.85, 42, -0.3);
  IN(T.audit + 7.15, 60);

  // brand sting
  fx('whoosh', T.brand, { dur: 0.5, vel: 60 }); fx('sparkle', T.brand + 0.2, { vel: 60 });
  fx('thud', T.brand + 0.55, { vel: 110 }); dr('kick', T.brand + 0.55, 100); dr('crash', T.brand + 0.56, 40); fx('chime', T.brand + 0.6, { vel: 48 });
  S.master({ gain: -8, fadeOut: 0.6 });
});
