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


  // hook - the live words stream in (two land wrong), same day, the stamp
  fx('revswell', 0, { dur: 0.9, vel: 28 });
  S.ticks([0.04, 0.28, 0.52], { vel: 26, jitter: 0.2 }); fx('pop', 0.04, { vel: 50, pan: -0.4 }); dr('sidestick', 0.04, 36);
  SLAM(0.35, 70, 0.3); STAMP(1.5, 114); WHIP(4.6, 0.6);

  // release - lower third, the two cards, stickers, kickers
  const E = T.release;
  SLOT(E + 0.35); SLOT(E + 0.85); SLOT(E + 1.15); LAND(E + 1.6, 58, -0.4); LAND(E + 1.8, 60, 0.4);
  POP(E + 2.4, 36, -0.2); POP(E + 2.9, 36, 0.2); WHIP(E + 4.6, 0);

  // rates - tapes, counters, underline, footnotes
  const R = T.rates;
  SLAM(R + 0.5, 62, -0.3); S.ticks([0, 1, 2, 3, 4, 5, 6, 7].map(i => R + 0.6 + i * 0.11), { vel: 28 }); fx('ding', R + 1.5, { vel: 32 });
  LAND(R + 0.7, 56, 0.4); SLAM(R + 1.3, 62, 0.3); S.ticks([0, 1, 2, 3, 4, 5, 6, 7].map(i => R + 1.4 + i * 0.11), { vel: 28 }); fx('ding', R + 2.3, { vel: 30 });
  LAND(R + 1.5, 56, 0.4); fx('whoosh', R + 1.6, { dur: 0.4, vel: 26 });
  POP(R + 2.9, 44, -0.2); POP(R + 3.4, 44, 0.2); WHIP(R + 4.6, -0.6);

  // guess - headline, the cursor scrubs, words pop, the guess wobbles, the tape
  const G = T.guess;
  LETTERS(G, 'Guessing', 31, 0.4, 0.45);
  fx('whoosh', G + 0.6, { dur: 4.8, vel: 16, pan: -0.5 });
  [1.3, 2.2, 2.9, 3.8].forEach((a, i) => POP(G + a, 44 + i * 3, -0.4 + i * 0.25)); POP(G + 4.3, 48, 0.4);
  fx('boing', G + 4.35, { vel: 26 }); SLAM(G + 5.5, 62, -0.2); WHIP(G + 6.6, 0.6);

  // lookahead - tape, headline, the window opens, stopwatch, the node
  const L = T.lookahead;
  SLAM(L + 0.3, 60, -0.3); LETTERS(L, 'a fraction', 41, 0.5, 0.35); LETTERS(L, 'of a second', 42, 0.9, 0.4);
  fx('whoosh', L + 1.6, { dur: 0.3, vel: 30, into: 1 }); dr('sidestick', L + 1.9, 36);
  LAND(L + 2.4, 58, 0.4); S.ticks([0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => L + 2.5 + i * 0.25), { vel: 18 });
  SLAM(L + 3.0, 66, -0.2); WHIP(L + 4.6, -0.6);

  // whole - tape, headline, the whole waveform lights, arrows, labels, loupe
  const H = T.whole;
  SLAM(H + 0.3, 60, 0.3); LETTERS(H, 'Both ways', 51, 0.6, 0.35);
  fx('revswell', H + 1.2, { dur: 0.7, vel: 34 }); fx('sparkle', H + 1.9, { vel: 30 });
  fx('whoosh', H + 2.0, { dur: 0.4, vel: 30, pan: -0.6 }); fx('whoosh', H + 2.0, { dur: 0.4, vel: 30, pan: 0.6 });
  POP(H + 2.5, 44, -0.5); POP(H + 2.65, 44, 0.5); LAND(H + 3.0, 58); WHIP(H + 4.6, 0);

  // context - their/there lock, tilt, Perera/Pereira lock, decide it
  const C = T.context;
  LETTERS(C, 'earlier ones', 61, 0.5, 0.5);
  POP(C + 1.7, 44, -0.4); POP(C + 1.85, 44, 0.2); fx('whoosh', C + 2.6, { dur: 0.35, vel: 30, pan: 0.6 });
  fx('click', C + 3.5, { vel: 80 }); fx('ding', C + 3.52, { vel: 36 }); fx('whoosh', C + 3.3, { dur: 0.4, vel: 24, pan: -0.4 });
  LAND(C + 3.6, 56, 0.4); fx('whoosh', C + 4.8, { dur: 0.45, vel: 40 });
  POP(C + 6.0, 44, -0.4); POP(C + 6.15, 44, 0.2);
  const ty = []; for (let i = 0; i < 22; i++) ty.push(C + 6.8 + i / 24); S.ticks(ty, { vel: 20, jitter: 0.2 });
  fx('click', C + 8.2, { vel: 80 }); fx('ding', C + 8.22, { vel: 36 }); LAND(C + 8.2, 54, 0.4);
  LETTERS(C, 'decide it', 62, 8.5, 0.4); WHIP(C + 9.6, 0.6);

  // rewrite - tape, caption streams, the save + shutter, two rewrites, the stamp
  const W = T.rewrite;
  SLAM(W + 0.3, 60, -0.3); S.ticks([0, 1, 2, 3, 4, 5, 6, 7].map(i => W + 0.6 + i * 0.2), { vel: 24 });
  LAND(W + 1.9, 56, -0.5); POP(W + 2.15, 50, -0.4);
  fx('click', W + 2.4, { vel: 90 }); fx('thud', W + 2.42, { vel: 50 }); fx('whoosh', W + 2.45, { dur: 0.5, vel: 34 }); LAND(W + 2.95, 52);
  fx('doubleclick', W + 3.1, { vel: 60, pan: 0.3 }); fx('sparkle', W + 3.12, { vel: 22 });
  fx('doubleclick', W + 3.7, { vel: 60, pan: -0.3 }); fx('sparkle', W + 3.72, { vel: 22 });
  STAMP(W + 4.6, 114); POP(W + 6.0, 38); WHIP(W + 8.6, 0);

  // rule - kicker, lane one, lane two
  const U = T.rule;
  SLAM(U + 0.5, 64, -0.3); LAND(U + 0.7, 54, -0.5); fx('whoosh', U + 0.9, { dur: 0.3, vel: 26 });
  LETTERS(U, 'Live', 71, 1.2, 0.25); LAND(U + 1.4, 50, 0.4); POP(U + 1.6, 38);
  SLAM(U + 2.4, 64, 0.3); LAND(U + 2.6, 56, -0.5); fx('whoosh', U + 2.8, { dur: 0.3, vel: 26 });
  SLAM(U + 3.2, 74, 0.2); POP(U + 3.7, 38); WHIP(U + 6.1, -0.6);

  // loop - the future, the blue marks, the stamp
  const P = T.loop;
  LETTERS(P, 'the future', 81, 0.4, 0.4); fx('ding', P + 0.9, { vel: 34 }); fx('sparkle', P + 0.92, { vel: 24 });
  STAMP(P + 1.5, 118); POP(P + 2.3, 38); fx('whoosh', P + 3.7, { dur: 0.3, vel: 46 });

  // brand
  fx('whoosh', T.brand, { dur: 0.4, vel: 50 }); POP(T.brand + 0.2, 60); fx('chime', T.brand + 0.55, { vel: 44 }); dr('kick', T.brand + 0.55, 60);
  S.master({ gain: -8, fadeOut: 0.6 });
});
