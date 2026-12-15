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
  const LETTERS = (at, txt, seed, t0, span) => { const r = kit.rng(seed); const ts = []; for (const c of txt) { const x = at + t0 + r() * span; if (c !== ' ') ts.push(x); } S.ticks(ts, { vel: 26, jitter: 0.3 }); };
  const STEPS = (a, b, off) => { const ts = []; for (let x = Math.ceil((a + off) / 0.24) * 0.24 - off; x < b; x += 0.24) ts.push(x); S.ticks(ts.filter(x => x >= 0), { vel: 14, jitter: 0.1 }); };

  // hook - the @ paces, the clock hits 104:00, PLAYING NETHACK
  STEPS(0, 4.6, 1.0);
  fx('ding', 0.8, { vel: 44 }); dr('kick', 0.8, 70); POP(0.4, 46, 0.4);
  STAMP(2.1, 114); WHIP(4.6, 0.6);

  // study - the paper, the loupe, the lower third
  const s = T.study;
  LAND(s + 0.1, 50); LETTERS(s, 'Agents play', 31, 0.45, 0.35); LETTERS(s, 'games', 32, 0.75, 0.25);
  LAND(s + 1.3, 58, 0.4); fx('pop', s + 1.9, { vel: 62 }); dr('woodblock', s + 1.92, 34); WHIP(s + 3.6, 0);

  // seven - seven tiles slam, wires run into the account, two hours each
  const v7 = T.seven;
  [0, 1, 2, 3, 4, 5, 6].forEach(i => { fx('thud', v7 + 0.35 + i * 0.12, { vel: 54, pan: -0.6 + i * 0.2 }); dr('clap', v7 + 0.35 + i * 0.12, 22); });
  LAND(v7 + 1.3, 64); fx('whoosh', v7 + 1.55, { dur: 0.6, vel: 30 });
  SLAM(v7 + 2.3, 72); POP(v7 + 2.75, 42); POP(v7 + 3.2, 44, 0.4);
  S.ticks([0, 1, 2, 3].map(i => v7 + 3.2 + i * 0.24), { vel: 30 });
  SLAM(v7 + 3.45, 84); WHIP(v7 + 4.6, 0.6);

  // offer - BLOCK on the wall, the wall slides away, the offer is typed, DON'T BLOCK. OFFER.
  const o = T.offer;
  LAND(o + 0.05, 70); STAMP(o + 1.1, 112);
  fx('whoosh', o + 3.0, { dur: 0.6, vel: 50, pan: 0.6 }); fx('thud', o + 3.55, { vel: 40 });
  POP(o + 3.55, 50, 0.5); fx('sparkle', o + 3.6, { vel: 28 });
  S.ticks(Array.from({ length: 26 }, (_, i) => o + 3.7 + i / 30), { vel: 22, jitter: 0.2 });
  POP(o + 4.1, 44, -0.4);
  LETTERS(o, 'Don’t block.', 41, 4.6, 0.4); LETTERS(o, 'Offer.', 42, 5.25, 0.3);
  SLAM(o + 5.55, 90); WHIP(o + 7.6, 0);

  // rank - the bars fill, the game jumps to 95% and to the top
  const r = T.rank;
  LETTERS(r, 'Closer to goal', 51, 0.45, 0.4); LAND(r + 0.2, 50); POP(r + 1.0, 44, 0.4);
  fx('roll', r + 1.1, { dur: 0.9, vel: 18, pitch: 3 });
  fx('revswell', r + 2.6, { dur: 0.8, vel: 36 }); fx('ding', r + 3.4, { vel: 40 }); dr('kick', r + 3.4, 60);
  fx('whoosh', r + 3.6, { dur: 0.6, vel: 36 }); fx('thud', r + 4.2, { vel: 70 });
  POP(r + 4.6, 44, -0.3); WHIP(r + 6.6, -0.6);

  // verify - VERIFIED? ... NO
  const f = T.verify;
  LETTERS(f, 'A promise', 61, 0.45, 0.35); LAND(f + 0.9, 60);
  SLAM(f + 1.4, 64); STAMP(f + 2.0, 116); fx('roll', f + 2.0, { dur: 0.5, vel: 20, pitch: -6 });
  POP(f + 3.0, 44, -0.3); SLAM(f + 3.9, 84); WHIP(f + 5.6, 0);

  // budget - the budget drains into the game; -21%, >2x
  const b = T.budget;
  SLAM(b + 0.45, 76); POP(b + 0.9, 40); LAND(b + 1.0, 52, 0.4);
  fx('roll', b + 1.1, { dur: 2.5, vel: 18, pitch: -5 });
  S.ticks(Array.from({ length: 14 }, (_, i) => b + 1.15 + i * 0.17), { vel: 22 });
  WHIP(b + 4.2, 0); SLAM(b + 4.75, 60);
  fx('whoosh', b + 5.3, { dur: 0.6, vel: 30, pan: 0.5 }); SLAM(b + 6.0, 96);
  SLAM(b + 6.5, 60); LAND(b + 7.0, 54, 0.4); fx('roll', b + 6.75, { dur: 0.85, vel: 22, pitch: 4 });
  SLAM(b + 7.6, 96); POP(b + 8.05, 44); WHIP(b + 8.6, -0.6);

  // canary - the key flips, the bird, the alert, the eye
  const c = T.canary;
  LAND(c + 0.3, 54); fx('whoosh', c + 1.5, { dur: 0.5, vel: 40 }); fx('thud', c + 2.0, { vel: 80 }); dr('kick', c + 2.0, 70);
  fx('sparkle', c + 2.05, { vel: 40 }); POP(c + 2.2, 48, 0.5);
  LAND(c + 2.9, 56); STAMP(c + 3.6, 108); fx('ding', c + 3.65, { vel: 46 });
  POP(c + 4.0, 44, 0.4); POP(c + 4.8, 42, -0.3); SLAM(c + 5.6, 88); WHIP(c + 7.6, 0);

  // cap - the log fills, one bar balloons, the cap cuts it, CAP IT. LOG IT.
  const p = T.cap;
  LAND(p + 0.15, 52); fx('roll', p + 1.0, { dur: 1.4, vel: 22, pitch: 5 });
  STAMP(p + 2.4, 110); fx('whoosh', p + 2.45, { dur: 0.35, vel: 30 });
  LETTERS(p, 'Cap it.', 71, 3.3, 0.3); SLAM(p + 3.6, 80);
  LETTERS(p, 'Log it.', 72, 4.1, 0.3); SLAM(p + 4.4, 86); POP(p + 4.6, 44, 0.4);
  WHIP(p + 6.1, 0.6);

  // close - back in the dungeon, 104 minutes, to a game
  const e = T.close;
  STEPS(e, e + 3.4, -e);
  SLAM(e + 0.5, 90); STAMP(e + 1.5, 112); fx('whoosh', e + 3.1, { dur: 0.4, vel: 50 });

  // brand sting
  fx('whoosh', T.brand, { dur: 0.5, vel: 60 }); fx('sparkle', T.brand + 0.2, { vel: 60 });
  fx('thud', T.brand + 0.55, { vel: 110 }); dr('kick', T.brand + 0.55, 100); dr('crash', T.brand + 0.56, 40); fx('chime', T.brand + 0.6, { vel: 48 });
  S.master({ gain: -8, fadeOut: 0.6 });
});
