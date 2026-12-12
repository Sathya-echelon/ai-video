const { seg, eo, ei, eio, eob, lerp } = kit;
// from above: two guesses hover over a gap until the next words arrive and lock one; tilt down to a client's surname
const KEYS = [
  { t: 0, cx: 540, cy: -400, z: 1.05, r: -3 },
  { t: 0.4, from: 0, cx: 540, cy: 960, z: 1.0, r: 0, ease: kit.eox },
  { t: 4.8, from: 0.4, cx: 540, cy: 964, z: 1.03, r: 0 },
  { t: 5.25, from: 4.8, cx: 540, cy: 1960, z: 1.0, r: 1 },
  { t: 9.6, from: 5.25, cx: 540, cy: 1966, z: 1.04, r: 0 },
  { t: 10.0, from: 9.6, cx: 1660, cy: 1970, z: 1.06, r: 5, ease: kit.ei },
];
// [world x, world y] of each chip's start and of the slot it locks into
const A = { sx: 80, sy: 964, c1: [80, 1100], c2: [300, 1100] };
const B = { sx: 330, sy: 1524, c1: [80, 1760], c2: [330, 1760] };
// two guesses pop and hover; at `lock` the right one (the second) flies into the slot and turns blue, the wrong one drops away
const chips = (t, w, r, P, a, lock) => {
  for (const [st, i] of [[w, 0], [r, 1]]) {
    const p = kit.seg(t, a + i * 0.15, a + i * 0.15 + 0.3);
    st.opacity = p > 0 ? 1 : 0;
    const hov = Math.sin(t * 3 + i * 2) * 10 * (1 - kit.seg(t, lock, lock + 0.2));
    let x = 0, y = (1 - kit.eob(p, 1.3)) * 80 + hov, rot = i ? 3 : -3;
    if (i === 1) {
      const m = kit.eio(kit.seg(t, lock, lock + 0.32)), c = P.c2;
      x = (P.sx + 8 - c[0]) * m; y += (P.sy - 4 - c[1]) * m; rot *= 1 - m;
      st.background = m > 0.6 ? 'var(--accent)' : ''; st.color = m > 0.6 ? '#fff' : ''; st.borderColor = m > 0.6 ? 'var(--accent)' : '';
    } else {
      const d = kit.ei(kit.seg(t, lock + 0.1, lock + 0.5));
      y += d * 260; rot -= d * 25; st.opacity = (p > 0 ? 1 : 0) * (1 - d);
    }
    st.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) rotate(' + rot.toFixed(2) + 'deg)';
  }
};
kit.scene('context', {
  init(kit) {
    this.v = UI.build(kit,
      '<div class="words" style="left:80px;top:300px;gap:10px">' +
        '<span class="sub cx-k" style="font-size:40px">Later words can correct</span>' +
        '<span class="line s pink cx-h" style="font-size:104px">earlier ones</span>' +
      '</div>' +
      '<div class="tr-sen cx-s1" style="left:80px;top:860px">Put the boxes over</div>' +
      '<div class="tr-slot cx-sl1" style="position:absolute;left:' + A.sx + 'px;top:' + A.sy + 'px;margin:0;width:200px"></div>' +
      '<div class="tr-sen cx-n1" style="left:310px;top:960px">by the door.</div>' +
      '<div class="tr-chip p cx-a1" style="left:' + A.c1[0] + 'px;top:' + A.c1[1] + 'px">their</div>' +
      '<div class="tr-chip p cx-a2" style="left:' + A.c2[0] + 'px;top:' + A.c2[1] + 'px">there</div>' +
      '<div class="cx-rp" style="position:absolute;left:640px;top:1170px;width:340px">' + UI.img(kit, 'redpen.webp', '', 'position:relative;width:340px') + '</div>' +
      '<div class="words" style="left:80px;top:1320px"><span class="sub cx-k2" style="font-size:40px">Or a client’s surname</span></div>' +
      '<div class="tr-sen cx-s2" style="left:80px;top:1520px">Call Mrs</div>' +
      '<div class="tr-slot cx-sl2" style="position:absolute;left:' + B.sx + 'px;top:' + B.sy + 'px;margin:0;width:250px"></div>' +
      '<div class="tr-sen cx-n2" style="left:80px;top:1620px;font-size:50px">spelled P-E-R-E-I-R-A.</div>' +
      '<div class="tr-chip p cx-b1" style="left:' + B.c1[0] + 'px;top:' + B.c1[1] + 'px">Perera</div>' +
      '<div class="tr-chip p cx-b2" style="left:' + B.c2[0] + 'px;top:' + B.c2[1] + 'px">Pereira</div>' +
      '<div class="words" style="left:80px;top:1990px;gap:10px">' +
        '<span class="sub cx-k3" style="font-size:40px">The next few seconds</span>' +
        '<span class="line s pink cx-h2">decide it</span>' +
      '</div>' +
      '<div class="cl-w cx-ty" style="position:absolute;left:600px;top:2250px;width:340px">' + UI.anim(kit, 'typist', '', 'position:relative', 340) + '</div>',
      3400, '', 'soft', UI.ghost('Next', -40, 1400, 520));
    const q = this.v.q;
    this.k = q('.cx-k').style; this.h = UI.letters(q('.cx-h'), 61, 0.5, 0.5);
    this.s1 = q('.cx-s1').style; this.sl1 = q('.cx-sl1').style; this.n1 = q('.cx-n1').style;
    this.a1 = q('.cx-a1').style; this.a2 = q('.cx-a2').style; this.rp = q('.cx-rp').style;
    this.k2 = q('.cx-k2').style; this.s2 = q('.cx-s2').style; this.sl2 = q('.cx-sl2').style; this.n2 = q('.cx-n2');
    this.b1 = q('.cx-b1').style; this.b2 = q('.cx-b2').style;
    this.k3 = q('.cx-k3').style; this.h2 = UI.letters(q('.cx-h2'), 62, 8.5, 0.4);
    this.ty = q('.cx-ty').style; this.ts = q('.cx-ty .spr').style;
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.3, 0.55)); UI.reveal(this.h, t);
    // part A: their / there
    this.s1.opacity = eo(seg(t, 1.2, 1.45)); this.sl1.opacity = eo(seg(t, 1.3, 1.55));
    this.n1.opacity = eo(seg(t, 2.6, 2.85)); this.n1.transform = 'translateX(' + ((1 - eo(seg(t, 2.6, 2.95))) * 260).toFixed(1) + 'px)';
    chips(t, this.a1, this.a2, A, 1.7, 3.2);
    UI.pop(this.rp, t, 3.6, -8, 240);
    // part B: Perera / Pereira
    this.k2.opacity = eo(seg(t, 5.4, 5.65));
    this.s2.opacity = eo(seg(t, 5.6, 5.85)); this.sl2.opacity = eo(seg(t, 5.7, 5.95));
    UI.type(this.n2, 'spelled P-E-R-E-I-R-A.', t, 6.8, 24);
    chips(t, this.b1, this.b2, B, 6.0, 7.9);
    this.k3.opacity = eo(seg(t, 8.3, 8.55)); UI.reveal(this.h2, t);
    UI.pop(this.ty, t, 8.2, 3, 240); UI.frame(this.ts, t);
    for (const st of [this.k, this.s1, this.sl1, this.n1, this.a2, this.rp]) UI.out(st, t, 4.8, 0.3);
    for (const L of this.h) L.s.opacity = (+L.s.opacity) * (1 - seg(t, 4.8, 5.1));
    UI.punch(this.v.roll, t, [3.2, 7.9], 0.04);
  },
});
