const { seg, eo, ei, eio, eob, lerp } = kit;
// whips in from the left onto the spec sheet, holds, tilts down to the verdict, whips out right
const KEYS = [
  { t: 0, cx: -520, cy: 900, z: 1.06, r: -4 },
  { t: 0.42, from: 0, cx: 540, cy: 900, z: 1.0, r: 0, ease: kit.eox },
  { t: 5.4, from: 0.5, cx: 540, cy: 922, z: 1.035, r: 0 },
  { t: 6.0, from: 5.4, cx: 540, cy: 1900, z: 1.0, r: 1.5 },
  { t: 9.5, from: 6.1, cx: 540, cy: 1918, z: 1.03, r: 0 },
  { t: 10.0, from: 9.5, cx: 1620, cy: 1918, z: 1.06, r: 4, ease: kit.ei },
];
const ROWS = [
  ['Context window', '1M tokens'],
  ['Open weights', 'Yes'],
  ['Licence', 'Commercial use'],
  ['Active parameters', '55B'],
  ['Routed experts', '256'],
  ['Max output', '128K tokens'],
];
kit.scene('spec', {
  init(kit) {
    const rows = ROWS.map(r => '<div class="morow"><span>' + r[0] + '</span><em>' + r[1] + '</em></div>').join('');
    this.v = UI.build(kit,
      '<div class="words" style="left:112px;top:406px;width:860px"><span class="sub sp-k">The first line buyers read</span></div>' +
      '<div class="mosheet sp-sh" style="left:112px;top:488px;width:770px;height:520px">' +
        '<div class="hdr">Model spec sheet</div>' +
        '<div class="moscroll sp-sc">' +
          '<div class="morow head"><b>Total parameters</b><i>1.1T</i></div>' + rows +
        '</div>' +
      '</div>' +
      UI.anim(kit, 'catalog', 'sp-ct', 'left:690px;top:1150px', 330) +
      '<div class="words" style="left:112px;top:1232px;width:540px"><span class="tag sp-tg">What the headline compares</span></div>' +
      '<div class="words" style="left:112px;top:1560px;width:860px;gap:4px">' +
        '<span class="sub sp-k2">That number tells you</span>' +
        '<span class="line sp-h1" style="font-size:140px">Almost</span>' +
        '<span class="line sp-h2" style="font-size:140px">Nothing</span>' +
        '<span class="tag sp-tg2">What one answer costs to serve</span>' +
      '</div>',
      2900, '', 'soft', UI.ghost('Spec', -60, 1180, 460));
    const q = this.v.q;
    this.k = q('.sp-k').style; this.sh = q('.sp-sh').style; this.sc = q('.sp-sc').style;
    this.ct = q('.sp-ct').style; this.tg = q('.sp-tg').style;
    this.k2 = q('.sp-k2').style; this.h1 = q('.sp-h1'); this.h2 = q('.sp-h2'); this.tg2 = q('.sp-tg2').style;
    this.l1 = UI.letters(this.h1, 41, 6.55, 0.28);
    this.l2 = UI.letters(this.h2, 43, 6.9, 0.34);
  },
  render(t, kit) {
    UI.view(this.v.world, KEYS, t, 0.004);
    UI.frame(this.ct, t);
    this.k.opacity = eo(seg(t, 0.15, 0.45));
    UI.slam(this.sh, t, 0.5, 0.26, -0.8, 1.35);
    // the sheet scrolls: the headline number rides up out of sight, the smaller rows keep coming
    const s1 = eo(seg(t, 1.6, 2.5)), s2 = eo(seg(t, 3.0, 4.6));
    this.sc.transform = "translateY(" + (-(s1 * 176 + s2 * 124)).toFixed(1) + "px)";
    UI.pop(this.ct, t, 1.15, 4, 230);
    UI.pop(this.tg, t, 4.75, -1, 70);
    UI.out(this.tg, t, 5.25, 0.25);
    this.k2.opacity = eo(seg(t, 6.35, 6.65));
    UI.reveal(this.l1, t); UI.reveal(this.l2, t);
    UI.pop(this.tg2, t, 7.6, -1, 60);
    UI.punch(this.v.roll, t, [0.5, 7.0], 0.045);
  },
});
