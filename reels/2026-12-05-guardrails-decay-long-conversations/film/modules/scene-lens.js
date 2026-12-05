const { seg, eo, ei, eob, lerp } = kit;
// comes down from above onto the transcript, pushes slowly in, whips out left
const KEYS = [
  { t: 0, cx: 540, cy: -260, z: 1.07, r: 3 },
  { t: 0.48, from: 0, cx: 540, cy: 860, z: 1.0, r: 0, ease: kit.eox },
  { t: 6.55, from: 0.58, cx: 540, cy: 882, z: 1.045, r: 0 },
  { t: 7.0, from: 6.55, cx: -620, cy: 882, z: 1.07, r: -5, ease: kit.ei },
];
const ROWS = 7, RY = 700, RH = 56, RG = 70, DOTS = 100;
kit.scene('lens', {
  init(kit) {
    const rows = Array.from({ length: ROWS }, (_, i) =>
      '<div class="trow ln-r' + (i === 2 ? ' risk' : '') + '" style="left:118px;top:' + (RY + i * RG) + 'px;width:540px;height:' + RH + 'px"></div>').join('');
    const dots = Array.from({ length: DOTS }, () => '<div class="adot ln-d"></div>').join('');
    this.v = UI.build(kit,
      '<div class="words" style="left:118px;top:330px;width:844px"><span class="sub ln-k">It reads the whole chat</span></div>' +
      '<div class="words" style="left:118px;top:418px;width:844px;gap:10px">' +
        '<span class="line ln-h1" style="font-size:100px">Attention</span>' +
        '<span class="line pink ln-h2" style="font-size:100px">is a share</span></div>' +
      rows + dots +
      UI.img(kit, 'loupe.webp', 'ln-lp', 'left:620px;top:760px;width:320px') +
      '<div class="words" style="left:118px;top:1230px;width:700px"><span class="tag ln-tg">Not an amount</span></div>',
      2600, '', 'soft', UI.ghost('Share', -60, 1300, 470));
    const q = this.v.q;
    this.k = q('.ln-k').style; this.lp = q('.ln-lp').style; this.tg = q('.ln-tg').style;
    this.rows = [...kit.stage.querySelectorAll('.ln-r')].map(e => e.style);
    this.dots = [...kit.stage.querySelectorAll('.ln-d')].map(e => e.style);
    this.h1 = q('.ln-h1'); this.h2 = q('.ln-h2');
    this.l1 = UI.letters(this.h1, 81, 0.5, 0.3);
    this.l2 = UI.letters(this.h2, 82, 0.9, 0.32);
    // a fixed pool of attention: a hundred dots, laid over the transcript the classifier is reading
    const r = kit.rng(909);
    this.pts = Array.from({ length: DOTS }, () => ({ u: r(), v: r(), at: 2.3 + r() * 1.5, j: r() }));
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    this.k.opacity = eo(seg(t, 0.15, 0.45));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    this.rows.forEach((st, i) => {
      const a = 1.0 + i * 0.13, p = seg(t, a, a + 0.2);
      st.opacity = p > 0 ? 1 : 0;
      st.transform = 'translateX(' + ((1 - eo(p)) * -60).toFixed(1) + 'px)';
    });
    UI.pop(this.lp, t, 2.0, -6, 200);
    const top = RY, bot = RY + (ROWS - 1) * RG + RH;
    this.dots.forEach((st, i) => {
      const P = this.pts[i], p = seg(t, P.at, P.at + 0.3);
      st.opacity = p > 0 ? (0.5 + 0.5 * p) : 0;
      const x = 140 + P.u * 500, y = top + P.v * (bot - top) + Math.sin(t * 1.4 + P.j * 7) * 4;
      st.left = x.toFixed(1) + 'px'; st.top = y.toFixed(1) + 'px';
      st.transform = 'scale(' + (p > 0 ? eob(p, 1.5).toFixed(3) : 0) + ')';
    });
    UI.pop(this.tg, t, 5.4, -1, 70);
    UI.punch(this.v.roll, t, [2.0], 0.045);
  },
});
