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
  const LETTERS = (at, txt, seed, t0, span) => { const r = kit.rng(seed); const ts = []; for (const c of txt) { const x = at + t0 + r() * span; if (c !== ' ') ts.push(x); } S.ticks(ts, { vel: 26, jitter: 0.3 }); };

  // hook - byline and footer dissolve, body slides into the drawer, the stamp
  fx('revswell', 0, { dur: 1.1, vel: 30 }); fx('sparkle', 0.05, { vel: 22 });
  SLAM(0.25, 58, 0.5);
  fx('whoosh', 1.6, { dur: 1.0, vel: 40, pan: 0.5 }); LAND(2.6, 64, 0.5);
  STAMP(2.75, 116); WHIP(3.6, 0.6);

  // court - lower third, courthouse, gavel, names, revived; tilt to the allegation
  const C = T.court;
  SLOT(C + 0.45); LAND(C + 0.7, 60); POP(C + 1.2, 48, 0.4); fx('thud', C + 1.45, { vel: 70, pan: 0.4 }); dr('woodblock', C + 1.45, 50);
  SLAM(C + 1.9, 80, -0.3); SLAM(C + 2.4, 80, 0.3); STAMP(C + 3.2, 114);
  fx('whoosh', C + 4.6, { dur: 0.5, vel: 40 });
  LETTERS(C, 'Bylines', 21, 5.35, 0.35); LETTERS(C, 'stripped', 22, 5.75, 0.4);
  STAMP(C + 7.3, 112); POP(C + 8.2, 44, -0.3); WHIP(C + 9.6, 0);

  // cleaner - button, click, the page into the shredder
  const N = T.cleaner;
  SLAM(N + 0.35, 66, -0.3); POP(N + 0.2, 42, 0.4); LAND(N + 0.45, 56, 0.4);
  fx('whoosh', N + 0.5, { dur: 0.45, vel: 30, pan: -0.5 }); fx('click', N + 1.05, { vel: 80 }); dr('sidestick', N + 1.05, 40);
  fx('roll', N + 1.3, { dur: 1.1, vel: 36, pitch: -5 }); POP(N + 1.6, 42, -0.3);
  LETTERS(N, 'What’s', 31, 2.55, 0.3); LETTERS(N, 'content?', 32, 2.9, 0.4);
  fx('thud', N + 3.3, { vel: 76 }); dr('kick', N + 3.3, 66); WHIP(N + 4.6, -0.6);

  // score - rows pop, bars grow, keep line, three strikes, rows slide away; tilt to the rule
  const R = T.score;
  SLAM(R + 0.7, 64, 0);
  [0, 1, 2, 3, 4, 5].forEach(i => POP(R + 1.2 + i * 0.18, 40 + i * 2, -0.4));
  [0, 1, 2, 3, 4, 5].forEach(i => fx('whoosh', R + 2.6 + i * 0.32, { dur: 0.35, vel: 22, pan: 0.4, pitch: i }));
  fx('whoosh', R + 4.6, { dur: 0.4, vel: 30, into: 1 }); dr('sidestick', R + 5.0, 40);
  [1, 2, 3].forEach(i => { fx('thud', R + 5.6 + i * 0.3, { vel: 70, pan: -0.3 }); dr('snare', R + 5.6 + i * 0.3, 40); });
  [1, 2, 3].forEach(i => fx('whoosh', R + 6.9 + i * 0.12, { dur: 0.35, vel: 34, pan: -0.6 }));
  fx('whoosh', R + 7.6, { dur: 0.5, vel: 40 });
  LETTERS(R, 'Stay', 41, 8.5, 0.25); POP(R + 8.3, 46, 0.4); LETTERS(R, 'Get cut', 42, 9.3, 0.35);
  STAMP(R + 10.2, 112); WHIP(R + 11.6, 0);

  // nobody - the shredder runs by itself
  const B = T.nobody;
  LETTERS(B, 'No one', 51, 0.55, 0.3); LETTERS(B, 'chose this', 52, 0.95, 0.4);
  LAND(B + 0.4, 58, -0.4); LAND(B + 0.55, 58, 0.4);
  fx('roll', B + 1.2, { dur: 2.2, vel: 28, pitch: -6 });
  fx('thud', B + 1.35, { vel: 60 }); POP(B + 1.5, 40, 0.4); POP(B + 2.2, 40, 0.4);
  POP(B + 2.4, 46, -0.3); WHIP(B + 3.6, 0.6);

  // law - copier, the copy, gavel, harm enough; tilt to the range
  const L = T.law;
  LAND(L + 0.35, 60, -0.4); POP(L + 0.7, 44, 0.3);
  fx('roll', L + 1.1, { dur: 0.6, vel: 30, pitch: 3 }); fx('whoosh', L + 1.2, { dur: 0.5, vel: 30, pan: 0.3 });
  POP(L + 1.9, 46, 0.4); SLAM(L + 2.2, 70, 0.3); fx('thud', L + 2.2, { vel: 90 }); dr('woodblock', L + 2.2, 60);
  LETTERS(L, 'Harm', 61, 2.6, 0.25); LETTERS(L, 'enough', 62, 2.95, 0.35);
  fx('whoosh', L + 4.9, { dur: 0.5, vel: 40 });
  SLAM(L + 5.8, 76, -0.2);
  S.ticks([0, 1, 2, 3, 4, 5, 6].map(i => L + 6.4 + i * 0.1), { vel: 34 }); fx('ding', L + 7.1, { vel: 34 });
  LAND(L + 6.6, 52, 0.4); POP(L + 7.3, 42, -0.3);
  STAMP(L + 8.4, 114); WHIP(L + 10.6, 0);

  // yours - files hop through the cleaner into the database
  const Y = T.yours;
  LETTERS(Y, 'Same', 71, 0.45, 0.25); LETTERS(Y, 'cleaners', 72, 0.8, 0.4);
  LAND(Y + 0.5, 54, -0.5); LAND(Y + 0.65, 56); LAND(Y + 0.8, 54, 0.5); SLAM(Y + 1.1, 60, 0.5);
  [0, 1, 2, 3].forEach(i => { fx('whoosh', Y + 1.3 + i * 0.5, { dur: 0.6, vel: 26, pan: -0.4 + i * 0.25 }); POP(Y + 2.15 + i * 0.5, 38, 0.5); });
  fx('roll', Y + 1.3, { dur: 2.1, vel: 22, pitch: -5 });
  fx('whoosh', Y + 4.0, { dur: 0.5, vel: 40 });
  LETTERS(Y, 'Can’t', 73, 5.0, 0.25); LETTERS(Y, 'credit it', 74, 5.35, 0.4);
  LAND(Y + 4.7, 52, 0.4); SLAM(Y + 5.9, 70, 0.4); WHIP(Y + 6.6, -0.6);

  // check - the chunk, typed values, empty fields ringed; the loop line
  const K = T.check;
  SLAM(K + 0.5, 72, -0.2); LAND(K + 0.8, 56);
  const ty = []; [['"Long paragraphs stay..."', 1.2], ['null', 1.65], ['null', 2.1], ['null', 2.55]].forEach(([s, a]) => { for (let i = 0; i < s.length; i += 2) ty.push(K + a + i / 30); });
  S.ticks(ty, { vel: 22, jitter: 0.2 });
  POP(K + 2.6, 44, 0.5);
  [0, 1, 2].forEach(j => { fx('thud', K + 2.9 + j * 0.25, { vel: 60 }); dr('snare', K + 2.9 + j * 0.25, 30); });
  POP(K + 3.7, 42, -0.3); fx('whoosh', K + 4.4, { dur: 0.5, vel: 40 });
  LETTERS(K, 'Threw away', 81, 5.1, 0.4); LETTERS(K, 'the author', 82, 5.6, 0.45);
  LAND(K + 5.0, 52, -0.4); STAMP(K + 6.5, 118);

  // brand
  fx('whoosh', T.brand, { dur: 0.4, vel: 50 }); POP(T.brand + 0.2, 60); fx('chime', T.brand + 0.55, { vel: 44 }); dr('kick', T.brand + 0.55, 60);
  S.master({ gain: -8, fadeOut: 0.6 });
});
