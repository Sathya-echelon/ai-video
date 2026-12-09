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

  // hook - the product lifts off and flies away; the wall left behind is outlined and stamped
  fx('whoosh', 0.2, { dur: 1.2, vel: 50, pan: 0.4 }); fx('revswell', 0.0, { dur: 0.9, vel: 26 });
  fx('ding', 1.3, { vel: 30 }); POP(1.3, 40);
  STAMP(2.1, 114); SLAM(2.8, 78, -0.3); WHIP(4.6, 0.6);

  // split - ticket, the image splits into three sheets, each tagged
  WHIP(T.split + 0.05, -0.6); SLOT(T.split + 0.3);
  fx('whoosh', T.split + 1.6, { dur: 0.7, vel: 44 }); fx('roll', T.split + 1.6, { dur: 0.6, vel: 22, pitch: 4 });
  SLAM(T.split + 2.45, 80, 0.3); SLAM(T.split + 2.85, 84, 0.3); SLAM(T.split + 3.25, 88, 0.3);
  LETTERS(T.split, '3 layers', 12, 3.9, 0.34); WHIP(T.split + 5.6, 0);

  // stored - panel, the top eye switches off
  WHIP(T.stored + 0.05, 0); SLAM(T.stored + 0.6, 82, -0.3);
  SLOT(T.stored + 1.2); SLOT(T.stored + 1.5);
  LETTERS(T.stored, 'Stored', 31, 2.3, 0.32); LETTERS(T.stored, 'data', 32, 2.62, 0.26);
  POP(T.stored + 3.6, 46, 0.4);
  fx('click', T.stored + 4.6, { vel: 96 }); dr('cowbell', T.stored + 4.62, 22); fx('pop', T.stored + 4.65, { vel: 30, pitch: -5 });
  SLAM(T.stored + 5.6, 76, 0.3); WHIP(T.stored + 7.6, -0.6);

  // grid - the bottle's cells lift away and leave nothing
  WHIP(T.grid + 0.05, 0.6); SLOT(T.grid + 0.15); SLAM(T.grid + 0.5, 80, -0.3); POP(T.grid + 0.9, 44, 0.4);
  fx('whoosh', T.grid + 1.3, { dur: 0.6, vel: 46 }); fx('roll', T.grid + 1.3, { dur: 0.5, vel: 20, pitch: 6 });
  LETTERS(T.grid, 'Never', 41, 2.2, 0.3); LETTERS(T.grid, 'recorded', 42, 2.5, 0.36);
  STAMP(T.grid + 3.1, 116); fx('revswell', T.grid + 4.6, { dur: 0.4, vel: 34, into: 1 });

  // madeup - the pen paints the hole shut, cell by cell
  LETTERS(T.madeup, 'Make', 51, 0.7, 0.3); LETTERS(T.madeup, 'it up', 52, 0.95, 0.3); POP(T.madeup + 0.7, 40, 0.4);
  S.ticks(Array.from({ length: 14 }, (_, n) => T.madeup + 1.1 + 3.0 * n / 14), { vel: 24, jitter: 0.25 });
  fx('whoosh', T.madeup + 4.3, { dur: 0.3, vel: 30, pan: 0.6 }); SLAM(T.madeup + 4.5, 76, -0.3); WHIP(T.madeup + 5.6, 0.6);

  // layer0 - source and layer 0, the shelf guessed at the wrong height
  WHIP(T.layer0 + 0.05, -0.6); LETTERS(T.layer0, 'Layer 0', 61, 0.35, 0.34); SLAM(T.layer0 + 1.0, 84, 0.3);
  SLOT(T.layer0 + 1.4); SLOT(T.layer0 + 1.7); SLAM(T.layer0 + 1.9, 70, -0.4); SLAM(T.layer0 + 2.2, 70, 0.4);
  fx('whoosh', T.layer0 + 2.5, { dur: 0.3, vel: 28 }); fx('ding', T.layer0 + 2.9, { vel: 30 }); POP(T.layer0 + 2.9, 36);
  POP(T.layer0 + 3.4, 46, -0.4); SLAM(T.layer0 + 3.8, 74, -0.3); STAMP(T.layer0 + 4.6, 114); WHIP(T.layer0 + 5.6, 0);

  // poster - fine
  WHIP(T.poster + 0.05, 0); LAND(T.poster + 0.55, 62); LETTERS(T.poster, 'For a', 71, 1.0, 0.26); LETTERS(T.poster, 'poster', 72, 1.3, 0.34);
  fx('whoosh', T.poster + 2.0, { dur: 0.45, vel: 30 }); fx('chime', T.poster + 2.45, { vel: 34 });
  STAMP(T.poster + 2.7, 108); WHIP(T.poster + 4.6, 0.6);

  // records - a listing and a claim, both with something behind
  WHIP(T.records + 0.05, -0.6); POP(T.records + 0.5, 46, -0.4); SLAM(T.records + 0.8, 74, -0.4);
  POP(T.records + 1.2, 46, 0.4); SLAM(T.records + 1.5, 74, 0.4);
  SLAM(T.records + 1.9, 88, -0.4); SLAM(T.records + 2.2, 88, 0.4); STAMP(T.records + 2.6, 116);
  LETTERS(T.records, 'Behind', 81, 3.05, 0.3); LETTERS(T.records, 'matters', 82, 3.35, 0.34); WHIP(T.records + 4.6, 0);

  // cap - six sheets, the sixth holds three
  WHIP(T.cap + 0.05, 0); LETTERS(T.cap, 'Max 6 layers', 91, 0.5, 0.4); POP(T.cap + 1.0, 46, -0.4); SLAM(T.cap + 1.1, 66, -0.3);
  [0, 1, 2, 3, 4, 5].forEach(k => { const a = T.cap + 1.7 + k * 0.32; fx('whoosh', a, { dur: 0.2, vel: 24, pan: 0.3 }); LAND(a + 0.3, 46 + k * 5, 0.3); });
  fx('roll', T.cap + 3.7, { dur: 0.3, vel: 22, pitch: 5 }); fx('ding', T.cap + 3.95, { vel: 30 });
  SLAM(T.cap + 4.0, 82, -0.3); LETTERS(T.cap, 'Grouped', 92, 4.4, 0.32); WHIP(T.cap + 6.6, -0.6);

  // close - hide, check, draft, ship
  WHIP(T.close + 0.05, 0.6); SLOT(T.close + 0.15); SLAM(T.close + 0.6, 84, -0.3);
  fx('click', T.close + 1.0, { vel: 80 }); fx('pop', T.close + 1.05, { vel: 28, pitch: -5 });
  fx('click', T.close + 1.5, { vel: 84 }); fx('pop', T.close + 1.55, { vel: 28, pitch: -5 });
  fx('ding', T.close + 1.85, { vel: 28 }); SLAM(T.close + 2.3, 84, 0.3); POP(T.close + 2.4, 44, 0.4);
  fx('whoosh', T.close + 3.5, { dur: 0.25, vel: 40, into: 1 }); STAMP(T.close + 3.75, 122);
  SLAM(T.close + 4.4, 88, -0.3); LETTERS(T.close, 'photographed', 101, 5.0, 0.42);
  fx('whoosh', T.close + 6.55, { dur: 0.45, vel: 56, into: 1 });

  // brand sting
  fx('whoosh', T.brand, { dur: 0.5, vel: 60 }); fx('sparkle', T.brand + 0.2, { vel: 60 });
  fx('thud', T.brand + 0.55, { vel: 110 }); dr('kick', T.brand + 0.55, 100); dr('crash', T.brand + 0.56, 40); fx('chime', T.brand + 0.6, { vel: 48 });
  S.master({ gain: -8, fadeOut: 0.6 });
});
