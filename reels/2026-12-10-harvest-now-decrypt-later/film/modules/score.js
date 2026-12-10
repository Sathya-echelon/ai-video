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
  const CLANK = (t, p) => { fx('thud', t, { vel: 96, pan: p || 0 }); dr('cowbell', t, 40); dr('ride', t + 0.01, 34); };
  const LETTERS = (at, txt, seed, t0, span) => { const r = kit.rng(seed); const ts = []; for (const c of txt) { const x = at + t0 + r() * span; if (c !== ' ') ts.push(x); } S.ticks(ts, { vel: 26, jitter: 0.3 }); };

  // hook - the REC dot blinks, the marker slides to 2030?, the stamp
  S.ticks([0, 1, 2, 3, 4].map(x => x + 0.02), { vel: 22 });
  fx('roll', 0, { dur: 2.2, vel: 18, pitch: 4 });
  SLAM(2.3, 70, 0.4); STAMP(2.9, 114); WHIP(4.6, 0.6);

  // statement - the joint statement, two names, what it said
  SLOT(T.statement + 0.45); LAND(T.statement + 0.75, 58);
  SLAM(T.statement + 1.45, 80, -0.4); SLAM(T.statement + 1.95, 80, 0.4);
  fx('whoosh', T.statement + 4.0, { dur: 0.5, vel: 40 });
  LETTERS(T.statement, 'Weak spots', 31, 4.75, 0.45);
  STAMP(T.statement + 6.2, 116); POP(T.statement + 7.25, 44, -0.3); WHIP(T.statement + 8.6, 0);

  // backward - patch day, then the arrow turns round
  LAND(T.backward + 0.4, 60, -0.3); fx('whoosh', T.backward + 0.95, { dur: 0.4, vel: 30 });
  SLAM(T.backward + 1.2, 72, 0.3); POP(T.backward + 1.55, 46, 0.4);
  S.ticks([1.8, 2.3, 2.8, 3.3, 3.8, 4.3].map(x => T.backward + x), { vel: 30 });
  LETTERS(T.backward, 'It fails', 41, 2.0, 0.3); LETTERS(T.backward, 'backward', 42, 2.3, 0.35);
  fx('whoosh', T.backward + 1.9, { dur: 0.45, vel: 34, pan: 0.5 });
  fx('revswell', T.backward + 3.6, { dur: 0.6, vel: 42 }); fx('thud', T.backward + 3.6, { vel: 84 }); dr('kick', T.backward + 3.6, 70);
  WHIP(T.backward + 4.6, 0.6);

  // exchange - two laptops swap numbers, both get one key
  LETTERS(T.exchange, 'A key exchange', 51, 0.45, 0.45);
  LAND(T.exchange + 0.6, 56, -0.5); LAND(T.exchange + 0.8, 56, 0.5);
  fx('whoosh', T.exchange + 1.8, { dur: 0.5, vel: 36, pan: -0.4 }); fx('whoosh', T.exchange + 2.0, { dur: 0.5, vel: 36, pan: 0.4 });
  POP(T.exchange + 1.7, 42);
  POP(T.exchange + 2.75, 54, -0.5); fx('ding', T.exchange + 2.78, { vel: 30 }); POP(T.exchange + 2.95, 54, 0.5); fx('ding', T.exchange + 2.98, { vel: 30, pitch: 2 });
  fx('whoosh', T.exchange + 3.3, { dur: 0.4, vel: 28 });
  STAMP(T.exchange + 3.85, 108); WHIP(T.exchange + 5.6, 0);

  // tap - the wire is copied into the vault
  LETTERS(T.tap, 'can record it', 61, 0.35, 0.4);
  fx('whoosh', T.tap + 0.5, { dur: 1.2, vel: 22, pan: 0.3 });
  POP(T.tap + 0.6, 44, -0.5); POP(T.tap + 0.85, 46); LAND(T.tap + 1.1, 62, 0.5); SLAM(T.tap + 1.4, 66, 0.5);
  S.ticks([0, 1, 2, 3, 4, 5].map(i => T.tap + 1.6 + i * 0.12), { vel: 36 });
  WHIP(T.tap + 2.6, -0.6);

  // hndl - years pass, the math cracks, every file opens; the name for it
  S.ticks([1.0, 1.4, 1.8, 2.2].map(x => T.hndl + x), { vel: 44 });
  LAND(T.hndl + 0.5, 62, -0.4); POP(T.hndl + 0.75, 46, 0.3); SLAM(T.hndl + 1.0, 60, 0.3);
  fx('roll', T.hndl + 1.9, { dur: 0.55, vel: 26, pitch: -3 });
  STAMP(T.hndl + 2.45, 120);
  fx('whoosh', T.hndl + 2.8, { dur: 0.55, vel: 46, pan: -0.4 }); LAND(T.hndl + 3.4, 60, -0.5);
  [0, 1, 2].forEach(j => { POP(T.hndl + 3.45 + j * 0.15, 50, -0.5 + j * 0.5); });
  fx('sparkle', T.hndl + 3.8, { vel: 30 }); POP(T.hndl + 4.0, 42, -0.3);
  fx('whoosh', T.hndl + 4.75, { dur: 0.45, vel: 40 });
  LETTERS(T.hndl, 'Harvest', 71, 5.3, 0.3); LETTERS(T.hndl, 'now,', 72, 5.65, 0.3);
  LETTERS(T.hndl, 'decrypt', 73, 6.15, 0.3); LETTERS(T.hndl, 'later', 74, 6.5, 0.3);
  fx('thud', T.hndl + 6.82, { vel: 80 }); dr('kick', T.hndl + 6.82, 72);
  WHIP(T.hndl + 9.6, 0.6);

  // forward - the shield stops a key, broken math gets through
  SLAM(T.forward + 0.45, 76, -0.3); POP(T.forward + 0.7, 48);
  fx('whoosh', T.forward + 1.5, { dur: 0.4, vel: 44, pan: 0.6 }); CLANK(T.forward + 1.65, 0.3); SLAM(T.forward + 1.8, 60, -0.3);
  fx('whoosh', T.forward + 3.1, { dur: 0.8, vel: 46, pan: 0.2 }); fx('thud', T.forward + 3.2, { vel: 80 }); fx('roll', T.forward + 3.2, { dur: 0.3, vel: 30, pitch: -6 });
  SLAM(T.forward + 3.4, 62, -0.3); STAMP(T.forward + 4.25, 116); WHIP(T.forward + 5.6, 0);

  // lifetime - the deadline is the data's lifetime
  LETTERS(T.lifetime, 'data lifetime', 81, 0.3, 0.4);
  [0, 1, 2].forEach(i => { fx('whoosh', T.lifetime + 0.8 + i * 0.22, { dur: 0.25, vel: 30, pan: -0.4 + i * 0.2 }); LAND(T.lifetime + 1.2 + i * 0.22, 48); });
  POP(T.lifetime + 1.3, 46, 0.4); S.ticks([1.5, 1.74, 1.98, 2.22, 2.46].map(x => T.lifetime + x), { vel: 34 }); POP(T.lifetime + 1.6, 42, -0.3);
  WHIP(T.lifetime + 2.6, 0.6);

  // hybrid - classic + ML-KEM, the hammer fails on each
  LETTERS(T.hybrid, 'Hybrid', 91, 0.35, 0.3); LETTERS(T.hybrid, 'key exchange', 92, 0.6, 0.4);
  LAND(T.hybrid + 1.1, 60, -0.5); LAND(T.hybrid + 1.3, 60, 0.5);
  SLAM(T.hybrid + 1.5, 70, -0.4); SLAM(T.hybrid + 1.7, 70, 0.4); POP(T.hybrid + 2.1, 42, -0.3);
  fx('whoosh', T.hybrid + 2.3, { dur: 0.4, vel: 30 }); SLAM(T.hybrid + 2.7, 84); fx('chime', T.hybrid + 2.75, { vel: 30 });
  SUCK(T.hybrid + 3.5, 0.3, 40); CLANK(T.hybrid + 3.5, -0.5); SUCK(T.hybrid + 4.3, 0.3, 40); CLANK(T.hybrid + 4.3, 0.5);
  STAMP(T.hybrid + 5.0, 118); WHIP(T.hybrid + 6.6, 0);

  // check - the key-exchange line types itself; back to the REC dot
  LETTERS(T.check, 'Check for', 101, 0.35, 0.3); LETTERS(T.check, 'MLKEM', 102, 0.65, 0.3);
  SLOT(T.check + 1.0);
  S.ticks(Array.from({ length: 14 }, (_, i) => T.check + 1.6 + (i + 1) / 16), { vel: 32, jitter: 0.2 });
  POP(T.check + 2.6, 52); fx('ding', T.check + 2.65, { vel: 34 }); POP(T.check + 2.9, 46, 0.4);
  SLAM(T.check + 4.1, 76, -0.4); S.ticks([4.6, 5.6, 6.6].map(x => T.check + x), { vel: 22 });
  SLAM(T.check + 4.45, 62, -0.2); SLAM(T.check + 4.85, 70, 0.2);
  fx('whoosh', T.check + 6.4, { dur: 0.6, vel: 58, into: 1 });

  // brand sting
  fx('whoosh', T.brand, { dur: 0.5, vel: 60 }); fx('sparkle', T.brand + 0.2, { vel: 60 });
  fx('thud', T.brand + 0.55, { vel: 110 }); dr('kick', T.brand + 0.55, 100); dr('crash', T.brand + 0.56, 40); fx('chime', T.brand + 0.6, { vel: 48 });
  S.master({ gain: -8, fadeOut: 0.6 });
});
