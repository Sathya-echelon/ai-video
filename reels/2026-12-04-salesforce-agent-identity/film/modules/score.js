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
  const LETTERS = (at, txt, seed, t0, span) => { const r = kit.rng(seed); const ts = []; for (const c of txt) { const x = at + t0 + r() * span; if (c !== ' ') ts.push(x); } S.ticks(ts, { vel: 26, jitter: 0.3 }); };

  // hook - frame 0 is already mid-action, so the sound starts on the camera easing out
  fx('whoosh', 0, { dur: 0.5, vel: 36, into: 1 });
  fx('roll', 0.9, { dur: 0.55, vel: 24, pitch: 5 }); fx('tick', 1.45, { vel: 46 });
  POP(2.2, 46, -0.3); STAMP(3.2, 116); WHIP(4.6, 0.6);

  // login - one credential, two things reaching for it
  POP(T.login + 0.3, 44, -0.3);
  LAND(T.login + 1.05, 60);
  POP(T.login + 1.6, 50, -0.5); POP(T.login + 2.1, 50, 0.5);
  fx('roll', T.login + 2.6, { dur: 0.5, vel: 22, pitch: 4, pan: -0.5 });
  fx('roll', T.login + 3.2, { dur: 0.5, vel: 22, pitch: 4, pan: 0.5 });
  S.ticks(Array.from({ length: 8 }, (_, i) => T.login + 3.56 + i * 0.0625), { vel: 32, jitter: 0.2 });
  SLAM(T.login + 4.2, 72, -0.4); SLAM(T.login + 4.45, 72, 0.4);
  WHIP(T.login + 5.3, 0);
  LETTERS(T.login, 'One login', 51, 6.0, 0.34); LETTERS(T.login, 'Two actors', 52, 6.5, 0.36);
  STAMP(T.login + 7.4, 112);
  SLOT(T.login + 8.0); SLOT(T.login + 8.25);
  WHIP(T.login + 9.5, 0.6);

  // split - the badges come apart and the date lands
  IN(T.split + 0.42); LAND(T.split + 0.42, 54);
  LETTERS(T.split, 'Agent identity', 61, 0.5, 0.36);
  LAND(T.split + 1.1, 58, -0.4); LAND(T.split + 1.3, 58, 0.4);
  fx('whoosh', T.split + 1.95, { dur: 0.5, vel: 40 }); fx('tick', T.split + 2.45, { vel: 44 });
  POP(T.split + 2.5, 50); STAMP(T.split + 2.95, 114);
  SLAM(T.split + 3.4, 80); POP(T.split + 4.0, 44, -0.3); WHIP(T.split + 4.6, -0.6);

  // doors - the push through impersonation
  WHIP(T.doors + 0.1, -0.6); POP(T.doors + 0.5, 50);
  SLAM(T.doors + 1.2, 74, -0.5); SLAM(T.doors + 1.45, 74, 0.5);
  fx('roll', T.doors + 2.5, { dur: 0.5, vel: 20, pitch: 6 });
  fx('revswell', T.doors + 3.6, { dur: 0.72, vel: 48 });
  fx('thud', T.doors + 4.33, { vel: 120 }); dr('kick', T.doors + 4.33, 100); dr('crash', T.doors + 4.34, 36);
  POP(T.doors + 5.0, 48, -0.3); POP(T.doors + 5.2, 48, 0.3);
  STAMP(T.doors + 5.45, 116);
  LETTERS(T.doors, 'You', 71, 5.95, 0.3);
  WHIP(T.doors + 7.6, -0.6);

  // breaks - three cards land, then the camera pulls back and stamps
  SLAM(T.breaks + 0.3, 84);
  SLAM(T.breaks + 1.3, 92, -0.3);
  fx('tick', T.breaks + 2.4, { vel: 40 }); dr('sidestick', T.breaks + 2.42, 26);
  WHIP(T.breaks + 3.95, 0.3); SLAM(T.breaks + 4.8, 92, 0.3);
  SLAM(T.breaks + 5.6, 58, -0.4); SLAM(T.breaks + 5.9, 58, 0.2);
  WHIP(T.breaks + 6.95, -0.3); SLAM(T.breaks + 7.8, 92, -0.3);
  SLAM(T.breaks + 8.6, 58, -0.4);
  fx('whoosh', T.breaks + 9.6, { dur: 0.8, vel: 42, into: 1 });
  STAMP(T.breaks + 10.6, 120);
  WHIP(T.breaks + 11.6, 0.6);

  // deleg - through the other door, and the overlap fills
  fx('revswell', T.deleg + 0.28, { dur: 0.72, vel: 46 });
  fx('thud', T.deleg + 1.03, { vel: 118 }); dr('kick', T.deleg + 1.03, 98); dr('crash', T.deleg + 1.04, 34);
  LETTERS(T.deleg, 'On your behalf', 81, 1.6, 0.36);
  POP(T.deleg + 2.3, 46, -0.5); POP(T.deleg + 2.6, 46, 0.5);
  SLAM(T.deleg + 3.1, 66, -0.5); SLAM(T.deleg + 3.3, 66, 0.5);
  POP(T.deleg + 3.8, 40, -0.4); POP(T.deleg + 4.0, 40, 0.4);
  fx('revswell', T.deleg + 4.6, { dur: 0.5, vel: 36 }); fx('ding', T.deleg + 5.05, { vel: 30 });
  SLAM(T.deleg + 5.2, 78); SLAM(T.deleg + 6.0, 82);
  WHIP(T.deleg + 7.6, 0.6);

  // ceiling - the ceiling swells and the overlap goes with it
  WHIP(T.ceiling + 0.1, 0.6);
  LETTERS(T.ceiling, 'The ceiling', 91, 0.5, 0.34);
  POP(T.ceiling + 1.6, 48, 0.4); POP(T.ceiling + 2.0, 42, -0.3);
  fx('roll', T.ceiling + 2.5, { dur: 1.1, vel: 24, pitch: -3 });
  fx('revswell', T.ceiling + 2.5, { dur: 1.1, vel: 34 });
  STAMP(T.ceiling + 4.2, 118); WHIP(T.ceiling + 5.6, 0);

  // vendor - the pull back to everything else
  fx('whoosh', T.vendor + 0.02, { dur: 0.55, vel: 52, into: 1 });
  LETTERS(T.vendor, 'One vendor', 101, 0.5, 0.3);
  STAMP(T.vendor + 0.9, 108);
  [0, 1, 2, 3].forEach(i => POP(T.vendor + 1.3 + i * 0.09, 36, -0.6 + i * 0.4));
  SLAM(T.vendor + 1.5, 56, -0.5); SLAM(T.vendor + 1.65, 56, 0.4);
  POP(T.vendor + 2.0, 42, -0.3); WHIP(T.vendor + 2.6, 0);

  // close - the actor resolves, and the last line lands
  LAND(T.close + 0.45, 58); SLAM(T.close + 0.6, 80);
  POP(T.close + 1.1, 48, 0.3);
  fx('doubleclick', T.close + 1.9, { vel: 72 }); dr('sidestick', T.close + 1.92, 44); fx('thud', T.close + 1.93, { vel: 62 }); fx('ding', T.close + 2.1, { vel: 30 });
  POP(T.close + 2.4, 44, -0.3); SLAM(T.close + 3.0, 74);
  WHIP(T.close + 4.35, 0.4);
  LETTERS(T.close, 'A person', 111, 4.8, 0.3);
  LETTERS(T.close, 'With extra', 112, 5.3, 0.32);
  LETTERS(T.close, 'Hands', 113, 5.72, 0.26);
  STAMP(T.close + 6.3, 122);

  // brand sting
  fx('whoosh', T.brand, { dur: 0.5, vel: 60 }); fx('sparkle', T.brand + 0.2, { vel: 60 });
  fx('thud', T.brand + 0.55, { vel: 110 }); dr('kick', T.brand + 0.55, 100); dr('crash', T.brand + 0.56, 40); fx('chime', T.brand + 0.6, { vel: 48 });
  S.master({ gain: -8, fadeOut: 0.6 });
});
