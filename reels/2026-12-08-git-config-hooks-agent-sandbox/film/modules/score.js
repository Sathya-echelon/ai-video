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
  const TYPE = (a, n, cps) => S.ticks(Array.from({ length: n }, (_, i) => a + i / cps).filter(x => x > 0), { vel: 30, jitter: 0.2 });
  const LETTERS = (at, txt, seed, t0, span) => { const r = kit.rng(seed); const ts = []; for (const c of txt) { const x = at + t0 + r() * span; if (c !== ' ') ts.push(x); } S.ticks(ts, { vel: 26, jitter: 0.3 }); };

  // hook - ENTER lands and the monitor shows a process that should not be there
  fx('click', 0.55, { vel: 96 }); LAND(0.55, 60); fx('tick', 0.66, { vel: 36 });
  SLOT(1.25); SLAM(1.95, 102);
  LETTERS(0, 'The repo ran', 21, 2.45, 0.34); LETTERS(0, 'a program', 22, 2.78, 0.34);
  LAND(3.4, 58, 0.4); WHIP(4.6, 0.6);

  // block - the hardening is typed, then every script in the folder dies
  POP(T.block + 0.25, 40, -0.3);
  TYPE(T.block + 0.7, 24, 15);
  LAND(T.block + 2.45, 64, 0.35); SLAM(T.block + 3.0, 88, -0.2);
  WHIP(T.block + 4.0, 0); SLOT(T.block + 4.5);
  [0, 1, 2, 3, 4].forEach(i => { const a = T.block + 5.3 + i * 0.42; fx('thud', a, { vel: 44 + i * 6, pan: -0.4 + i * 0.2 }); dr('sidestick', a + 0.02, 26); });
  STAMP(T.block + 7.85, 116); WHIP(T.block + 9.4, -0.6);

  // moved - the config file is still bright, and still carries hooks
  POP(T.moved + 0.1, 40, 0.3); SLOT(T.moved + 0.95);
  fx('click', T.moved + 1.55, { vel: 90 }); dr('cowbell', T.moved + 1.57, 24); fx('ding', T.moved + 1.8, { vel: 30 });
  LETTERS(T.moved, 'Into config', 31, 1.95, 0.36);
  LAND(T.moved + 2.6, 58, 0.4); POP(T.moved + 3.5, 44, -0.3); WHIP(T.moved + 4.6, 0);

  // keys - command, event, and a clone that brings both
  POP(T.keys + 0.2, 40, -0.3); SLOT(T.keys + 0.55); SLAM(T.keys + 0.9, 80, -0.3);
  SLOT(T.keys + 1.5); POP(T.keys + 2.3, 44, 0.3);
  fx('whoosh', T.keys + 3.15, { dur: 0.3, vel: 34, pan: 0.5 }); SLOT(T.keys + 3.3); POP(T.keys + 4.1, 44, 0.3);
  WHIP(T.keys + 6.3, 0); LAND(T.keys + 6.6, 62, -0.4);
  LETTERS(T.keys, 'Its own', 41, 7.35, 0.3); LETTERS(T.keys, 'config', 42, 7.62, 0.3);
  WHIP(T.keys + 9.4, 0.6);

  // past - the wire goes round the padlock and into the keys
  WHIP(T.past + 0.1, -0.6); SLAM(T.past + 0.85, 78);
  SLOT(T.past + 1.2); SLOT(T.past + 1.5); LAND(T.past + 1.55, 56, -0.4);
  fx('roll', T.past + 2.1, { dur: 0.42, vel: 24, pitch: 4, pan: -0.4 });
  fx('roll', T.past + 2.55, { dur: 0.6, vel: 24, pitch: 6, pan: 0.4 });
  fx('ding', T.past + 3.12, { vel: 32 }); dr('tamb', T.past + 3.12, 22);
  LETTERS(T.past, 'The keys', 51, 3.75, 0.36); WHIP(T.past + 5.5, 0);

  // chain - four cards, each firing the next
  POP(T.chain + 0.2, 40, -0.3);
  [1.5, 2.6, 3.7].forEach((a, i) => {
    SLAM(T.chain + a, 84, -0.4 + i * 0.4);
    fx('whoosh', T.chain + a + 0.52, { dur: 0.26, vel: 30 }); fx('tick', T.chain + a + 0.76, { vel: 40 });
  });
  STAMP(T.chain + 5.0, 118);
  LAND(T.chain + 5.9, 60, 0.4); POP(T.chain + 7.0, 44, -0.3); WHIP(T.chain + 8.4, -0.6);

  // read - one tear, and the word is the other word
  WHIP(T.read + 0.1, 0.6); LAND(T.read + 0.55, 66);
  SUCK(T.read + 2.06, 0.5, 48); STAMP(T.read + 2.06, 120); fx('revswell', T.read + 1.56, { dur: 0.5, vel: 40 });
  POP(T.read + 2.5, 44, -0.3); LAND(T.read + 3.2, 58, 0.4); WHIP(T.read + 4.6, 0);

  // advisory - three IDs, the newest on top
  POP(T.advisory + 0.2, 40, -0.3);
  SLAM(T.advisory + 0.95, 76, -0.3); SLAM(T.advisory + 1.5, 84, 0.3);
  STAMP(T.advisory + 2.15, 120);
  LETTERS(T.advisory, 'The third key', 71, 2.9, 0.36);
  LAND(T.advisory + 3.05, 60, 0.4); POP(T.advisory + 3.9, 44, -0.3); WHIP(T.advisory + 4.5, 0.6);

  // close - run the check, read the scope column
  WHIP(T.close + 0.1, -0.6);
  TYPE(T.close + 0.6, 28, 20);
  fx('tick', T.close + 2.2, { vel: 38, pan: -0.3 }); fx('tick', T.close + 2.5, { vel: 38 });
  fx('click', T.close + 2.85, { vel: 94 }); dr('cowbell', T.close + 2.87, 26); fx('ding', T.close + 3.05, { vel: 32 });
  LAND(T.close + 3.1, 62, 0.4);
  LETTERS(T.close, 'Run it first', 81, 3.5, 0.34);
  POP(T.close + 4.0, 42, -0.3); POP(T.close + 4.6, 44, 0.3);
  IN(T.close + 5.45, 60);

  // brand sting
  fx('whoosh', T.brand, { dur: 0.5, vel: 60 }); fx('sparkle', T.brand + 0.2, { vel: 60 });
  fx('thud', T.brand + 0.55, { vel: 110 }); dr('kick', T.brand + 0.55, 100); dr('crash', T.brand + 0.56, 40); fx('chime', T.brand + 0.6, { vel: 48 });
  S.master({ gain: -8, fadeOut: 0.6 });
});
