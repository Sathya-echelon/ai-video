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

  // 1 hook - the upload finishes and the credential rows go with it
  fx('roll', 0, { dur: 0.95, vel: 20, pitch: 4 });
  fx('ding', 0.95, { vel: 30 });
  fx('whoosh', 1.05, { dur: 0.4, vel: 58 }); dr('sidestick', 1.05, 40);
  [0, 1, 2].forEach(i => fx('tick', 1.02 + i * 0.06, { vel: 34, pan: -0.3 + i * 0.3 }));
  POP(1.6, 48, 0.4); STAMP(2.6, 114); POP(3.4, 44, -0.3); WHIP(4.6, 0.6);

  // 2 today - the date, the book and the two obligations
  LETTERS(T.today, '2 Dec 2026', 41, 0.5, 0.4);
  POP(T.today + 0.78, 46, 0.5); SLAM(T.today + 1.1, 80, -0.3);
  LAND(T.today + 1.5, 58, -0.4);
  SLAM(T.today + 2.1, 64, 0.3); SLAM(T.today + 2.35, 64, 0.3);
  POP(T.today + 2.85, 42, 0.4); STAMP(T.today + 3.5, 110); WHIP(T.today + 4.6, -0.6);

  // 3 vendor - the drawer swallows it
  LETTERS(T.vendor, 'Vendor', 43, 0.45, 0.3); LETTERS(T.vendor, 'Problem', 44, 0.78, 0.32);
  POP(T.vendor + 1.05, 44, -0.4); POP(T.vendor + 1.3, 44, -0.4);
  LAND(T.vendor + 1.35, 60, 0.4);
  fx('whoosh', T.vendor + 2.0, { dur: 0.42, vel: 40, pan: 0.4 });
  LAND(T.vendor + 2.45, 56, 0.5); LAND(T.vendor + 2.7, 56, 0.5);
  POP(T.vendor + 2.95, 42, -0.3); STAMP(T.vendor + 3.55, 112); WHIP(T.vendor + 4.6, 0.6);

  // 4 split - the world divides
  LETTERS(T.split, 'They break', 47, 0.42, 0.3); LETTERS(T.split, 'opposite ways', 48, 0.7, 0.34);
  POP(T.split + 1.2, 48);
  fx('roll', T.split + 1.45, { dur: 0.6, vel: 24, pitch: -3 });
  SLAM(T.split + 2.2, 68, -0.5); SLAM(T.split + 2.45, 68, 0.5);
  POP(T.split + 2.7, 40, -0.5); POP(T.split + 2.9, 40, 0.5);
  fx('sparkle', T.split + 3.1, { vel: 26, pan: -0.5 }); fx('sparkle', T.split + 3.3, { vel: 26, pan: 0.5 });
  WHIP(T.split + 4.6, 0.6);

  // 5 tag - the manifest hangs on the outside of the container
  LETTERS(T.tag, 'A signed', 51, 0.5, 0.32); LETTERS(T.tag, 'block', 52, 0.82, 0.3);
  LAND(T.tag + 1.25, 64);
  fx('whoosh', T.tag + 1.85, { dur: 0.42, vel: 30, pan: 0.5 });
  POP(T.tag + 2.0, 50, 0.5); SLAM(T.tag + 2.55, 66, 0.4); POP(T.tag + 3.1, 42, -0.3);
  WHIP(T.tag + 4.6, 0);
  LETTERS(T.tag, 'Beside', 53, 5.1, 0.3); LETTERS(T.tag, 'the pixels', 54, 5.4, 0.32);
  LAND(T.tag + 5.7, 62);
  fx('whoosh', T.tag + 6.2, { dur: 0.38, vel: 28, pan: 0.5 });
  POP(T.tag + 6.35, 50, 0.5); STAMP(T.tag + 7.25, 116); WHIP(T.tag + 8.6, -0.6);

  // 6 strip - re-encode builds a new container and the block falls off
  LETTERS(T.strip, 'A new', 57, 0.48, 0.28); LETTERS(T.strip, 'container', 58, 0.78, 0.34);
  LAND(T.strip + 1.15, 60, -0.4);
  fx('roll', T.strip + 1.7, { dur: 0.5, vel: 22, pitch: 2 });
  SLAM(T.strip + 2.0, 74, 0.4);
  fx('whoosh', T.strip + 2.8, { dur: 0.6, vel: 36, pan: 0.3 });
  fx('thud', T.strip + 3.45, { vel: 70, pan: 0.3 }); dr('tom', T.strip + 3.45, 40);
  POP(T.strip + 3.7, 42, -0.3); WHIP(T.strip + 4.6, 0);
  LETTERS(T.strip, 'Not altered', 59, 5.1, 0.34);
  SLAM(T.strip + 5.75, 66, -0.4); fx('ding', T.strip + 6.1, { vel: 32 });
  SLAM(T.strip + 6.4, 66, 0.4); fx('boing', T.strip + 6.75, { vel: 34 });
  POP(T.strip + 6.95, 46, 0.4); STAMP(T.strip + 7.55, 116); WHIP(T.strip + 8.6, 0.6);

  // 7 mark - the pattern pressed into the pixels survives every copy
  LETTERS(T.mark, 'Inside', 61, 0.48, 0.3); LETTERS(T.mark, 'the pixels', 62, 0.76, 0.32);
  LAND(T.mark + 1.15, 58);
  fx('revswell', T.mark + 1.7, { dur: 0.6, vel: 38 }); fx('sparkle', T.mark + 2.3, { vel: 30 });
  POP(T.mark + 2.35, 48, 0.4); POP(T.mark + 3.2, 42, -0.3); WHIP(T.mark + 4.6, 0);
  LETTERS(T.mark, 'Still there', 63, 5.1, 0.32);
  [0, 1, 2].forEach(i => LAND(T.mark + 5.6 + i * 0.3, 54, -0.5 + i * 0.5));
  [0, 1, 2].forEach(i => SLAM(T.mark + 6.5 + i * 0.26, 62, -0.5 + i * 0.5));
  STAMP(T.mark + 7.55, 116); WHIP(T.mark + 8.6, 0.6);

  // 8 both - two layers on one asset
  LETTERS(T.both, 'Both', 67, 0.45, 0.26); LETTERS(T.both, 'layers', 68, 0.72, 0.3);
  LAND(T.both + 1.1, 58, -0.4);
  SLAM(T.both + 1.75, 70, 0.4); SLAM(T.both + 2.15, 70, 0.4);
  fx('roll', T.both + 2.7, { dur: 0.38, vel: 22, pitch: -2 });
  POP(T.both + 3.25, 42, -0.3); WHIP(T.both + 4.6, 0);

  // 9 fine - the exemption you earn, and the ceiling
  SLAM(T.fine + 0.65, 64, -0.4); SLAM(T.fine + 0.95, 64, -0.4);
  POP(T.fine + 1.25, 46, 0.4); SLAM(T.fine + 1.95, 82, -0.3);
  S.ticks([0, 1, 2, 3, 4, 5].map(i => T.fine + 2.3 + i * 0.13), { vel: 36 });
  fx('revswell', T.fine + 2.25, { dur: 0.8, vel: 34 });
  fx('thud', T.fine + 3.05, { vel: 92 }); dr('kick', T.fine + 3.05, 86);
  POP(T.fine + 2.6, 44, 0.4); POP(T.fine + 3.2, 40, -0.3); POP(T.fine + 3.55, 40, -0.3);
  WHIP(T.fine + 4.6, -0.6);

  // 10 close - the cursor goes for Verify
  LETTERS(T.close, 'Check one', 71, 0.42, 0.28); LETTERS(T.close, 'published asset', 72, 0.68, 0.3);
  LAND(T.close + 1.0, 60); POP(T.close + 1.85, 46, 0.4);
  fx('click', T.close + 2.5, { vel: 96 }); dr('woodblock', T.close + 2.52, 30); fx('ding', T.close + 2.72, { vel: 30 });
  POP(T.close + 2.9, 42, -0.3); IN(T.close + 3.6, 60);

  // 11 brand sting
  fx('whoosh', T.brand, { dur: 0.5, vel: 60 }); fx('sparkle', T.brand + 0.2, { vel: 60 });
  fx('thud', T.brand + 0.55, { vel: 110 }); dr('kick', T.brand + 0.55, 100); dr('crash', T.brand + 0.56, 40); fx('chime', T.brand + 0.6, { vel: 48 });
  S.master({ gain: -8, fadeOut: 0.6 });
});
